(globalThis["rspackChunkplatform_xyq"] ||= []).push([[702142], {
307098(__unused_rspack_module, exports, __webpack_require__) {
// Built @Tue, 31 Oct 2023 09:46:06 GMT
!function(e,t){ true?t(exports):0}(this,(function(e){"use strict";var t="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof __webpack_require__.g?__webpack_require__.g:"undefined"!=typeof self?self:{};function r(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var n=function(e){return e&&e.Math==Math&&e},o=n("object"==typeof globalThis&&globalThis)||n("object"==typeof window&&window)||n("object"==typeof self&&self)||n("object"==typeof t&&t)||function(){return this}()||globalThis,i={},a=function(e){try{return!!e()}catch(t){return!0}},c=!a((function(){return 7!=Object.defineProperty({},1,{get:function(){return 7}})[1]})),u={},f={}.propertyIsEnumerable,s=Object.getOwnPropertyDescriptor,l=s&&!f.call({1:2},1);u.f=l?function(e){var t=s(this,e);return!!t&&t.enumerable}:f;var p=function(e,t){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:t}},h={}.toString,d=function(e){return h.call(e).slice(8,-1)},y=d,v="".split,g=a((function(){return!Object("z").propertyIsEnumerable(0)}))?function(e){return"String"==y(e)?v.call(e,""):Object(e)}:Object,b=function(e){if(null==e)throw TypeError("Can't call method on "+e);return e},m=g,E=b,w=function(e){return m(E(e))},S=function(e){return"object"==typeof e?null!==e:"function"==typeof e},A=S,T=function(e,t){if(!A(e))return e;var r,n;if(t&&"function"==typeof(r=e.toString)&&!A(n=r.call(e)))return n;if("function"==typeof(r=e.valueOf)&&!A(n=r.call(e)))return n;if(!t&&"function"==typeof(r=e.toString)&&!A(n=r.call(e)))return n;throw TypeError("Can't convert object to primitive value")},k=b,x=function(e){return Object(k(e))},_=x,I={}.hasOwnProperty,R=function(e,t){return I.call(_(e),t)},O=S,M=o.document,L=O(M)&&O(M.createElement),C=function(e){return L?M.createElement(e):{}},P=C,j=!c&&!a((function(){return 7!=Object.defineProperty(P("div"),"a",{get:function(){return 7}}).a})),N=c,U=u,B=p,D=w,K=T,Y=R,F=j,V=Object.getOwnPropertyDescriptor;i.f=N?V:function(e,t){if(e=D(e),t=K(t,!0),F)try{return V(e,t)}catch(r){}if(Y(e,t))return B(!U.f.call(e,t),e[t])};var G={},W=S,z=function(e){if(!W(e))throw TypeError(String(e)+" is not an object");return e},$=c,q=j,H=z,X=T,J=Object.defineProperty;G.f=$?J:function(e,t,r){if(H(e),t=X(t,!0),H(r),q)try{return J(e,t,r)}catch(n){}if("get"in r||"set"in r)throw TypeError("Accessors not supported");return"value"in r&&(e[t]=r.value),e};var Z=G,Q=p,ee=c?function(e,t,r){return Z.f(e,t,Q(1,r))}:function(e,t,r){return e[t]=r,e},te={exports:{}},re=o,ne=ee,oe=function(e,t){try{ne(re,e,t)}catch(r){re[e]=t}return t},ie=oe,ae="__core-js_shared__",ce=o[ae]||ie(ae,{}),ue=ce,fe=Function.toString;"function"!=typeof ue.inspectSource&&(ue.inspectSource=function(e){return fe.call(e)});var se=ue.inspectSource,le=se,pe=o.WeakMap,he="function"==typeof pe&&/native code/.test(le(pe)),de={exports:{}},ye=ce;(de.exports=function(e,t){return ye[e]||(ye[e]=void 0!==t?t:{})})("versions",[]).push({version:"3.12.1",mode:"global",copyright:"© 2021 Denis Pushkarev (zloirock.ru)"});var ve,ge,be,me=de.exports,Ee=0,we=Math.random(),Se=function(e){return"Symbol("+String(void 0===e?"":e)+")_"+(++Ee+we).toString(36)},Ae=Se,Te=me("keys"),ke=function(e){return Te[e]||(Te[e]=Ae(e))},xe={},_e=he,Ie=S,Re=ee,Oe=R,Me=ce,Le=ke,Ce=xe,Pe="Object already initialized",je=o.WeakMap;if(_e||Me.state){var Ne=Me.state||(Me.state=new je),Ue=Ne.get,Be=Ne.has,De=Ne.set;ve=function(e,t){if(Be.call(Ne,e))throw new TypeError(Pe);return t.facade=e,De.call(Ne,e,t),t},ge=function(e){return Ue.call(Ne,e)||{}},be=function(e){return Be.call(Ne,e)}}else{var Ke=Le("state");Ce[Ke]=!0,ve=function(e,t){if(Oe(e,Ke))throw new TypeError(Pe);return t.facade=e,Re(e,Ke,t),t},ge=function(e){return Oe(e,Ke)?e[Ke]:{}},be=function(e){return Oe(e,Ke)}}var Ye={set:ve,get:ge,has:be,enforce:function(e){return be(e)?ge(e):ve(e,{})},getterFor:function(e){return function(t){var r;if(!Ie(t)||(r=ge(t)).type!==e)throw TypeError("Incompatible receiver, "+e+" required");return r}}},Fe=o,Ve=ee,Ge=R,We=oe,ze=se,$e=Ye.get,qe=Ye.enforce,He=String(String).split("String");(te.exports=function(e,t,r,n){var o,i=!!n&&!!n.unsafe,a=!!n&&!!n.enumerable,c=!!n&&!!n.noTargetGet;"function"==typeof r&&("string"!=typeof t||Ge(r,"name")||Ve(r,"name",t),(o=qe(r)).source||(o.source=He.join("string"==typeof t?t:""))),e!==Fe?(i?!c&&e[t]&&(a=!0):delete e[t],a?e[t]=r:Ve(e,t,r)):a?e[t]=r:We(t,r)})(Function.prototype,"toString",(function(){return"function"==typeof this&&$e(this).source||ze(this)}));var Xe=te.exports,Je=o,Ze=o,Qe=function(e){return"function"==typeof e?e:void 0},et=function(e,t){return arguments.length<2?Qe(Je[e])||Qe(Ze[e]):Je[e]&&Je[e][t]||Ze[e]&&Ze[e][t]},tt={},rt=Math.ceil,nt=Math.floor,ot=function(e){return isNaN(e=+e)?0:(e>0?nt:rt)(e)},it=ot,at=Math.min,ct=function(e){return e>0?at(it(e),9007199254740991):0},ut=ot,ft=Math.max,st=Math.min,lt=function(e,t){var r=ut(e);return r<0?ft(r+t,0):st(r,t)},pt=w,ht=ct,dt=lt,yt=function(e){return function(t,r,n){var o,i=pt(t),a=ht(i.length),c=dt(n,a);if(e&&r!=r){for(;a>c;)if((o=i[c++])!=o)return!0}else for(;a>c;c++)if((e||c in i)&&i[c]===r)return e||c||0;return!e&&-1}},vt={includes:yt(!0),indexOf:yt(!1)},gt=R,bt=w,mt=vt.indexOf,Et=xe,wt=function(e,t){var r,n=bt(e),o=0,i=[];for(r in n)!gt(Et,r)&&gt(n,r)&&i.push(r);for(;t.length>o;)gt(n,r=t[o++])&&(~mt(i,r)||i.push(r));return i},St=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"],At=wt,Tt=St.concat("length","prototype");tt.f=Object.getOwnPropertyNames||function(e){return At(e,Tt)};var kt={};kt.f=Object.getOwnPropertySymbols;var xt=tt,_t=kt,It=z,Rt=et("Reflect","ownKeys")||function(e){var t=xt.f(It(e)),r=_t.f;return r?t.concat(r(e)):t},Ot=R,Mt=Rt,Lt=i,Ct=G,Pt=a,jt=/#|\.prototype\./,Nt=function(e,t){var r=Bt[Ut(e)];return r==Kt||r!=Dt&&("function"==typeof t?Pt(t):!!t)},Ut=Nt.normalize=function(e){return String(e).replace(jt,".").toLowerCase()},Bt=Nt.data={},Dt=Nt.NATIVE="N",Kt=Nt.POLYFILL="P",Yt=Nt,Ft=o,Vt=i.f,Gt=ee,Wt=Xe,zt=oe,$t=function(e,t){for(var r=Mt(t),n=Ct.f,o=Lt.f,i=0;i<r.length;i++){var a=r[i];Ot(e,a)||n(e,a,o(t,a))}},qt=Yt,Ht=function(e,t){var r,n,o,i,a,c=e.target,u=e.global,f=e.stat;if(r=u?Ft:f?Ft[c]||zt(c,{}):(Ft[c]||{}).prototype)for(n in t){if(i=t[n],o=e.noTargetGet?(a=Vt(r,n))&&a.value:r[n],!qt(u?n:c+(f?".":"#")+n,e.forced)&&void 0!==o){if(typeof i==typeof o)continue;$t(i,o)}(e.sham||o&&o.sham)&&Gt(i,"sham",!0),Wt(r,n,i,e)}};function Xt(){Xt=function(){return e};var e={},t=Object.prototype,r=t.hasOwnProperty,n=Object.defineProperty||function(e,t,r){e[t]=r.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",a=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag";function u(e,t,r){return Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{u({},"")}catch(I){u=function(e,t,r){return e[t]=r}}function f(e,t,r,o){var i=t&&t.prototype instanceof p?t:p,a=Object.create(i.prototype),c=new k(o||[]);return n(a,"_invoke",{value:w(e,r,c)}),a}function s(e,t,r){try{return{type:"normal",arg:e.call(t,r)}}catch(I){return{type:"throw",arg:I}}}e.wrap=f;var l={};function p(){}function h(){}function d(){}var y={};u(y,i,(function(){return this}));var v=Object.getPrototypeOf,g=v&&v(v(x([])));g&&g!==t&&r.call(g,i)&&(y=g);var b=d.prototype=p.prototype=Object.create(y);function m(e){["next","throw","return"].forEach((function(t){u(e,t,(function(e){return this._invoke(t,e)}))}))}function E(e,t){function o(n,i,a,c){var u=s(e[n],e,i);if("throw"!==u.type){var f=u.arg,l=f.value;return l&&"object"==typeof l&&r.call(l,"__await")?t.resolve(l.__await).then((function(e){o("next",e,a,c)}),(function(e){o("throw",e,a,c)})):t.resolve(l).then((function(e){f.value=e,a(f)}),(function(e){return o("throw",e,a,c)}))}c(u.arg)}var i;n(this,"_invoke",{value:function(e,r){function n(){return new t((function(t,n){o(e,r,t,n)}))}return i=i?i.then(n,n):n()}})}function w(e,t,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=S(a,r);if(c){if(c===l)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=s(e,t,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===l)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}function S(e,t){var r=t.method,n=e.iterator[r];if(void 0===n)return t.delegate=null,"throw"===r&&e.iterator.return&&(t.method="return",t.arg=void 0,S(e,t),"throw"===t.method)||"return"!==r&&(t.method="throw",t.arg=new TypeError("The iterator does not provide a '"+r+"' method")),l;var o=s(n,e.iterator,t.arg);if("throw"===o.type)return t.method="throw",t.arg=o.arg,t.delegate=null,l;var i=o.arg;return i?i.done?(t[e.resultName]=i.value,t.next=e.nextLoc,"return"!==t.method&&(t.method="next",t.arg=void 0),t.delegate=null,l):i:(t.method="throw",t.arg=new TypeError("iterator result is not an object"),t.delegate=null,l)}function A(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function T(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function k(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(A,this),this.reset(!0)}function x(e){if(e){var t=e[i];if(t)return t.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var n=-1,o=function t(){for(;++n<e.length;)if(r.call(e,n))return t.value=e[n],t.done=!1,t;return t.value=void 0,t.done=!0,t};return o.next=o}}return{next:_}}function _(){return{value:void 0,done:!0}}return h.prototype=d,n(b,"constructor",{value:d,configurable:!0}),n(d,"constructor",{value:h,configurable:!0}),h.displayName=u(d,c,"GeneratorFunction"),e.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===h||"GeneratorFunction"===(t.displayName||t.name))},e.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,d):(e.__proto__=d,u(e,c,"GeneratorFunction")),e.prototype=Object.create(b),e},e.awrap=function(e){return{__await:e}},m(E.prototype),u(E.prototype,a,(function(){return this})),e.AsyncIterator=E,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new E(f(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(e){return e.done?e.value:a.next()}))},m(b),u(b,c,"Generator"),u(b,i,(function(){return this})),u(b,"toString",(function(){return"[object Generator]"})),e.keys=function(e){var t=Object(e),r=[];for(var n in t)r.push(n);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},e.values=x,k.prototype={constructor:k,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(T),!e)for(var t in this)"t"===t.charAt(0)&&r.call(this,t)&&!isNaN(+t.slice(1))&&(this[t]=void 0)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var t=this;function n(r,n){return a.type="throw",a.arg=e,t.next=r,n&&(t.method="next",t.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=r.call(i,"catchLoc"),u=r.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(e,t){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&r.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===e||"continue"===e)&&i.tryLoc<=t&&t<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=e,a.arg=t,i?(this.method="next",this.next=i.finallyLoc,l):this.complete(a)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),l},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.finallyLoc===e)return this.complete(r.completion,r.afterLoc),T(r),l}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.tryLoc===e){var n=r.completion;if("throw"===n.type){var o=n.arg;T(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,t,r){return this.delegate={iterator:x(e),resultName:t,nextLoc:r},"next"===this.method&&(this.arg=void 0),l}},e}function Jt(e){return(Jt="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function Zt(e,t,r,n,o,i,a){try{var c=e[i](a),u=c.value}catch(f){return void r(f)}c.done?t(u):Promise.resolve(u).then(n,o)}function Qt(e){return function(){var t=this,r=arguments;return new Promise((function(n,o){var i=e.apply(t,r);function a(e){Zt(i,n,o,a,c,"next",e)}function c(e){Zt(i,n,o,a,c,"throw",e)}a(void 0)}))}}function er(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function tr(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,fr(n.key),n)}}function rr(e,t,r){return t&&tr(e.prototype,t),r&&tr(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function nr(e,t,r){return(t=fr(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function or(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&ar(e,t)}function ir(e){return(ir=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function ar(e,t){return(ar=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}function cr(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function ur(e){var t=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(e){return!1}}();return function(){var r,n=ir(e);if(t){var o=ir(this).constructor;r=Reflect.construct(n,arguments,o)}else r=n.apply(this,arguments);return function(e,t){if(t&&("object"==typeof t||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return cr(e)}(this,r)}}function fr(e){var t=function(e,t){if("object"!=typeof e||null===e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=typeof n)return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:String(t)}Ht({global:!0},{globalThis:o});var sr,lr,pr=et("navigator","userAgent")||"",hr=pr,dr=o.process,yr=dr&&dr.versions,vr=yr&&yr.v8;vr?lr=(sr=vr.split("."))[0]<4?1:sr[0]+sr[1]:hr&&(!(sr=hr.match(/Edge\/(\d+)/))||sr[1]>=74)&&(sr=hr.match(/Chrome\/(\d+)/))&&(lr=sr[1]);var gr,br=lr&&+lr,mr=br,Er=a,wr=!!Object.getOwnPropertySymbols&&!Er((function(){return!String(Symbol())||!Symbol.sham&&mr&&mr<41})),Sr=wr&&!Symbol.sham&&"symbol"==typeof Symbol.iterator,Ar=o,Tr=R,kr=Se,xr=wr,_r=Sr,Ir=me("wks"),Rr=Ar.Symbol,Or=_r?Rr:Rr&&Rr.withoutSetter||kr,Mr=function(e){return Tr(Ir,e)&&(xr||"string"==typeof Ir[e])||(xr&&Tr(Rr,e)?Ir[e]=Rr[e]:Ir[e]=Or("Symbol."+e)),Ir[e]},Lr=wt,Cr=St,Pr=Object.keys||function(e){return Lr(e,Cr)},jr=G,Nr=z,Ur=Pr,Br=c?Object.defineProperties:function(e,t){Nr(e);for(var r,n=Ur(t),o=n.length,i=0;o>i;)jr.f(e,r=n[i++],t[r]);return e},Dr=et("document","documentElement"),Kr=z,Yr=Br,Fr=St,Vr=xe,Gr=Dr,Wr=C,zr="prototype",$r="script",qr=ke("IE_PROTO"),Hr=function(){},Xr=function(e){return"<"+$r+">"+e+"</"+$r+">"},Jr=function(){try{gr=document.domain&&new ActiveXObject("htmlfile")}catch(o){}var e,t,r;Jr=gr?function(e){e.write(Xr("")),e.close();var t=e.parentWindow.Object;return e=null,t}(gr):(t=Wr("iframe"),r="java"+$r+":",t.style.display="none",Gr.appendChild(t),t.src=String(r),(e=t.contentWindow.document).open(),e.write(Xr("document.F=Object")),e.close(),e.F);for(var n=Fr.length;n--;)delete Jr[zr][Fr[n]];return Jr()};Vr[qr]=!0;var Zr=Object.create||function(e,t){var r;return null!==e?(Hr[zr]=Kr(e),r=new Hr,Hr[zr]=null,r[qr]=e):r=Jr(),void 0===t?r:Yr(r,t)},Qr=Zr,en=G,tn=Mr("unscopables"),rn=Array.prototype;null==rn[tn]&&en.f(rn,tn,{configurable:!0,value:Qr(null)});var nn,on,an,cn={},un=!a((function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})),fn=R,sn=x,ln=un,pn=ke("IE_PROTO"),hn=Object.prototype,dn=ln?Object.getPrototypeOf:function(e){return e=sn(e),fn(e,pn)?e[pn]:"function"==typeof e.constructor&&e instanceof e.constructor?e.constructor.prototype:e instanceof Object?hn:null},yn=a,vn=dn,gn=ee,bn=R,mn=Mr("iterator"),En=!1;[].keys&&("next"in(an=[].keys())?(on=vn(vn(an)))!==Object.prototype&&(nn=on):En=!0),(null==nn||yn((function(){var e={};return nn[mn].call(e)!==e})))&&(nn={}),bn(nn,mn)||gn(nn,mn,(function(){return this}));var wn={IteratorPrototype:nn,BUGGY_SAFARI_ITERATORS:En},Sn=G.f,An=R,Tn=Mr("toStringTag"),kn=function(e,t,r){e&&!An(e=r?e:e.prototype,Tn)&&Sn(e,Tn,{configurable:!0,value:t})},xn=wn.IteratorPrototype,_n=Zr,In=p,Rn=kn,On=cn,Mn=function(){return this},Ln=S,Cn=z,Pn=function(e){if(!Ln(e)&&null!==e)throw TypeError("Can't set "+String(e)+" as a prototype");return e},jn=Object.setPrototypeOf||("__proto__"in{}?function(){var e,t=!1,r={};try{(e=Object.getOwnPropertyDescriptor(Object.prototype,"__proto__").set).call(r,[]),t=r instanceof Array}catch(n){}return function(r,n){return Cn(r),Pn(n),t?e.call(r,n):r.__proto__=n,r}}():void 0),Nn=Ht,Un=function(e,t,r){var n=t+" Iterator";return e.prototype=_n(xn,{next:In(1,r)}),Rn(e,n,!1),On[n]=Mn,e},Bn=dn,Dn=jn,Kn=kn,Yn=ee,Fn=Xe,Vn=cn,Gn=wn.IteratorPrototype,Wn=wn.BUGGY_SAFARI_ITERATORS,zn=Mr("iterator"),$n="keys",qn="values",Hn="entries",Xn=function(){return this},Jn=function(e,t,r,n,o,i,a){Un(r,t,n);var c,u,f,s=function(e){if(e===o&&y)return y;if(!Wn&&e in h)return h[e];switch(e){case $n:case qn:case Hn:return function(){return new r(this,e)}}return function(){return new r(this)}},l=t+" Iterator",p=!1,h=e.prototype,d=h[zn]||h["@@iterator"]||o&&h[o],y=!Wn&&d||s(o),v="Array"==t&&h.entries||d;if(v&&(c=Bn(v.call(new e)),Gn!==Object.prototype&&c.next&&(Bn(c)!==Gn&&(Dn?Dn(c,Gn):"function"!=typeof c[zn]&&Yn(c,zn,Xn)),Kn(c,l,!0))),o==qn&&d&&d.name!==qn&&(p=!0,y=function(){return d.call(this)}),h[zn]!==y&&Yn(h,zn,y),Vn[t]=y,o)if(u={values:s(qn),keys:i?y:s($n),entries:s(Hn)},a)for(f in u)(Wn||p||!(f in h))&&Fn(h,f,u[f]);else Nn({target:t,proto:!0,forced:Wn||p},u);return u},Zn=w,Qn=function(e){rn[tn][e]=!0},eo=cn,to=Ye,ro=Jn,no="Array Iterator",oo=to.set,io=to.getterFor(no),ao=ro(Array,"Array",(function(e,t){oo(this,{type:no,target:Zn(e),index:0,kind:t})}),(function(){var e=io(this),t=e.target,r=e.kind,n=e.index++;return!t||n>=t.length?(e.target=void 0,{value:void 0,done:!0}):"keys"==r?{value:n,done:!1}:"values"==r?{value:t[n],done:!1}:{value:[n,t[n]],done:!1}}),"values");eo.Arguments=eo.Array,Qn("keys"),Qn("values"),Qn("entries");var co={exports:{}},uo=!a((function(){return Object.isExtensible(Object.preventExtensions({}))})),fo=xe,so=S,lo=R,po=G.f,ho=uo,yo=Se("meta"),vo=0,go=Object.isExtensible||function(){return!0},bo=function(e){po(e,yo,{value:{objectID:"O"+ ++vo,weakData:{}}})},mo=co.exports={REQUIRED:!1,fastKey:function(e,t){if(!so(e))return"symbol"==typeof e?e:("string"==typeof e?"S":"P")+e;if(!lo(e,yo)){if(!go(e))return"F";if(!t)return"E";bo(e)}return e[yo].objectID},getWeakData:function(e,t){if(!lo(e,yo)){if(!go(e))return!0;if(!t)return!1;bo(e)}return e[yo].weakData},onFreeze:function(e){return ho&&mo.REQUIRED&&go(e)&&!lo(e,yo)&&bo(e),e}};fo[yo]=!0;var Eo=co.exports,wo=cn,So=Mr("iterator"),Ao=Array.prototype,To=function(e){return void 0!==e&&(wo.Array===e||Ao[So]===e)},ko=function(e){if("function"!=typeof e)throw TypeError(String(e)+" is not a function");return e},xo=ko,_o=function(e,t,r){if(xo(e),void 0===t)return e;switch(r){case 0:return function(){return e.call(t)};case 1:return function(r){return e.call(t,r)};case 2:return function(r,n){return e.call(t,r,n)};case 3:return function(r,n,o){return e.call(t,r,n,o)}}return function(){return e.apply(t,arguments)}},Io={};Io[Mr("toStringTag")]="z";var Ro="[object z]"===String(Io),Oo=Ro,Mo=d,Lo=Mr("toStringTag"),Co="Arguments"==Mo(function(){return arguments}()),Po=Oo?Mo:function(e){var t,r,n;return void 0===e?"Undefined":null===e?"Null":"string"==typeof(r=function(e,t){try{return e[t]}catch(r){}}(t=Object(e),Lo))?r:Co?Mo(t):"Object"==(n=Mo(t))&&"function"==typeof t.callee?"Arguments":n},jo=Po,No=cn,Uo=Mr("iterator"),Bo=function(e){if(null!=e)return e[Uo]||e["@@iterator"]||No[jo(e)]},Do=z,Ko=z,Yo=To,Fo=ct,Vo=_o,Go=Bo,Wo=function(e){var t=e.return;if(void 0!==t)return Do(t.call(e)).value},zo=function(e,t){this.stopped=e,this.result=t},$o=function(e,t,r){var n,o,i,a,c,u,f,s=r&&r.that,l=!(!r||!r.AS_ENTRIES),p=!(!r||!r.IS_ITERATOR),h=!(!r||!r.INTERRUPTED),d=Vo(t,s,1+l+h),y=function(e){return n&&Wo(n),new zo(!0,e)},v=function(e){return l?(Ko(e),h?d(e[0],e[1],y):d(e[0],e[1])):h?d(e,y):d(e)};if(p)n=e;else{if("function"!=typeof(o=Go(e)))throw TypeError("Target is not iterable");if(Yo(o)){for(i=0,a=Fo(e.length);a>i;i++)if((c=v(e[i]))&&c instanceof zo)return c;return new zo(!1)}n=o.call(e)}for(u=n.next;!(f=u.call(n)).done;){try{c=v(f.value)}catch(g){throw Wo(n),g}if("object"==typeof c&&c&&c instanceof zo)return c}return new zo(!1)},qo=function(e,t,r){if(!(e instanceof t))throw TypeError("Incorrect "+(r?r+" ":"")+"invocation");return e},Ho=Mr("iterator"),Xo=!1;try{var Jo=0,Zo={next:function(){return{done:!!Jo++}},return:function(){Xo=!0}};Zo[Ho]=function(){return this},Array.from(Zo,(function(){throw 2}))}catch(Sb){}var Qo=function(e,t){if(!t&&!Xo)return!1;var r=!1;try{var n={};n[Ho]=function(){return{next:function(){return{done:r=!0}}}},e(n)}catch(Sb){}return r},ei=S,ti=jn,ri=function(e,t,r){var n,o;return ti&&"function"==typeof(n=t.constructor)&&n!==r&&ei(o=n.prototype)&&o!==r.prototype&&ti(e,o),e},ni=Ht,oi=o,ii=Yt,ai=Xe,ci=Eo,ui=$o,fi=qo,si=S,li=a,pi=Qo,hi=kn,di=ri,yi=Xe,vi=function(e,t,r){for(var n in t)yi(e,n,t[n],r);return e},gi=et,bi=G,mi=c,Ei=Mr("species"),wi=function(e){var t=gi(e),r=bi.f;mi&&t&&!t[Ei]&&r(t,Ei,{configurable:!0,get:function(){return this}})},Si=G.f,Ai=Zr,Ti=vi,ki=_o,xi=qo,_i=$o,Ii=Jn,Ri=wi,Oi=c,Mi=Eo.fastKey,Li=Ye.set,Ci=Ye.getterFor,Pi={getConstructor:function(e,t,r,n){var o=e((function(e,i){xi(e,o,t),Li(e,{type:t,index:Ai(null),first:void 0,last:void 0,size:0}),Oi||(e.size=0),null!=i&&_i(i,e[n],{that:e,AS_ENTRIES:r})})),i=Ci(t),a=function(e,t,r){var n,o,a=i(e),u=c(e,t);return u?u.value=r:(a.last=u={index:o=Mi(t,!0),key:t,value:r,previous:n=a.last,next:void 0,removed:!1},a.first||(a.first=u),n&&(n.next=u),Oi?a.size++:e.size++,"F"!==o&&(a.index[o]=u)),e},c=function(e,t){var r,n=i(e),o=Mi(t);if("F"!==o)return n.index[o];for(r=n.first;r;r=r.next)if(r.key==t)return r};return Ti(o.prototype,{clear:function(){for(var e=i(this),t=e.index,r=e.first;r;)r.removed=!0,r.previous&&(r.previous=r.previous.next=void 0),delete t[r.index],r=r.next;e.first=e.last=void 0,Oi?e.size=0:this.size=0},delete:function(e){var t=this,r=i(t),n=c(t,e);if(n){var o=n.next,a=n.previous;delete r.index[n.index],n.removed=!0,a&&(a.next=o),o&&(o.previous=a),r.first==n&&(r.first=o),r.last==n&&(r.last=a),Oi?r.size--:t.size--}return!!n},forEach:function(e){for(var t,r=i(this),n=ki(e,arguments.length>1?arguments[1]:void 0,3);t=t?t.next:r.first;)for(n(t.value,t.key,this);t&&t.removed;)t=t.previous},has:function(e){return!!c(this,e)}}),Ti(o.prototype,r?{get:function(e){var t=c(this,e);return t&&t.value},set:function(e,t){return a(this,0===e?0:e,t)}}:{add:function(e){return a(this,e=0===e?0:e,e)}}),Oi&&Si(o.prototype,"size",{get:function(){return i(this).size}}),o},setStrong:function(e,t,r){var n=t+" Iterator",o=Ci(t),i=Ci(n);Ii(e,t,(function(e,t){Li(this,{type:n,target:e,state:o(e),kind:t,last:void 0})}),(function(){for(var e=i(this),t=e.kind,r=e.last;r&&r.removed;)r=r.previous;return e.target&&(e.last=r=r?r.next:e.state.first)?"keys"==t?{value:r.key,done:!1}:"values"==t?{value:r.value,done:!1}:{value:[r.key,r.value],done:!1}:(e.target=void 0,{value:void 0,done:!0})}),r?"entries":"values",!r,!0),Ri(t)}};(function(e,t,r){var n=-1!==e.indexOf("Map"),o=-1!==e.indexOf("Weak"),i=n?"set":"add",a=oi[e],c=a&&a.prototype,u=a,f={},s=function(e){var t=c[e];ai(c,e,"add"==e?function(e){return t.call(this,0===e?0:e),this}:"delete"==e?function(e){return!(o&&!si(e))&&t.call(this,0===e?0:e)}:"get"==e?function(e){return o&&!si(e)?void 0:t.call(this,0===e?0:e)}:"has"==e?function(e){return!(o&&!si(e))&&t.call(this,0===e?0:e)}:function(e,r){return t.call(this,0===e?0:e,r),this})};if(ii(e,"function"!=typeof a||!(o||c.forEach&&!li((function(){(new a).entries().next()})))))u=r.getConstructor(t,e,n,i),ci.REQUIRED=!0;else if(ii(e,!0)){var l=new u,p=l[i](o?{}:-0,1)!=l,h=li((function(){l.has(1)})),d=pi((function(e){new a(e)})),y=!o&&li((function(){for(var e=new a,t=5;t--;)e[i](t,t);return!e.has(-0)}));d||((u=t((function(t,r){fi(t,u,e);var o=di(new a,t,u);return null!=r&&ui(r,o[i],{that:o,AS_ENTRIES:n}),o}))).prototype=c,c.constructor=u),(h||y)&&(s("delete"),s("has"),n&&s("get")),(y||p)&&s(i),o&&c.clear&&delete c.clear}f[e]=u,ni({global:!0,forced:u!=a},f),hi(u,e),o||r.setStrong(u,e,n)})("Map",(function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}}),Pi);var ji=Po,Ni=Ro?{}.toString:function(){return"[object "+ji(this)+"]"};Ro||Xe(Object.prototype,"toString",Ni,{unsafe:!0});var Ui=ot,Bi=b,Di=function(e){return function(t,r){var n,o,i=String(Bi(t)),a=Ui(r),c=i.length;return a<0||a>=c?e?"":void 0:(n=i.charCodeAt(a))<55296||n>56319||a+1===c||(o=i.charCodeAt(a+1))<56320||o>57343?e?i.charAt(a):n:e?i.slice(a,a+2):o-56320+(n-55296<<10)+65536}},Ki={codeAt:Di(!1),charAt:Di(!0)},Yi=Ki.charAt,Fi=Ye,Vi=Jn,Gi="String Iterator",Wi=Fi.set,zi=Fi.getterFor(Gi);Vi(String,"String",(function(e){Wi(this,{type:Gi,string:String(e),index:0})}),(function(){var e,t=zi(this),r=t.string,n=t.index;return n>=r.length?{value:void 0,done:!0}:(e=Yi(r,n),t.index+=e.length,{value:e,done:!1})}));var $i=z,qi=ko,Hi=function(){for(var e,t=$i(this),r=qi(t.delete),n=!0,o=0,i=arguments.length;o<i;o++)e=r.call(t,arguments[o]),n=n&&e;return!!n};Ht({target:"Map",proto:!0,real:!0,forced:false},{deleteAll:function(){return Hi.apply(this,arguments)}});var Xi=function(e){return Map.prototype.entries.call(e)},Ji=z,Zi=_o,Qi=Xi,ea=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{every:function(e){var t=Ji(this),r=Qi(t),n=Zi(e,arguments.length>1?arguments[1]:void 0,3);return!ea(r,(function(e,r,o){if(!n(r,e,t))return o()}),{AS_ENTRIES:!0,IS_ITERATOR:!0,INTERRUPTED:!0}).stopped}});var ta=z,ra=ko,na=Mr("species"),oa=function(e,t){var r,n=ta(e).constructor;return void 0===n||null==(r=ta(n)[na])?t:ra(r)},ia=et,aa=z,ca=ko,ua=_o,fa=oa,sa=Xi,la=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{filter:function(e){var t=aa(this),r=sa(t),n=ua(e,arguments.length>1?arguments[1]:void 0,3),o=new(fa(t,ia("Map"))),i=ca(o.set);return la(r,(function(e,r){n(r,e,t)&&i.call(o,e,r)}),{AS_ENTRIES:!0,IS_ITERATOR:!0}),o}});var pa=z,ha=_o,da=Xi,ya=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{find:function(e){var t=pa(this),r=da(t),n=ha(e,arguments.length>1?arguments[1]:void 0,3);return ya(r,(function(e,r,o){if(n(r,e,t))return o(r)}),{AS_ENTRIES:!0,IS_ITERATOR:!0,INTERRUPTED:!0}).result}});var va=z,ga=_o,ba=Xi,ma=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{findKey:function(e){var t=va(this),r=ba(t),n=ga(e,arguments.length>1?arguments[1]:void 0,3);return ma(r,(function(e,r,o){if(n(r,e,t))return o(e)}),{AS_ENTRIES:!0,IS_ITERATOR:!0,INTERRUPTED:!0}).result}});var Ea=z,wa=Xi,Sa=function(e,t){return e===t||e!=e&&t!=t},Aa=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{includes:function(e){return Aa(wa(Ea(this)),(function(t,r,n){if(Sa(r,e))return n()}),{AS_ENTRIES:!0,IS_ITERATOR:!0,INTERRUPTED:!0}).stopped}});var Ta=z,ka=Xi,xa=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{keyOf:function(e){return xa(ka(Ta(this)),(function(t,r,n){if(r===e)return n(t)}),{AS_ENTRIES:!0,IS_ITERATOR:!0,INTERRUPTED:!0}).result}});var _a=et,Ia=z,Ra=ko,Oa=_o,Ma=oa,La=Xi,Ca=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{mapKeys:function(e){var t=Ia(this),r=La(t),n=Oa(e,arguments.length>1?arguments[1]:void 0,3),o=new(Ma(t,_a("Map"))),i=Ra(o.set);return Ca(r,(function(e,r){i.call(o,n(r,e,t),r)}),{AS_ENTRIES:!0,IS_ITERATOR:!0}),o}});var Pa=et,ja=z,Na=ko,Ua=_o,Ba=oa,Da=Xi,Ka=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{mapValues:function(e){var t=ja(this),r=Da(t),n=Ua(e,arguments.length>1?arguments[1]:void 0,3),o=new(Ba(t,Pa("Map"))),i=Na(o.set);return Ka(r,(function(e,r){i.call(o,e,n(r,e,t))}),{AS_ENTRIES:!0,IS_ITERATOR:!0}),o}});var Ya=z,Fa=ko,Va=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{merge:function(e){for(var t=Ya(this),r=Fa(t.set),n=0;n<arguments.length;)Va(arguments[n++],r,{that:t,AS_ENTRIES:!0});return t}});var Ga=z,Wa=ko,za=Xi,$a=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{reduce:function(e){var t=Ga(this),r=za(t),n=arguments.length<2,o=n?void 0:arguments[1];if(Wa(e),$a(r,(function(r,i){n?(n=!1,o=i):o=e(o,i,r,t)}),{AS_ENTRIES:!0,IS_ITERATOR:!0}),n)throw TypeError("Reduce of empty map with no initial value");return o}});var qa=z,Ha=_o,Xa=Xi,Ja=$o;Ht({target:"Map",proto:!0,real:!0,forced:false},{some:function(e){var t=qa(this),r=Xa(t),n=Ha(e,arguments.length>1?arguments[1]:void 0,3);return Ja(r,(function(e,r,o){if(n(r,e,t))return o()}),{AS_ENTRIES:!0,IS_ITERATOR:!0,INTERRUPTED:!0}).stopped}});var Za=z,Qa=ko;Ht({target:"Map",proto:!0,real:!0,forced:false},{update:function(e,t){var r=Za(this),n=arguments.length;Qa(t);var o=r.has(e);if(!o&&n<3)throw TypeError("Updating absent value");var i=o?r.get(e):Qa(n>2?arguments[2]:void 0)(e,r);return r.set(e,t(i,e,r)),r}});var ec={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0},tc=o,rc=ec,nc=ao,oc=ee,ic=Mr,ac=ic("iterator"),cc=ic("toStringTag"),uc=nc.values;for(var fc in rc){var sc=tc[fc],lc=sc&&sc.prototype;if(lc){if(lc[ac]!==uc)try{oc(lc,ac,uc)}catch(Sb){lc[ac]=uc}if(lc[cc]||oc(lc,cc,fc),rc[fc])for(var pc in nc)if(lc[pc]!==nc[pc])try{oc(lc,pc,nc[pc])}catch(Sb){lc[pc]=nc[pc]}}}var hc=d,dc=Array.isArray||function(e){return"Array"==hc(e)},yc=S,vc=dc,gc=Mr("species"),bc=function(e,t){var r;return vc(e)&&("function"!=typeof(r=e.constructor)||r!==Array&&!vc(r.prototype)?yc(r)&&null===(r=r[gc])&&(r=void 0):r=void 0),new(void 0===r?Array:r)(0===t?0:t)},mc=_o,Ec=g,wc=x,Sc=ct,Ac=bc,Tc=[].push,kc=function(e){var t=1==e,r=2==e,n=3==e,o=4==e,i=6==e,a=7==e,c=5==e||i;return function(u,f,s,l){for(var p,h,d=wc(u),y=Ec(d),v=mc(f,s,3),g=Sc(y.length),b=0,m=l||Ac,E=t?m(u,g):r||a?m(u,0):void 0;g>b;b++)if((c||b in y)&&(h=v(p=y[b],b,d),e))if(t)E[b]=h;else if(h)switch(e){case 3:return!0;case 5:return p;case 6:return b;case 2:Tc.call(E,p)}else switch(e){case 4:return!1;case 7:Tc.call(E,p)}return i?-1:n||o?o:E}},xc={forEach:kc(0),map:kc(1),filter:kc(2),some:kc(3),every:kc(4),find:kc(5),findIndex:kc(6),filterOut:kc(7)},_c=a,Ic=br,Rc=Mr("species"),Oc=function(e){return Ic>=51||!_c((function(){var t=[];return(t.constructor={})[Rc]=function(){return{foo:1}},1!==t[e](Boolean).foo}))},Mc=xc.map;Ht({target:"Array",proto:!0,forced:!Oc("map")},{map:function(e){return Mc(this,e,arguments.length>1?arguments[1]:void 0)}});var Lc=x,Cc=Pr;Ht({target:"Object",stat:!0,forced:a((function(){Cc(1)}))},{keys:function(e){return Cc(Lc(e))}});var Pc=T,jc=G,Nc=p,Uc=function(e,t,r){var n=Pc(t);n in e?jc.f(e,n,Nc(0,r)):e[n]=r},Bc=Ht,Dc=a,Kc=dc,Yc=S,Fc=x,Vc=ct,Gc=Uc,Wc=bc,zc=Oc,$c=br,qc=Mr("isConcatSpreadable"),Hc=9007199254740991,Xc="Maximum allowed index exceeded",Jc=$c>=51||!Dc((function(){var e=[];return e[qc]=!1,e.concat()[0]!==e})),Zc=zc("concat"),Qc=function(e){if(!Yc(e))return!1;var t=e[qc];return void 0!==t?!!t:Kc(e)};Bc({target:"Array",proto:!0,forced:!Jc||!Zc},{concat:function(e){var t,r,n,o,i,a=Fc(this),c=Wc(a,0),u=0;for(t=-1,n=arguments.length;t<n;t++)if(Qc(i=-1===t?a:arguments[t])){if(u+(o=Vc(i.length))>Hc)throw TypeError(Xc);for(r=0;r<o;r++,u++)r in i&&Gc(c,u,i[r])}else{if(u>=Hc)throw TypeError(Xc);Gc(c,u++,i)}return c.length=u,c}});var eu,tu,ru,nu=o.Promise,ou=/(?:iphone|ipod|ipad).*applewebkit/i.test(pr),iu="process"==d(o.process),au=o,cu=a,uu=_o,fu=Dr,su=C,lu=ou,pu=iu,hu=au.location,du=au.setImmediate,yu=au.clearImmediate,vu=au.process,gu=au.MessageChannel,bu=au.Dispatch,mu=0,Eu={},wu="onreadystatechange",Su=function(e){if(Eu.hasOwnProperty(e)){var t=Eu[e];delete Eu[e],t()}},Au=function(e){return function(){Su(e)}},Tu=function(e){Su(e.data)},ku=function(e){au.postMessage(e+"",hu.protocol+"//"+hu.host)};du&&yu||(du=function(e){for(var t=[],r=1;arguments.length>r;)t.push(arguments[r++]);return Eu[++mu]=function(){("function"==typeof e?e:(function(){throw new Error("dynamic code evaluation is not supported")})()).apply(void 0,t)},eu(mu),mu},yu=function(e){delete Eu[e]},pu?eu=function(e){vu.nextTick(Au(e))}:bu&&bu.now?eu=function(e){bu.now(Au(e))}:gu&&!lu?(ru=(tu=new gu).port2,tu.port1.onmessage=Tu,eu=uu(ru.postMessage,ru,1)):au.addEventListener&&"function"==typeof postMessage&&!au.importScripts&&hu&&"file:"!==hu.protocol&&!cu(ku)?(eu=ku,au.addEventListener("message",Tu,!1)):eu=wu in su("script")?function(e){fu.appendChild(su("script"))[wu]=function(){fu.removeChild(this),Su(e)}}:function(e){setTimeout(Au(e),0)});var xu,_u,Iu,Ru,Ou,Mu,Lu,Cu,Pu={set:du,clear:yu},ju=/web0s(?!.*chrome)/i.test(pr),Nu=o,Uu=i.f,Bu=Pu.set,Du=ou,Ku=ju,Yu=iu,Fu=Nu.MutationObserver||Nu.WebKitMutationObserver,Vu=Nu.document,Gu=Nu.process,Wu=Nu.Promise,zu=Uu(Nu,"queueMicrotask"),$u=zu&&zu.value;$u||(xu=function(){var e,t;for(Yu&&(e=Gu.domain)&&e.exit();_u;){t=_u.fn,_u=_u.next;try{t()}catch(Sb){throw _u?Ru():Iu=void 0,Sb}}Iu=void 0,e&&e.enter()},Du||Yu||Ku||!Fu||!Vu?Wu&&Wu.resolve?((Lu=Wu.resolve(void 0)).constructor=Wu,Cu=Lu.then,Ru=function(){Cu.call(Lu,xu)}):Ru=Yu?function(){Gu.nextTick(xu)}:function(){Bu.call(Nu,xu)}:(Ou=!0,Mu=Vu.createTextNode(""),new Fu(xu).observe(Mu,{characterData:!0}),Ru=function(){Mu.data=Ou=!Ou}));var qu=$u||function(e){var t={fn:e,next:void 0};Iu&&(Iu.next=t),_u||(_u=t,Ru()),Iu=t},Hu={},Xu=ko,Ju=function(e){var t,r;this.promise=new e((function(e,n){if(void 0!==t||void 0!==r)throw TypeError("Bad Promise constructor");t=e,r=n})),this.resolve=Xu(t),this.reject=Xu(r)};Hu.f=function(e){return new Ju(e)};var Zu,Qu,ef,tf,rf=z,nf=S,of=Hu,af=o,cf="object"==typeof window,uf=Ht,ff=o,sf=et,lf=nu,pf=Xe,hf=vi,df=jn,yf=kn,vf=wi,gf=S,bf=ko,mf=qo,Ef=se,wf=$o,Sf=Qo,Af=oa,Tf=Pu.set,kf=qu,xf=function(e,t){if(rf(e),nf(t)&&t.constructor===e)return t;var r=of.f(e);return(0,r.resolve)(t),r.promise},_f=function(e,t){var r=af.console;r&&r.error&&(1===arguments.length?r.error(e):r.error(e,t))},If=Hu,Rf=function(e){try{return{error:!1,value:e()}}catch(Sb){return{error:!0,value:Sb}}},Of=Ye,Mf=Yt,Lf=cf,Cf=iu,Pf=br,jf=Mr("species"),Nf="Promise",Uf=Of.get,Bf=Of.set,Df=Of.getterFor(Nf),Kf=lf&&lf.prototype,Yf=lf,Ff=Kf,Vf=ff.TypeError,Gf=ff.document,Wf=ff.process,zf=If.f,$f=zf,qf=!!(Gf&&Gf.createEvent&&ff.dispatchEvent),Hf="function"==typeof PromiseRejectionEvent,Xf="unhandledrejection",Jf=!1,Zf=Mf(Nf,(function(){var e=Ef(Yf)!==String(Yf);if(!e&&66===Pf)return!0;if(Pf>=51&&/native code/.test(Yf))return!1;var t=new Yf((function(e){e(1)})),r=function(e){e((function(){}),(function(){}))};return(t.constructor={})[jf]=r,!(Jf=t.then((function(){}))instanceof r)||!e&&Lf&&!Hf})),Qf=Zf||!Sf((function(e){Yf.all(e).catch((function(){}))})),es=function(e){var t;return!(!gf(e)||"function"!=typeof(t=e.then))&&t},ts=function(e,t){if(!e.notified){e.notified=!0;var r=e.reactions;kf((function(){for(var n=e.value,o=1==e.state,i=0;r.length>i;){var a,c,u,f=r[i++],s=o?f.ok:f.fail,l=f.resolve,p=f.reject,h=f.domain;try{s?(o||(2===e.rejection&&is(e),e.rejection=1),!0===s?a=n:(h&&h.enter(),a=s(n),h&&(h.exit(),u=!0)),a===f.promise?p(Vf("Promise-chain cycle")):(c=es(a))?c.call(a,l,p):l(a)):p(n)}catch(Sb){h&&!u&&h.exit(),p(Sb)}}e.reactions=[],e.notified=!1,t&&!e.rejection&&ns(e)}))}},rs=function(e,t,r){var n,o;qf?((n=Gf.createEvent("Event")).promise=t,n.reason=r,n.initEvent(e,!1,!0),ff.dispatchEvent(n)):n={promise:t,reason:r},!Hf&&(o=ff["on"+e])?o(n):e===Xf&&_f("Unhandled promise rejection",r)},ns=function(e){Tf.call(ff,(function(){var t,r=e.facade,n=e.value;if(os(e)&&(t=Rf((function(){Cf?Wf.emit("unhandledRejection",n,r):rs(Xf,r,n)})),e.rejection=Cf||os(e)?2:1,t.error))throw t.value}))},os=function(e){return 1!==e.rejection&&!e.parent},is=function(e){Tf.call(ff,(function(){var t=e.facade;Cf?Wf.emit("rejectionHandled",t):rs("rejectionhandled",t,e.value)}))},as=function(e,t,r){return function(n){e(t,n,r)}},cs=function(e,t,r){e.done||(e.done=!0,r&&(e=r),e.value=t,e.state=2,ts(e,!0))},us=function(e,t,r){if(!e.done){e.done=!0,r&&(e=r);try{if(e.facade===t)throw Vf("Promise can't be resolved itself");var n=es(t);n?kf((function(){var r={done:!1};try{n.call(t,as(us,r,e),as(cs,r,e))}catch(Sb){cs(r,Sb,e)}})):(e.value=t,e.state=1,ts(e,!1))}catch(Sb){cs({done:!1},Sb,e)}}};if(Zf&&(Ff=(Yf=function(e){mf(this,Yf,Nf),bf(e),Zu.call(this);var t=Uf(this);try{e(as(us,t),as(cs,t))}catch(Sb){cs(t,Sb)}}).prototype,(Zu=function(e){Bf(this,{type:Nf,done:!1,notified:!1,parent:!1,reactions:[],rejection:!1,state:0,value:void 0})}).prototype=hf(Ff,{then:function(e,t){var r=Df(this),n=zf(Af(this,Yf));return n.ok="function"!=typeof e||e,n.fail="function"==typeof t&&t,n.domain=Cf?Wf.domain:void 0,r.parent=!0,r.reactions.push(n),0!=r.state&&ts(r,!1),n.promise},catch:function(e){return this.then(void 0,e)}}),Qu=function(){var e=new Zu,t=Uf(e);this.promise=e,this.resolve=as(us,t),this.reject=as(cs,t)},If.f=zf=function(e){return e===Yf||e===ef?new Qu(e):$f(e)},"function"==typeof lf&&Kf!==Object.prototype)){tf=Kf.then,Jf||(pf(Kf,"then",(function(e,t){var r=this;return new Yf((function(e,t){tf.call(r,e,t)})).then(e,t)}),{unsafe:!0}),pf(Kf,"catch",Ff.catch,{unsafe:!0}));try{delete Kf.constructor}catch(Sb){}df&&df(Kf,Ff)}uf({global:!0,wrap:!0,forced:Zf},{Promise:Yf}),yf(Yf,Nf,!1),vf(Nf),ef=sf(Nf),uf({target:Nf,stat:!0,forced:Zf},{reject:function(e){var t=zf(this);return t.reject.call(void 0,e),t.promise}}),uf({target:Nf,stat:!0,forced:Zf},{resolve:function(e){return xf(this,e)}}),uf({target:Nf,stat:!0,forced:Qf},{all:function(e){var t=this,r=zf(t),n=r.resolve,o=r.reject,i=Rf((function(){var r=bf(t.resolve),i=[],a=0,c=1;wf(e,(function(e){var u=a++,f=!1;i.push(void 0),c++,r.call(t,e).then((function(e){f||(f=!0,i[u]=e,--c||n(i))}),o)})),--c||n(i)}));return i.error&&o(i.value),r.promise},race:function(e){var t=this,r=zf(t),n=r.reject,o=Rf((function(){var o=bf(t.resolve);wf(e,(function(e){o.call(t,e).then(r.resolve,n)}))}));return o.error&&n(o.value),r.promise}});var fs,ss="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof DataView,ls=ss,ps=c,hs=o,ds=S,ys=R,vs=Po,gs=ee,bs=Xe,ms=G.f,Es=dn,ws=jn,Ss=Mr,As=Se,Ts=hs.Int8Array,ks=Ts&&Ts.prototype,xs=hs.Uint8ClampedArray,_s=xs&&xs.prototype,Is=Ts&&Es(Ts),Rs=ks&&Es(ks),Os=Object.prototype,Ms=Os.isPrototypeOf,Ls=Ss("toStringTag"),Cs=As("TYPED_ARRAY_TAG"),Ps=ls&&!!ws&&"Opera"!==vs(hs.opera),js=!1,Ns={Int8Array:1,Uint8Array:1,Uint8ClampedArray:1,Int16Array:2,Uint16Array:2,Int32Array:4,Uint32Array:4,Float32Array:4,Float64Array:8},Us={BigInt64Array:8,BigUint64Array:8},Bs=function(e){if(!ds(e))return!1;var t=vs(e);return ys(Ns,t)||ys(Us,t)};for(fs in Ns)hs[fs]||(Ps=!1);if((!Ps||"function"!=typeof Is||Is===Function.prototype)&&(Is=function(){throw TypeError("Incorrect invocation")},Ps))for(fs in Ns)hs[fs]&&ws(hs[fs],Is);if((!Ps||!Rs||Rs===Os)&&(Rs=Is.prototype,Ps))for(fs in Ns)hs[fs]&&ws(hs[fs].prototype,Rs);if(Ps&&Es(_s)!==Rs&&ws(_s,Rs),ps&&!ys(Rs,Ls))for(fs in js=!0,ms(Rs,Ls,{get:function(){return ds(this)?this[Cs]:void 0}}),Ns)hs[fs]&&gs(hs[fs],Cs,fs);var Ds={NATIVE_ARRAY_BUFFER_VIEWS:Ps,TYPED_ARRAY_TAG:js&&Cs,aTypedArray:function(e){if(Bs(e))return e;throw TypeError("Target is not a typed array")},aTypedArrayConstructor:function(e){if(ws){if(Ms.call(Is,e))return e}else for(var t in Ns)if(ys(Ns,fs)){var r=hs[t];if(r&&(e===r||Ms.call(r,e)))return e}throw TypeError("Target is not a typed array constructor")},exportTypedArrayMethod:function(e,t,r){if(ps){if(r)for(var n in Ns){var o=hs[n];if(o&&ys(o.prototype,e))try{delete o.prototype[e]}catch(Sb){}}Rs[e]&&!r||bs(Rs,e,r?t:Ps&&ks[e]||t)}},exportTypedArrayStaticMethod:function(e,t,r){var n,o;if(ps){if(ws){if(r)for(n in Ns)if((o=hs[n])&&ys(o,e))try{delete o[e]}catch(Sb){}if(Is[e]&&!r)return;try{return bs(Is,e,r?t:Ps&&Is[e]||t)}catch(Sb){}}for(n in Ns)!(o=hs[n])||o[e]&&!r||bs(o,e,t)}},isView:function(e){if(!ds(e))return!1;var t=vs(e);return"DataView"===t||ys(Ns,t)||ys(Us,t)},isTypedArray:Bs,TypedArray:Is,TypedArrayPrototype:Rs},Ks=o,Ys=a,Fs=Qo,Vs=Ds.NATIVE_ARRAY_BUFFER_VIEWS,Gs=Ks.ArrayBuffer,Ws=Ks.Int8Array,zs=!Vs||!Ys((function(){Ws(1)}))||!Ys((function(){new Ws(-1)}))||!Fs((function(e){new Ws,new Ws(null),new Ws(1.5),new Ws(e)}),!0)||Ys((function(){return 1!==new Ws(new Gs(2),1,void 0).length})),$s=Ds.aTypedArrayConstructor;(0,Ds.exportTypedArrayStaticMethod)("of",(function(){for(var e=0,t=arguments.length,r=new($s(this))(t);t>e;)r[e]=arguments[e++];return r}),zs);var qs={exports:{}},Hs=ot,Xs=ct,Js=function(e){if(void 0===e)return 0;var t=Hs(e),r=Xs(t);if(t!==r)throw RangeError("Wrong length or index");return r},Zs=Math.abs,Qs=Math.pow,el=Math.floor,tl=Math.log,rl=Math.LN2,nl=x,ol=lt,il=ct,al=function(e){for(var t=nl(this),r=il(t.length),n=arguments.length,o=ol(n>1?arguments[1]:void 0,r),i=n>2?arguments[2]:void 0,a=void 0===i?r:ol(i,r);a>o;)t[o++]=e;return t},cl=o,ul=c,fl=ss,sl=ee,ll=vi,pl=a,hl=qo,dl=ot,yl=ct,vl=Js,gl={pack:function(e,t,r){var n,o,i,a=new Array(r),c=8*r-t-1,u=(1<<c)-1,f=u>>1,s=23===t?Qs(2,-24)-Qs(2,-77):0,l=e<0||0===e&&1/e<0?1:0,p=0;for((e=Zs(e))!=e||e===1/0?(o=e!=e?1:0,n=u):(n=el(tl(e)/rl),e*(i=Qs(2,-n))<1&&(n--,i*=2),(e+=n+f>=1?s/i:s*Qs(2,1-f))*i>=2&&(n++,i/=2),n+f>=u?(o=0,n=u):n+f>=1?(o=(e*i-1)*Qs(2,t),n+=f):(o=e*Qs(2,f-1)*Qs(2,t),n=0));t>=8;a[p++]=255&o,o/=256,t-=8);for(n=n<<t|o,c+=t;c>0;a[p++]=255&n,n/=256,c-=8);return a[--p]|=128*l,a},unpack:function(e,t){var r,n=e.length,o=8*n-t-1,i=(1<<o)-1,a=i>>1,c=o-7,u=n-1,f=e[u--],s=127&f;for(f>>=7;c>0;s=256*s+e[u],u--,c-=8);for(r=s&(1<<-c)-1,s>>=-c,c+=t;c>0;r=256*r+e[u],u--,c-=8);if(0===s)s=1-a;else{if(s===i)return r?NaN:f?-1/0:1/0;r+=Qs(2,t),s-=a}return(f?-1:1)*r*Qs(2,s-t)}},bl=dn,ml=jn,El=tt.f,wl=G.f,Sl=al,Al=kn,Tl=Ye.get,kl=Ye.set,xl="ArrayBuffer",_l="DataView",Il="prototype",Rl="Wrong index",Ol=cl[xl],Ml=Ol,Ll=cl[_l],Cl=Ll&&Ll[Il],Pl=Object.prototype,jl=cl.RangeError,Nl=gl.pack,Ul=gl.unpack,Bl=function(e){return[255&e]},Dl=function(e){return[255&e,e>>8&255]},Kl=function(e){return[255&e,e>>8&255,e>>16&255,e>>24&255]},Yl=function(e){return e[3]<<24|e[2]<<16|e[1]<<8|e[0]},Fl=function(e){return Nl(e,23,4)},Vl=function(e){return Nl(e,52,8)},Gl=function(e,t){wl(e[Il],t,{get:function(){return Tl(this)[t]}})},Wl=function(e,t,r,n){var o=vl(r),i=Tl(e);if(o+t>i.byteLength)throw jl(Rl);var a=Tl(i.buffer).bytes,c=o+i.byteOffset,u=a.slice(c,c+t);return n?u:u.reverse()},zl=function(e,t,r,n,o,i){var a=vl(r),c=Tl(e);if(a+t>c.byteLength)throw jl(Rl);for(var u=Tl(c.buffer).bytes,f=a+c.byteOffset,s=n(+o),l=0;l<t;l++)u[f+l]=s[i?l:t-l-1]};if(fl){if(!pl((function(){Ol(1)}))||!pl((function(){new Ol(-1)}))||pl((function(){return new Ol,new Ol(1.5),new Ol(NaN),Ol.name!=xl}))){for(var $l,ql=(Ml=function(e){return hl(this,Ml),new Ol(vl(e))})[Il]=Ol[Il],Hl=El(Ol),Xl=0;Hl.length>Xl;)($l=Hl[Xl++])in Ml||sl(Ml,$l,Ol[$l]);ql.constructor=Ml}ml&&bl(Cl)!==Pl&&ml(Cl,Pl);var Jl=new Ll(new Ml(2)),Zl=Cl.setInt8;Jl.setInt8(0,2147483648),Jl.setInt8(1,2147483649),!Jl.getInt8(0)&&Jl.getInt8(1)||ll(Cl,{setInt8:function(e,t){Zl.call(this,e,t<<24>>24)},setUint8:function(e,t){Zl.call(this,e,t<<24>>24)}},{unsafe:!0})}else Ml=function(e){hl(this,Ml,xl);var t=vl(e);kl(this,{bytes:Sl.call(new Array(t),0),byteLength:t}),ul||(this.byteLength=t)},Ll=function(e,t,r){hl(this,Ll,_l),hl(e,Ml,_l);var n=Tl(e).byteLength,o=dl(t);if(o<0||o>n)throw jl("Wrong offset");if(o+(r=void 0===r?n-o:yl(r))>n)throw jl("Wrong length");kl(this,{buffer:e,byteLength:r,byteOffset:o}),ul||(this.buffer=e,this.byteLength=r,this.byteOffset=o)},ul&&(Gl(Ml,"byteLength"),Gl(Ll,"buffer"),Gl(Ll,"byteLength"),Gl(Ll,"byteOffset")),ll(Ll[Il],{getInt8:function(e){return Wl(this,1,e)[0]<<24>>24},getUint8:function(e){return Wl(this,1,e)[0]},getInt16:function(e){var t=Wl(this,2,e,arguments.length>1?arguments[1]:void 0);return(t[1]<<8|t[0])<<16>>16},getUint16:function(e){var t=Wl(this,2,e,arguments.length>1?arguments[1]:void 0);return t[1]<<8|t[0]},getInt32:function(e){return Yl(Wl(this,4,e,arguments.length>1?arguments[1]:void 0))},getUint32:function(e){return Yl(Wl(this,4,e,arguments.length>1?arguments[1]:void 0))>>>0},getFloat32:function(e){return Ul(Wl(this,4,e,arguments.length>1?arguments[1]:void 0),23)},getFloat64:function(e){return Ul(Wl(this,8,e,arguments.length>1?arguments[1]:void 0),52)},setInt8:function(e,t){zl(this,1,e,Bl,t)},setUint8:function(e,t){zl(this,1,e,Bl,t)},setInt16:function(e,t){zl(this,2,e,Dl,t,arguments.length>2?arguments[2]:void 0)},setUint16:function(e,t){zl(this,2,e,Dl,t,arguments.length>2?arguments[2]:void 0)},setInt32:function(e,t){zl(this,4,e,Kl,t,arguments.length>2?arguments[2]:void 0)},setUint32:function(e,t){zl(this,4,e,Kl,t,arguments.length>2?arguments[2]:void 0)},setFloat32:function(e,t){zl(this,4,e,Fl,t,arguments.length>2?arguments[2]:void 0)},setFloat64:function(e,t){zl(this,8,e,Vl,t,arguments.length>2?arguments[2]:void 0)}});Al(Ml,xl),Al(Ll,_l);var Ql={ArrayBuffer:Ml,DataView:Ll},ep=ot,tp=function(e){var t=ep(e);if(t<0)throw RangeError("The argument can't be less than 0");return t},rp=function(e,t){var r=tp(e);if(r%t)throw RangeError("Wrong offset");return r},np=x,op=ct,ip=Bo,ap=To,cp=_o,up=Ds.aTypedArrayConstructor,fp=Ht,sp=o,lp=c,pp=zs,hp=Ds,dp=Ql,yp=qo,vp=p,gp=ee,bp=ct,mp=Js,Ep=rp,wp=T,Sp=R,Ap=Po,Tp=S,kp=Zr,xp=jn,_p=tt.f,Ip=function(e){var t,r,n,o,i,a,c=np(e),u=arguments.length,f=u>1?arguments[1]:void 0,s=void 0!==f,l=ip(c);if(null!=l&&!ap(l))for(a=(i=l.call(c)).next,c=[];!(o=a.call(i)).done;)c.push(o.value);for(s&&u>2&&(f=cp(f,arguments[2],2)),r=op(c.length),n=new(up(this))(r),t=0;r>t;t++)n[t]=s?f(c[t],t):c[t];return n},Rp=xc.forEach,Op=wi,Mp=G,Lp=i,Cp=ri,Pp=Ye.get,jp=Ye.set,Np=Mp.f,Up=Lp.f,Bp=Math.round,Dp=sp.RangeError,Kp=dp.ArrayBuffer,Yp=dp.DataView,Fp=hp.NATIVE_ARRAY_BUFFER_VIEWS,Vp=hp.TYPED_ARRAY_TAG,Gp=hp.TypedArray,Wp=hp.TypedArrayPrototype,zp=hp.aTypedArrayConstructor,$p=hp.isTypedArray,qp="BYTES_PER_ELEMENT",Hp="Wrong length",Xp=function(e,t){for(var r=0,n=t.length,o=new(zp(e))(n);n>r;)o[r]=t[r++];return o},Jp=function(e,t){Np(e,t,{get:function(){return Pp(this)[t]}})},Zp=function(e){var t;return e instanceof Kp||"ArrayBuffer"==(t=Ap(e))||"SharedArrayBuffer"==t},Qp=function(e,t){return $p(e)&&"symbol"!=typeof t&&t in e&&String(+t)==String(t)},eh=function(e,t){return Qp(e,t=wp(t,!0))?vp(2,e[t]):Up(e,t)},th=function(e,t,r){return!(Qp(e,t=wp(t,!0))&&Tp(r)&&Sp(r,"value"))||Sp(r,"get")||Sp(r,"set")||r.configurable||Sp(r,"writable")&&!r.writable||Sp(r,"enumerable")&&!r.enumerable?Np(e,t,r):(e[t]=r.value,e)};lp?(Fp||(Lp.f=eh,Mp.f=th,Jp(Wp,"buffer"),Jp(Wp,"byteOffset"),Jp(Wp,"byteLength"),Jp(Wp,"length")),fp({target:"Object",stat:!0,forced:!Fp},{getOwnPropertyDescriptor:eh,defineProperty:th}),qs.exports=function(e,t,r){var n=e.match(/\d+$/)[0]/8,o=e+(r?"Clamped":"")+"Array",i="get"+e,a="set"+e,c=sp[o],u=c,f=u&&u.prototype,s={},l=function(e,t){Np(e,t,{get:function(){return function(e,t){var r=Pp(e);return r.view[i](t*n+r.byteOffset,!0)}(this,t)},set:function(e){return function(e,t,o){var i=Pp(e);r&&(o=(o=Bp(o))<0?0:o>255?255:255&o),i.view[a](t*n+i.byteOffset,o,!0)}(this,t,e)},enumerable:!0})};Fp?pp&&(u=t((function(e,t,r,i){return yp(e,u,o),Cp(Tp(t)?Zp(t)?void 0!==i?new c(t,Ep(r,n),i):void 0!==r?new c(t,Ep(r,n)):new c(t):$p(t)?Xp(u,t):Ip.call(u,t):new c(mp(t)),e,u)})),xp&&xp(u,Gp),Rp(_p(c),(function(e){e in u||gp(u,e,c[e])})),u.prototype=f):(u=t((function(e,t,r,i){yp(e,u,o);var a,c,f,s=0,p=0;if(Tp(t)){if(!Zp(t))return $p(t)?Xp(u,t):Ip.call(u,t);a=t,p=Ep(r,n);var h=t.byteLength;if(void 0===i){if(h%n)throw Dp(Hp);if((c=h-p)<0)throw Dp(Hp)}else if((c=bp(i)*n)+p>h)throw Dp(Hp);f=c/n}else f=mp(t),a=new Kp(c=f*n);for(jp(e,{buffer:a,byteOffset:p,byteLength:c,length:f,view:new Yp(a)});s<f;)l(e,s++)})),xp&&xp(u,Gp),f=u.prototype=kp(Wp)),f.constructor!==u&&gp(f,"constructor",u),Vp&&gp(f,Vp,o),s[o]=u,fp({global:!0,forced:u!=c,sham:!Fp},s),qp in u||gp(u,qp,n),qp in f||gp(f,qp,n),Op(o)}):qs.exports=function(){};var rh=qs.exports;rh("Uint8",(function(e){return function(t,r,n){return e(this,t,r,n)}}));var nh=x,oh=lt,ih=ct,ah=Math.min,ch=[].copyWithin||function(e,t){var r=nh(this),n=ih(r.length),o=oh(e,n),i=oh(t,n),a=arguments.length>2?arguments[2]:void 0,c=ah((void 0===a?n:oh(a,n))-i,n-o),u=1;for(i<o&&o<i+c&&(u=-1,i+=c-1,o+=c-1);c-- >0;)i in r?r[o]=r[i]:delete r[o],o+=u,i+=u;return r},uh=ch,fh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("copyWithin",(function(e,t){return uh.call(fh(this),e,t,arguments.length>2?arguments[2]:void 0)}));var sh=xc.every,lh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("every",(function(e){return sh(lh(this),e,arguments.length>1?arguments[1]:void 0)}));var ph=al,hh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("fill",(function(e){return ph.apply(hh(this),arguments)}));var dh=Ds.aTypedArrayConstructor,yh=oa,vh=xc.filter,gh=function(e,t){for(var r=yh(e,e.constructor),n=0,o=t.length,i=new(dh(r))(o);o>n;)i[n]=t[n++];return i},bh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("filter",(function(e){var t=vh(bh(this),e,arguments.length>1?arguments[1]:void 0);return gh(this,t)}));var mh=xc.find,Eh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("find",(function(e){return mh(Eh(this),e,arguments.length>1?arguments[1]:void 0)}));var wh=xc.findIndex,Sh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("findIndex",(function(e){return wh(Sh(this),e,arguments.length>1?arguments[1]:void 0)}));var Ah=xc.forEach,Th=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("forEach",(function(e){Ah(Th(this),e,arguments.length>1?arguments[1]:void 0)}));var kh=vt.includes,xh=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("includes",(function(e){return kh(xh(this),e,arguments.length>1?arguments[1]:void 0)}));var _h=vt.indexOf,Ih=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("indexOf",(function(e){return _h(Ih(this),e,arguments.length>1?arguments[1]:void 0)}));var Rh=o,Oh=Ds,Mh=ao,Lh=Mr("iterator"),Ch=Rh.Uint8Array,Ph=Mh.values,jh=Mh.keys,Nh=Mh.entries,Uh=Oh.aTypedArray,Bh=Oh.exportTypedArrayMethod,Dh=Ch&&Ch.prototype[Lh],Kh=!!Dh&&("values"==Dh.name||null==Dh.name),Yh=function(){return Ph.call(Uh(this))};Bh("entries",(function(){return Nh.call(Uh(this))})),Bh("keys",(function(){return jh.call(Uh(this))})),Bh("values",Yh,!Kh),Bh(Lh,Yh,!Kh);var Fh=Ds.aTypedArray,Vh=[].join;(0,Ds.exportTypedArrayMethod)("join",(function(e){return Vh.apply(Fh(this),arguments)}));var Gh=a,Wh=function(e,t){var r=[][e];return!!r&&Gh((function(){r.call(null,t||function(){throw 1},1)}))},zh=w,$h=ot,qh=ct,Hh=Wh,Xh=Math.min,Jh=[].lastIndexOf,Zh=!!Jh&&1/[1].lastIndexOf(1,-0)<0,Qh=Hh("lastIndexOf"),ed=Zh||!Qh?function(e){if(Zh)return Jh.apply(this,arguments)||0;var t=zh(this),r=qh(t.length),n=r-1;for(arguments.length>1&&(n=Xh(n,$h(arguments[1]))),n<0&&(n=r+n);n>=0;n--)if(n in t&&t[n]===e)return n||0;return-1}:Jh,td=ed,rd=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("lastIndexOf",(function(e){return td.apply(rd(this),arguments)}));var nd=xc.map,od=oa,id=Ds.aTypedArray,ad=Ds.aTypedArrayConstructor;(0,Ds.exportTypedArrayMethod)("map",(function(e){return nd(id(this),e,arguments.length>1?arguments[1]:void 0,(function(e,t){return new(ad(od(e,e.constructor)))(t)}))}));var cd=ko,ud=x,fd=g,sd=ct,ld=function(e){return function(t,r,n,o){cd(r);var i=ud(t),a=fd(i),c=sd(i.length),u=e?c-1:0,f=e?-1:1;if(n<2)for(;;){if(u in a){o=a[u],u+=f;break}if(u+=f,e?u<0:c<=u)throw TypeError("Reduce of empty array with no initial value")}for(;e?u>=0:c>u;u+=f)u in a&&(o=r(o,a[u],u,i));return o}},pd={left:ld(!1),right:ld(!0)},hd=pd.left,dd=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("reduce",(function(e){return hd(dd(this),e,arguments.length,arguments.length>1?arguments[1]:void 0)}));var yd=pd.right,vd=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("reduceRight",(function(e){return yd(vd(this),e,arguments.length,arguments.length>1?arguments[1]:void 0)}));var gd=Ds.aTypedArray,bd=Ds.exportTypedArrayMethod,md=Math.floor;bd("reverse",(function(){for(var e,t=this,r=gd(t).length,n=md(r/2),o=0;o<n;)e=t[o],t[o++]=t[--r],t[r]=e;return t}));var Ed=ct,wd=rp,Sd=x,Ad=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("set",(function(e){Ad(this);var t=wd(arguments.length>1?arguments[1]:void 0,1),r=this.length,n=Sd(e),o=Ed(n.length),i=0;if(o+t>r)throw RangeError("Wrong length");for(;i<o;)this[t+i]=n[i++]}),a((function(){new Int8Array(1).set({})})));var Td=oa,kd=Ds.aTypedArray,xd=Ds.aTypedArrayConstructor,_d=[].slice;(0,Ds.exportTypedArrayMethod)("slice",(function(e,t){for(var r=_d.call(kd(this),e,t),n=Td(this,this.constructor),o=0,i=r.length,a=new(xd(n))(i);i>o;)a[o]=r[o++];return a}),a((function(){new Int8Array(1).slice()})));var Id=xc.some,Rd=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("some",(function(e){return Id(Rd(this),e,arguments.length>1?arguments[1]:void 0)}));var Od=Ds.aTypedArray,Md=[].sort;(0,Ds.exportTypedArrayMethod)("sort",(function(e){return Md.call(Od(this),e)}));var Ld=ct,Cd=lt,Pd=oa,jd=Ds.aTypedArray;(0,Ds.exportTypedArrayMethod)("subarray",(function(e,t){var r=jd(this),n=r.length,o=Cd(e,n);return new(Pd(r,r.constructor))(r.buffer,r.byteOffset+o*r.BYTES_PER_ELEMENT,Ld((void 0===t?n:Cd(t,n))-o))}));var Nd=Ds,Ud=a,Bd=o.Int8Array,Dd=Nd.aTypedArray,Kd=Nd.exportTypedArrayMethod,Yd=[].toLocaleString,Fd=[].slice,Vd=!!Bd&&Ud((function(){Yd.call(new Bd(1))}));Kd("toLocaleString",(function(){return Yd.apply(Vd?Fd.call(Dd(this)):Dd(this),arguments)}),Ud((function(){return[1,2].toLocaleString()!=new Bd([1,2]).toLocaleString()}))||!Ud((function(){Bd.prototype.toLocaleString.call([1,2])})));var Gd=Ds.exportTypedArrayMethod,Wd=a,zd=o.Uint8Array,$d=zd&&zd.prototype||{},qd=[].toString,Hd=[].join;Wd((function(){qd.call({})}))&&(qd=function(){return Hd.call(this)});var Xd=$d.toString!=qd;Gd("toString",qd,Xd);var Jd=function(){function e(){var t,r;er(this,e);var n=new Promise((function(e,n){t=e,r=n}));return n.resolve=function(e){t(e),n.state="fulfilled"},n.reject=function(e){r(e),n.state="rejected",n.isBreak="DESTROYED"===e},n.state="pending",n}return rr(e,[{key:"resolve",value:function(e){}},{key:"reject",value:function(e){}}]),e}(),Zd=Ht,Qd=w,ey=[].join,ty=g!=Object,ry=Wh("join",",");Zd({target:"Array",proto:!0,forced:ty||!ry},{join:function(e){return ey.call(Qd(this),void 0===e?",":e)}});var ny,oy=rr((function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=t.url,n=t.method,o=void 0===n?"GET":n,i=t.type,a=void 0===i?"arraybuffer":i,c=t.data,u=void 0===c?{}:c;return er(this,e),new Promise((function(e,t){var n=new window.XMLHttpRequest,i=o.toUpperCase(),c=[];if(Object.keys(u).map((function(e){c.push("k=".concat(u[e]))})),"GET"===i){var f="";f=r.indexOf("?")<0?"".concat(r,"?").concat(c.join("&")):(null==c?void 0:c.length)>0?"".concat(r,"&").concat(c.join("&")):r,n.open(i,f),a&&(n.responseType=a),n.send()}else{if("POST"!==i)throw new Error("xhr ".concat(i," is not supported"));n.open(i,r,!0),a&&(n.responseType=a),n.setRequestHeader("Content-Type","application/json"),n.send(JSON.stringify(u))}n.onload=function(){200===n.status||206===n.status?e(n):t(n)},n.onerror=function(){t(n)}}))})),iy=oy;!function(e,t,r){function n(e,t){var r=parseInt(e.slice(t,t+2),16);return r>>>7==0?[1,r]:r>>>6==2?(r=(63&r)<<8,[2,r+=parseInt(e.slice(t+2,t+4),16)]):(r=(63&r)<<16,[3,r+=parseInt(e.slice(t+2,t+6),16)])}var o,i=0,a=[],c=[];for(o=0;o<4;++o)i+=(3&parseInt(e.slice(8+2*o,10+2*o),16))<<2*o;var u=parseInt(e.slice(16,24),16),f=2*parseInt(e.slice(32,40),16);for(o=40;o<f+40;o+=2)a.push(parseInt(e.slice(o,o+2),16));var s=f+40,l=parseInt(e.slice(s,s+4),16);for(s+=4,o=0;o<l;++o){var p=n(e,s);s+=2*p[0];for(var h="",d=0;d<p[1];++d){var y=n(e,s);h+=String.fromCharCode(i^y[1]),s+=2*y[0]}c.push(h)}t.p=null,function e(t,r,n,o,i){var u,f,s,l,p,h=-1,d=[],y=null,v=[r];for(f=Math.min(r.length,n),s=0;s<f;++s)v.push(r[s]);v.p=o;for(var g=[];;)try{switch(a[t++]){case 64:d[++h]=null;break;case 52:u=a[t++],d[++h]=u<<24>>24;break;case 50:u=(a[t]<<8)+a[t+1],t+=2,d[++h]=u<<16>>16;break;case 31:u=((u=((u=a[t++])<<8)+a[t++])<<8)+a[t++],d[++h]=(u<<8)+a[t++];break;case 6:u=(a[t]<<8)+a[t+1],t+=2,d[++h]=c[u];break;case 13:d[++h]=void 0;break;case 72:d[++h]={};break;case 58:u=(a[t]<<8)+a[t+1],t+=2,f=c[u],s=d[h--],d[h][f]=s;break;case 21:for(f=a[t++],s=a[t++],l=v;f>0;--f)l=l.p;d[++h]=l[s];break;case 76:u=(a[t]<<8)+a[t+1],t+=2,f=c[u],d[h]=d[h][f];break;case 25:f=d[h--],d[h]=d[h][f];break;case 55:for(f=a[t++],s=a[t++],l=v;f>0;--f)l=l.p;l[s]=d[h--];break;case 18:f=d[h--],s=d[h--],l=d[h--],s[f]=l;break;case 61:for(f=a[t++],s=a[t++],l=v,l=v;f>0;--f)l=l.p;d[++h]=l,d[++h]=s;break;case 46:f=d[h--],d[h]+=f;break;case 41:f=d[h--],d[h]-=f;break;case 22:f=d[h--],d[h]%=f;break;case 68:f=d[h--],l=(s=d[h--])[f]++,d[++h]=l;break;case 59:f=d[h--],l=(s=d[h--])[f]--,d[++h]=l;break;case 11:f=d[h--],d[h]=d[h]===f;break;case 28:f=d[h--],d[h]=d[h]!==f;break;case 19:f=d[h--],d[h]=d[h]<f;break;case 17:f=d[h--],d[h]=d[h]<=f;break;case 32:f=d[h--],d[h]=d[h]>f;break;case 38:f=d[h--],d[h]=d[h]>=f;break;case 69:f=d[h--],d[h]=d[h]&f;break;case 63:f=d[h--],d[h]=d[h]^f;break;case 53:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,d[h]?--h:t+=u;break;case 1:f=d[h--],(s=d[h--])[f]=d[h];break;case 42:u=a[t++],f=d[h--],(s=function e(){var t=e._v;return(0,e._u)(t[0],arguments,t[1],t[2],this)})._v=[f,u,v],s._u=e,d[++h]=s;break;case 66:u=a[t++],f=d[h--],(l=[s=function e(){var t=e._v;return(0,e._u)(t[0],arguments,t[1],t[2],this)}]).p=v,s._v=[f,u,l],s._u=e,d[++h]=s;break;case 48:for(f=d[h--],s=null;l=g.pop();)if(2===l[0]||3===l[0]){s=l;break}if(s)t=s[2],s[0]=0,g.push(s);else{if(!y)return f;t=y[1],i=y[2],v=y[3],g=y[4],d[++h]=f,y=y[0]}break;case 45:h-=u=a[t++],s=d.slice(h+1,h+u+1),f=d[h--],l=d[h--],f._u===e?(f=f._v,y=[y,t,i,v,g],t=f[0],null==l&&(l=function(){return this}()),i=l,(v=[s].concat(s)).length=Math.min(f[1],u)+1,v.p=f[2],g=[]):(p=f.apply(l,s),d[++h]=p);break;case 70:for(u=a[t++],l=[void 0],p=u;p>0;--p)l[p]=d[h--];s=d[h--],p=new(f=Function.bind.apply(s,l)),d[++h]=p;break;case 65:t+=2+(u=(u=(a[t]<<8)+a[t+1])<<16>>16);break;case 49:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,(f=d[h--])||(t+=u);break;case 36:--h;break;case 2:f=d[h],d[++h]=f;break;default:throw new Error("ioe")}}catch(b){for(;(u=g.pop())&&!u[0];);if(!u){e:for(;y;){for(f=y[4];u=f.pop();)if(u[0])break e;y=y[0]}if(!y)throw b;t=y[1],i=y[2],v=y[3],g=y[4],y=y[0]}1===(f=u[0])?(t=u[2],u[0]=0,g.push(u),d[++h]=b):2===f?(t=u[2],u[0]=0,g.push(u)):(t=u[3],u[0]=2,g.push(u),d[++h]=b)}}(u,[],0,t,r)}("504B01017ebd341a000003611a34bc7c0000039f1500010600002635000715000106000111310018150001024c000234002d01060000024c000234002d012930150001060003263500071500010600041131001b150001024c000234002d01060003024c000234002d0129340a2e303200ff30150001340019024c00022d00150001340119024c00022d003f150001340219024c00022d003f060000024c000234002d012937000315000215000329340129370004150300150004460137000515030015000346013700061500033d0007012415000734002031004e1500011500021500032934022919024c00022d001500011500021500032934012919024c00022d003f1500011500021500072919024c00022d003f15000615000315000729123d00073b2441ffa934003d000701241500071500041331001915000115000734012e19150005150007123d0007442441ffdd481500053a00051500043a00061500063a00071500033a000830340037000234003d0002012415000134001c310017150001150001340129453d000101243d0002442441ffe015000230150001024c00022d00401502031500022d012e1500032e370004150301024c00091500043200ff452d013034553700033200fa370004340037000634003d000601241500061500021331007d15000634021634010b31002715000315000115000619024c00022d003f37000515000115000619024c00022d0037000341002415000415000115000619024c00022d003f37000515000115000619024c00022d0037000440150204150301024c00091500052d0115000634152d03150001150006123d0006442441ff7915000130401502021500012d013700021500024c000a370003150002370004401501021500041500032d023700051500054c00053700061500054c00063700071500054c0008370008401501051500061500072d02370006401501011500063400192d013700081500071500082934012937000915020015000934012e460137000a15020015000834012e460137000b06000b15000a15000912340015000b15000812340037000c34003d000c012415000c1500091331001915000615000c34012e1915000a15000c123d000c442441ffdd34003d000c012415000c1500081331001e1500061500071500082915000c2e1915000b15000c123d000c442441ffd815000a024c000c06000b2d01301f000002572a013701031f0000000042013700011f0000005f42023700021f0000015a42013700031f0000018a42033700041f000001b542023700050d30000d0180b60180bf0a80e580ee80e780f480c580e980e280e380c780f20180e70180fc0a80e580e980e880f080e380f480f280cd80e380ff0a80e580e980e880f080e380f480f280ca80e380e80d80e580e980e880f080e380f480f280cb80e380f280ee80e980e20980eb80e380f280ee80e980e280ca80e380e80c80e080f480e980eb80c580ee80e780f480c580e980e280e30680ea80e380e880e180f280ee000480ec80e980ef80e8",{0:Array,1:String,get 2(){return atob},get 3(){return ny},set 3(e){ny=e}},void 0);var ay=null;function cy(e,t,r){var n=new Jd;return new iy({type:"json",method:"POST",url:r,data:{drm_type:"22",license_request:[{vid:e,kids:[].concat(t)}]}}).then((function(r){var o=null==r?void 0:r.response;if("string"==typeof o&&(o=JSON.parse(o)),o){var i=o.play_licenses[e][t];n.resolve(i)}else console.error("getSecretKeyByKid end, vid,",e,"，kid",t,"response null"),n.reject()})).catch((function(){console.error("getSecretKeyByKid end, vid,",e,"，kid",t,"catch"),n.reject()})),n}function uy(){return function(e,t,r){function n(e,t){var r=parseInt(e.slice(t,t+2),16);return r>>>7==0?[1,r]:r>>>6==2?(r=(63&r)<<8,[2,r+=parseInt(e.slice(t+2,t+4),16)]):(r=(63&r)<<16,[3,r+=parseInt(e.slice(t+2,t+6),16)])}var o,i=0,a=[],c=[];for(o=0;o<4;++o)i+=(3&parseInt(e.slice(8+2*o,10+2*o),16))<<2*o;var u=parseInt(e.slice(16,24),16),f=2*parseInt(e.slice(32,40),16);for(o=40;o<f+40;o+=2)a.push(parseInt(e.slice(o,o+2),16));var s=f+40,l=parseInt(e.slice(s,s+4),16);for(s+=4,o=0;o<l;++o){var p=n(e,s);s+=2*p[0];for(var h="",d=0;d<p[1];++d){var y=n(e,s);h+=String.fromCharCode(i^y[1]),s+=2*y[0]}c.push(h)}return t.p=null,function e(t,r,n,o,i){var u,f,s,l,p,h=-1,d=[],y=null,v=[r];for(f=Math.min(r.length,n),s=0;s<f;++s)v.push(r[s]);v.p=o;for(var g=[];;)try{switch(a[t++]){case 64:d[++h]=null;break;case 52:u=a[t++],d[++h]=u<<24>>24;break;case 31:u=((u=((u=a[t++])<<8)+a[t++])<<8)+a[t++],d[++h]=(u<<8)+a[t++];break;case 6:u=(a[t]<<8)+a[t+1],t+=2,d[++h]=c[u];break;case 13:d[++h]=void 0;break;case 72:d[++h]={};break;case 58:u=(a[t]<<8)+a[t+1],t+=2,f=c[u],s=d[h--],d[h][f]=s;break;case 21:for(f=a[t++],s=a[t++],l=v;f>0;--f)l=l.p;d[++h]=l[s];break;case 76:u=(a[t]<<8)+a[t+1],t+=2,f=c[u],d[h]=d[h][f];break;case 25:f=d[h--],d[h]=d[h][f];break;case 55:for(f=a[t++],s=a[t++],l=v;f>0;--f)l=l.p;l[s]=d[h--];break;case 3:u=(a[t]<<8)+a[t+1],t+=2,f=c[u],s=d[h--],l=d[h--],s[f]=l;break;case 18:f=d[h--],s=d[h--],l=d[h--],s[f]=l;break;case 28:f=d[h--],d[h]=d[h]!==f;break;case 32:f=d[h--],d[h]=d[h]>f;break;case 53:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,d[h]?--h:t+=u;break;case 42:u=a[t++],f=d[h--],(s=function e(){var t=e._v;return(0,e._u)(t[0],arguments,t[1],t[2],this)})._v=[f,u,v],s._u=e,d[++h]=s;break;case 48:for(f=d[h--],s=null;l=g.pop();)if(2===l[0]||3===l[0]){s=l;break}if(s)t=s[2],s[0]=0,g.push(s);else{if(!y)return f;t=y[1],i=y[2],v=y[3],g=y[4],d[++h]=f,y=y[0]}break;case 45:h-=u=a[t++],s=d.slice(h+1,h+u+1),f=d[h--],l=d[h--],f._u===e?(f=f._v,y=[y,t,i,v,g],t=f[0],null==l&&(l=function(){return this}()),i=l,(v=[s].concat(s)).length=Math.min(f[1],u)+1,v.p=f[2],g=[]):(p=f.apply(l,s),d[++h]=p);break;case 70:for(u=a[t++],l=[void 0],p=u;p>0;--p)l[p]=d[h--];s=d[h--],p=new(f=Function.bind.apply(s,l)),d[++h]=p;break;case 65:t+=2+(u=(u=(a[t]<<8)+a[t+1])<<16>>16);break;case 49:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,(f=d[h--])||(t+=u);break;case 36:--h;break;case 2:f=d[h],d[++h]=f;break;default:throw new Error("ioe")}}catch(b){for(;(u=g.pop())&&!u[0];);if(!u){e:for(;y;){for(f=y[4];u=f.pop();)if(u[0])break e;y=y[0]}if(!y)throw b;t=y[1],i=y[2],v=y[3],g=y[4],y=y[0]}1===(f=u[0])?(t=u[2],u[0]=0,g.push(u),d[++h]=b):2===f?(t=u[2],u[0]=0,g.push(u)):(t=u[3],u[0]=2,g.push(u),d[++h]=b)}}(u,[],0,t,r)}("504B01017ebd341a0000003f1a34bc7c00000142401502011500012d0137000248483a00023700031500021500034c000215010312150105024c00031500032d01240d30150105024c00081500012d01240d301501034c00003400203500081501033400190d1c3100091501033400194100030600013700011501034c00003401203100091501033401194100010d3700021501034c00003402203100091501033402194100010d3700031501034c00003403203100091501033403194100010d3700041501004600370005150002310047401501011500022d0137000615000331002548483a00023700071500061500074c000215000312150005024c00031500072d012441000d150005024c00031500062d0124410039401501021500011500031500042d03370008060004150008030005150008024c00061f000000002a012d01024c00071f000000302a012d01241500053000090680ea80e380e880e180f280ee000980e580ea80e380e780f480cd80e380ff80f50780f480e380f580e980ea80f080e30e80f480e380f780f380e380f580f280d680f480e980eb80ef80f580e30280ef80e20480f280ee80e380e80580e580e780f280e580ee0680f480e380ec80e380e580f2",{get 0(){return Jd},get 1(){return ny},get 2(){return cy},3:arguments},this)}function fy(e){var t;if(null===ay)try{ay=localStorage&&!!localStorage.getItem("secretkeylog")}catch(i){}for(var r=arguments.length,n=new Array(r>1?r-1:0),o=1;o<r;o++)n[o-1]=arguments[o];ay&&console.log&&(t=console).log.apply(t,["[XGSecretkey]",e].concat(n))}var sy={cipher:{},hash:{},keyexchange:{},mode:{},misc:{},codec:{},exception:{corrupt:function(e){this.toString=function(){return"CORRUPT: "+this.message},this.message=e},invalid:function(e){this.toString=function(){return"INVALID: "+this.message},this.message=e},bug:function(e){this.toString=function(){return"BUG: "+this.message},this.message=e},notReady:function(e){this.toString=function(){return"NOT READY: "+this.message},this.message=e}}};sy.cipher.aes=function(e){this._tables[0][0][0]||this._precompute();var t,r,n,o,i,a=this._tables[0][4],c=this._tables[1],u=e.length,f=1;if(4!==u&&6!==u&&8!==u)throw new sy.exception.invalid("invalid aes key size");for(this._key=[o=e.slice(0),i=[]],t=u;t<4*u+28;t++)n=o[t-1],(t%u==0||8===u&&t%u==4)&&(n=a[n>>>24]<<24^a[n>>16&255]<<16^a[n>>8&255]<<8^a[255&n],t%u==0&&(n=n<<8^n>>>24^f<<24,f=f<<1^283*(f>>7))),o[t]=o[t-u]^n;for(r=0;t;r++,t--)n=o[3&r?t:t-4],i[r]=t<=4||r<4?n:c[0][a[n>>>24]]^c[1][a[n>>16&255]]^c[2][a[n>>8&255]]^c[3][a[255&n]]},sy.cipher.aes.prototype={encrypt:function(e){return this._crypt(e,0)},decrypt:function(e){return this._crypt(e,1)},_tables:[[[],[],[],[],[]],[[],[],[],[],[]]],_precompute:function(){var e,t,r,n,o,i,a,c,u=this._tables[0],f=this._tables[1],s=u[4],l=f[4],p=[],h=[];for(e=0;e<256;e++)h[(p[e]=e<<1^283*(e>>7))^e]=e;for(t=r=0;!s[t];t^=n||1,r=h[r]||1)for(i=(i=r^r<<1^r<<2^r<<3^r<<4)>>8^255&i^99,s[t]=i,l[i]=t,c=16843009*p[o=p[n=p[t]]]^65537*o^257*n^16843008*t,a=257*p[i]^16843008*i,e=0;e<4;e++)u[e][t]=a=a<<24^a>>>8,f[e][i]=c=c<<24^c>>>8;for(e=0;e<5;e++)u[e]=u[e].slice(0),f[e]=f[e].slice(0)},_crypt:function(e,t){if(4!==e.length)throw new sy.exception.invalid("invalid aes block size");var r,n,o,i,a=this._key[t],c=e[0]^a[0],u=e[t?3:1]^a[1],f=e[2]^a[2],s=e[t?1:3]^a[3],l=a.length/4-2,p=4,h=[0,0,0,0],d=this._tables[t],y=d[0],v=d[1],g=d[2],b=d[3],m=d[4];for(i=0;i<l;i++)r=y[c>>>24]^v[u>>16&255]^g[f>>8&255]^b[255&s]^a[p],n=y[u>>>24]^v[f>>16&255]^g[s>>8&255]^b[255&c]^a[p+1],o=y[f>>>24]^v[s>>16&255]^g[c>>8&255]^b[255&u]^a[p+2],s=y[s>>>24]^v[c>>16&255]^g[u>>8&255]^b[255&f]^a[p+3],p+=4,c=r,u=n,f=o;for(i=0;i<4;i++)h[t?3&-i:i]=m[c>>>24]<<24^m[u>>16&255]<<16^m[f>>8&255]<<8^m[255&s]^a[p++],r=c,c=u,u=f,f=s,s=r;return h}},sy.bitArray={bitSlice:function(e,t,r){return e=sy.bitArray._shiftRight(e.slice(t/32),32-(31&t)).slice(1),void 0===r?e:sy.bitArray.clamp(e,r-t)},extract:function(e,t,r){var n=Math.floor(-t-r&31);return(-32&(t+r-1^t)?e[t/32|0]<<32-n^e[t/32+1|0]>>>n:e[t/32|0]>>>n)&(1<<r)-1},concat:function(e,t){if(0===e.length||0===t.length)return e.concat(t);var r=e[e.length-1],n=sy.bitArray.getPartial(r);return 32===n?e.concat(t):sy.bitArray._shiftRight(t,n,0|r,e.slice(0,e.length-1))},bitLength:function(e){var t,r=e.length;return 0===r?0:(t=e[r-1],32*(r-1)+sy.bitArray.getPartial(t))},clamp:function(e,t){if(32*e.length<t)return e;var r=(e=e.slice(0,Math.ceil(t/32))).length;return t&=31,r>0&&t&&(e[r-1]=sy.bitArray.partial(t,e[r-1]&2147483648>>t-1,1)),e},partial:function(e,t,r){return 32===e?t:(r?0|t:t<<32-e)+1099511627776*e},getPartial:function(e){return Math.round(e/1099511627776)||32},equal:function(e,t){if(sy.bitArray.bitLength(e)!==sy.bitArray.bitLength(t))return!1;var r,n=0;for(r=0;r<e.length;r++)n|=e[r]^t[r];return 0===n},_shiftRight:function(e,t,r,n){var o,i,a;for(void 0===n&&(n=[]);t>=32;t-=32)n.push(r),r=0;if(0===t)return n.concat(e);for(o=0;o<e.length;o++)n.push(r|e[o]>>>t),r=e[o]<<32-t;return i=e.length?e[e.length-1]:0,a=sy.bitArray.getPartial(i),n.push(sy.bitArray.partial(t+a&31,t+a>32?r:n.pop(),1)),n},_xor4:function(e,t){return[e[0]^t[0],e[1]^t[1],e[2]^t[2],e[3]^t[3]]},byteswapM:function(e){var t,r;for(t=0;t<e.length;++t)r=e[t],e[t]=r>>>24|r>>>8&65280|(65280&r)<<8|r<<24;return e}},sy.codec.utf8String={fromBits:function(e){var t,r,n="",o=sy.bitArray.bitLength(e);for(t=0;t<o/8;t++)0==(3&t)&&(r=e[t/4]),n+=String.fromCharCode(r>>>8>>>8>>>8),r<<=8;return decodeURIComponent(escape(n))},toBits:function(e){e=unescape(encodeURIComponent(e));var t,r=[],n=0;for(t=0;t<e.length;t++)n=n<<8|e.charCodeAt(t),3==(3&t)&&(r.push(n),n=0);return 3&t&&r.push(sy.bitArray.partial(8*(3&t),n)),r}},sy.codec.base64={_chars:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",fromBits:function(e,t,r){var n,o="",i=0,a=sy.codec.base64._chars,c=0,u=sy.bitArray.bitLength(e);for(r&&(a=a.substr(0,62)+"-_"),n=0;6*o.length<u;)o+=a.charAt((c^e[n]>>>i)>>>26),i<6?(c=e[n]<<6-i,i+=26,n++):(c<<=6,i-=6);for(;3&o.length&&!t;)o+="=";return o},toBits:function(e,t){e=e.replace(/\s|=/g,"");var r,n,o=[],i=0,a=sy.codec.base64._chars,c=0;for(t&&(a=a.substr(0,62)+"-_"),r=0;r<e.length;r++){if((n=a.indexOf(e.charAt(r)))<0)throw new sy.exception.invalid("this isn't base64!");i>26?(i-=26,o.push(c^n>>>i),c=n<<32-i):c^=n<<32-(i+=6)}return 56&i&&o.push(sy.bitArray.partial(56&i,c,1)),o}},sy.codec.base64url={fromBits:function(e){return sy.codec.base64.fromBits(e,1,1)},toBits:function(e){return sy.codec.base64.toBits(e,1)}},sy.mode.gcm={name:"gcm",encrypt:function(e,t,r,n,o){var i,a=t.slice(0),c=sy.bitArray;return o=o||128,n=n||[],i=sy.mode.gcm._ctrMode(!0,e,a,n,r,o),c.concat(i.data,i.tag)},decrypt:function(e,t,r,n,o){var i,a,c=t.slice(0),u=sy.bitArray,f=u.bitLength(c);if(n=n||[],(o=o||128)<=f?(a=u.bitSlice(c,f-o),c=u.bitSlice(c,0,f-o)):(a=c,c=[]),i=sy.mode.gcm._ctrMode(!1,e,c,n,r,o),!u.equal(i.tag,a))throw new sy.exception.corrupt("gcm: tag doesn't match");return i.data},_galoisMultiply:function(e,t){var r,n,o,i,a,c=sy.bitArray._xor4;for(o=[0,0,0,0],i=t.slice(0),r=0;r<128;r++){for(0!=(e[Math.floor(r/32)]&1<<31-r%32)&&(o=c(o,i)),a=0!=(1&i[3]),n=3;n>0;n--)i[n]=i[n]>>>1|(1&i[n-1])<<31;i[0]=i[0]>>>1,a&&(i[0]=i[0]^225<<24)}return o},_ghash:function(e,t,r){var n,o,i=r.length;for(n=t.slice(0),o=0;o<i;o+=4)n[0]^=4294967295&r[o],n[1]^=4294967295&r[o+1],n[2]^=4294967295&r[o+2],n[3]^=4294967295&r[o+3],n=sy.mode.gcm._galoisMultiply(n,e);return n},_ctrMode:function(e,t,r,n,o,i){var a,c,u,f,s,l,p,h,d,y,v,g,b=sy.bitArray;for(d=r.length,y=b.bitLength(r),v=b.bitLength(n),g=b.bitLength(o),a=t.encrypt([0,0,0,0]),96===g?(c=o.slice(0),c=b.concat(c,[1])):(c=sy.mode.gcm._ghash(a,[0,0,0,0],o),c=sy.mode.gcm._ghash(a,c,[0,0,Math.floor(g/4294967296),4294967295&g])),u=sy.mode.gcm._ghash(a,[0,0,0,0],n),l=c.slice(0),p=u.slice(0),e||(p=sy.mode.gcm._ghash(a,u,r)),s=0;s<d;s+=4)l[3]++,f=t.encrypt(l),r[s]^=f[0],r[s+1]^=f[1],r[s+2]^=f[2],r[s+3]^=f[3];return r=b.clamp(r,y),e&&(p=sy.mode.gcm._ghash(a,u,r)),h=[Math.floor(v/4294967296),4294967295&v,Math.floor(y/4294967296),4294967295&y],p=sy.mode.gcm._ghash(a,p,h),f=t.encrypt(c),p[0]^=f[0],p[1]^=f[1],p[2]^=f[2],p[3]^=f[3],{tag:b.bitSlice(p,0,i),data:r}}};var ly=z,py=function(){var e=ly(this),t="";return e.global&&(t+="g"),e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),e.unicode&&(t+="u"),e.sticky&&(t+="y"),t},hy={},dy=a;function yy(e,t){return RegExp(e,t)}hy.UNSUPPORTED_Y=dy((function(){var e=yy("a","y");return e.lastIndex=2,null!=e.exec("abcd")})),hy.BROKEN_CARET=dy((function(){var e=yy("^r","gy");return e.lastIndex=2,null!=e.exec("str")}));var vy,gy,by=py,my=hy,Ey=me,wy=RegExp.prototype.exec,Sy=Ey("native-string-replace",String.prototype.replace),Ay=wy,Ty=(vy=/a/,gy=/b*/g,wy.call(vy,"a"),wy.call(gy,"a"),0!==vy.lastIndex||0!==gy.lastIndex),ky=my.UNSUPPORTED_Y||my.BROKEN_CARET,xy=void 0!==/()??/.exec("")[1];(Ty||xy||ky)&&(Ay=function(e){var t,r,n,o,i=this,a=ky&&i.sticky,c=by.call(i),u=i.source,f=0,s=e;return a&&(-1===(c=c.replace("y","")).indexOf("g")&&(c+="g"),s=String(e).slice(i.lastIndex),i.lastIndex>0&&(!i.multiline||i.multiline&&"\n"!==e[i.lastIndex-1])&&(u="(?: "+u+")",s=" "+s,f++),r=new RegExp("^(?:"+u+")",c)),xy&&(r=new RegExp("^"+u+"$(?!\\s)",c)),Ty&&(t=i.lastIndex),n=wy.call(a?r:i,s),a?n?(n.input=n.input.slice(f),n[0]=n[0].slice(f),n.index=i.lastIndex,i.lastIndex+=n[0].length):i.lastIndex=0:Ty&&n&&(i.lastIndex=i.global?n.index+n[0].length:t),xy&&n&&n.length>1&&Sy.call(n[0],r,(function(){for(o=1;o<arguments.length-2;o++)void 0===arguments[o]&&(n[o]=void 0)})),n});var _y=Ay;Ht({target:"RegExp",proto:!0,forced:/./.exec!==_y},{exec:_y});var Iy=Xe,Ry=_y,Oy=a,My=Mr,Ly=ee,Cy=My("species"),Py=RegExp.prototype,jy=!Oy((function(){var e=/./;return e.exec=function(){var e=[];return e.groups={a:"7"},e},"7"!=="".replace(e,"$<a>")})),Ny="$0"==="a".replace(/./,"$0"),Uy=My("replace"),By=!!/./[Uy]&&""===/./[Uy]("a","$0"),Dy=!Oy((function(){var e=/(?:)/,t=e.exec;e.exec=function(){return t.apply(this,arguments)};var r="ab".split(e);return 2!==r.length||"a"!==r[0]||"b"!==r[1]})),Ky=function(e,t,r,n){var o=My(e),i=!Oy((function(){var t={};return t[o]=function(){return 7},7!=""[e](t)})),a=i&&!Oy((function(){var t=!1,r=/a/;return"split"===e&&((r={}).constructor={},r.constructor[Cy]=function(){return r},r.flags="",r[o]=/./[o]),r.exec=function(){return t=!0,null},r[o](""),!t}));if(!i||!a||"replace"===e&&(!jy||!Ny||By)||"split"===e&&!Dy){var c=/./[o],u=r(o,""[e],(function(e,t,r,n,o){var a=t.exec;return a===Ry||a===Py.exec?i&&!o?{done:!0,value:c.call(t,r,n)}:{done:!0,value:e.call(r,t,n)}:{done:!1}}),{REPLACE_KEEPS_$0:Ny,REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE:By}),f=u[0],s=u[1];Iy(String.prototype,e,f),Iy(Py,o,2==t?function(e,t){return s.call(e,this,t)}:function(e){return s.call(e,this)})}n&&Ly(Py[o],"sham",!0)},Yy=Ki.charAt,Fy=function(e,t,r){return t+(r?Yy(e,t).length:1)},Vy=x,Gy=Math.floor,Wy="".replace,zy=/\$([$&'`]|\d{1,2}|<[^>]*>)/g,$y=/\$([$&'`]|\d{1,2})/g,qy=d,Hy=_y,Xy=function(e,t){var r=e.exec;if("function"==typeof r){var n=r.call(e,t);if("object"!=typeof n)throw TypeError("RegExp exec method returned something other than an Object or null");return n}if("RegExp"!==qy(e))throw TypeError("RegExp#exec called on incompatible receiver");return Hy.call(e,t)},Jy=Ky,Zy=z,Qy=ct,ev=ot,tv=b,rv=Fy,nv=function(e,t,r,n,o,i){var a=r+e.length,c=n.length,u=$y;return void 0!==o&&(o=Vy(o),u=zy),Wy.call(i,u,(function(i,u){var f;switch(u.charAt(0)){case"$":return"$";case"&":return e;case"`":return t.slice(0,r);case"'":return t.slice(a);case"<":f=o[u.slice(1,-1)];break;default:var s=+u;if(0===s)return i;if(s>c){var l=Gy(s/10);return 0===l?i:l<=c?void 0===n[l-1]?u.charAt(1):n[l-1]+u.charAt(1):i}f=n[s-1]}return void 0===f?"":f}))},ov=Xy,iv=Math.max,av=Math.min;Jy("replace",2,(function(e,t,r,n){var o=n.REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE,i=n.REPLACE_KEEPS_$0,a=o?"$":"$0";return[function(r,n){var o=tv(this),i=null==r?void 0:r[e];return void 0!==i?i.call(r,o,n):t.call(String(o),r,n)},function(e,n){if(!o&&i||"string"==typeof n&&-1===n.indexOf(a)){var c=r(t,e,this,n);if(c.done)return c.value}var u=Zy(e),f=String(this),s="function"==typeof n;s||(n=String(n));var l=u.global;if(l){var p=u.unicode;u.lastIndex=0}for(var h=[];;){var d=ov(u,f);if(null===d)break;if(h.push(d),!l)break;""===String(d[0])&&(u.lastIndex=rv(f,Qy(u.lastIndex),p))}for(var y,v="",g=0,b=0;b<h.length;b++){d=h[b];for(var m=String(d[0]),E=iv(av(ev(d.index),f.length),0),w=[],S=1;S<d.length;S++)w.push(void 0===(y=d[S])?y:String(y));var A=d.groups;if(s){var T=[m].concat(w,E,f);void 0!==A&&T.push(A);var k=String(n.apply(void 0,T))}else k=nv(m,f,E,w,A,n);E>=g&&(v+=f.slice(g,E)+k,g=E+m.length)}return v+f.slice(g)}]}));var cv=Xe,uv=z,fv=a,sv=py,lv="toString",pv=RegExp.prototype,hv=pv[lv],dv=fv((function(){return"/a/b"!=hv.call({source:"a",flags:"b"})})),yv=hv.name!=lv;(dv||yv)&&cv(RegExp.prototype,lv,(function(){var e=uv(this),t=String(e.source),r=e.flags;return"/"+t+"/"+String(void 0===r&&e instanceof RegExp&&!("flags"in pv)?sv.call(e):r)}),{unsafe:!0});var vv=Ht,gv=S,bv=dc,mv=lt,Ev=ct,wv=w,Sv=Uc,Av=Mr,Tv=Oc("slice"),kv=Av("species"),xv=[].slice,_v=Math.max;vv({target:"Array",proto:!0,forced:!Tv},{slice:function(e,t){var r,n,o,i=wv(this),a=Ev(i.length),c=mv(e,a),u=mv(void 0===t?a:t,a);if(bv(i)&&("function"!=typeof(r=i.constructor)||r!==Array&&!bv(r.prototype)?gv(r)&&null===(r=r[kv])&&(r=void 0):r=void 0,r===Array||void 0===r))return xv.call(i,c,u);for(n=new(void 0===r?Array:r)(_v(u-c,0)),o=0;c<u;c++,o++)c in i&&Sv(n,o,i[c]);return n.length=o,n}});var Iv=wi,Rv="ArrayBuffer",Ov=Ql[Rv];Ht({global:!0,forced:o[Rv]!==Ov},{ArrayBuffer:Ov}),Iv(Rv);var Mv=b,Lv="[\t\n\v\f\r                　\u2028\u2029\ufeff]",Cv=RegExp("^"+Lv+Lv+"*"),Pv=RegExp(Lv+Lv+"*$"),jv=function(e){return function(t){var r=String(Mv(t));return 1&e&&(r=r.replace(Cv,"")),2&e&&(r=r.replace(Pv,"")),r}},Nv={start:jv(1),end:jv(2),trim:jv(3)},Uv=c,Bv=o,Dv=Yt,Kv=Xe,Yv=R,Fv=d,Vv=ri,Gv=T,Wv=a,zv=Zr,$v=tt.f,qv=i.f,Hv=G.f,Xv=Nv.trim,Jv="Number",Zv=Bv[Jv],Qv=Zv.prototype,eg=Fv(zv(Qv))==Jv,tg=function(e){var t,r,n,o,i,a,c,u,f=Gv(e,!1);if("string"==typeof f&&f.length>2)if(43===(t=(f=Xv(f)).charCodeAt(0))||45===t){if(88===(r=f.charCodeAt(2))||120===r)return NaN}else if(48===t){switch(f.charCodeAt(1)){case 66:case 98:n=2,o=49;break;case 79:case 111:n=8,o=55;break;default:return+f}for(a=(i=f.slice(2)).length,c=0;c<a;c++)if((u=i.charCodeAt(c))<48||u>o)return NaN;return parseInt(i,n)}return+f};if(Dv(Jv,!Zv(" 0o1")||!Zv("0b1")||Zv("+0x1"))){for(var rg,ng=function(e){var t=arguments.length<1?0:e,r=this;return r instanceof ng&&(eg?Wv((function(){Qv.valueOf.call(r)})):Fv(r)!=Jv)?Vv(new Zv(tg(t)),r,ng):tg(t)},og=Uv?$v(Zv):"MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,isFinite,isInteger,isNaN,isSafeInteger,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,parseFloat,parseInt,isInteger,fromString,range".split(","),ig=0;og.length>ig;ig++)Yv(Zv,rg=og[ig])&&!Yv(ng,rg)&&Hv(ng,rg,qv(Zv,rg));ng.prototype=Qv,Qv.constructor=ng,Kv(Bv,Jv,ng)}var ag=z,cg=ct,ug=b,fg=Fy,sg=Xy;Ky("match",1,(function(e,t,r){return[function(t){var r=ug(this),n=null==t?void 0:t[e];return void 0!==n?n.call(t,r):new RegExp(t)[e](String(r))},function(e){var n=r(t,e,this);if(n.done)return n.value;var o=ag(e),i=String(this);if(!o.global)return sg(o,i);var a=o.unicode;o.lastIndex=0;for(var c,u=[],f=0;null!==(c=sg(o,i));){var s=String(c[0]);u[f]=s,""===s&&(o.lastIndex=fg(i,cg(o.lastIndex),a)),f++}return 0===f?null:u}]}));var lg,pg,hg,dg,yg={str2hex:function(e){if(""===e)return"";for(var t=[],r=0;r<e.length;r++)t.push(e.charCodeAt(r));return t},Base64ToHex:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=window.atob(e.replace(/-/g,"+").replace(/_/g,"/"));if(t){for(var n=[],o=0;o<r.length;o++)n.push(r.charCodeAt(o));return new Uint8Array(n).buffer}for(var i="",a=0;a<r.length;a++)i+="0".concat(r.charCodeAt(a).toString(16)).substr(-2);return i},checkUnionInfoExpired:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:30;if(0===t.indexOf(e)){var n=parseInt(gg(t.slice(e.length))),o=(new Date).getTime()-n;if(o>0&&o<=1e3*r)return!0;console.error("UnionInfo timestamp expire!!!")}else console.error("unionID and UnionInfo not match!!!");return!1},getUnionInfo:function(){return"".concat(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").concat(vg((new Date).getTime().toString()))},StringToArrayBuffer:function(e){for(var t=new ArrayBuffer(e.length),r=new Uint8Array(t),n=0;n<e.length;n++)r[n]=e.charCodeAt(n);return t},ArrayBufferToString:function(e){var t=[];e=ArrayBuffer.isView(e)?e:new Uint8Array(e);for(var r,n=0;n<e.length;n++)r=e[n],t.push(String.fromCharCode(r));return t.join("")},isBase64:function(e){return/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)$/.test(e)},fromHex:function(e){for(var t=new Uint8Array(e.length/2),r=0;r<e.length;r+=2)t[r/2]=window.parseInt(e.substr(r,2),16);return t},fromCharCode:function(e){for(var t="",r=0;r<e.length;r+=16e3){var n=e.subarray(r,r+16e3);t+=String.fromCharCode.apply(null,n)}return t},toBase64:function(e,t){var r=yg.fromCharCode(e);t=void 0===t||t;var n=window.btoa(r).replace(/\+/g,"-").replace(/\//g,"_");return t?n:n.replace(/=*$/,"")},toUTF8:function(e){for(var t=encodeURIComponent(e),r=unescape(t),n=new Uint8Array(r.length),o=0;o<r.length;++o)n[o]=r.charCodeAt(o);return n.buffer}},vg=(lg="vodTimestampSalt",pg=function(e){return e.split("").map((function(e){return e.charCodeAt(0)}))},hg=function(e){return"0".concat(Number(e).toString(16)).substr(-2)},dg=function(e){return pg(lg).reduce((function(e,t){return e^t}),e)},function(e){return e.split("").map(pg).map(dg).map(hg).join("")}),gg=function(e){var t=function(t){return(r=e,r.split("").map((function(e){return e.charCodeAt(0)}))).reduce((function(e,t){return e^t}),t);// removed by dead control flow
{ var r }};return function(e){return e.match(/.{1,2}/g).map((function(e){return parseInt(e,16)})).map(t).map((function(e){return String.fromCharCode(e)})).join("")}}("vodTimestampSalt"),bg=yg;function mg(e,t){return Eg.apply(this,arguments)}function Eg(){return(Eg=Qt(Xt().mark((function e(t,r){var n,o,i,a,c;return Xt().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.iv,o=r.tagLength,i=r.data,a=null,t=bg.StringToArrayBuffer(t),i=bg.Base64ToHex(i,!0),e.prev=4,e.next=7,crypto.subtle.importKey("raw",t,"AES-GCM",!0,["encrypt","decrypt"]);case 7:c=e.sent,e.next=13;break;case 10:throw e.prev=10,e.t0=e.catch(4),new Error("importKey: ".concat((null===e.t0||void 0===e.t0?void 0:e.t0.message)||e.t0));case 13:return e.prev=13,e.next=16,crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(n),tagLength:o},c,i);case 16:a=e.sent,e.next=30;break;case 19:if(e.prev=19,e.t1=e.catch(13),"OperationError"!==String(e.t1)){e.next=25;break}throw new Error("Wrong Password.");case 25:if("InvalidAccessError"!==String(e.t1)){e.next=29;break}throw new Error("Invalid Key");case 29:throw e.t1;case 30:return e.abrupt("return",new TextDecoder("utf-8").decode(a));case 31:case"end":return e.stop()}}),e,null,[[4,10],[13,19]])})))).apply(this,arguments)}function wg(e,t){return Sg.apply(this,arguments)}function Sg(){return(Sg=Qt(Xt().mark((function e(t,r){var n,o,i,a,c,u,f;return Xt().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.iv,o=r.tagLength,i=r.data,a=btoa(bg.ArrayBufferToString(n)),c=sy.codec.base64.toBits(a),u=sy.codec.utf8String.toBits(t),f=new sy.cipher.aes(u),e.abrupt("return",sy.codec.utf8String.fromBits(sy.mode.gcm.decrypt(f,sy.codec.base64.toBits(i),c,[],o)));case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Ag,Tg={webCryptoDecrypt:mg,decrypt:(Ag=Qt(Xt().mark((function e(t,r){var n,o;return Xt().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("string"==typeof r&&(r=JSON.parse(r)),!r.enableSoftwareAES&&null!==(n=crypto)&&void 0!==n&&n.subtle){e.next=7;break}return e.next=4,wg(t,r);case 4:o=e.sent,e.next=18;break;case 7:return e.prev=7,e.next=10,mg(t,r);case 10:o=e.sent,e.next=18;break;case 13:return e.prev=13,e.t0=e.catch(7),e.next=17,wg(t,r);case 17:o=e.sent;case 18:return e.abrupt("return",o);case 19:case"end":return e.stop()}}),e,null,[[7,13]])}))),function(e,t){return Ag.apply(this,arguments)})},kg={exports:{}};kg.exports=function(e){var t=["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f"];function r(e,t){var r=e[0],n=e[1],o=e[2],i=e[3];n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&o|~n&i)+t[0]-680876936|0)<<7|r>>>25)+n|0)&n|~r&o)+t[1]-389564586|0)<<12|i>>>20)+r|0)&r|~i&n)+t[2]+606105819|0)<<17|o>>>15)+i|0)&i|~o&r)+t[3]-1044525330|0)<<22|n>>>10)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&o|~n&i)+t[4]-176418897|0)<<7|r>>>25)+n|0)&n|~r&o)+t[5]+1200080426|0)<<12|i>>>20)+r|0)&r|~i&n)+t[6]-1473231341|0)<<17|o>>>15)+i|0)&i|~o&r)+t[7]-45705983|0)<<22|n>>>10)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&o|~n&i)+t[8]+1770035416|0)<<7|r>>>25)+n|0)&n|~r&o)+t[9]-1958414417|0)<<12|i>>>20)+r|0)&r|~i&n)+t[10]-42063|0)<<17|o>>>15)+i|0)&i|~o&r)+t[11]-1990404162|0)<<22|n>>>10)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&o|~n&i)+t[12]+1804603682|0)<<7|r>>>25)+n|0)&n|~r&o)+t[13]-40341101|0)<<12|i>>>20)+r|0)&r|~i&n)+t[14]-1502002290|0)<<17|o>>>15)+i|0)&i|~o&r)+t[15]+1236535329|0)<<22|n>>>10)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&i|o&~i)+t[1]-165796510|0)<<5|r>>>27)+n|0)&o|n&~o)+t[6]-1069501632|0)<<9|i>>>23)+r|0)&n|r&~n)+t[11]+643717713|0)<<14|o>>>18)+i|0)&r|i&~r)+t[0]-373897302|0)<<20|n>>>12)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&i|o&~i)+t[5]-701558691|0)<<5|r>>>27)+n|0)&o|n&~o)+t[10]+38016083|0)<<9|i>>>23)+r|0)&n|r&~n)+t[15]-660478335|0)<<14|o>>>18)+i|0)&r|i&~r)+t[4]-405537848|0)<<20|n>>>12)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&i|o&~i)+t[9]+568446438|0)<<5|r>>>27)+n|0)&o|n&~o)+t[14]-1019803690|0)<<9|i>>>23)+r|0)&n|r&~n)+t[3]-187363961|0)<<14|o>>>18)+i|0)&r|i&~r)+t[8]+1163531501|0)<<20|n>>>12)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n&i|o&~i)+t[13]-1444681467|0)<<5|r>>>27)+n|0)&o|n&~o)+t[2]-51403784|0)<<9|i>>>23)+r|0)&n|r&~n)+t[7]+1735328473|0)<<14|o>>>18)+i|0)&r|i&~r)+t[12]-1926607734|0)<<20|n>>>12)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n^o^i)+t[5]-378558|0)<<4|r>>>28)+n|0)^n^o)+t[8]-2022574463|0)<<11|i>>>21)+r|0)^r^n)+t[11]+1839030562|0)<<16|o>>>16)+i|0)^i^r)+t[14]-35309556|0)<<23|n>>>9)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n^o^i)+t[1]-1530992060|0)<<4|r>>>28)+n|0)^n^o)+t[4]+1272893353|0)<<11|i>>>21)+r|0)^r^n)+t[7]-155497632|0)<<16|o>>>16)+i|0)^i^r)+t[10]-1094730640|0)<<23|n>>>9)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n^o^i)+t[13]+681279174|0)<<4|r>>>28)+n|0)^n^o)+t[0]-358537222|0)<<11|i>>>21)+r|0)^r^n)+t[3]-722521979|0)<<16|o>>>16)+i|0)^i^r)+t[6]+76029189|0)<<23|n>>>9)+o|0,n=((n+=((o=((o+=((i=((i+=((r=((r+=(n^o^i)+t[9]-640364487|0)<<4|r>>>28)+n|0)^n^o)+t[12]-421815835|0)<<11|i>>>21)+r|0)^r^n)+t[15]+530742520|0)<<16|o>>>16)+i|0)^i^r)+t[2]-995338651|0)<<23|n>>>9)+o|0,n=((n+=((i=((i+=(n^((r=((r+=(o^(n|~i))+t[0]-198630844|0)<<6|r>>>26)+n|0)|~o))+t[7]+1126891415|0)<<10|i>>>22)+r|0)^((o=((o+=(r^(i|~n))+t[14]-1416354905|0)<<15|o>>>17)+i|0)|~r))+t[5]-57434055|0)<<21|n>>>11)+o|0,n=((n+=((i=((i+=(n^((r=((r+=(o^(n|~i))+t[12]+1700485571|0)<<6|r>>>26)+n|0)|~o))+t[3]-1894986606|0)<<10|i>>>22)+r|0)^((o=((o+=(r^(i|~n))+t[10]-1051523|0)<<15|o>>>17)+i|0)|~r))+t[1]-2054922799|0)<<21|n>>>11)+o|0,n=((n+=((i=((i+=(n^((r=((r+=(o^(n|~i))+t[8]+1873313359|0)<<6|r>>>26)+n|0)|~o))+t[15]-30611744|0)<<10|i>>>22)+r|0)^((o=((o+=(r^(i|~n))+t[6]-1560198380|0)<<15|o>>>17)+i|0)|~r))+t[13]+1309151649|0)<<21|n>>>11)+o|0,n=((n+=((i=((i+=(n^((r=((r+=(o^(n|~i))+t[4]-145523070|0)<<6|r>>>26)+n|0)|~o))+t[11]-1120210379|0)<<10|i>>>22)+r|0)^((o=((o+=(r^(i|~n))+t[2]+718787259|0)<<15|o>>>17)+i|0)|~r))+t[9]-343485551|0)<<21|n>>>11)+o|0,e[0]=r+e[0]|0,e[1]=n+e[1]|0,e[2]=o+e[2]|0,e[3]=i+e[3]|0}function n(e){var t,r=[];for(t=0;t<64;t+=4)r[t>>2]=e.charCodeAt(t)+(e.charCodeAt(t+1)<<8)+(e.charCodeAt(t+2)<<16)+(e.charCodeAt(t+3)<<24);return r}function o(e){var t,r=[];for(t=0;t<64;t+=4)r[t>>2]=e[t]+(e[t+1]<<8)+(e[t+2]<<16)+(e[t+3]<<24);return r}function i(e){var t,o,i,a,c,u,f=e.length,s=[1732584193,-271733879,-1732584194,271733878];for(t=64;t<=f;t+=64)r(s,n(e.substring(t-64,t)));for(o=(e=e.substring(t-64)).length,i=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],t=0;t<o;t+=1)i[t>>2]|=e.charCodeAt(t)<<(t%4<<3);if(i[t>>2]|=128<<(t%4<<3),t>55)for(r(s,i),t=0;t<16;t+=1)i[t]=0;return a=(a=8*f).toString(16).match(/(.*?)(.{0,8})$/),c=parseInt(a[2],16),u=parseInt(a[1],16)||0,i[14]=c,i[15]=u,r(s,i),s}function a(e){var t,n,i,a,c,u,f=e.length,s=[1732584193,-271733879,-1732584194,271733878];for(t=64;t<=f;t+=64)r(s,o(e.subarray(t-64,t)));for(n=(e=t-64<f?e.subarray(t-64):new Uint8Array(0)).length,i=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],t=0;t<n;t+=1)i[t>>2]|=e[t]<<(t%4<<3);if(i[t>>2]|=128<<(t%4<<3),t>55)for(r(s,i),t=0;t<16;t+=1)i[t]=0;return a=(a=8*f).toString(16).match(/(.*?)(.{0,8})$/),c=parseInt(a[2],16),u=parseInt(a[1],16)||0,i[14]=c,i[15]=u,r(s,i),s}function c(e){var r,n="";for(r=0;r<4;r+=1)n+=t[e>>8*r+4&15]+t[e>>8*r&15];return n}function u(e){var t;for(t=0;t<e.length;t+=1)e[t]=c(e[t]);return e.join("")}function f(e){return/[\u0080-\uFFFF]/.test(e)&&(e=unescape(encodeURIComponent(e))),e}function s(e,t){var r,n=e.length,o=new ArrayBuffer(n),i=new Uint8Array(o);for(r=0;r<n;r+=1)i[r]=e.charCodeAt(r);return t?i:o}function l(e){return String.fromCharCode.apply(null,new Uint8Array(e))}function p(e,t,r){var n=new Uint8Array(e.byteLength+t.byteLength);return n.set(new Uint8Array(e)),n.set(new Uint8Array(t),e.byteLength),r?n:n.buffer}function h(e){var t,r=[],n=e.length;for(t=0;t<n-1;t+=2)r.push(parseInt(e.substr(t,2),16));return String.fromCharCode.apply(String,r)}function d(){this.reset()}return u(i("hello")),"undefined"==typeof ArrayBuffer||ArrayBuffer.prototype.slice||function(){function t(e,t){return(e=0|e||0)<0?Math.max(e+t,0):Math.min(e,t)}ArrayBuffer.prototype.slice=function(r,n){var o,i,a,c,u=this.byteLength,f=t(r,u),s=u;return n!==e&&(s=t(n,u)),f>s?new ArrayBuffer(0):(o=s-f,i=new ArrayBuffer(o),a=new Uint8Array(i),c=new Uint8Array(this,f,o),a.set(c),i)}}(),d.prototype.append=function(e){return this.appendBinary(f(e)),this},d.prototype.appendBinary=function(e){this._buff+=e,this._length+=e.length;var t,o=this._buff.length;for(t=64;t<=o;t+=64)r(this._hash,n(this._buff.substring(t-64,t)));return this._buff=this._buff.substring(t-64),this},d.prototype.end=function(e){var t,r,n=this._buff,o=n.length,i=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];for(t=0;t<o;t+=1)i[t>>2]|=n.charCodeAt(t)<<(t%4<<3);return this._finish(i,o),r=u(this._hash),e&&(r=h(r)),this.reset(),r},d.prototype.reset=function(){return this._buff="",this._length=0,this._hash=[1732584193,-271733879,-1732584194,271733878],this},d.prototype.getState=function(){return{buff:this._buff,length:this._length,hash:this._hash.slice()}},d.prototype.setState=function(e){return this._buff=e.buff,this._length=e.length,this._hash=e.hash,this},d.prototype.destroy=function(){delete this._hash,delete this._buff,delete this._length},d.prototype._finish=function(e,t){var n,o,i,a=t;if(e[a>>2]|=128<<(a%4<<3),a>55)for(r(this._hash,e),a=0;a<16;a+=1)e[a]=0;n=(n=8*this._length).toString(16).match(/(.*?)(.{0,8})$/),o=parseInt(n[2],16),i=parseInt(n[1],16)||0,e[14]=o,e[15]=i,r(this._hash,e)},d.hash=function(e,t){return d.hashBinary(f(e),t)},d.hashBinary=function(e,t){var r=u(i(e));return t?h(r):r},d.ArrayBuffer=function(){this.reset()},d.ArrayBuffer.prototype.append=function(e){var t,n=p(this._buff.buffer,e,!0),i=n.length;for(this._length+=e.byteLength,t=64;t<=i;t+=64)r(this._hash,o(n.subarray(t-64,t)));return this._buff=t-64<i?new Uint8Array(n.buffer.slice(t-64)):new Uint8Array(0),this},d.ArrayBuffer.prototype.end=function(e){var t,r,n=this._buff,o=n.length,i=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];for(t=0;t<o;t+=1)i[t>>2]|=n[t]<<(t%4<<3);return this._finish(i,o),r=u(this._hash),e&&(r=h(r)),this.reset(),r},d.ArrayBuffer.prototype.reset=function(){return this._buff=new Uint8Array(0),this._length=0,this._hash=[1732584193,-271733879,-1732584194,271733878],this},d.ArrayBuffer.prototype.getState=function(){var e=d.prototype.getState.call(this);return e.buff=l(e.buff),e},d.ArrayBuffer.prototype.setState=function(e){return e.buff=s(e.buff,!0),d.prototype.setState.call(this,e)},d.ArrayBuffer.prototype.destroy=d.prototype.destroy,d.ArrayBuffer.prototype._finish=d.prototype._finish,d.ArrayBuffer.hash=function(e,t){var r=u(a(new Uint8Array(e)));return t?h(r):r},d}();var xg=r(kg.exports),_g=new Uint8Array([91,104,69,75,156,171,238,71,202,4,244,5]).buffer;function Ig(e,t){return Rg.apply(this,arguments)}function Rg(){return(Rg=Qt(Xt().mark((function e(t,r){var n,o;return Xt().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=xg.hash(r),e.next=3,Tg.decrypt(n,{data:t,iv:_g,tagLength:128});case 3:return o=e.sent,e.abrupt("return",o);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Og=xc.forEach,Mg=Wh("forEach")?[].forEach:function(e){return Og(this,e,arguments.length>1?arguments[1]:void 0)},Lg=o,Cg=ec,Pg=Mg,jg=ee;for(var Ng in Cg){var Ug=Lg[Ng],Bg=Ug&&Ug.prototype;if(Bg&&Bg.forEach!==Pg)try{jg(Bg,"forEach",Pg)}catch(Sb){Bg.forEach=Pg}}rh("Uint16",(function(e){return function(t,r,n){return e(this,t,r,n)}}));var Dg={exports:{}};!function(e){var t=Object.prototype.hasOwnProperty,r="~";function n(){}function o(e,t,r){this.fn=e,this.context=t,this.once=r||!1}function i(e,t,n,i,a){if("function"!=typeof n)throw new TypeError("The listener must be a function");var c=new o(n,i||e,a),u=r?r+t:t;return e._events[u]?e._events[u].fn?e._events[u]=[e._events[u],c]:e._events[u].push(c):(e._events[u]=c,e._eventsCount++),e}function a(e,t){0==--e._eventsCount?e._events=new n:delete e._events[t]}function c(){this._events=new n,this._eventsCount=0}Object.create&&(n.prototype=Object.create(null),(new n).__proto__||(r=!1)),c.prototype.eventNames=function(){var e,n,o=[];if(0===this._eventsCount)return o;for(n in e=this._events)t.call(e,n)&&o.push(r?n.slice(1):n);return Object.getOwnPropertySymbols?o.concat(Object.getOwnPropertySymbols(e)):o},c.prototype.listeners=function(e){var t=r?r+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var o=0,i=n.length,a=new Array(i);o<i;o++)a[o]=n[o].fn;return a},c.prototype.listenerCount=function(e){var t=r?r+e:e,n=this._events[t];return n?n.fn?1:n.length:0},c.prototype.emit=function(e,t,n,o,i,a){var c=r?r+e:e;if(!this._events[c])return!1;var u,f,s=this._events[c],l=arguments.length;if(s.fn){switch(s.once&&this.removeListener(e,s.fn,void 0,!0),l){case 1:return s.fn.call(s.context),!0;case 2:return s.fn.call(s.context,t),!0;case 3:return s.fn.call(s.context,t,n),!0;case 4:return s.fn.call(s.context,t,n,o),!0;case 5:return s.fn.call(s.context,t,n,o,i),!0;case 6:return s.fn.call(s.context,t,n,o,i,a),!0}for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];s.fn.apply(s.context,u)}else{var p,h=s.length;for(f=0;f<h;f++)switch(s[f].once&&this.removeListener(e,s[f].fn,void 0,!0),l){case 1:s[f].fn.call(s[f].context);break;case 2:s[f].fn.call(s[f].context,t);break;case 3:s[f].fn.call(s[f].context,t,n);break;case 4:s[f].fn.call(s[f].context,t,n,o);break;default:if(!u)for(p=1,u=new Array(l-1);p<l;p++)u[p-1]=arguments[p];s[f].fn.apply(s[f].context,u)}}return!0},c.prototype.on=function(e,t,r){return i(this,e,t,r,!1)},c.prototype.once=function(e,t,r){return i(this,e,t,r,!0)},c.prototype.removeListener=function(e,t,n,o){var i=r?r+e:e;if(!this._events[i])return this;if(!t)return a(this,i),this;var c=this._events[i];if(c.fn)c.fn!==t||o&&!c.once||n&&c.context!==n||a(this,i);else{for(var u=0,f=[],s=c.length;u<s;u++)(c[u].fn!==t||o&&!c[u].once||n&&c[u].context!==n)&&f.push(c[u]);f.length?this._events[i]=1===f.length?f[0]:f:a(this,i)}return this},c.prototype.removeAllListeners=function(e){var t;return e?(t=r?r+e:e,this._events[t]&&a(this,t)):(this._events=new n,this._eventsCount=0),this},c.prototype.off=c.prototype.removeListener,c.prototype.addListener=c.prototype.on,c.prefixed=r,c.EventEmitter=c,e.exports=c}(Dg);var Kg=r(Dg.exports),Yg="kid",Fg={ERROR:"error",ENCRYPTED:"encrypted",CDM_LICENSE_SUCCESS:"CDM_LICENSE_SUCCESS",CDM_LICENSE_ERROR:"CDM_LICENSE_ERROR"},Vg=function(e){or(r,e);var t=ur(r);function r(e){var n;return er(this,r),nr(cr(n=t.call(this)),"encryptHandle",(function(e){var t,r,o,i=cr(n).video,a=cr(n);"org.w3.clearkey"===n.KEYSYSTEM_TYPE?(t="keyids",r=JSON.stringify({kids:["0123456789abcdef0123456789abcdef"]}),o=new Uint8Array(bg.toUTF8(r))):"com.widevine.alpha"===n.KEYSYSTEM_TYPE?(t="cenc",o=e&&new Uint8Array(e.initData)||new Uint8Array([0,0,0,67,112,115,115,104,0,0,0,0,237,239,139,169,121,214,74,206,163,200,39,220,213,29,33,237,0,0,0,35,8,1,18,16,51,51,51,51,51,51,51,51,51,51,51,51,0,0,0,0,26,10,105,110,116,101,114,116,114,117,115,116,34,1,42])):"com.microsoft.playready"===n.KEYSYSTEM_TYPE&&(t="cenc",o=e&&new Uint8Array(e.initData)||new Uint8Array([0,0,2,38,112,115,115,104,0,0,0,0,154,4,240,121,152,64,66,134,171,146,230,91,224,136,95,149,0,0,2,6,6,2,0,0,1,0,1,0,252,1,60,0,87,0,82,0,77,0,72,0,69,0,65,0,68,0,69,0,82,0,32,0,120,0,109,0,108,0,110,0,115,0,61,0,34,0,104,0,116,0,116,0,112,0,58,0,47,0,47,0,115,0,99,0,104,0,101,0,109,0,97,0,115,0,46,0,109,0,105,0,99,0,114,0,111,0,115,0,111,0,102,0,116,0,46,0,99,0,111,0,109,0,47,0,68,0,82,0,77,0,47,0,50,0,48,0,48,0,55,0,47,0,48,0,51,0,47,0,80,0,108,0,97,0,121,0,82,0,101,0,97,0,100,0,121,0,72,0,101,0,97,0,100,0,101,0,114,0,34,0,32,0,118,0,101,0,114,0,115,0,105,0,111,0,110,0,61,0,34,0,52,0,46,0,48,0,46,0,48,0,46,0,48,0,34,0,62,0,60,0,68,0,65,0,84,0,65,0,62,0,60,0,80,0,82,0,79,0,84,0,69,0,67,0,84,0,73,0,78,0,70,0,79,0,62,0,60,0,75,0,69,0,89,0,76,0,69,0,78,0,62,0,49,0,54,0,60,0,47,0,75,0,69,0,89,0,76,0,69,0,78,0,62,0,60,0,65,0,76,0,71,0,73,0,68,0,62,0,65,0,69,0,83,0,67,0,84,0,82,0,60,0,47,0,65,0,76,0,71,0,73,0,68,0,62,0,60,0,47,0,80,0,82,0,79,0,84,0,69,0,67,0,84,0,73,0,78,0,70,0,79,0,62,0,60,0,75,0,73,0,68,0,62,0,77,0,122,0,77,0,122,0,77,0,122,0,77,0,122,0,77,0,122,0,77,0,122,0,77,0,122,0,77,0,122,0,65,0,65,0,65,0,65,0,65,0,65,0,61,0,61,0,60,0,47,0,75,0,73,0,68,0,62,0,60,0,67,0,72,0,69,0,67,0,75,0,83,0,85,0,77,0,62,0,65,0,49,0,53,0,66,0,89,0,87,0,68,0,52,0,113,0,115,0,73,0,61,0,60,0,47,0,67,0,72,0,69,0,67,0,75,0,83,0,85,0,77,0,62,0,60,0,47,0,68,0,65,0,84,0,65,0,62,0,60,0,47,0,87,0,82,0,77,0,72,0,69,0,65,0,68,0,69,0,82,0,62,0])),a.EnsureMediaKeysCreated(i,a.KEYSYSTEM_TYPE,a.options).then((function(){var e=i.mediaKeys.createSession();return i.sessions.push(e),"org.w3.clearkey"===a.KEYSYSTEM_TYPE?e.addEventListener("message",a.updateSessionFunc(a.keys)):("com.widevine.alpha"===a.KEYSYSTEM_TYPE||"com.microsoft.playready"===a.KEYSYSTEM_TYPE)&&e.addEventListener("message",a.licenseRequestReady.bind(a)),e.generateRequest(t,o.buffer)}),(function(){return a.bail(" failed to ensure MediaKeys on HTMLMediaElement")})).then((function(){}),(function(){return a.bail(" Failed to generate request.")}))})),n.KEYSYSTEM_TYPE="",n.keys={},n.updateDrm(e),n.options=[],n.ensurePromise=void 0,n.kid=Yg,n.video=null,n.licenseStep=0,n}return rr(r,[{key:"updateDrm",value:function(e){null!=e&&e.clearKeys&&(this.KEYSYSTEM_TYPE="org.w3.clearkey",this.keys=e.clearKeys),null!=e&&e.clearKeys?this.KEYSYSTEM_TYPE="org.w3.clearkey":null!=e&&e.widevine?(this.KEYSYSTEM_TYPE="com.widevine.alpha",this.keys=e.widevine):null!=e&&e.playready&&(this.KEYSYSTEM_TYPE="com.microsoft.playready",this.keys=e.playready)}},{key:"updateKid",value:function(e){this.kid===Yg&&this.keys[this.kid]&&(this.keys[e]=this.keys[this.kid],delete this.keys[Yg]),this.kid=e}},{key:"setOptions",value:function(){this.options=[{initDataTypes:["keyids","webm"],audioCapabilities:[{contentType:'audio/mp4; codecs="mp4a.40.2"'}],videoCapabilities:[{contentType:'video/mp4; codecs="avc1.42c01e"'},{contentType:'video/mp4; codecs="hev1.1.6.L120.90"'},{contentType:'video/webm; codecs="vp8"'}]}]}},{key:"bail",value:function(e){console.error("[EME]",e),this.emit(Fg.ERROR,e)}},{key:"updateSessionFunc",value:function(e){var t=this;return function(r){var n=[],o=[];Object.keys(e).forEach((function(t){var r=e[t],i=bg.fromHex(t),a=bg.fromHex(r),c={kty:"oct",kid:bg.toBase64(i,!1),k:bg.toBase64(a,!1)};n.push(c),o.push(c.kid)}));var i={keys:n},a=JSON.stringify(i);r.target.update(bg.StringToArrayBuffer(a)).then((function(){}),(function(){return t.bail(" MediaKeySession update failed")}))}}},{key:"keysChange",value:function(){}},{key:"EnsureMediaKeysCreated",value:function(e,t,r){var n=this;return this.ensurePromise||(this.ensurePromise=navigator.requestMediaKeySystemAccess(t,r).then((function(e){return e.createMediaKeys()}),(function(){return n.bail(" Failed to request key system access.")})).then((function(t){return e.setMediaKeys(t)}),(function(){return n.bail(" failed to create MediaKeys object")}))),this.ensurePromise}},{key:"setupEME",value:function(e){this.video=e,e.sessions=[],this.on(Fg.ENCRYPTED,this.encryptHandle)}},{key:"parseServerResponse",value:function(e){var t="https://schemas.xmlsoap.org/soap/envelope/";if(window.DOMParser){var r=this.uintToString(e),n=(new window.DOMParser).parseFromString(r,"text/xml"),o=n?n.getElementsByTagNameNS(t,"Envelope")[0]:null,i=o?o.getElementsByTagNameNS(t,"Body")[0]:null;if(i?i.getElementsByTagNameNS(t,"Fault")[0]:null)return null}return e}},{key:"uintToString",value:function(e){var t=String.fromCharCode.apply(null,new Uint8Array(e));return decodeURIComponent(escape(t))}},{key:"licenseRequestReady",value:function(e){var t=this,r=new XMLHttpRequest;r.open("GET",this.keys.serverURL),r.onreadystatechange=function(){if(4===r.readyState){var n=e.message,o=r.response;"com.microsoft.playready"===t.KEYSYSTEM_TYPE&&(o=JSON.parse(r.response),o="".concat(o.licenseAcquisitionUrl,"?ExpressPlayToken=").concat(o.token));var i=new XMLHttpRequest;i.keySession=e.target,i.responseType="arraybuffer",i.withCredentials=!1,i.open("POST",String(o)),"com.microsoft.playready"===t.KEYSYSTEM_TYPE&&i.setRequestHeader("Content-type","text/xml"),i.onreadystatechange=function(){if(4===i.readyState){if(200!==i.status)return void t.emit(Fg.CDM_LICENSE_ERROR,{data:t.licenseStep});var e;t.emit(Fg.CDM_LICENSE_SUCCESS,{data:t.licenseStep}),t.licenseStep++,e="com.microsoft.playready"===t.KEYSYSTEM_TYPE?t.parseServerResponse(i.response):new Uint8Array(i.response),i.keySession.update(e).catch(console.error.bind(console,"update() failed"))}},i.send(t.getLicenseRequestFromMessage(n))}},r.send()}},{key:"getLicenseRequestFromMessage",value:function(e){if("com.microsoft.playready"===this.KEYSYSTEM_TYPE){var t=null,r=new DOMParser,n=new Uint16Array(e),o=String.fromCharCode.apply(null,n),i=r.parseFromString(o,"application/xml");if(!i.getElementsByTagName("PlayReadyKeyMessage")[0])return e;var a=i.getElementsByTagName("Challenge")[0].childNodes[0].nodeValue;return a&&(t=window.atob(a)),t}return new Uint8Array(e)}},{key:"destroy",value:function(){this.removeAllListeners(),this.video=null}}]),r}(Kg),Gg="volcvui",Wg=new Map,zg=function(e){or(n,e);var t,r=ur(n);function n(e){var t;return er(this,n),nr(cr(t=r.call(this)),"EMEError",(function(e){t.emit(Fg.ERROR,e)})),nr(cr(t),"encryptHandle",(function(){var e;null===(e=t.eme)||void 0===e||e.emit(Fg.ENCRYPTED)})),t.config=n.defaultConfig,t.updateConfig(e),t.config.isEncrypt=!!(t.config.kid||t.config.drm||t.config.secretKey||t.config.drmKeyToken||t.config.keyValue||t.config.drm),t.on(Fg.ENCRYPTED,t.encryptHandle),t}return rr(n,[{key:"updateConfig",value:function(e){var t=this;Object.keys(e).map((function(r){void 0!==e[r]&&null!==e[r]&&void 0!==t.config[r]&&(t.config[r]=e[r])})),this.log("set config",JSON.stringify(this.config))}},{key:"setupEME",value:function(e){this.eme&&this.eme.setupEME(e)}},{key:"setOptions",value:function(e){this.eme&&this.eme.setOptions(e)}},{key:"getSecretKeyByToken",value:function(e,t,r){var n=this,o=this.config,i=e||o.kid,a=t||o.playDomain;a.indexOf("//")<0&&(a="//".concat(a));var c=r||o.drmKeyToken,u=bg.isBase64(c)?window.atob(c):c,f="".concat(a,"?").concat(u,"&PlayAuthIds=").concat(i,"&ssl=true");u.indexOf("DrmType=")<0&&(f+="&DrmType=".concat(o.useUnionInfoDRM?"webdevice":"22")),this.log("getSecretKeyByToken start, vid,",o.vid,f);var s=new Jd;return new iy({type:"json",method:"GET",url:f}).then((function(e){var t,r,i=e.response;if("string"==typeof i&&(i=JSON.parse(i)),i&&null!==(t=i)&&void 0!==t&&t.Result&&(null===(r=i.Result.PlayAuthInfoList)||void 0===r?void 0:r.length)>0){var a=i.Result.PlayAuthInfoList[0].PlayAuthContent;n.log("getSecretKeyByToken end, vid,",o.vid,",res,",JSON.stringify(i)),s.resolve(a)}})).catch((function(e){s.reject(e)})),s}},{key:"getLicense",value:function(){var e=this,t=this.config,r=t.vid,n=t.kid,o=t.getLicenseUrl,i=new Jd;return Promise.resolve().then(Qt(Xt().mark((function t(){var a,c,u,f,s,l,p,h,d,y,v,g;return Xt().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={method:"getLicense",success:!1},t.next=3,e._tryGetSecretKeyByToken(a,i);case 3:if(c=e.config,u=c.secretKey,f=c.keyValue,!(n||u||f||e.config.drm)){t.next=39;break}if(t.prev=5,s=e.config.drm||f,!(u||n&&o)){t.next=11;break}return t.next=10,uy(r,u,n,o);case 10:s=t.sent;case 11:if(l=s&&s.clearKeys?s.clearKeys[n]:s,h=e.config,d=h.sessionId,y=h.useUnionInfoDRM,v=h.keyTokenExpiredDuration,g=Wg.get(d),!l&&(l=e.config.keyValue),!y||!bg.checkUnionInfoExpired(g.unionID,g.unionInfo,v)){t.next=25;break}return t.next=19,Ig(l,g.unionInfo);case 19:p=t.sent,t.next=23;break;case 22:throw new Error('The "transformUnionKey" should be provided in configuration as a function');case 23:t.next=26;break;case 25:p=l;case 26:s&&s.clearKeys&&(s.clearKeys[n]=p,a.drm=s),a.keyValue=p,a.success=!0,i.resolve(a),t.next=37;break;case 32:t.prev=32,t.t0=t.catch(5),a.success=!1,a.error=t.t0,i.reject(a);case 37:t.next=41;break;case 39:a.success=!0,i.resolve(a);case 41:case"end":return t.stop()}}),t,null,[[5,32]])})))),i}},{key:"_tryGetSecretKeyByToken",value:(t=Qt(Xt().mark((function e(t,r){var n,o,i,a;return Xt().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.config,o=n.kid,i=n.drmKeyToken,a=n.playDomain,!(o&&i&&a)){e.next=13;break}return e.prev=2,e.next=5,this.getSecretKeyByToken(o,a,i);case 5:this.config.secretKey=e.sent,e.next=13;break;case 8:e.prev=8,e.t0=e.catch(2),t.success=!1,t.error=e.t0,r.reject(t);case 13:case"end":return e.stop()}}),e,this,[[2,8]])}))),function(e,r){return t.apply(this,arguments)})},{key:"updateKid",value:function(e){this.eme&&this.eme.updateKid(e)}},{key:"getLicenseSecret",value:function(){var e=this,t=this.config,r=t.vid,n=t.kid,o=t.getLicenseUrl,i=t.useEME,a=t.keyValue;if(this.config.useEME&&!this.eme){this.eme=new Vg,this.eme.on(Fg.ERROR,this.EMEError),this.eme.on(Fg.CDM_LICENSE_SUCCESS,(function(t){e.emit(Fg.CDM_LICENSE_SUCCESS,t)})),this.eme.on(Fg.CDM_LICENSE_ERROR,(function(t){e.emit(Fg.CDM_LICENSE_ERROR,t)}));var c=this.config.intertrustServerURL;if(n&&c){var u=nr({},window.navigator.userAgent.toLocaleLowerCase().indexOf("chrome")>-1?"widevine":"playready",{serverURL:c+n});return this.eme.updateDrm(u),Promise.resolve()}}var f=new Jd;return Promise.resolve().then(Qt(Xt().mark((function t(){var c,u,s,l,p,h,d,y;return Xt().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c={method:"getLicense",success:!1},t.next=3,e._tryGetSecretKeyByToken(c,f);case 3:if((u=e.config.secretKey)||a){t.next=8;break}return t.next=7,cy(r,n,o);case 7:u=t.sent;case 8:if(i&&(u&&(u=ny(u)),a&&(u=a)),t.prev=9,s=e.config,l=s.sessionId,p=s.useUnionInfoDRM,h=s.keyTokenExpiredDuration,d=Wg.get(l),!p||!bg.checkUnionInfoExpired(d.unionID,d.unionInfo,h)){t.next=18;break}if(!i){t.next=17;break}return t.next=16,Ig(u,d.unionInfo);case 16:u=t.sent;case 17:c.decryptKey=bg.StringToArrayBuffer(xg.hash(d.unionInfo));case 18:i?((y={clearKeys:{}}).clearKeys[n||Yg]=u,e.eme.updateDrm(y),c.secretKey=null):c.secretKey=u,c.success=!0,f.resolve(c),t.next=28;break;case 23:t.prev=23,t.t0=t.catch(9),c.success=!1,c.error=t.t0,f.reject(c);case 28:case"end":return t.stop()}}),t,null,[[9,23]])})))),f}},{key:"destroy",value:function(){this.removeAllListeners(),this.eme&&(this.eme.destroy(),this.eme=null)}},{key:"log",value:function(e){for(var t=arguments.length,r=new Array(t>1?t-1:0),n=1;n<t;n++)r[n-1]=arguments[n];fy.apply(void 0,[e].concat(r))}},{key:"getSecretKey",value:function(){var e=this.config,t=e.vid,r=e.kid,n=e.getLicenseUrl,o=e.drmKeyToken,i=e.playDomain,a=e.secretKey;return n&&r?cy(t,r,n):o&&r&&i?this.getSecretKeyByToken(r,i,o):a||(console.error("[DRM]DRM,getSecretKey args is invalid"),null)}},{key:"getKeyValue",value:function(){var e=this.config,t=e.vid,r=e.kid,n=e.getLicenseUrl;return uy(t,e.secretKey,r,n)}}],[{key:"pluginName",get:function(){return"XGSecretKey"}},{key:"defaultConfig",get:function(){return{keyValue:null,kid:null,getLicenseUrl:"",secretKey:null,drm:null,vid:"",useUnionInfoDRM:!1,transformUnionKey:null,drmKeyToken:null,keyTokenExpiredDuration:null,playDomain:null,sessionId:Gg,useEME:!0,intertrustServerURL:null}}},{key:"updateUnionInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:Gg,r=bg.getUnionInfo(e);return Wg.set(t,{unionID:e,unionInfo:r}),r}}]),n}(Kg);zg.isWebAssemblySupported=function(){try{if("object"===("undefined"==typeof WebAssembly?"undefined":Jt(WebAssembly))&&"function"==typeof WebAssembly.instantiate){var e=new WebAssembly.Module(Uint8Array.of(0,97,115,109,1,0,0,0));if(e instanceof WebAssembly.Module)return new WebAssembly.Instance(e)instanceof WebAssembly.Instance}}catch(t){}return!1};var $g,qg,Hg=S,Xg=d,Jg=Mr("match"),Zg=c,Qg=o,eb=Yt,tb=ri,rb=G.f,nb=tt.f,ob=function(e){var t;return Hg(e)&&(void 0!==(t=e[Jg])?!!t:"RegExp"==Xg(e))},ib=py,ab=hy,cb=Xe,ub=a,fb=Ye.enforce,sb=wi,lb=Mr("match"),pb=Qg.RegExp,hb=pb.prototype,db=/a/g,yb=/a/g,vb=new pb(db)!==db,gb=ab.UNSUPPORTED_Y;if(Zg&&eb("RegExp",!vb||gb||ub((function(){return yb[lb]=!1,pb(db)!=db||pb(yb)==yb||"/a/i"!=pb(db,"i")})))){for(var bb=function(e,t){var r,n=this instanceof bb,o=ob(e),i=void 0===t;if(!n&&o&&e.constructor===bb&&i)return e;vb?o&&!i&&(e=e.source):e instanceof bb&&(i&&(t=ib.call(e)),e=e.source),gb&&(r=!!t&&t.indexOf("y")>-1)&&(t=t.replace(/y/g,""));var a=tb(vb?new pb(e,t):pb(e,t),n?this:hb,bb);gb&&r&&(fb(a).sticky=!0);return a},mb=function(e){e in bb||rb(bb,e,{configurable:!0,get:function(){return pb[e]},set:function(t){pb[e]=t}})},Eb=nb(pb),wb=0;Eb.length>wb;)mb(Eb[wb++]);hb.constructor=bb,bb.prototype=hb,cb(Qg,"RegExp",bb)}sb("RegExp"),e.isNativeFunction=void 0,e.checkMSEValid=void 0,e.checkEMEValid=void 0,function(e,t,r){function n(e,t){var r=parseInt(e.slice(t,t+2),16);return r>>>7==0?[1,r]:r>>>6==2?(r=(63&r)<<8,[2,r+=parseInt(e.slice(t+2,t+4),16)]):(r=(63&r)<<16,[3,r+=parseInt(e.slice(t+2,t+6),16)])}var o,i=0,a=[],c=[];for(o=0;o<4;++o)i+=(3&parseInt(e.slice(8+2*o,10+2*o),16))<<2*o;var u=parseInt(e.slice(16,24),16),f=2*parseInt(e.slice(32,40),16);for(o=40;o<f+40;o+=2)a.push(parseInt(e.slice(o,o+2),16));var s=f+40,l=parseInt(e.slice(s,s+4),16);for(s+=4,o=0;o<l;++o){var p=n(e,s);s+=2*p[0];for(var h="",d=0;d<p[1];++d){var y=n(e,s);h+=String.fromCharCode(i^y[1]),s+=2*y[0]}c.push(h)}t.p=null,function e(t,r,n,o,i){var u,f,s,l,p,h=-1,d=[],y=null,v=[r];for(f=Math.min(r.length,n),s=0;s<f;++s)v.push(r[s]);v.p=o;for(var g=[];;)try{switch(a[t++]){case 23:d[++h]=!0;break;case 51:d[++h]=!1;break;case 64:d[++h]=null;break;case 52:u=a[t++],d[++h]=u<<24>>24;break;case 31:u=((u=((u=a[t++])<<8)+a[t++])<<8)+a[t++],d[++h]=(u<<8)+a[t++];break;case 6:u=(a[t]<<8)+a[t+1],t+=2,d[++h]=c[u];break;case 13:d[++h]=void 0;break;case 56:u=(a[t]<<8)+a[t+1],t+=2,h=h-u+1,f=d.slice(h,h+u),d[h]=f;break;case 21:for(f=a[t++],s=a[t++],l=v;f>0;--f)l=l.p;d[++h]=l[s];break;case 76:u=(a[t]<<8)+a[t+1],t+=2,f=c[u],d[h]=d[h][f];break;case 55:for(f=a[t++],s=a[t++],l=v;f>0;--f)l=l.p;l[s]=d[h--];break;case 11:f=d[h--],d[h]=d[h]===f;break;case 28:f=d[h--],d[h]=d[h]!==f;break;case 53:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,d[h]?--h:t+=u;break;case 74:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,d[h]?t+=u:--h;break;case 7:d[h]=typeof d[h];break;case 42:u=a[t++],f=d[h--],(s=function e(){var t=e._v;return(0,e._u)(t[0],arguments,t[1],t[2],this)})._v=[f,u,v],s._u=e,d[++h]=s;break;case 48:for(f=d[h--],s=null;l=g.pop();)if(2===l[0]||3===l[0]){s=l;break}if(s)t=s[2],s[0]=0,g.push(s);else{if(!y)return f;t=y[1],i=y[2],v=y[3],g=y[4],d[++h]=f,y=y[0]}break;case 45:h-=u=a[t++],s=d.slice(h+1,h+u+1),f=d[h--],l=d[h--],f._u===e?(f=f._v,y=[y,t,i,v,g],t=f[0],null==l&&(l=function(){return this}()),i=l,(v=[s].concat(s)).length=Math.min(f[1],u)+1,v.p=f[2],g=[]):(p=f.apply(l,s),d[++h]=p);break;case 70:for(u=a[t++],l=[void 0],p=u;p>0;--p)l[p]=d[h--];s=d[h--],p=new(f=Function.bind.apply(s,l)),d[++h]=p;break;case 65:t+=2+(u=(u=(a[t]<<8)+a[t+1])<<16>>16);break;case 49:u=(u=(a[t]<<8)+a[t+1])<<16>>16,t+=2,(f=d[h--])||(t+=u);break;case 36:--h;break;case 2:f=d[h],d[++h]=f;break;default:throw new Error("ioe")}}catch(b){for(;(u=g.pop())&&!u[0];);if(!u){e:for(;y;){for(f=y[4];u=f.pop();)if(u[0])break e;y=y[0]}if(!y)throw b;t=y[1],i=y[2],v=y[3],g=y[4],y=y[0]}1===(f=u[0])?(t=u[2],u[0]=0,g.push(u),d[++h]=b):2===f?(t=u[2],u[0]=0,g.push(u)):(t=u[3],u[0]=2,g.push(u),d[++h]=b)}}(u,[],0,t,r)}("504B01017ebd341a000001901a34bc7c000001dc17370002150202024c00021500012d01310019150001024c00031f0000009d2a021500022d0237000241006d40150203060004024c0005401502041501012d01024c000615020306000706000846020600092d02024c000615020306000a060008460206000b2d0206000c2d022d013700031500010706000d0b310018150003024c000e150102024c000f1500012d012d014100013337000215000230150001350009401503071500022d01301502054c00104a00061502054c0011301502054c001230401502082d00370001401502092d0037000233370003150001350003150002310062380000370004150002310020150004024c00131500022d0124150004024c00131500024c00004c00142d0124150001310020150004024c00131500012d0124150004024c00131500014c00004c00152d0124401502071500042d013100041737000315000330380000370001150206070600161c350003150206310013150001024c00131502064c00004c00172d01241500014c001834000b31000417410009401502071500012d01301f000000002a013701071f000000ad2a003701081f000000bd2a003701091f000000c42a0037010a1f0000014c2a0037010b1501004c00004c00013700011501014c00004c00013700020d3000190980f680f480e980f280e980f280ff80f680e30880f280e980d580f280f480ef80e880e10780ef80f580c780f480f480e780ff0680f480e380e280f380e580e30180d80680e580e980e880e580e780f20780f480e380f680ea80e780e580e31480dd80a880ac80ad80b980d880a280fd80fb80ae80af80fa80dd80da80db80da80a980da80da80db0180e10380da80a280a02f80f280e980d580f280f480ef80e880e180fa80ae80e080f380e880e580f280ef80e980e880af80a880ac80b980ae80b980bb80da80da80da80ae80af80fa80a680e080e980f480a680a880ad80b980ae80b980bb80da80da80da80db80af0580a280b780a880ac80b90180a20880e080f380e880e580f280ef80e980e80480f280e380f580f20480e580e780ea80ea0b80cb80e380e280ef80e780d580e980f380f480e580e31180d180e380e480cd80ef80f280cb80e380e280ef80e780d580e980f380f480e580e30c80d580e980f380f480e580e380c480f380e080e080e380f40480f680f380f580ee0c80e780f680f680e380e880e280c480f380e080e080e380f40f80e780e280e280d580e980f380f480e580e380c480f380e080e080e380f40980f380e880e280e380e080ef80e880e380e20680f380f680e280e780f280e30680ea80e380e880e180f280ee",{0:Object,1:Function,2:Array,3:RegExp,4:String,get 5(){return self},get 6(){return"undefined"!=typeof MediaKeySession?MediaKeySession:void 0},get 7(){return e.isNativeFunction},set 7(t){e.isNativeFunction=t},get 8(){return $g},set 8(e){$g=e},get 9(){return qg},set 9(e){qg=e},get 10(){return e.checkMSEValid},set 10(t){e.checkMSEValid=t},get 11(){return e.checkEMEValid},set 11(t){e.checkEMEValid=t}},void 0),e.EVENT_EME=Fg,e.TRANSFORM_IV=_g,e.XGSecretKey=zg,e.aes4js=Tg,e.transformUnionKey=Ig,e.util=bg}));


},
836232(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  EVENT_EME: () => (/* reexport */ index_min.EVENT_EME),
  EncryptSecret: () => (/* binding */ wi),
  Mp4Preloader: () => (/* reexport */ preloader_B9mJP_HW_F),
  PRELOAD_TYPES: () => (/* reexport */ preloader_B9mJP_HW_x),
  VTYPES: () => (/* reexport */ dist_index_esm_ye),
  XGSecretKey: () => (/* reexport */ index_min.XGSecretKey),
  checkEMEValid: () => (/* reexport */ index_min.checkEMEValid),
  checkMSEValid: () => (/* reexport */ index_min.checkMSEValid),
  "default": () => (/* binding */ ttplayer_encrypt_mp4_dist_index_esm_G)
});

;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-vod-shared@0.2.18_@byted+ttplayer-xg@3.0.28/node_modules/@byted/ttplayer-vod-shared/dist/index.esm.js
var at = Object.defineProperty;
var ot = (i, t, e) => t in i ? at(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : i[t] = e;
var ve = (i, t, e) => ot(i, typeof t != "symbol" ? t + "" : t, e);
class qe {
  static getDefaultConfig() {
    return {
      rangeMaxDuration: 15,
      // 请求range的最大时长(s)
      rangeMinDuration: 5,
      // 请求range的最小时长(s)
      rangeMinSize: 409600,
      // 请求range的最小size
      safeFactor: 0.1,
      // 对带宽的信任系数
      cacheSafeFactor: 3,
      // 对缓存的信任系数
      minDangerThreshold: 5,
      // 最小安全水位(s)
      estPlayTime: 12,
      // 预估播放时间(s)
      minBandwidth: 1e6,
      // 最低带宽估计(bps)
      estPTcontrol: !1,
      // 控制estPlayTime是否min(estPlayTime, max(0, videoDuration-playingPos)),
      minTargetCacheDur: 30,
      // 最小缓存大小
      maxTargetCacheDur: 60,
      // 最大缓存大小
      targetCacheControl: !1,
      // 控制是否启用targetCacheDur
      rangeControl: !1
      // 控制是否启用LoadDuration
    };
  }
  /**
   * [constructor 构造函数]
   * @param { string } player                      [player对象]
   * @param { Number } bitrate
   * @param { Number } duration
   * @param { any } options                        [配置]
   */
  constructor(t, e, r, n) {
    this.config = qe.getDefaultConfig(), Object.keys(n).map((a) => {
      n[a] !== void 0 && n[a] !== null && (this.config[a] = n[a]);
    }), this.duration = r, this.player = t, this.updateBitrate(e);
  }
  updateBitrate(t) {
    this.bitrate = t, this.bitrate || (this.bitrate = this.config.minBandwidth);
  }
  /**
   * 获取当前下载range的时长
   */
  getAdaptLoadDuration() {
    const { player: t, config: e } = this;
    if (!e.rangeControl)
      return -1;
    const r = (t == null ? void 0 : t.bufferedPoint) || null, n = r && r.end ? r.end - t.currentTime : 0;
    return Math.max(e.rangeMaxDuration - n, e.rangeMinDuration);
  }
  /**
   * 获取缓存的buffer的时长
   */
  getAdaptCacheBuffer() {
    const { player: t, config: e, bitrate: r } = this;
    if (!e.targetCacheControl)
      return -1;
    const { estPlayTime: n } = e;
    let a = n;
    e.estPTcontrol && (a = Math.min(n, this.duration - ((t == null ? void 0 : t.currentTime) || 0)));
    const s = (t == null ? void 0 : t.avgSpeed) * 1024 || 0;
    let u = Math.max(e.safeFactor * s, e.minBandwidth);
    t && t.avgSpeed && (u = e.safeFactor * s);
    let o = r > 0 ? Math.floor((1 - u / r) * a) : 0;
    return o = e.minDangerThreshold + Math.max(o, 0), Math.min(Math.max(e.cacheSafeFactor * o, e.minTargetCacheDur), e.maxTargetCacheDur);
  }
}
const index_esm_st = 1024, Ne = 8;
class Xe {
  static getDefaultConfig() {
    return {
      rangeControl: !1,
      // 策略开关控制,来控制如下逻辑是否启用
      rangeMaxDuration: 20,
      // 请求range的最大时长(s)
      rangeMinDuration: 5,
      // 请求range的最小时长(s)
      rangeMinSize: 409600,
      // 请求range的最小size
      rangeFloatSize: 10240,
      // 请求range的浮动size
      safeFactor: 0.1,
      // 对带宽的信任系数
      cacheSafeFactor: 3,
      // 对缓存的信任系数
      minDangerThreshold: 5,
      // 最小安全水位(s)
      estPlayTime: 12,
      // 预估播放时间(s)
      minBandwidth: 1e6,
      // 最低带宽估计(bps)
      estPTcontrol: !1,
      // 控制estPlayTime是否min(estPlayTime, max(0, videoDuration-playingPos)),
      minTargetCacheDur: 30,
      // 最小缓存大小
      maxTargetCacheDur: 60,
      // 最大缓存大小
      targetCacheControl: !1
      // 控制是否启用targetCacheDur
    };
  }
  /**
   * [constructor 构造函数]
   * @param { string } player                      [player对象]
   * @param { Number } bitrate
   * @param { Number } duration
   * @param { any } options                        [配置]
   */
  constructor(t, e, r, n) {
    this.config = Xe.getDefaultConfig(), Object.keys(n).map((a) => {
      n[a] !== void 0 && n[a] !== null && (this.config[a] = n[a]);
    }), this.duration = r, this.player = t, this.updateBitrate(e);
  }
  updateBitrate(t) {
    this.bitrate = t, this.bitrate || (this.bitrate = this.config.minBandwidth);
  }
  getBuffer() {
    const { player: t } = this, e = (t == null ? void 0 : t.bufferedPoint) || null;
    return e && e.end ? e.end - t.currentTime : 0;
  }
  /**
   * 获取当前下载range的时长
   */
  getAdaptLoadDuration() {
    const { config: t, duration: e } = this;
    if (!t.rangeControl)
      return -1;
    const r = this.getBuffer(), n = e - r, a = Math.min(n, t.rangeMaxDuration - r);
    return Math.max(a, t.rangeMinDuration);
  }
  /**
   * 获取当前下载range的长度
   */
  getAdaptRangeSize(t) {
    const { config: e, bitrate: r, duration: n } = this;
    if (!e.rangeControl)
      return -1;
    t || (t = this.getAdaptLoadDuration());
    const a = this.getBuffer(), s = n - a;
    let u = Math.max(e.rangeMinSize, t * r / Ne);
    const o = s * r / Ne;
    return u + e.rangeFloatSize >= o && (u = o), Math.ceil(u);
  }
  /**
   * 获取缓存的buffer的时长
   */
  getAdaptCacheBuffer() {
    const { player: t, config: e, bitrate: r } = this;
    if (!e.targetCacheControl)
      return -1;
    const { estPlayTime: n } = e;
    let a = n;
    e.estPTcontrol && (a = Math.min(n, this.duration - ((t == null ? void 0 : t.currentTime) || 0)));
    const s = (t == null ? void 0 : t.avgSpeed) * index_esm_st || 0;
    let u = Math.max(e.safeFactor * s, e.minBandwidth);
    t && t.avgSpeed && (u = e.safeFactor * s);
    let o = r > 0 ? Math.floor((1 - u / r) * a) : 0;
    o = e.minDangerThreshold + Math.max(o, 0);
    const l = Math.max(e.cacheSafeFactor * o, e.minTargetCacheDur);
    return Math.min(l, e.maxTargetCacheDur);
  }
}
var index_esm_Ke = /* @__PURE__ */ ((i) => (i.CHANGE_FLYING_PLUGIN_CONFIG = "CHANGE_FLYING_PLUGIN_CONFIG", i))(index_esm_Ke || {});
function ut(i) {
  if (i === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return i;
}
function ct(i, t, e) {
  return t = he(t), index_esm_dt(i, Ye() ? Reflect.construct(t, e || [], he(i).constructor) : t.apply(i, e));
}
function lt(i, t) {
  if (!(i instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function index_esm_Se(i, t) {
  for (var e = 0; e < t.length; e++) {
    var r = t[e];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(i, index_esm_t(r.key), r);
  }
}
function index_esm_ft(i, t, e) {
  return t && index_esm_Se(i.prototype, t), e && index_esm_Se(i, e), Object.defineProperty(i, "prototype", {
    writable: !1
  }), i;
}
function he(i) {
  return he = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, he(i);
}
function ht(i, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  i.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: i,
      writable: !0,
      configurable: !0
    }
  }), Object.defineProperty(i, "prototype", {
    writable: !1
  }), t && index_esm_be(i, t);
}
function Ye() {
  try {
    var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (Ye = function() {
    return !!i;
  })();
}
function index_esm_dt(i, t) {
  if (t && (typeof t == "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return ut(i);
}
function index_esm_be(i, t) {
  return index_esm_be = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, r) {
    return e.__proto__ = r, e;
  }, index_esm_be(i, t);
}
function index_esm_pt(i, t) {
  if (typeof i != "object" || !i)
    return i;
  var e = i[Symbol.toPrimitive];
  if (e !== void 0) {
    var r = e.call(i, t);
    if (typeof r != "object")
      return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(i);
}
function index_esm_t(i) {
  var t = index_esm_pt(i, "string");
  return typeof t == "symbol" ? t : t + "";
}
function index_esm_gt(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Ve = { exports: {} };
(function(i) {
  var t = Object.prototype.hasOwnProperty, e = "~";
  function r() {
  }
  Object.create && (r.prototype = /* @__PURE__ */ Object.create(null), new r().__proto__ || (e = !1));
  function n(o, l, _) {
    this.fn = o, this.context = l, this.once = _ || !1;
  }
  function a(o, l, _, c, b) {
    if (typeof _ != "function")
      throw new TypeError("The listener must be a function");
    var g = new n(_, c || o, b), T = e ? e + l : l;
    return o._events[T] ? o._events[T].fn ? o._events[T] = [o._events[T], g] : o._events[T].push(g) : (o._events[T] = g, o._eventsCount++), o;
  }
  function s(o, l) {
    --o._eventsCount === 0 ? o._events = new r() : delete o._events[l];
  }
  function u() {
    this._events = new r(), this._eventsCount = 0;
  }
  u.prototype.eventNames = function() {
    var l = [], _, c;
    if (this._eventsCount === 0) return l;
    for (c in _ = this._events)
      t.call(_, c) && l.push(e ? c.slice(1) : c);
    return Object.getOwnPropertySymbols ? l.concat(Object.getOwnPropertySymbols(_)) : l;
  }, u.prototype.listeners = function(l) {
    var _ = e ? e + l : l, c = this._events[_];
    if (!c) return [];
    if (c.fn) return [c.fn];
    for (var b = 0, g = c.length, T = new Array(g); b < g; b++)
      T[b] = c[b].fn;
    return T;
  }, u.prototype.listenerCount = function(l) {
    var _ = e ? e + l : l, c = this._events[_];
    return c ? c.fn ? 1 : c.length : 0;
  }, u.prototype.emit = function(l, _, c, b, g, T) {
    var E = e ? e + l : l;
    if (!this._events[E]) return !1;
    var d = this._events[E], A = arguments.length, N, C;
    if (d.fn) {
      switch (d.once && this.removeListener(l, d.fn, void 0, !0), A) {
        case 1:
          return d.fn.call(d.context), !0;
        case 2:
          return d.fn.call(d.context, _), !0;
        case 3:
          return d.fn.call(d.context, _, c), !0;
        case 4:
          return d.fn.call(d.context, _, c, b), !0;
        case 5:
          return d.fn.call(d.context, _, c, b, g), !0;
        case 6:
          return d.fn.call(d.context, _, c, b, g, T), !0;
      }
      for (C = 1, N = new Array(A - 1); C < A; C++)
        N[C - 1] = arguments[C];
      d.fn.apply(d.context, N);
    } else {
      var P = d.length, D;
      for (C = 0; C < P; C++)
        switch (d[C].once && this.removeListener(l, d[C].fn, void 0, !0), A) {
          case 1:
            d[C].fn.call(d[C].context);
            break;
          case 2:
            d[C].fn.call(d[C].context, _);
            break;
          case 3:
            d[C].fn.call(d[C].context, _, c);
            break;
          case 4:
            d[C].fn.call(d[C].context, _, c, b);
            break;
          default:
            if (!N) for (D = 1, N = new Array(A - 1); D < A; D++)
              N[D - 1] = arguments[D];
            d[C].fn.apply(d[C].context, N);
        }
    }
    return !0;
  }, u.prototype.on = function(l, _, c) {
    return a(this, l, _, c, !1);
  }, u.prototype.once = function(l, _, c) {
    return a(this, l, _, c, !0);
  }, u.prototype.removeListener = function(l, _, c, b) {
    var g = e ? e + l : l;
    if (!this._events[g]) return this;
    if (!_)
      return s(this, g), this;
    var T = this._events[g];
    if (T.fn)
      T.fn === _ && (!b || T.once) && (!c || T.context === c) && s(this, g);
    else {
      for (var E = 0, d = [], A = T.length; E < A; E++)
        (T[E].fn !== _ || b && !T[E].once || c && T[E].context !== c) && d.push(T[E]);
      d.length ? this._events[g] = d.length === 1 ? d[0] : d : s(this, g);
    }
    return this;
  }, u.prototype.removeAllListeners = function(l) {
    var _;
    return l ? (_ = e ? e + l : l, this._events[_] && s(this, _)) : (this._events = new r(), this._eventsCount = 0), this;
  }, u.prototype.off = u.prototype.removeListener, u.prototype.addListener = u.prototype.on, u.prefixed = e, u.EventEmitter = u, i.exports = u;
})(Ve);
var We = Ve.exports;
const index_esm_De = /* @__PURE__ */ index_esm_gt(We);
var U = {}, me = null, vt = /* @__PURE__ */ function(i) {
  function t() {
    return lt(this, t), ct(this, t, arguments);
  }
  return ht(t, i), index_esm_ft(t, [{
    key: "add",
    value: function(r) {
      r && (U[r.playerId] = r, Object.keys(U).length === 1 && this.setActive(r.playerId, !0));
    }
  }, {
    key: "remove",
    value: function(r) {
      r && (r.isUserActive, delete U[r.playerId]);
    }
  }, {
    key: "_iterate",
    value: function(r) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      for (var a in U)
        if (Object.prototype.hasOwnProperty.call(U, a)) {
          var s = U[a];
          if (n) {
            if (r(s))
              break;
          } else
            r(s);
        }
    }
  }, {
    key: "forEach",
    value: function(r) {
      this._iterate(r);
    }
  }, {
    key: "find",
    value: function(r) {
      var n = null;
      return this._iterate(function(a) {
        var s = r(a);
        return s && (n = a), s;
      }, !0), n;
    }
  }, {
    key: "findAll",
    value: function(r) {
      var n = [];
      return this._iterate(function(a) {
        r(a) && n.push(a);
      }), n;
    }
  }, {
    key: "setActive",
    value: function(r) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (U[r])
        return n ? this.forEach(function(a) {
          r === a.playerId ? (a.isUserActive = !0, a.isInstNext = !1) : a.isUserActive = !1;
        }) : U[r].isUserActive = n, r;
    }
  }, {
    key: "getActiveId",
    value: function() {
      for (var r = Object.keys(U), n = 0; n < r.length; n++) {
        var a = U[r[n]];
        if (a && a.isUserActive)
          return r[n];
      }
      return null;
    }
  }, {
    key: "setNext",
    value: function(r) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (U[r])
        return n ? this.forEach(function(a) {
          r === a.playerId ? (a.isUserActive = !1, a.isInstNext = !0) : a.isInstNext = !1;
        }) : U[r].isInstNext = n, r;
    }
  }], [{
    key: "getInstance",
    value: function() {
      return me || (me = new t()), me;
    }
  }]);
}(We.EventEmitter);
let index_esm_Re = null;
class Je extends (vt || Object.prototype.constructor) {
  constructor() {
    super(...arguments), this._ploys = [];
  }
  /**
   * @override
   */
  static getInstance() {
    return index_esm_Re || (index_esm_Re = new Je()), index_esm_Re;
  }
  _findIndexFromPloys(t) {
    let e = -1;
    const r = this._ploys;
    for (let n = 0; n < r.length; n++)
      if (r[n] === t) {
        e = n;
        break;
      }
    return e;
  }
  _checkStrategy(t) {
    return !(!(t != null && t.start) || !t.stop || this._findIndexFromPloys(t) > -1);
  }
  registerStrategy(t) {
    t && (Array.isArray(t) || (t = [t]), t.filter((e) => !!e).forEach((e) => {
      const { Strategy: r, config: n } = e;
      try {
        const a = new r(n, this);
        this._checkStrategy(a) && (a.start(), this._ploys.push(a));
      } catch (a) {
        console.log("InstStrategy Error:", a);
      }
    }));
  }
  unregisterStrategy(t) {
    if (t) {
      t.stop();
      const e = this._findIndexFromPloys(t);
      e > -1 && this._ploys.splice(e, 1);
    } else
      this._ploys.forEach((e) => {
        e.stop();
      }), this._ploys.splice(0, this._ploys.length);
  }
  setActive(t, e) {
    const r = super.setActive(t, e);
    return this.emit(
      "UPDATE_INST_ORDER"
      /* UPDATE_INST_ORDER */
    ), r;
  }
  setNext(t) {
    const e = super.setNext(t);
    return this.emit(
      "UPDATE_INST_ORDER"
      /* UPDATE_INST_ORDER */
    ), e;
  }
}
var index_esm_Te = /* @__PURE__ */ ((i) => (i.UPDATE_INST_ORDER = "UPDATE_INST_ORDER", i))(index_esm_Te || {});
class index_esm_mt {
  constructor(t, e) {
    this.config = t, this.instManager = e;
  }
}
const xe = 60, ke = 180, index_esm_Ie = 600, oe = 10;
class Ut extends index_esm_mt {
  constructor() {
    super(...arguments), this.config = null, this._timerId = null, this._activePlayer = null, this._nextPlayer = null;
  }
  start() {
    const { instManager: t } = this;
    this.stop(), t.on(index_esm_Te.UPDATE_INST_ORDER, () => {
      const e = t.findAll((n) => n.isUserActive), r = t.findAll((n) => n.isInstNext);
      e.length === 1 && r.length === 1 && (this._activePlayer = e[0], this._nextPlayer = r[0], this._execTask());
    });
  }
  stop() {
    this._clearTimer(), this.instManager.off(index_esm_Te.UPDATE_INST_ORDER);
  }
  _clearTimer() {
    this._timerId && (clearTimeout(this._timerId), this._timerId = null);
  }
  _startTimer() {
    this._timerId = setTimeout(() => {
      this._execTask();
    }, 1e3);
  }
  _execTask() {
    if (this._activePlayer && this._nextPlayer) {
      if (!this.config)
        return;
      const { nextBufferMin: t, scale: e, nextStartPos: r, nextStartBuffer: n } = this.config, a = this._nextPlayer.duration, s = this._activePlayer.currentTime, u = this._activePlayer.getBufferedRange();
      let o = t;
      s > r && u[1] > n ? (a <= xe ? o = t + oe * e.S : a > xe && a <= ke ? o = t + oe * e.M : a > ke && a <= index_esm_Ie ? o = t + oe * e.L : a > index_esm_Ie && (o = t + oe * e.XL), this._nextPlayer.emit(index_esm_Ke.CHANGE_FLYING_PLUGIN_CONFIG, {
        nextBufferLength: o
      }), this._clearTimer(), this._activePlayer = null, this._nextPlayer = null) : this._startTimer();
    }
  }
}
function je(i, t) {
  var e = Object.keys(i);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(i);
    t && (r = r.filter(function(n) {
      return Object.getOwnPropertyDescriptor(i, n).enumerable;
    })), e.push.apply(e, r);
  }
  return e;
}
function we(i) {
  for (var t = 1; t < arguments.length; t++) {
    var e = arguments[t] != null ? arguments[t] : {};
    t % 2 ? je(Object(e), !0).forEach(function(r) {
      index_esm_m(i, r, e[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(e)) : je(Object(e)).forEach(function(r) {
      Object.defineProperty(i, r, Object.getOwnPropertyDescriptor(e, r));
    });
  }
  return i;
}
function index_esm_B() {
  index_esm_B = function() {
    return i;
  };
  var i = {}, t = Object.prototype, e = t.hasOwnProperty, r = Object.defineProperty || function(h, f, p) {
    h[f] = p.value;
  }, n = typeof Symbol == "function" ? Symbol : {}, a = n.iterator || "@@iterator", s = n.asyncIterator || "@@asyncIterator", u = n.toStringTag || "@@toStringTag";
  function o(h, f, p) {
    return Object.defineProperty(h, f, {
      value: p,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), h[f];
  }
  try {
    o({}, "");
  } catch {
    o = function(f, p, w) {
      return f[p] = w;
    };
  }
  function l(h, f, p, w) {
    var v = f && f.prototype instanceof b ? f : b, O = Object.create(v.prototype), L = new Y(w || []);
    return r(O, "_invoke", {
      value: D(h, p, L)
    }), O;
  }
  function _(h, f, p) {
    try {
      return {
        type: "normal",
        arg: h.call(f, p)
      };
    } catch (w) {
      return {
        type: "throw",
        arg: w
      };
    }
  }
  i.wrap = l;
  var c = {};
  function b() {
  }
  function g() {
  }
  function T() {
  }
  var E = {};
  o(E, a, function() {
    return this;
  });
  var d = Object.getPrototypeOf, A = d && d(d(S([])));
  A && A !== t && e.call(A, a) && (E = A);
  var N = T.prototype = b.prototype = Object.create(E);
  function C(h) {
    ["next", "throw", "return"].forEach(function(f) {
      o(h, f, function(p) {
        return this._invoke(f, p);
      });
    });
  }
  function P(h, f) {
    function p(v, O, L, x) {
      var j = _(h[v], h, O);
      if (j.type !== "throw") {
        var k = j.arg, F = k.value;
        return F && typeof F == "object" && e.call(F, "__await") ? f.resolve(F.__await).then(function(R) {
          p("next", R, L, x);
        }, function(R) {
          p("throw", R, L, x);
        }) : f.resolve(F).then(function(R) {
          k.value = R, L(k);
        }, function(R) {
          return p("throw", R, L, x);
        });
      }
      x(j.arg);
    }
    var w;
    r(this, "_invoke", {
      value: function(v, O) {
        function L() {
          return new f(function(x, j) {
            p(v, O, x, j);
          });
        }
        return w = w ? w.then(L, L) : L();
      }
    });
  }
  function D(h, f, p) {
    var w = "suspendedStart";
    return function(v, O) {
      if (w === "executing")
        throw new Error("Generator is already running");
      if (w === "completed") {
        if (v === "throw")
          throw O;
        return ae();
      }
      for (p.method = v, p.arg = O; ; ) {
        var L = p.delegate;
        if (L) {
          var x = H(L, p);
          if (x) {
            if (x === c)
              continue;
            return x;
          }
        }
        if (p.method === "next")
          p.sent = p._sent = p.arg;
        else if (p.method === "throw") {
          if (w === "suspendedStart")
            throw w = "completed", p.arg;
          p.dispatchException(p.arg);
        } else
          p.method === "return" && p.abrupt("return", p.arg);
        w = "executing";
        var j = _(h, f, p);
        if (j.type === "normal") {
          if (w = p.done ? "completed" : "suspendedYield", j.arg === c)
            continue;
          return {
            value: j.arg,
            done: p.done
          };
        }
        j.type === "throw" && (w = "completed", p.method = "throw", p.arg = j.arg);
      }
    };
  }
  function H(h, f) {
    var p = f.method, w = h.iterator[p];
    if (w === void 0)
      return f.delegate = null, p === "throw" && h.iterator.return && (f.method = "return", f.arg = void 0, H(h, f), f.method === "throw") || p !== "return" && (f.method = "throw", f.arg = new TypeError("The iterator does not provide a '" + p + "' method")), c;
    var v = _(w, h.iterator, f.arg);
    if (v.type === "throw")
      return f.method = "throw", f.arg = v.arg, f.delegate = null, c;
    var O = v.arg;
    return O ? O.done ? (f[h.resultName] = O.value, f.next = h.nextLoc, f.method !== "return" && (f.method = "next", f.arg = void 0), f.delegate = null, c) : O : (f.method = "throw", f.arg = new TypeError("iterator result is not an object"), f.delegate = null, c);
  }
  function X(h) {
    var f = {
      tryLoc: h[0]
    };
    1 in h && (f.catchLoc = h[1]), 2 in h && (f.finallyLoc = h[2], f.afterLoc = h[3]), this.tryEntries.push(f);
  }
  function $(h) {
    var f = h.completion || {};
    f.type = "normal", delete f.arg, h.completion = f;
  }
  function Y(h) {
    this.tryEntries = [{
      tryLoc: "root"
    }], h.forEach(X, this), this.reset(!0);
  }
  function S(h) {
    if (h) {
      var f = h[a];
      if (f)
        return f.call(h);
      if (typeof h.next == "function")
        return h;
      if (!isNaN(h.length)) {
        var p = -1, w = function v() {
          for (; ++p < h.length; )
            if (e.call(h, p))
              return v.value = h[p], v.done = !1, v;
          return v.value = void 0, v.done = !0, v;
        };
        return w.next = w;
      }
    }
    return {
      next: ae
    };
  }
  function ae() {
    return {
      value: void 0,
      done: !0
    };
  }
  return g.prototype = T, r(N, "constructor", {
    value: T,
    configurable: !0
  }), r(T, "constructor", {
    value: g,
    configurable: !0
  }), g.displayName = o(T, u, "GeneratorFunction"), i.isGeneratorFunction = function(h) {
    var f = typeof h == "function" && h.constructor;
    return !!f && (f === g || (f.displayName || f.name) === "GeneratorFunction");
  }, i.mark = function(h) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(h, T) : (h.__proto__ = T, o(h, u, "GeneratorFunction")), h.prototype = Object.create(N), h;
  }, i.awrap = function(h) {
    return {
      __await: h
    };
  }, C(P.prototype), o(P.prototype, s, function() {
    return this;
  }), i.AsyncIterator = P, i.async = function(h, f, p, w, v) {
    v === void 0 && (v = Promise);
    var O = new P(l(h, f, p, w), v);
    return i.isGeneratorFunction(f) ? O : O.next().then(function(L) {
      return L.done ? L.value : O.next();
    });
  }, C(N), o(N, u, "Generator"), o(N, a, function() {
    return this;
  }), o(N, "toString", function() {
    return "[object Generator]";
  }), i.keys = function(h) {
    var f = Object(h), p = [];
    for (var w in f)
      p.push(w);
    return p.reverse(), function v() {
      for (; p.length; ) {
        var O = p.pop();
        if (O in f)
          return v.value = O, v.done = !1, v;
      }
      return v.done = !0, v;
    };
  }, i.values = S, Y.prototype = {
    constructor: Y,
    reset: function(h) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = !1, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach($), !h)
        for (var f in this)
          f.charAt(0) === "t" && e.call(this, f) && !isNaN(+f.slice(1)) && (this[f] = void 0);
    },
    stop: function() {
      this.done = !0;
      var h = this.tryEntries[0].completion;
      if (h.type === "throw")
        throw h.arg;
      return this.rval;
    },
    dispatchException: function(h) {
      if (this.done)
        throw h;
      var f = this;
      function p(j, k) {
        return O.type = "throw", O.arg = h, f.next = j, k && (f.method = "next", f.arg = void 0), !!k;
      }
      for (var w = this.tryEntries.length - 1; w >= 0; --w) {
        var v = this.tryEntries[w], O = v.completion;
        if (v.tryLoc === "root")
          return p("end");
        if (v.tryLoc <= this.prev) {
          var L = e.call(v, "catchLoc"), x = e.call(v, "finallyLoc");
          if (L && x) {
            if (this.prev < v.catchLoc)
              return p(v.catchLoc, !0);
            if (this.prev < v.finallyLoc)
              return p(v.finallyLoc);
          } else if (L) {
            if (this.prev < v.catchLoc)
              return p(v.catchLoc, !0);
          } else {
            if (!x)
              throw new Error("try statement without catch or finally");
            if (this.prev < v.finallyLoc)
              return p(v.finallyLoc);
          }
        }
      }
    },
    abrupt: function(h, f) {
      for (var p = this.tryEntries.length - 1; p >= 0; --p) {
        var w = this.tryEntries[p];
        if (w.tryLoc <= this.prev && e.call(w, "finallyLoc") && this.prev < w.finallyLoc) {
          var v = w;
          break;
        }
      }
      v && (h === "break" || h === "continue") && v.tryLoc <= f && f <= v.finallyLoc && (v = null);
      var O = v ? v.completion : {};
      return O.type = h, O.arg = f, v ? (this.method = "next", this.next = v.finallyLoc, c) : this.complete(O);
    },
    complete: function(h, f) {
      if (h.type === "throw")
        throw h.arg;
      return h.type === "break" || h.type === "continue" ? this.next = h.arg : h.type === "return" ? (this.rval = this.arg = h.arg, this.method = "return", this.next = "end") : h.type === "normal" && f && (this.next = f), c;
    },
    finish: function(h) {
      for (var f = this.tryEntries.length - 1; f >= 0; --f) {
        var p = this.tryEntries[f];
        if (p.finallyLoc === h)
          return this.complete(p.completion, p.afterLoc), $(p), c;
      }
    },
    catch: function(h) {
      for (var f = this.tryEntries.length - 1; f >= 0; --f) {
        var p = this.tryEntries[f];
        if (p.tryLoc === h) {
          var w = p.completion;
          if (w.type === "throw") {
            var v = w.arg;
            $(p);
          }
          return v;
        }
      }
      throw new Error("illegal catch attempt");
    },
    delegateYield: function(h, f, p) {
      return this.delegate = {
        iterator: S(h),
        resultName: f,
        nextLoc: p
      }, this.method === "next" && (this.arg = void 0), c;
    }
  }, i;
}
function index_esm_J(i) {
  "@babel/helpers - typeof";
  return index_esm_J = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, index_esm_J(i);
}
function index_esm_Me(i, t, e, r, n, a, s) {
  try {
    var u = i[a](s), o = u.value;
  } catch (l) {
    e(l);
    return;
  }
  u.done ? t(o) : Promise.resolve(o).then(r, n);
}
function index_esm_W(i) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, n) {
      var a = i.apply(t, e);
      function s(o) {
        index_esm_Me(a, r, n, s, u, "next", o);
      }
      function u(o) {
        index_esm_Me(a, r, n, s, u, "throw", o);
      }
      s(void 0);
    });
  };
}
function index_esm_Q(i, t) {
  if (!(i instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Be(i, t) {
  for (var e = 0; e < t.length; e++) {
    var r = t[e];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(i, Qe(r.key), r);
  }
}
function index_esm_ee(i, t, e) {
  return t && Be(i.prototype, t), e && Be(i, e), Object.defineProperty(i, "prototype", {
    writable: !1
  }), i;
}
function index_esm_m(i, t, e) {
  return t = Qe(t), t in i ? Object.defineProperty(i, t, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : i[t] = e, i;
}
function de(i, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  i.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: i,
      writable: !0,
      configurable: !0
    }
  }), Object.defineProperty(i, "prototype", {
    writable: !1
  }), t && ne(i, t);
}
function K(i) {
  return K = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, K(i);
}
function ne(i, t) {
  return ne = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(r, n) {
    return r.__proto__ = n, r;
  }, ne(i, t);
}
function Ze() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == "function")
    return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function ce(i, t, e) {
  return Ze() ? ce = Reflect.construct.bind() : ce = function(n, a, s) {
    var u = [null];
    u.push.apply(u, a);
    var o = Function.bind.apply(n, u), l = new o();
    return s && ne(l, s.prototype), l;
  }, ce.apply(null, arguments);
}
function index_esm_yt(i) {
  return Function.toString.call(i).indexOf("[native code]") !== -1;
}
function index_esm_Ce(i) {
  var t = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
  return index_esm_Ce = function(r) {
    if (r === null || !index_esm_yt(r))
      return r;
    if (typeof r != "function")
      throw new TypeError("Super expression must either be null or a function");
    if (typeof t < "u") {
      if (t.has(r))
        return t.get(r);
      t.set(r, n);
    }
    function n() {
      return ce(r, arguments, K(this).constructor);
    }
    return n.prototype = Object.create(r.prototype, {
      constructor: {
        value: n,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }), ne(n, r);
  }, index_esm_Ce(i);
}
function bt(i, t) {
  if (i == null)
    return {};
  var e = {}, r = Object.keys(i), n, a;
  for (a = 0; a < r.length; a++)
    n = r[a], !(t.indexOf(n) >= 0) && (e[n] = i[n]);
  return e;
}
function Tt(i, t) {
  if (i == null)
    return {};
  var e = bt(i, t), r, n;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(i);
    for (n = 0; n < a.length; n++)
      r = a[n], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(i, r) && (e[r] = i[r]);
  }
  return e;
}
function index_esm_y(i) {
  if (i === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return i;
}
function wt(i, t) {
  if (t && (typeof t == "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return index_esm_y(i);
}
function pe(i) {
  var t = Ze();
  return function() {
    var r = K(i), n;
    if (t) {
      var a = K(this).constructor;
      n = Reflect.construct(r, arguments, a);
    } else
      n = r.apply(this, arguments);
    return wt(this, n);
  };
}
function index_esm_Ct(i, t) {
  for (; !Object.prototype.hasOwnProperty.call(i, t) && (i = K(i), i !== null); )
    ;
  return i;
}
function le() {
  return typeof Reflect < "u" && Reflect.get ? le = Reflect.get.bind() : le = function(t, e, r) {
    var n = index_esm_Ct(t, e);
    if (n) {
      var a = Object.getOwnPropertyDescriptor(n, e);
      return a.get ? a.get.call(arguments.length < 3 ? t : r) : a.value;
    }
  }, le.apply(this, arguments);
}
function Ot(i, t) {
  if (i) {
    if (typeof i == "string")
      return Fe(i, t);
    var e = Object.prototype.toString.call(i).slice(8, -1);
    if (e === "Object" && i.constructor && (e = i.constructor.name), e === "Map" || e === "Set")
      return Array.from(i);
    if (e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))
      return Fe(i, t);
  }
}
function Fe(i, t) {
  (t == null || t > i.length) && (t = i.length);
  for (var e = 0, r = new Array(t); e < t; e++)
    r[e] = i[e];
  return r;
}
function Pt(i, t) {
  var e = typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
  if (!e) {
    if (Array.isArray(i) || (e = Ot(i)) || t) {
      e && (i = e);
      var r = 0, n = function() {
      };
      return {
        s: n,
        n: function() {
          return r >= i.length ? {
            done: !0
          } : {
            done: !1,
            value: i[r++]
          };
        },
        e: function(o) {
          throw o;
        },
        f: n
      };
    }
    throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  var a = !0, s = !1, u;
  return {
    s: function() {
      e = e.call(i);
    },
    n: function() {
      var o = e.next();
      return a = o.done, o;
    },
    e: function(o) {
      s = !0, u = o;
    },
    f: function() {
      try {
        !a && e.return != null && e.return();
      } finally {
        if (s)
          throw u;
      }
    }
  };
}
function Et(i, t) {
  if (typeof i != "object" || i === null)
    return i;
  var e = i[Symbol.toPrimitive];
  if (e !== void 0) {
    var r = e.call(i, t || "default");
    if (typeof r != "object")
      return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(i);
}
function Qe(i) {
  var t = Et(i, "string");
  return typeof t == "symbol" ? t : String(t);
}
function fe() {
  var i, t, e = new Promise(function(r, n) {
    i = r, t = n;
  });
  return e.used = !1, e.resolve = function() {
    return e.used = !0, i.apply(void 0, arguments);
  }, e.reject = function() {
    return e.used = !0, t.apply(void 0, arguments);
  }, e;
}
var se = {
  DEBUG: 1,
  LOG: 2,
  WARN: 3,
  ERROR: 4
}, Dt = 200 * 1024, At = ["Boolean", "Number", "String", "Undefined", "Null", "Date", "Object"], et = /* @__PURE__ */ function() {
  function i(t, e) {
    index_esm_Q(this, i), this.name = t || "", this._prefix = "[".concat(this.name, "]"), this.logCacheLevel = (e == null ? void 0 : e.logCacheLevel) || 3, this.logMaxSize = (e == null ? void 0 : e.logMaxSize) || Dt, this.logSize = 0, this.logTextArray = [];
  }
  return index_esm_ee(i, [{
    key: "debug",
    value: function() {
      for (var e, r = arguments.length, n = new Array(r), a = 0; a < r; a++)
        n[a] = arguments[a];
      this.logCache.apply(this, [se.DEBUG].concat(n)), !i.disabled && (e = console).debug.apply(e, [this._prefix, index_esm_te()].concat(n));
    }
  }, {
    key: "log",
    value: function() {
      for (var e, r = arguments.length, n = new Array(r), a = 0; a < r; a++)
        n[a] = arguments[a];
      this.logCache.apply(this, [se.LOG].concat(n)), !i.disabled && (e = console).log.apply(e, [this._prefix, index_esm_te()].concat(n));
    }
  }, {
    key: "warn",
    value: function() {
      for (var e, r = arguments.length, n = new Array(r), a = 0; a < r; a++)
        n[a] = arguments[a];
      this.logCache.apply(this, [se.WARN].concat(n)), !i.disabled && (e = console).warn.apply(e, [this._prefix, index_esm_te()].concat(n));
    }
  }, {
    key: "error",
    value: function() {
      for (var e, r = arguments.length, n = new Array(r), a = 0; a < r; a++)
        n[a] = arguments[a];
      this.logCache.apply(this, [se.ERROR].concat(n)), !i.disabled && (e = console).error.apply(e, [this._prefix, index_esm_te()].concat(n));
    }
  }, {
    key: "logCache",
    value: function(e) {
      if (!(e < this.logCacheLevel)) {
        var r = "";
        try {
          for (var n = arguments.length, a = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++)
            a[s - 1] = arguments[s];
          var u = a.map(function(l) {
            return tt(l);
          });
          r = this._prefix + index_esm_te() + JSON.stringify(u);
        } catch {
          return;
        }
        if (e >= this.logCacheLevel && (this.logSize += r.length, this.logTextArray.push(r)), this.logSize > this.logMaxSize) {
          var o = this.logTextArray.shift();
          this.logSize -= o.length;
        }
      }
    }
  }, {
    key: "getLogCache",
    value: function() {
      var e = this.logTextArray.join(`
`);
      return this.reset(), e;
    }
  }, {
    key: "reset",
    value: function() {
      this.logTextArray = [], this.logSize = 0;
    }
  }, {
    key: "table",
    value: function() {
      var e;
      i.disabled || (console.group(this._prefix), (e = console).table.apply(e, arguments), console.groupEnd());
    }
  }, {
    key: "setLogLevel",
    value: function(e) {
      this.logCacheLevel = e;
    }
  }], [{
    key: "enable",
    value: function() {
      i.disabled = !1;
    }
  }, {
    key: "disable",
    value: function() {
      i.disabled = !0;
    }
  }]), i;
}();
index_esm_m(et, "disabled", !0);
function index_esm_te() {
  return (/* @__PURE__ */ new Date()).toLocaleString();
}
function Lt(i) {
  if (index_esm_J(i) !== "object")
    return i;
  var t = Object.prototype.toString.call(i).slice(8, -1);
  switch (t) {
    case "Array":
    case "Uint8Array":
    case "ArrayBuffer":
      return t + "[" + i.length + "]";
    case "Object":
      return "{}";
    default:
      return t;
  }
}
function tt(i, t, e) {
  e || (e = 1), t || (t = 2);
  var r = {};
  if (!i || index_esm_J(i) !== "object")
    return i;
  var n = Object.prototype.toString.call(i).slice(8, -1);
  if (!At.includes(n))
    return n;
  if (!(e > t)) {
    for (var a in i)
      Object.prototype.hasOwnProperty.call(i, a) && (e === t ? r[a] = Lt(i[a]) : index_esm_J(i[a]) === "object" ? r[a] = tt(i[a], t, e + 1) : r[a] = i[a]);
    return r;
  }
}
var index_esm_q = {
  FETCH: "fetch",
  XHR: "xhr"
}, index_esm_Z = {
  ARRAY_BUFFER: "arraybuffer",
  TEXT: "text",
  JSON: "json"
}, G = /* @__PURE__ */ function(i) {
  de(e, i);
  var t = pe(e);
  function e(r, n, a, s) {
    var u;
    return index_esm_Q(this, e), u = t.call(this, s), index_esm_m(index_esm_y(u), "retryCount", 0), index_esm_m(index_esm_y(u), "isTimeout", !1), index_esm_m(index_esm_y(u), "loaderType", index_esm_q.FETCH), index_esm_m(index_esm_y(u), "startTime", 0), index_esm_m(index_esm_y(u), "endTime", 0), index_esm_m(index_esm_y(u), "options", {}), u.url = r, u.request = n, u.response = a, u;
  }
  return index_esm_ee(e);
}(/* @__PURE__ */ index_esm_Ce(Error)), rt = Object.prototype.toString;
function Nt(i) {
  return i !== null && index_esm_J(i) === "object";
}
function Ue(i) {
  if (rt.call(i) !== "[object Object]")
    return !1;
  var t = Object.getPrototypeOf(i);
  return t === null || t === Object.prototype;
}
function St(i) {
  return rt.call(i) === "[object Date]";
}
function nt(i) {
  if (!(!i || i[0] === null || i[0] === void 0 || i[0] === 0 && (i[1] === null || i[1] === void 0))) {
    var t = "bytes=" + i[0] + "-";
    return i[1] && (t += i[1]), t;
  }
}
function Ge(i) {
  return encodeURIComponent(i).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function it(i, t) {
  if (i) {
    if (!t)
      return i;
    var e, r = Object.keys(t).map(function(a) {
      if (e = t[a], e != null)
        return Array.isArray(e) ? a = a + "[]" : e = [e], e.map(function(s) {
          return St(s) ? s = s.toISOString() : Nt(s) && (s = JSON.stringify(s)), "".concat(Ge(a), "=").concat(Ge(s));
        }).join("&");
    }).filter(Boolean).join("&");
    if (r) {
      var n = i.indexOf("#");
      n !== -1 && (i = i.slice(0, n)), i += (i.indexOf("?") === -1 ? "?" : "&") + r;
    }
    return i;
  }
}
function index_esm_Oe(i, t, e, r, n, a, s, u, o, l, _) {
  n = n != null ? parseFloat(n) : null, r = parseInt(r || "0", 10), Number.isNaN(r) && (r = 0);
  var c = {
    range: o,
    vid: l,
    index: u,
    contentLength: r,
    age: n,
    startTime: a,
    firstByteTime: s,
    endTime: Date.now(),
    priOptions: _
  };
  return {
    data: i,
    done: t,
    options: c,
    response: e
  };
}
function index_esm_Pe(i, t) {
  return Math.round(i * 8 * 1e3 / t / 1024);
}
var ie = {
  ERROR: "error",
  TTFB: "core.ttfb",
  LOAD_START: "core.loadstart",
  LOAD_RESPONSE_HEADERS: "core.loadresponseheaders",
  LOAD_COMPLETE: "core.loadcomplete",
  LOAD_RETRY: "core.loadretry",
  SOURCEBUFFER_CREATED: "core.sourcebuffercreated",
  ANALYZE_DURATION_EXCEEDED: "core.analyzedurationexceeded",
  REMOVE_BUFFER: "core.removebuffer",
  BUFFEREOS: "core.buffereos",
  KEYFRAME: "core.keyframe",
  METADATA_PARSED: "core.metadataparsed",
  SEI: "core.sei",
  SEI_IN_TIME: "core.seiintime",
  FLV_SCRIPT_DATA: "core.flvscriptdata",
  LOWDECODE: "core.lowdecode",
  SWITCH_URL_SUCCESS: "core.switchurlsuccess",
  SWITCH_URL_FAILED: "core.switchurlfailed",
  SPEED: "core.speed",
  HLS_MANIFEST_LOADED: "core.hlsmanifestloaded",
  HLS_LEVEL_LOADED: "core.hlslevelloaded",
  DEMUXED_TRACK: "core.demuxedtrack",
  STREAM_EXCEPTION: "core.streamexception",
  LARGE_AV_FIRST_FRAME_GAP_DETECT: "LARGE_AV_FIRST_FRAME_GAP_DETECT",
  LARGE_VIDEO_DTS_GAP_DETECT: "LARGE_VIDEO_DTS_GAP_DETECT",
  LARGE_AUDIO_DTS_GAP_DETECT: "LARGE_AUDIO_DTS_GAP_DETECT",
  AUDIO_GAP_DETECT: "AUDIO_GAP_DETECT",
  AUDIO_OVERLAP_DETECT: "AUDIO_OVERLAP_DETECT",
  MAX_DTS_DELTA_WITH_NEXT_SEGMENT_DETECT: "MAX_DTS_DELTA_WITH_NEXT_SEGMENT_DETECT",
  REAL_TIME_SPEED: "real_time_speed"
}, index_esm_He = 2 * 1024 * 1024, index_esm_Ee = /* @__PURE__ */ function(i) {
  de(e, i);
  var t = pe(e);
  function e() {
    var r;
    return index_esm_Q(this, e), r = t.call(this), index_esm_m(index_esm_y(r), "_abortController", null), index_esm_m(index_esm_y(r), "_timeoutTimer", null), index_esm_m(index_esm_y(r), "_reader", null), index_esm_m(index_esm_y(r), "_response", null), index_esm_m(index_esm_y(r), "_aborted", !1), index_esm_m(index_esm_y(r), "_index", -1), index_esm_m(index_esm_y(r), "_range", null), index_esm_m(index_esm_y(r), "_receivedLength", 0), index_esm_m(index_esm_y(r), "_running", !1), index_esm_m(index_esm_y(r), "_logger", null), index_esm_m(index_esm_y(r), "_vid", ""), index_esm_m(index_esm_y(r), "_onProcessMinLen", 0), index_esm_m(index_esm_y(r), "_onCancel", null), index_esm_m(index_esm_y(r), "_priOptions", null), r;
  }
  return index_esm_ee(e, [{
    key: "load",
    value: function(n) {
      var a, s = this, u = n.url, o = n.vid, l = n.timeout, _ = n.responseType, c = n.onProgress, b = n.index, g = n.onTimeout, T = n.onCancel, E = n.range, d = n.transformResponse, A = n.request, N = n.params, C = n.logger, P = n.method, D = n.headers, H = n.body, X = n.mode, $ = n.credentials, Y = n.cache, S = n.redirect, ae = n.referrer, h = n.referrerPolicy, f = n.onProcessMinLen, p = n.priOptions;
      this._logger = C, this._aborted = !1, this._onProcessMinLen = f, this._onCancel = T, this._abortController = typeof AbortController < "u" && new AbortController(), this._running = !0, this._index = b, this._range = E || [0, 0], this._vid = o || u, this._priOptions = p || {};
      var w = {
        method: P,
        headers: D,
        body: H,
        mode: X,
        credentials: $,
        cache: Y,
        redirect: S,
        referrer: ae,
        referrerPolicy: h,
        signal: (a = this._abortController) === null || a === void 0 ? void 0 : a.signal
      }, v = !1;
      clearTimeout(this._timeoutTimer), u = it(u, N);
      var O = nt(E);
      O && (A ? D = A.headers : D = w.headers = w.headers || (Headers ? new Headers() : {}), Headers && D instanceof Headers ? D.append("Range", O) : D.Range = O), l && (this._timeoutTimer = setTimeout(function() {
        if (v = !0, s.cancel(), g) {
          var x = new G(u, w, null, "timeout");
          x.isTimeout = !0, g(x, {
            index: s._index,
            range: s._range,
            vid: s._vid,
            priOptions: s._priOptions
          });
        }
      }, l));
      var L = Date.now();
      return this._logger.debug("[fetch load start], index,", b, ",range,", E), new Promise(function(x, j) {
        fetch(A || u, A ? void 0 : w).then(/* @__PURE__ */ function() {
          var k = index_esm_W(/* @__PURE__ */ index_esm_B().mark(function F(R) {
            var _e, z, ge, Le;
            return index_esm_B().wrap(function(I) {
              for (; ; )
                switch (I.prev = I.next) {
                  case 0:
                    if (clearTimeout(s._timeoutTimer), s._response = R, !(s._aborted || !s._running)) {
                      I.next = 4;
                      break;
                    }
                    return I.abrupt("return");
                  case 4:
                    if (d && (R = d(R, u) || R), R.ok) {
                      I.next = 7;
                      break;
                    }
                    throw new G(u, w, R, "bad network response");
                  case 7:
                    if (_e = Date.now(), _ !== index_esm_Z.TEXT) {
                      I.next = 15;
                      break;
                    }
                    return I.next = 11, R.text();
                  case 11:
                    z = I.sent, s._running = !1, I.next = 37;
                    break;
                  case 15:
                    if (_ !== index_esm_Z.JSON) {
                      I.next = 22;
                      break;
                    }
                    return I.next = 18, R.json();
                  case 18:
                    z = I.sent, s._running = !1, I.next = 37;
                    break;
                  case 22:
                    if (!c) {
                      I.next = 29;
                      break;
                    }
                    return s.resolve = x, s.reject = j, s._loadChunk(R, c, L, _e), I.abrupt("return");
                  case 29:
                    return I.next = 31, R.arrayBuffer();
                  case 31:
                    z = I.sent, z = new Uint8Array(z), s._running = !1, ge = Date.now() - L, Le = index_esm_Pe(z.byteLength, ge), s.emit(ie.REAL_TIME_SPEED, {
                      speed: Le,
                      len: z.byteLength,
                      time: ge,
                      vid: s._vid,
                      index: s._index,
                      range: s._range,
                      priOptions: s._priOptions
                    });
                  case 37:
                    s._logger.debug("[fetch load end], index,", b, ",range,", E), x(index_esm_Oe(z, !0, R, R.headers.get("Content-Length"), R.headers.get("age"), L, _e, b, E, s._vid, s._priOptions));
                  case 39:
                  case "end":
                    return I.stop();
                }
            }, F);
          }));
          return function(F) {
            return k.apply(this, arguments);
          };
        }()).catch(function(k) {
          var F;
          clearTimeout(s._timeoutTimer), s._running = !1, !(s._aborted && !v) && (k = k instanceof G ? k : new G(u, w, null, (F = k) === null || F === void 0 ? void 0 : F.message), k.startTime = L, k.endTime = Date.now(), k.isTimeout = v, k.options = {
            index: s._index,
            range: s._range,
            vid: s._vid,
            priOptions: s._priOptions
          }, j(k));
        });
      });
    }
  }, {
    key: "cancel",
    value: function() {
      var r = index_esm_W(/* @__PURE__ */ index_esm_B().mark(function a() {
        return index_esm_B().wrap(function(u) {
          for (; ; )
            switch (u.prev = u.next) {
              case 0:
                if (!this._aborted) {
                  u.next = 2;
                  break;
                }
                return u.abrupt("return");
              case 2:
                if (this._aborted = !0, this._running = !1, !this._response) {
                  u.next = 14;
                  break;
                }
                if (u.prev = 5, !this._reader) {
                  u.next = 9;
                  break;
                }
                return u.next = 9, this._reader.cancel();
              case 9:
                u.next = 13;
                break;
              case 11:
                u.prev = 11, u.t0 = u.catch(5);
              case 13:
                this._response = this._reader = null;
              case 14:
                if (this._abortController) {
                  try {
                    this._abortController.abort();
                  } catch {
                  }
                  this._abortController = null;
                }
                this._onCancel && this._onCancel({
                  index: this._index,
                  range: this._range,
                  vid: this._vid,
                  priOptions: this._priOptions
                });
              case 16:
              case "end":
                return u.stop();
            }
        }, a, this, [[5, 11]]);
      }));
      function n() {
        return r.apply(this, arguments);
      }
      return n;
    }()
  }, {
    key: "_loadChunk",
    value: function(n, a, s, u) {
      var o = this;
      if (!n.body || !n.body.getReader) {
        this._running = !1;
        var l = new G(n.url, "", n, "onProgress of bad response.body.getReader");
        l.options = {
          index: this._index,
          range: this._range,
          vid: this._vid,
          priOptions: this._priOptions
        }, this.reject(l);
        return;
      }
      this._onProcessMinLen > 0 && (this._cache = new Uint8Array(index_esm_He), this._writeIdx = 0);
      var _ = this._reader = n.body.getReader(), c, b, g, T = /* @__PURE__ */ function() {
        var E = index_esm_W(/* @__PURE__ */ index_esm_B().mark(function d() {
          var A, N, C, P, D, H, X, $;
          return index_esm_B().wrap(function(S) {
            for (; ; )
              switch (S.prev = S.next) {
                case 0:
                  return b = Date.now(), S.prev = 1, S.next = 4, _.read();
                case 4:
                  c = S.sent, g = Date.now(), S.next = 13;
                  break;
                case 8:
                  return S.prev = 8, S.t0 = S.catch(1), g = Date.now(), o._aborted || (o._running = !1, S.t0.options = {
                    index: o._index,
                    range: o._range,
                    vid: o._vid,
                    priOptions: o._priOptions
                  }, o.reject(S.t0)), S.abrupt("return");
                case 13:
                  if (N = ((A = o._range) === null || A === void 0 ? void 0 : A.length) > 0 ? o._range[0] : 0, C = N + o._receivedLength, !o._aborted) {
                    S.next = 19;
                    break;
                  }
                  return o._running = !1, a(void 0, !1, {
                    range: [C, C],
                    vid: o._vid,
                    index: o._index,
                    startTime: b,
                    endTime: g,
                    st: s,
                    firstByteTime: u,
                    priOptions: o._priOptions
                  }, n), S.abrupt("return");
                case 19:
                  P = c.value ? c.value.byteLength : 0, o._receivedLength += P, o._logger.debug("【fetchLoader,onProgress call】,task,", o._range, ", start,", C, ", end,", N + o._receivedLength, ", done,", c.done), o._onProcessMinLen > 0 ? o._writeIdx + P >= o._onProcessMinLen || c.done ? (D = new Uint8Array(o._writeIdx + P), D.set(o._cache.slice(0, o._writeIdx), 0), P > 0 && D.set(c.value, o._writeIdx), o._writeIdx = 0, o._logger.debug("【fetchLoader,onProgress enough】,done,", c.done, ",len,", D.byteLength, ", writeIdx,", o._writeIdx)) : P > 0 && o._writeIdx + P < index_esm_He ? (o._cache.set(c.value, o._writeIdx), o._writeIdx += P, o._logger.debug("【fetchLoader,onProgress cache】,len,", P, ", writeIdx,", o._writeIdx)) : P > 0 && (H = new Uint8Array(o._writeIdx + P + 2048), o._logger.debug("【fetchLoader,onProgress extra start】,size,", o._writeIdx + P + 2048, ", datalen,", P, ", writeIdx,", o._writeIdx), H.set(o._cache.slice(0, o._writeIdx), 0), P > 0 && H.set(c.value, o._writeIdx), o._writeIdx += P, delete o._cache, o._cache = H, o._logger.debug("【fetchLoader,onProgress extra end】,len,", P, ", writeIdx,", o._writeIdx)) : D = c.value, (D && D.byteLength > 0 || c.done) && a(D, c.done, {
                    range: [o._range[0] + o._receivedLength - (D ? D.byteLength : 0), o._range[0] + o._receivedLength],
                    vid: o._vid,
                    index: o._index,
                    startTime: b,
                    endTime: g,
                    st: s,
                    firstByteTime: u,
                    priOptions: o._priOptions
                  }, n), c.done ? (X = Date.now() - s, $ = index_esm_Pe(o._receivedLength, X), o.emit(ie.REAL_TIME_SPEED, {
                    speed: $,
                    len: o._receivedLength,
                    time: X,
                    vid: o._vid,
                    index: o._index,
                    range: o._range,
                    priOptions: o._priOptions
                  }), o._running = !1, o._logger.debug("[fetchLoader onProgress end],task,", o._range, ",done,", c.done), o.resolve(index_esm_Oe(c, !0, n, n.headers.get("Content-Length"), n.headers.get("age"), s, u, o._index, o._range, o._vid, o._priOptions))) : T();
                case 25:
                case "end":
                  return S.stop();
              }
          }, d, null, [[1, 8]]);
        }));
        return function() {
          return E.apply(this, arguments);
        };
      }();
      T();
    }
  }, {
    key: "receiveLen",
    get: function() {
      return this._receivedLength;
    }
  }, {
    key: "running",
    get: function() {
      return this._running;
    },
    set: function(n) {
      this._running = n;
    }
  }], [{
    key: "isSupported",
    value: function() {
      return typeof fetch < "u";
    }
  }]), e;
}(index_esm_De);
function Rt(i) {
  return we({
    loaderType: index_esm_q.FETCH,
    retry: 0,
    retryDelay: 0,
    timeout: 0,
    request: null,
    onTimeout: void 0,
    onProgress: void 0,
    onRetryError: void 0,
    transformRequest: void 0,
    transformResponse: void 0,
    transformError: void 0,
    responseType: index_esm_Z.TEXT,
    range: void 0,
    url: "",
    params: void 0,
    method: "GET",
    headers: {},
    body: void 0,
    mode: void 0,
    credentials: void 0,
    cache: void 0,
    redirect: void 0,
    referrer: void 0,
    referrerPolicy: void 0,
    integrity: void 0,
    onProcessMinLen: 0
  }, i);
}
var xt = /* @__PURE__ */ function(i) {
  de(e, i);
  var t = pe(e);
  function e() {
    var r;
    return index_esm_Q(this, e), r = t.call(this), index_esm_m(index_esm_y(r), "_xhr", null), index_esm_m(index_esm_y(r), "_aborted", !1), index_esm_m(index_esm_y(r), "_timeoutTimer", null), index_esm_m(index_esm_y(r), "_range", null), index_esm_m(index_esm_y(r), "_receivedLength", 0), index_esm_m(index_esm_y(r), "_url", null), index_esm_m(index_esm_y(r), "_onProgress", null), index_esm_m(index_esm_y(r), "_index", -1), index_esm_m(index_esm_y(r), "_headers", null), index_esm_m(index_esm_y(r), "_currentChunkSizeKB", 384), index_esm_m(index_esm_y(r), "_timeout", null), index_esm_m(index_esm_y(r), "_xhr", null), index_esm_m(index_esm_y(r), "_withCredentials", null), index_esm_m(index_esm_y(r), "_startTime", -1), index_esm_m(index_esm_y(r), "_loadCompleteResolve", null), index_esm_m(index_esm_y(r), "_loadCompleteReject", null), index_esm_m(index_esm_y(r), "_runing", !1), index_esm_m(index_esm_y(r), "_logger", !1), index_esm_m(index_esm_y(r), "_vid", ""), index_esm_m(index_esm_y(r), "_responseType", void 0), index_esm_m(index_esm_y(r), "_credentials", void 0), index_esm_m(index_esm_y(r), "_method", void 0), index_esm_m(index_esm_y(r), "_transformResponse", void 0), index_esm_m(index_esm_y(r), "_firstRtt", void 0), index_esm_m(index_esm_y(r), "_onCancel", null), index_esm_m(index_esm_y(r), "_priOptions", null), r;
  }
  return index_esm_ee(e, [{
    key: "load",
    value: function(n) {
      var a = this;
      clearTimeout(this._timeoutTimer), this._logger = n.logger, this._range = n.range, this._onProgress = n.onProgress, this._index = n.index, this._headers = n.headers, this._withCredentials = n.credentials === "include" || n.credentials === "same-origin", this._body = n.body || null, n.method && (this._method = n.method), this._timeout = n.timeout || null, this._runing = !0, this._vid = n.vid || n.url, this._responseType = n.responseType, this._firstRtt = -1, this._onTimeout = n.onTimeout, this._onCancel = n.onCancel, this._request = n.request, this._priOptions = n.priOptions || {}, this._logger.debug("【xhrLoader task】, range", this._range), this._url = it(n.url, n.params);
      var s = Date.now();
      return new Promise(function(u, o) {
        a._loadCompleteResolve = u, a._loadCompleteReject = o, a._startLoad();
      }).catch(function(u) {
        if (clearTimeout(a._timeoutTimer), a._runing = !1, !a._aborted)
          throw u = u instanceof G ? u : new G(a._url, a._request), u.startTime = s, u.endTime = Date.now(), u.options = {
            index: a._index,
            vid: a._vid,
            priOptions: a._priOptions
          }, u;
      });
    }
  }, {
    key: "_startLoad",
    value: function() {
      var n = null;
      if (this._responseType === index_esm_Z.ARRAY_BUFFER && this._range && this._range.length > 1)
        if (this._onProgress) {
          this._firstRtt = -1;
          var a = this._currentChunkSizeKB * 1024, s = this._range[0] + this._receivedLength, u = this._range[1];
          a < this._range[1] - s && (u = s + a), n = [s, u], this._logger.debug("[xhr_loader->],tast :", this._range, ", SubRange, ", n);
        } else
          n = this._range, this._logger.debug("[xhr_loader->],tast :", this._range, ", allRange, ", n);
      this._internalOpen(n);
    }
  }, {
    key: "_internalOpen",
    value: function(n) {
      var a = this;
      try {
        this._startTime = Date.now();
        var s = this._xhr = new XMLHttpRequest();
        s.open(this._method || "GET", this._url, !0), s.responseType = this._responseType, this._timeout && (s.timeout = this._timeout), s.withCredentials = this._withCredentials, s.onload = this._onLoad.bind(this), s.onreadystatechange = this._onReadyStatechange.bind(this), s.onerror = function(l) {
          var _, c, b;
          a._running = !1;
          var g = new G(a._url, a._request, l == null || (_ = l.currentTarget) === null || _ === void 0 ? void 0 : _.response, "xhr.onerror.status:" + (l == null || (c = l.currentTarget) === null || c === void 0 ? void 0 : c.status) + ",statusText," + (l == null || (b = l.currentTarget) === null || b === void 0 ? void 0 : b.statusText));
          g.options = {
            index: a._index,
            range: a._range,
            vid: a._vid,
            priOptions: a._priOptions
          }, a._loadCompleteReject(g);
        }, s.ontimeout = function(l) {
          a.cancel();
          var _ = new G(a._url, a._request, {
            status: 408
          }, "timeout");
          a._onTimeout && (_.isTimeout = !0, a._onTimeout(_, {
            index: a._index,
            range: a._range,
            vid: a._vid,
            priOptions: a._priOptions
          })), _.options = {
            index: a._index,
            range: a._range,
            vid: a._vid,
            priOptions: a._priOptions
          }, a._loadCompleteReject(_);
        };
        var u = this._headers || {}, o = nt(n);
        o && (u.Range = o), u && Object.keys(u).forEach(function(l) {
          s.setRequestHeader(l, u[l]);
        }), this._logger.debug("[xhr.send->] tast,", this._range, ",load sub range, ", n), s.send(this._body);
      } catch (l) {
        l.options = {
          index: this._index,
          range: n,
          vid: this._vid,
          priOptions: this._priOptions
        }, this._loadCompleteReject(l);
      }
    }
  }, {
    key: "_onReadyStatechange",
    value: function(n) {
      var a = n.target;
      a.readyState === 2 && this._firstRtt < 0 && (this._firstRtt = Date.now());
    }
  }, {
    key: "_onLoad",
    value: function(n) {
      var a, s = n.target.status;
      if (s < 200 || s > 299) {
        var u = new G(this._url, null, we(we({}, n.target.response), {}, {
          status: s
        }), "bad response,status:" + s);
        return u.options = {
          index: this._index,
          range: this._range,
          vid: this._vid,
          priOptions: this._priOptions
        }, this._loadCompleteReject(u);
      }
      var o = null, l = !1, _, c = ((a = this._range) === null || a === void 0 ? void 0 : a.length) > 0 ? this._range[0] : 0;
      if (this._responseType === index_esm_Z.ARRAY_BUFFER) {
        var b, g = new Uint8Array(n.target.response);
        if (_ = c + this._receivedLength, g && g.byteLength > 0) {
          this._receivedLength += g.byteLength;
          var T = Date.now() - this._startTime, E = index_esm_Pe(this._receivedLength, T);
          this.emit(ie.REAL_TIME_SPEED, {
            speed: E,
            len: this._receivedLength,
            time: T,
            vid: this._vid,
            index: this._index,
            range: [_, c + this._receivedLength],
            priOptions: this._priOptions
          });
        }
        o = g, ((b = this._range) === null || b === void 0 ? void 0 : b.length) > 1 && this._range[1] && this._receivedLength < this._range[1] - this._range[0] ? l = !1 : l = !0, this._logger.debug("[xhr load done->], tast :", this._range, ", start", _, "end ", c + this._receivedLength, ",dataLen,", g ? g.byteLength : 0, ",receivedLength", this._receivedLength, ",index,", this._index, ", done,", l);
      } else
        l = !0, o = n.target.response;
      var d = {
        ok: s >= 200 && s < 300,
        status: s,
        statusText: this._xhr.statusText,
        url: this._xhr.responseURL,
        headers: this._getHeaders(this._xhr),
        body: this._xhr.response
      };
      this._transformResponse && (d = this._transformResponse(d, this._url) || d), this._onProgress && this._onProgress(o, l, {
        index: this._index,
        vid: this._vid,
        range: [_, c + this._receivedLength],
        startTime: this._startTime,
        endTime: Date.now(),
        priOptions: this._priOptions
      }, d), l ? (this._runing = !1, this._loadCompleteResolve && this._loadCompleteResolve(index_esm_Oe(this._onProgress ? null : o, l, d, d.headers["content-length"], d.headers.age, this._startTime, this._firstRtt, this._index, this._range, this._vid, this._priOptions))) : this._startLoad();
    }
  }, {
    key: "cancel",
    value: function() {
      if (!this._aborted && (this._aborted = !0, this._runing = !1, le(K(e.prototype), "removeAllListeners", this).call(this), this._onCancel && this._onCancel({
        index: this._index,
        range: this._range,
        vid: this._vid,
        priOptions: this._priOptions
      }), this._xhr))
        return this._xhr.abort();
    }
  }, {
    key: "receiveLen",
    get: function() {
      return this._receivedLength;
    }
  }, {
    key: "running",
    get: function() {
      return this._running;
    },
    set: function(n) {
      this._running = n;
    }
  }, {
    key: "_getHeaders",
    value: function(n) {
      var a = n.getAllResponseHeaders().trim().split(`\r
`), s = {}, u = Pt(a), o;
      try {
        for (u.s(); !(o = u.n()).done; ) {
          var l = o.value, _ = l.split(": ");
          s[_[0].toLowerCase()] = _.slice(1).join(": ");
        }
      } catch (c) {
        u.e(c);
      } finally {
        u.f();
      }
      return s;
    }
  }], [{
    key: "isSupported",
    value: function() {
      return typeof XMLHttpRequest < "u";
    }
  }]), e;
}(index_esm_De), kt = ["retry", "retryDelay", "onRetryError", "transformError"], It = /* @__PURE__ */ function() {
  function i(t, e) {
    index_esm_Q(this, i), this.promise = fe(), this.alive = !!e.onProgress, !e.logger && (e.logger = new et("Loader")), this._loaderType = t, this._loader = t === index_esm_q.FETCH && window.fetch ? new index_esm_Ee() : new xt(), this._config = e, this._retryCount = 0, this._retryTimer = null, this._canceled = !1, this._retryCheckFunc = e.retryCheckFunc, this._logger = e.logger;
  }
  return index_esm_ee(i, [{
    key: "exec",
    value: function() {
      var e = this, r = this._config, n = r.retry, a = r.retryDelay, s = r.onRetryError, u = r.transformError, o = Tt(r, kt), l = /* @__PURE__ */ function() {
        var _ = index_esm_W(/* @__PURE__ */ index_esm_B().mark(function c() {
          var b, g, T;
          return index_esm_B().wrap(function(d) {
            for (; ; )
              switch (d.prev = d.next) {
                case 0:
                  return d.prev = 0, d.next = 3, e._loader.load(o);
                case 3:
                  b = d.sent, e.promise.resolve(b), d.next = 27;
                  break;
                case 7:
                  if (d.prev = 7, d.t0 = d.catch(0), e._loader.running = !1, e._logger.debug("[task request catch err]", d.t0), !e._canceled) {
                    d.next = 13;
                    break;
                  }
                  return d.abrupt("return");
                case 13:
                  if (d.t0.loaderType = e._loaderType, d.t0.retryCount = e._retryCount, g = d.t0, u && (g = u(g) || g), s && e._retryCount > 0 && s(g, e._retryCount, {
                    index: o.index,
                    vid: o.vid,
                    range: o.range,
                    priOptions: o.priOptions
                  }), e._retryCount++, T = !0, e._retryCheckFunc && (T = e._retryCheckFunc(d.t0)), !(T && e._retryCount <= n)) {
                    d.next = 26;
                    break;
                  }
                  return clearTimeout(e._retryTimer), e._logger.debug("[task request setTimeout],retry", e._retryCount, ",retry range,", o.range), e._retryTimer = setTimeout(l, a), d.abrupt("return");
                case 26:
                  e.promise.reject(g);
                case 27:
                case "end":
                  return d.stop();
              }
          }, c, null, [[0, 7]]);
        }));
        return function() {
          return _.apply(this, arguments);
        };
      }();
      return l(), this.promise;
    }
  }, {
    key: "cancel",
    value: function() {
      var t = index_esm_W(/* @__PURE__ */ index_esm_B().mark(function r() {
        return index_esm_B().wrap(function(a) {
          for (; ; )
            switch (a.prev = a.next) {
              case 0:
                return clearTimeout(this._retryTimer), this._canceled = !0, this._loader.running = !1, a.abrupt("return", this._loader.cancel());
              case 4:
              case "end":
                return a.stop();
            }
        }, r, this);
      }));
      function e() {
        return t.apply(this, arguments);
      }
      return e;
    }()
  }, {
    key: "running",
    get: function() {
      return this._loader && this._loader.running;
    }
  }, {
    key: "loader",
    get: function() {
      return this._loader;
    }
  }]), i;
}();
function jt() {
  var i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
  return new Promise(function(t) {
    return setTimeout(t, i);
  });
}
var index_esm_ye = /* @__PURE__ */ function(i) {
  de(e, i);
  var t = pe(e);
  function e(r) {
    var n;
    return index_esm_Q(this, e), n = t.call(this, r), index_esm_m(index_esm_y(n), "type", index_esm_q.FETCH), index_esm_m(index_esm_y(n), "_queue", []), index_esm_m(index_esm_y(n), "_alive", []), index_esm_m(index_esm_y(n), "_currentTask", null), index_esm_m(index_esm_y(n), "_config", void 0), n._config = Rt(r), (n._config.loaderType === index_esm_q.XHR || !index_esm_Ee.isSupported()) && (n.type = index_esm_q.XHR), n.log = r.logger, n;
  }
  return index_esm_ee(e, [{
    key: "isFetch",
    value: function() {
      return this.type === index_esm_q.FETCH;
    }
  }, {
    key: "load",
    value: function(n) {
      var a = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      typeof n == "string" || !n ? s.url = n || s.url || this._config.url : s = n, s = Object.assign({}, this._config, s), s.params && (s.params = Object.assign({}, s.params)), s.headers && Ue(s.headers) && (s.headers = Object.assign({}, s.headers)), s.body && Ue(s.body) && (s.body = Object.assign({}, s.body)), s.transformRequest && (s = s.transformRequest(s) || s), s.logger = this.log;
      var u = new It(this.type, s);
      return u.loader.on(ie.REAL_TIME_SPEED, function(o) {
        a.emit(ie.REAL_TIME_SPEED, o);
      }), this._queue.push(u), this._queue.length === 1 && (!this._currentTask || !this._currentTask.running) && this._processTask(), u.promise;
    }
  }, {
    key: "cancel",
    value: function() {
      var r = index_esm_W(/* @__PURE__ */ index_esm_B().mark(function a() {
        var s;
        return index_esm_B().wrap(function(o) {
          for (; ; )
            switch (o.prev = o.next) {
              case 0:
                return s = this._queue.map(function(l) {
                  return l.cancel();
                }).concat(this._alive.map(function(l) {
                  return l.cancel();
                })), this._currentTask && s.push(this._currentTask.cancel()), this._queue = [], this._alive = [], o.next = 6, Promise.all(s);
              case 6:
                return o.next = 8, jt();
              case 8:
              case "end":
                return o.stop();
            }
        }, a, this);
      }));
      function n() {
        return r.apply(this, arguments);
      }
      return n;
    }()
  }, {
    key: "_processTask",
    value: function() {
      var n = this;
      if (this._currentTask = this._queue.shift(), !!this._currentTask) {
        this._currentTask.alive && this._alive.push(this._currentTask);
        var a = this._currentTask.exec().catch(function(s) {
        });
        a && typeof a.finally == "function" && a.finally(function() {
          var s, u;
          (s = n._currentTask) !== null && s !== void 0 && s.alive && ((u = n._alive) === null || u === void 0 ? void 0 : u.length) > 0 && (n._alive = n._alive.filter(function(o) {
            return o && o !== n._currentTask;
          })), n._processTask();
        });
      }
    }
  }], [{
    key: "isFetchSupport",
    value: function() {
      return index_esm_Ee.isSupported();
    }
  }]), e;
}(index_esm_De);
const Mt = 2, $e = 1024;
class Ae {
  static getDefaultConfig() {
    return {
      PCDNBufferControl: !1,
      // 策略开关控制,控制动态调整切入切出pcdn逻辑启用(True)与否
      PCDNCntControl: !1,
      // 动态调整切出PCDN的次数控制开关
      estPTcontrol: !1,
      // 预估播放时间开关
      minPCDNInBuffer: 8,
      // 最小切入PCDN水位(s)
      maxPCDNInBuffer: 12,
      // 最大切入PCDN水位(s)
      minPCDNOutBuffer: 3,
      // 最小切出PCDN水位(s)
      maxPCDNOutBuffer: 6,
      // 最大切出PCDN水位(s)
      // minBufferDiff: 2,    // 最小切入切出水位相差
      safePCDNInFactor: 0.1,
      // 切入PCDN带宽的信任系数
      safePCDNOutFactor: 0.4,
      // 切出PCDN带宽的信任系数
      alpha: 0.5,
      // PCDN切出次数对水位影响的安全系数
      estPlayTime: 12,
      // 预估播放时间（还要观看多久）
      minBandwidth: 1e6
      // 最低带宽bps
    };
  }
  /**
   * [constructor 构造函数]
   * @param { string } player                      [player对象]
   * @param { Number } bitrate                     [码率]
   * @param { Number } duration                    [时长]
   * @param { any } options                        [配置]
   */
  constructor(t, e, r, n) {
    this.config = Ae.getDefaultConfig(), Object.keys(n).map((a) => {
      n[a] !== void 0 && n[a] !== null && (this.config[a] = n[a]);
    }), this.duration = r, this.player = t, this.updateBitrate(e), this.curPCDNInBuffer = this.config.maxPCDNInBuffer, this.curPCDNOutBuffer = this.config.maxPCDNOutBuffer, this.PCDNChangeCnt = 0;
  }
  updateBitrate(t) {
    this.bitrate = t, this.bitrate || (this.bitrate = this.config.minBandwidth);
  }
  /**
   * 获取切入pcdn的buffer
   */
  getPCDNInBuffer() {
    const { config: t, player: e, bitrate: r } = this;
    if (!t.PCDNBufferControl)
      return null;
    const { estPlayTime: n } = t;
    let a = n;
    t.estPTcontrol && (a = Math.min(n, Math.max(0, this.duration - ((e == null ? void 0 : e.currentTime) || 0))));
    const { safePCDNInFactor: s, minBandwidth: u, maxPCDNInBuffer: o, minPCDNInBuffer: l } = t, _ = s * Math.max((e == null ? void 0 : e.avgSpeedPCDN) * $e || 0, u), c = r > 0 ? (1 - _ / r) * a : 0;
    return this.curPCDNInBuffer = Math.min(o, Math.max(l, c)), this.curPCDNInBuffer;
  }
  /**
   * 获取切出pcdn的buffer
   */
  getPCDNOutBuffer() {
    const { config: t, player: e, bitrate: r } = this;
    if (!t.PCDNBufferControl)
      return null;
    const { estPlayTime: n } = t;
    let a = n;
    t.estPTcontrol && (a = Math.min(n, Math.max(0, this.duration - ((e == null ? void 0 : e.currentTime) || 0))));
    const { safePCDNOutFactor: s, minBandwidth: u, maxPCDNOutBuffer: o, minPCDNOutBuffer: l } = t, _ = s * Math.max((e == null ? void 0 : e.avgSpeedPCDN) * $e || 0, u), c = r > 0 ? (1 - _ / r) * a : 0;
    return this.curPCDNOutBuffer = Math.min(o, Math.max(l, c)), this.curPCDNOutBuffer;
  }
  /**
   * 获取切入pcdn的次数
   */
  getPCDNChangeCnt() {
    const { PCDNCntControl: t, alpha: e } = this.config, { curPCDNInBuffer: r, player: n } = this, a = (n == null ? void 0 : n.bufferedPoint) || null, s = a && a.end ? a.end - n.currentTime : 0;
    if (t) {
      const u = r + (this.PCDNChangeCnt - 1) * e;
      s > u && this.PCDNChangeCnt++;
    } else
      s >= r && this.PCDNChangeCnt < Mt && this.PCDNChangeCnt++;
    return this.PCDNChangeCnt;
  }
}
const index_esm_re = /* @__PURE__ */ new Map(), index_esm_M = class M {
  static get pluginName() {
    return "PCDN";
  }
  static get pcdnReqCnt() {
    const { pcdn_tracker_request_cnt: t, pcdn_tracker_success_cnt: e } = M;
    return M.pcdn_tracker_request_cnt = 0, M.pcdn_tracker_success_cnt = 0, { pcdn_tracker_request_cnt: t, pcdn_tracker_failed_cnt: t - e };
  }
  static getDefaultConfig() {
    return {
      trackerUrl: "",
      loaderType: index_esm_q.FETCH,
      responseType: index_esm_Z.JSON,
      mode: "cors",
      method: "POST",
      retry: 0,
      retryDelay: 3e3,
      timeout: 5e3,
      node_num: 5,
      client_info: null,
      maxCnt: 30,
      withReferer: 0,
      // pcdn在使用cdn url时候是否要携带referer 值是1带，0不带
      NULLNodeTimeStep: 6e4,
      ErrorTimeStep: 15e3
    };
  }
  constructor(t, e, r, n) {
    var a, s;
    this.options = M.getDefaultConfig(), Object.keys(t).map((u) => {
      t[u] !== void 0 && t[u] !== null && (this.options[u] = t[u]);
    }), (!this.options.productConfig || !this.options.productConfig.app_id) && console.error("productConfig must has"), this.loader = new index_esm_ye(this.options), this.resetTrackeArgs(), this._lastFileInfo = null, this.lastfetchNodeTime = -1, this._lastRetFileKey = null, this._minUpdateNodeStep = this.options.ErrorTimeStep, (s = (a = this.options) == null ? void 0 : a.adaptPCDNConfig) != null && s.PCDNBufferControl && (this.pcdnAdapt = new Ae(e, r, n, this.options.adaptPCDNConfig));
  }
  get isOpenAdaptPCDN() {
    return !!this.pcdnAdapt;
  }
  get curPCDNInBuffer() {
    return this.pcdnAdapt.curPCDNInBuffer;
  }
  getPCDNInBuffer() {
    var t;
    return (t = this.pcdnAdapt) == null ? void 0 : t.getPCDNInBuffer();
  }
  get curPCDNOutBuffer() {
    return this.pcdnAdapt.curPCDNOutBuffer;
  }
  getPCDNOutBuffer() {
    var t;
    return (t = this.pcdnAdapt) == null ? void 0 : t.getPCDNOutBuffer();
  }
  get curPCDNChangeCnt() {
    return this.pcdnAdapt.PCDNChangeCnt;
  }
  getPCDNChangeCnt() {
    var t;
    return (t = this.pcdnAdapt) == null ? void 0 : t.getPCDNChangeCnt();
  }
  resetTrackeArgs(t) {
    this.trackeArgs = {
      fid: null,
      trace_id: null,
      req_times: (t == null ? void 0 : t.req_times) || 0,
      resp_times: (t == null ? void 0 : t.resp_times) || 0,
      token: null,
      node_num: this.options.node_num,
      client_info: this.options.client_info
    };
  }
  static async gainPCDNNode(t, e, r, n) {
    var _, c, b;
    const a = M.getDefaultConfig();
    Object.keys(e).map((g) => {
      e[g] !== void 0 && e[g] !== null && (a[g] = e[g]);
    }), (!n || !n.app_id) && console.error("productConfig must has");
    const s = new fe();
    r ? (r.byterate = ue(r.bitrate), delete r.bitrate) : s.reject("video fileInfo need set");
    const u = Object.assign(n, { file_info: r }, { node_num: (e == null ? void 0 : e.node_num) || 3 }), o = JSON.stringify(u), l = new index_esm_ye(a);
    try {
      M.pcdn_tracker_request_cnt++;
      const g = await l.load(t, { body: o });
      g.done && ((b = (c = (_ = g.data) == null ? void 0 : _.Result) == null ? void 0 : c.nodes) == null ? void 0 : b.length) > 0 && M.pcdn_tracker_success_cnt++, s.resolve(g);
    } catch (g) {
      s.reject((g == null ? void 0 : g.message) || "get pcdnNode error");
    }
    return s;
  }
  getPCDNNode(t, e, r) {
    var u;
    const n = ue(e), a = index_esm_re.get(V(t, n)), s = new fe();
    return !(a != null && a.nodes) || ((u = a == null ? void 0 : a.nodes) == null ? void 0 : u.length) < 1 ? this.fetchPCDNNode(null, null, r).then((o) => {
      s.resolve(o);
    }).catch((o) => {
      s.reject(o);
    }) : (a.fromCache = !0, s.resolve(a)), s;
  }
  removePCDNNode(t, e, r) {
    const n = ue(e), a = index_esm_re.get(V(t, n)), s = a == null ? void 0 : a.nodes;
    s && (r ? a.nodes = s.filter((u) => u && r.indexOf(u.url) < 0) : s.shift(), index_esm_re.set(V(t, n), a)), (!s || !s.length) && this.fetchPCDNNode().then().catch(() => {
    });
  }
  // 参数说明见:https://bytedance.feishu.cn/docx/Kf9idyMOTofmj3xohpDcQ207nXb
  async fetchPCDNNode(t, e, r) {
    var l, _;
    const n = new fe();
    if (!e)
      e = this._lastFileInfo;
    else {
      e.byterate = ue(e.bitrate);
      const c = index_esm_re.get(V(e.vid, e.byterate));
      if (((l = c == null ? void 0 : c.nodes) == null ? void 0 : l.length) > 0)
        return c.fromCache = !0, n.resolve(c), n;
      delete e.bitrate, this._lastFileInfo = e;
    }
    if (!e)
      return n.resolve(null), n;
    let a = !1;
    const s = V(e.vid, e.byterate);
    if (this._lastRetFileKey !== s && (this.resetTrackeArgs(), a = !0), Date.now() - this.lastfetchNodeTime < this._minUpdateNodeStep && !a)
      return n.resolve(null), n;
    this.lastfetchNodeTime = Date.now(), this._lastRetFileKey = s, e.sfid ? e.version = 1 : e.vid && (e.version = 2), this.options.withReferer && (e.with_referer = this.options.withReferer);
    const u = Object.assign(this.options.productConfig, { file_info: e }, this.trackeArgs, { req_id: r }), o = JSON.stringify(u);
    if (this.trackeArgs.req_times >= this.options.maxCnt)
      return n.resolve(null), n;
    this.loader || (this.loader = new index_esm_ye(this.options)), this.trackeArgs.req_times += 1;
    try {
      M.pcdn_tracker_request_cnt++;
      const c = await this.loader.load(t || this.options.trackerUrl, { body: o });
      let b = null;
      if (c) {
        this.trackeArgs.resp_times += 1;
        const g = e.byterate * 8;
        if (c.done && ((_ = c.data) != null && _.Result)) {
          const T = c.data.Result;
          b = T.nodes, b && b.length > 0 ? M.pcdn_tracker_success_cnt++ : this._minUpdateNodeStep = this.options.NULLNodeTimeStep, b.map((P) => {
            P.vid = e.vid, P.bitrate = g;
          });
          const { fid: E, trace_id: d, req_id: A } = T, N = {
            nodes: b,
            fid: E,
            vid: e.vid,
            trace_id: d,
            req_id: A,
            bitrate: g
          }, C = V(e.vid, e.byterate);
          index_esm_re.set(C, N), this.trackeArgs.fid = T.fid, this.trackeArgs.trace_id = T.trace_id, this.trackeArgs.token = T.token, n.resolve(N);
        } else
          this._minUpdateNodeStep = this.options.ErrorTimeStep, n.reject(c);
      }
    } catch (c) {
      this._minUpdateNodeStep = this.options.ErrorTimeStep, console.warn("tracker catch ERR,", c), n.reject(c);
    }
    return n;
  }
};
ve(index_esm_M, "pcdn_tracker_request_cnt", 0), ve(index_esm_M, "pcdn_tracker_success_cnt", 0);
let ze = (/* unused pure expression or super */ null && (index_esm_M));
function V(i, t) {
  return `${i}-${t}`;
}
function ue(i) {
  return Math.floor(i / 8);
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/_virtual/_rollupPluginBabelHelpers.js
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++)
    n[e] = r[e];
  return n;
}
function _assertThisInitialized(e) {
  if (void 0 === e)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n2) {
    return void e(n2);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
function _rollupPluginBabelHelpers_callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _rollupPluginBabelHelpers_classCallCheck(a, n) {
  if (!(a instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function _construct(t, e, r) {
  if (_isNativeReflectConstruct())
    return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && _setPrototypeOf(p, r.prototype), p;
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _rollupPluginBabelHelpers_createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var n = 0, F = function() {
      };
      return {
        s: F,
        n: function() {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function(r2) {
          throw r2;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, u = false;
  return {
    s: function() {
      t = t.call(r);
    },
    n: function() {
      var r2 = t.next();
      return a = r2.done, r2;
    },
    e: function(r2) {
      u = true, o = r2;
    },
    f: function() {
      try {
        a || null == t.return || t.return();
      } finally {
        if (u)
          throw o;
      }
    }
  };
}
function _rollupPluginBabelHelpers_defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _get() {
  return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(e, t, r) {
    var p = _superPropBase(e, t);
    if (p) {
      var n = Object.getOwnPropertyDescriptor(p, t);
      return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
    }
  }, _get.apply(null, arguments);
}
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
    return t2.__proto__ || Object.getPrototypeOf(t2);
  }, _getPrototypeOf(t);
}
function _rollupPluginBabelHelpers_inherits(t, e) {
  if ("function" != typeof e && null !== e)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(t, "prototype", {
    writable: false
  }), e && _setPrototypeOf(t, e);
}
function _isNativeFunction(t) {
  try {
    return -1 !== Function.toString.call(t).indexOf("[native code]");
  } catch (n) {
    return "function" == typeof t;
  }
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (_isNativeReflectConstruct = function() {
    return !!t;
  })();
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _rollupPluginBabelHelpers_defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e)
    return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++)
      o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r)
    return {};
  var t = {};
  for (var n in r)
    if ({}.hasOwnProperty.call(r, n)) {
      if (-1 !== e.indexOf(n))
        continue;
      t[n] = r[n];
    }
  return t;
}
function _possibleConstructorReturn(t, e) {
  if (e && ("object" == typeof e || "function" == typeof e))
    return e;
  if (void 0 !== e)
    throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}
function _regeneratorRuntime() {
  _regeneratorRuntime = function() {
    return r;
  };
  var t, r = {}, e = Object.prototype, n = e.hasOwnProperty, o = "function" == typeof Symbol ? Symbol : {}, i = o.iterator || "@@iterator", a = o.asyncIterator || "@@asyncIterator", u = o.toStringTag || "@@toStringTag";
  function c(t2, r2, e2, n2) {
    return Object.defineProperty(t2, r2, {
      value: e2,
      enumerable: !n2,
      configurable: !n2,
      writable: !n2
    });
  }
  try {
    c({}, "");
  } catch (t2) {
    c = function(t3, r2, e2) {
      return t3[r2] = e2;
    };
  }
  function h(r2, e2, n2, o2) {
    var i2 = e2 && e2.prototype instanceof Generator ? e2 : Generator, a2 = Object.create(i2.prototype);
    return c(a2, "_invoke", function(r3, e3, n3) {
      var o3 = 1;
      return function(i3, a3) {
        if (3 === o3)
          throw Error("Generator is already running");
        if (4 === o3) {
          if ("throw" === i3)
            throw a3;
          return {
            value: t,
            done: true
          };
        }
        for (n3.method = i3, n3.arg = a3; ; ) {
          var u2 = n3.delegate;
          if (u2) {
            var c2 = d(u2, n3);
            if (c2) {
              if (c2 === f)
                continue;
              return c2;
            }
          }
          if ("next" === n3.method)
            n3.sent = n3._sent = n3.arg;
          else if ("throw" === n3.method) {
            if (1 === o3)
              throw o3 = 4, n3.arg;
            n3.dispatchException(n3.arg);
          } else
            "return" === n3.method && n3.abrupt("return", n3.arg);
          o3 = 3;
          var h2 = s(r3, e3, n3);
          if ("normal" === h2.type) {
            if (o3 = n3.done ? 4 : 2, h2.arg === f)
              continue;
            return {
              value: h2.arg,
              done: n3.done
            };
          }
          "throw" === h2.type && (o3 = 4, n3.method = "throw", n3.arg = h2.arg);
        }
      };
    }(r2, n2, new Context(o2 || [])), true), a2;
  }
  function s(t2, r2, e2) {
    try {
      return {
        type: "normal",
        arg: t2.call(r2, e2)
      };
    } catch (t3) {
      return {
        type: "throw",
        arg: t3
      };
    }
  }
  r.wrap = h;
  var f = {};
  function Generator() {
  }
  function GeneratorFunction() {
  }
  function GeneratorFunctionPrototype() {
  }
  var l = {};
  c(l, i, function() {
    return this;
  });
  var p = Object.getPrototypeOf, y = p && p(p(x([])));
  y && y !== e && n.call(y, i) && (l = y);
  var v = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(l);
  function g(t2) {
    ["next", "throw", "return"].forEach(function(r2) {
      c(t2, r2, function(t3) {
        return this._invoke(r2, t3);
      });
    });
  }
  function AsyncIterator(t2, r2) {
    function e2(o3, i2, a2, u2) {
      var c2 = s(t2[o3], t2, i2);
      if ("throw" !== c2.type) {
        var h2 = c2.arg, f2 = h2.value;
        return f2 && "object" == typeof f2 && n.call(f2, "__await") ? r2.resolve(f2.__await).then(function(t3) {
          e2("next", t3, a2, u2);
        }, function(t3) {
          e2("throw", t3, a2, u2);
        }) : r2.resolve(f2).then(function(t3) {
          h2.value = t3, a2(h2);
        }, function(t3) {
          return e2("throw", t3, a2, u2);
        });
      }
      u2(c2.arg);
    }
    var o2;
    c(this, "_invoke", function(t3, n2) {
      function i2() {
        return new r2(function(r3, o3) {
          e2(t3, n2, r3, o3);
        });
      }
      return o2 = o2 ? o2.then(i2, i2) : i2();
    }, true);
  }
  function d(r2, e2) {
    var n2 = e2.method, o2 = r2.i[n2];
    if (o2 === t)
      return e2.delegate = null, "throw" === n2 && r2.i.return && (e2.method = "return", e2.arg = t, d(r2, e2), "throw" === e2.method) || "return" !== n2 && (e2.method = "throw", e2.arg = new TypeError("The iterator does not provide a '" + n2 + "' method")), f;
    var i2 = s(o2, r2.i, e2.arg);
    if ("throw" === i2.type)
      return e2.method = "throw", e2.arg = i2.arg, e2.delegate = null, f;
    var a2 = i2.arg;
    return a2 ? a2.done ? (e2[r2.r] = a2.value, e2.next = r2.n, "return" !== e2.method && (e2.method = "next", e2.arg = t), e2.delegate = null, f) : a2 : (e2.method = "throw", e2.arg = new TypeError("iterator result is not an object"), e2.delegate = null, f);
  }
  function w(t2) {
    this.tryEntries.push(t2);
  }
  function m(r2) {
    var e2 = r2[4] || {};
    e2.type = "normal", e2.arg = t, r2[4] = e2;
  }
  function Context(t2) {
    this.tryEntries = [[-1]], t2.forEach(w, this), this.reset(true);
  }
  function x(r2) {
    if (null != r2) {
      var e2 = r2[i];
      if (e2)
        return e2.call(r2);
      if ("function" == typeof r2.next)
        return r2;
      if (!isNaN(r2.length)) {
        var o2 = -1, a2 = function e3() {
          for (; ++o2 < r2.length; )
            if (n.call(r2, o2))
              return e3.value = r2[o2], e3.done = false, e3;
          return e3.value = t, e3.done = true, e3;
        };
        return a2.next = a2;
      }
    }
    throw new TypeError(typeof r2 + " is not iterable");
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, c(v, "constructor", GeneratorFunctionPrototype), c(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = c(GeneratorFunctionPrototype, u, "GeneratorFunction"), r.isGeneratorFunction = function(t2) {
    var r2 = "function" == typeof t2 && t2.constructor;
    return !!r2 && (r2 === GeneratorFunction || "GeneratorFunction" === (r2.displayName || r2.name));
  }, r.mark = function(t2) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t2, GeneratorFunctionPrototype) : (t2.__proto__ = GeneratorFunctionPrototype, c(t2, u, "GeneratorFunction")), t2.prototype = Object.create(v), t2;
  }, r.awrap = function(t2) {
    return {
      __await: t2
    };
  }, g(AsyncIterator.prototype), c(AsyncIterator.prototype, a, function() {
    return this;
  }), r.AsyncIterator = AsyncIterator, r.async = function(t2, e2, n2, o2, i2) {
    void 0 === i2 && (i2 = Promise);
    var a2 = new AsyncIterator(h(t2, e2, n2, o2), i2);
    return r.isGeneratorFunction(e2) ? a2 : a2.next().then(function(t3) {
      return t3.done ? t3.value : a2.next();
    });
  }, g(v), c(v, u, "Generator"), c(v, i, function() {
    return this;
  }), c(v, "toString", function() {
    return "[object Generator]";
  }), r.keys = function(t2) {
    var r2 = Object(t2), e2 = [];
    for (var n2 in r2)
      e2.unshift(n2);
    return function t3() {
      for (; e2.length; )
        if ((n2 = e2.pop()) in r2)
          return t3.value = n2, t3.done = false, t3;
      return t3.done = true, t3;
    };
  }, r.values = x, Context.prototype = {
    constructor: Context,
    reset: function(r2) {
      if (this.prev = this.next = 0, this.sent = this._sent = t, this.done = false, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(m), !r2)
        for (var e2 in this)
          "t" === e2.charAt(0) && n.call(this, e2) && !isNaN(+e2.slice(1)) && (this[e2] = t);
    },
    stop: function() {
      this.done = true;
      var t2 = this.tryEntries[0][4];
      if ("throw" === t2.type)
        throw t2.arg;
      return this.rval;
    },
    dispatchException: function(r2) {
      if (this.done)
        throw r2;
      var e2 = this;
      function n2(t2) {
        a2.type = "throw", a2.arg = r2, e2.next = t2;
      }
      for (var o2 = e2.tryEntries.length - 1; o2 >= 0; --o2) {
        var i2 = this.tryEntries[o2], a2 = i2[4], u2 = this.prev, c2 = i2[1], h2 = i2[2];
        if (-1 === i2[0])
          return n2("end"), false;
        if (!c2 && !h2)
          throw Error("try statement without catch or finally");
        if (null != i2[0] && i2[0] <= u2) {
          if (u2 < c2)
            return this.method = "next", this.arg = t, n2(c2), true;
          if (u2 < h2)
            return n2(h2), false;
        }
      }
    },
    abrupt: function(t2, r2) {
      for (var e2 = this.tryEntries.length - 1; e2 >= 0; --e2) {
        var n2 = this.tryEntries[e2];
        if (n2[0] > -1 && n2[0] <= this.prev && this.prev < n2[2]) {
          var o2 = n2;
          break;
        }
      }
      o2 && ("break" === t2 || "continue" === t2) && o2[0] <= r2 && r2 <= o2[2] && (o2 = null);
      var i2 = o2 ? o2[4] : {};
      return i2.type = t2, i2.arg = r2, o2 ? (this.method = "next", this.next = o2[2], f) : this.complete(i2);
    },
    complete: function(t2, r2) {
      if ("throw" === t2.type)
        throw t2.arg;
      return "break" === t2.type || "continue" === t2.type ? this.next = t2.arg : "return" === t2.type ? (this.rval = this.arg = t2.arg, this.method = "return", this.next = "end") : "normal" === t2.type && r2 && (this.next = r2), f;
    },
    finish: function(t2) {
      for (var r2 = this.tryEntries.length - 1; r2 >= 0; --r2) {
        var e2 = this.tryEntries[r2];
        if (e2[2] === t2)
          return this.complete(e2[4], e2[3]), m(e2), f;
      }
    },
    catch: function(t2) {
      for (var r2 = this.tryEntries.length - 1; r2 >= 0; --r2) {
        var e2 = this.tryEntries[r2];
        if (e2[0] === t2) {
          var n2 = e2[4];
          if ("throw" === n2.type) {
            var o2 = n2.arg;
            m(e2);
          }
          return o2;
        }
      }
      throw Error("illegal catch attempt");
    },
    delegateYield: function(r2, e2, n2) {
      return this.delegate = {
        i: x(r2),
        r: e2,
        n: n2
      }, "next" === this.method && (this.arg = t), f;
    }
  }, r;
}
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
    return t2.__proto__ = e2, t2;
  }, _setPrototypeOf(t, e);
}
function _superPropBase(t, o) {
  for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)); )
    ;
  return t;
}
function _superPropGet(t, o, e, r) {
  var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
  return 2 & r && "function" == typeof p ? function(t2) {
    return p.apply(e, t2);
  } : p;
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t)
    return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != typeof i)
      return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r)
      return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _rollupPluginBabelHelpers_wrapNativeSuper(t) {
  var r = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
  return _rollupPluginBabelHelpers_wrapNativeSuper = function(t2) {
    if (null === t2 || !_isNativeFunction(t2))
      return t2;
    if ("function" != typeof t2)
      throw new TypeError("Super expression must either be null or a function");
    if (void 0 !== r) {
      if (r.has(t2))
        return r.get(t2);
      r.set(t2, Wrapper);
    }
    function Wrapper() {
      return _construct(t2, arguments, _getPrototypeOf(this).constructor);
    }
    return Wrapper.prototype = Object.create(t2.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    }), _setPrototypeOf(Wrapper, t2);
  }, _rollupPluginBabelHelpers_wrapNativeSuper(t);
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/logger.js

var LogCacheLevel = {
  "DEBUG": 1,
  "LOG": 2,
  "WARN": 3,
  "ERROR": 4
};
var LOG_MAX_SIZE = 200 * 1024;
var SIMPLE_TYPE = ["Boolean", "Number", "String", "Undefined", "Null", "Date", "Object"];
var Logger = /* @__PURE__ */ function() {
  function Logger2(name, config) {
    _rollupPluginBabelHelpers_classCallCheck(this, Logger2);
    this.name = name || "";
    this._prefix = "[".concat(this.name, "]");
    this.logCacheLevel = (config === null || config === void 0 ? void 0 : config.logCacheLevel) || 3;
    this.logMaxSize = (config === null || config === void 0 ? void 0 : config.logMaxSize) || LOG_MAX_SIZE;
    this.logSize = 0;
    this.logTextArray = [];
  }
  return _rollupPluginBabelHelpers_createClass(Logger2, [{
    key: "debug",
    value: function debug() {
      var _console;
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      this.logCache.apply(this, [LogCacheLevel.DEBUG].concat(args));
      if (Logger2.disabled)
        return;
      (_console = console).debug.apply(_console, [this._prefix, nowTime()].concat(args));
    }
  }, {
    key: "log",
    value: function log() {
      var _console2;
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      this.logCache.apply(this, [LogCacheLevel.LOG].concat(args));
      if (Logger2.disabled)
        return;
      (_console2 = console).log.apply(_console2, [this._prefix, nowTime()].concat(args));
    }
  }, {
    key: "warn",
    value: function warn() {
      var _console3;
      for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        args[_key3] = arguments[_key3];
      }
      this.logCache.apply(this, [LogCacheLevel.WARN].concat(args));
      if (Logger2.disabled)
        return;
      (_console3 = console).warn.apply(_console3, [this._prefix, nowTime()].concat(args));
    }
  }, {
    key: "error",
    value: function error() {
      var _console4;
      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        args[_key4] = arguments[_key4];
      }
      this.logCache.apply(this, [LogCacheLevel.ERROR].concat(args));
      if (Logger2.disabled)
        return;
      (_console4 = console).error.apply(_console4, [this._prefix, nowTime()].concat(args));
    }
  }, {
    key: "logCache",
    value: function logCache(logCacheLevel) {
      if (logCacheLevel < this.logCacheLevel)
        return;
      var text = "";
      try {
        for (var _len5 = arguments.length, logText = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
          logText[_key5 - 1] = arguments[_key5];
        }
        var finLogText = logText.map(function(item) {
          return logable(item);
        });
        text = this._prefix + nowTime() + JSON.stringify(finLogText);
      } catch (e) {
        return;
      }
      if (logCacheLevel >= this.logCacheLevel) {
        this.logSize += text.length;
        this.logTextArray.push(text);
      }
      if (this.logSize > this.logMaxSize) {
        var delLog = this.logTextArray.shift();
        this.logSize -= delLog.length;
      }
    }
  }, {
    key: "getLogCache",
    value: function getLogCache() {
      var logText = this.logTextArray.join("\n");
      this.reset();
      return logText;
    }
  }, {
    key: "reset",
    value: function reset() {
      this.logTextArray = [];
      this.logSize = 0;
    }
  }, {
    key: "table",
    value: function table() {
      var _console5;
      if (Logger2.disabled)
        return;
      console.group(this._prefix);
      (_console5 = console).table.apply(_console5, arguments);
      console.groupEnd();
    }
  }, {
    key: "setLogLevel",
    value: function setLogLevel(val) {
      this.logCacheLevel = val;
    }
  }], [{
    key: "enable",
    value: function enable() {
      Logger2.disabled = false;
    }
  }, {
    key: "disable",
    value: function disable() {
      Logger2.disabled = true;
    }
  }]);
}();
_rollupPluginBabelHelpers_defineProperty(Logger, "disabled", true);
function nowTime() {
  return new Date().toLocaleString();
}
function reduceDepth(val) {
  if (_typeof(val) !== "object") {
    return val;
  }
  var objType = Object.prototype.toString.call(val).slice(8, -1);
  switch (objType) {
    case "Array":
    case "Uint8Array":
    case "ArrayBuffer":
      return objType + "[" + val.length + "]";
    case "Object":
      return "{}";
    default:
      return objType;
  }
}
function logable(obj, maxDepth, depth) {
  if (!depth)
    depth = 1;
  if (!maxDepth)
    maxDepth = 2;
  var result = {};
  if (!obj || _typeof(obj) !== "object") {
    return obj;
  }
  var objType = Object.prototype.toString.call(obj).slice(8, -1);
  if (!SIMPLE_TYPE.includes(objType)) {
    return objType;
  }
  if (depth > maxDepth) {
    return void 0;
  }
  for (var key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (depth === maxDepth) {
        result[key] = reduceDepth(obj[key]);
      } else if (_typeof(obj[key]) === "object") {
        result[key] = logable(obj[key], maxDepth, depth + 1);
      } else {
        result[key] = obj[key];
      }
    }
  }
  return result;
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/buffer.js

var Buffer = /* @__PURE__ */ function() {
  function Buffer2() {
    _rollupPluginBabelHelpers_classCallCheck(this, Buffer2);
  }
  return _rollupPluginBabelHelpers_createClass(Buffer2, null, [{
    key: "start",
    value: function start(buf) {
      if (!buf || !buf.length)
        return 0;
      if (buf.length === 1 && buf.end(0) - buf.start(0) < 1e-6)
        return 0;
      if (buf.length === 1 && buf.start(0) < 0)
        return 0;
      return buf.start(0);
    }
  }, {
    key: "end",
    value: function end(buf) {
      if (!buf || !buf.length)
        return 0;
      if (buf.length === 1 && buf.end(0) - buf.start(0) < 1e-6)
        return 0;
      return buf.end(buf.length - 1);
    }
  }, {
    key: "get",
    value: function get(b) {
      if (!b)
        return;
      try {
        return b.buffered;
      } catch (error) {
      }
    }
  }, {
    key: "buffers",
    value: function buffers(buf, maxHole) {
      if (!buf || !buf.length)
        return [];
      var buffers2 = [];
      for (var i = 0, l = buf.length; i < l; i++) {
        var bufLen = buffers2.length;
        if (!bufLen || !maxHole) {
          buffers2.push([buf.start(i), buf.end(i)]);
        } else {
          var last = buffers2[bufLen - 1];
          var lastEnd = last[1];
          var start = buf.start(i);
          if (start - lastEnd <= maxHole) {
            var end = buf.end(i);
            if (end > lastEnd) {
              last[1] = end;
            }
          } else {
            buffers2.push([buf.start(i), buf.end(i)]);
          }
        }
      }
      return buffers2;
    }
  }, {
    key: "totalLength",
    value: function totalLength(buffers) {
      if (!buffers || !buffers.length)
        return 0;
      return buffers.reduce(function(a, c) {
        return a += c[1] - c[0];
      }, 0);
    }
  }, {
    key: "info",
    value: function info(buf) {
      var pos = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
      var maxHole = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
      if (!buf || !buf.length)
        return {
          start: 0,
          end: 0,
          buffers: []
        };
      var start = 0;
      var end = 0;
      var index = 0;
      var nextStart = 0;
      var nextEnd = 0;
      var prevStart = 0;
      var prevEnd = 0;
      var buffers = Buffer2.buffers(buf, maxHole);
      for (var i = 0, l = buffers.length; i < l; i++) {
        var item = buffers[i];
        if (pos + maxHole >= item[0] && pos <= item[1]) {
          start = item[0];
          end = item[1];
          index = i;
        } else if (pos + maxHole < item[0]) {
          nextStart = item[0];
          nextEnd = item[1];
          break;
        } else if (pos + maxHole > item[1]) {
          prevStart = item[0];
          prevEnd = item[1];
        }
      }
      return {
        start,
        end,
        index,
        buffers,
        nextStart,
        nextEnd,
        prevStart,
        prevEnd,
        currentTime: pos,
        behind: pos - start,
        remaining: end ? end - pos : 0,
        length: Buffer2.totalLength && Buffer2.totalLength(buffers)
      };
    }
  }, {
    key: "isBuffered",
    value: function isBuffered(media, pos) {
      if (media) {
        var buffered = Buffer2.get(media);
        if (buffered !== null && buffered !== void 0 && buffered.length) {
          for (var i = 0; i < buffered.length; i++) {
            if (pos >= buffered.start(i) && pos <= buffered.end(i)) {
              return true;
            }
          }
        }
      }
      return false;
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/error.js

var _ERR_CODE;
var ERR = {
  MANIFEST: "manifest",
  NETWORK: "network",
  NETWORK_TIMEOUT: "network_timeout",
  NETWORK_FORBIDDEN: "network_forbidden",
  NETWORK_NOTFOUND: "network_notfound",
  NETWROK_RANGE_NOT_SATISFIABLE: "network_range_not_satisfiable",
  DEMUX: "demux",
  REMUX: "remux",
  MEDIA: "media",
  DRM: "drm",
  OTHER: "other",
  RUNTIME: "runtime",
  SUB_TYPES: {
    FLV: "FLV",
    HLS: "HLS",
    MP4: "MP4",
    FMP4: "FMP4",
    MSE_ADD_SB: "MSE_ADD_SB",
    MSE_APPEND_BUFFER: "MSE_APPEND_BUFFER",
    MSE_OTHER: "MSE_OTHER",
    MSE_FULL: "MSE_FULL",
    MSE_CHANGE_TYPE: "MSE_CHANGE_TYPE",
    OPTION: "OPTION",
    DASH: "DASH",
    LICENSE: "LICENSE",
    CUSTOM_LICENSE: "CUSTOM_LICENSE",
    MSE_HIJACK: "MSE_HIJACK",
    EME_HIJACK: "EME_HIJACK",
    SIDX: "SIDX",
    NO_CANPLAY_ERROR: "NO_CANPLAY_ERROR",
    BUFFERBREAK_ERROR: "BUFFERBREAK_ERROR",
    WAITING_TIMEOUT_ERROR: "WAITING_TIMEOUT_ERROR",
    MEDIA_ERR_ABORTED: "MEDIA_ERR_ABORTED",
    MEDIA_ERR_NETWORK: "MEDIA_ERR_NETWORK",
    MEDIA_ERR_DECODE: "MEDIA_ERR_DECODE",
    MEDIA_ERR_SRC_NOT_SUPPORTED: "MEDIA_ERR_SRC_NOT_SUPPORTED",
    MEDIA_ERR_CODEC_NOT_SUPPORTED: "MEDIA_ERR_CODEC_NOT_SUPPORTED",
    MEDIA_ERR_URL_EMPTY: "MEDIA_ERR_URL_EMPTY"
  }
};
var ERR_CODE = (_ERR_CODE = {}, _rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_ERR_CODE, ERR.MANIFEST, {
  HLS: 1100,
  DASH: 1200
}), ERR.NETWORK, 2100), ERR.NETWORK_TIMEOUT, 2101), ERR.NETWORK_FORBIDDEN, 2103), ERR.NETWORK_NOTFOUND, 2104), ERR.NETWROK_RANGE_NOT_SATISFIABLE, 2116), ERR.DEMUX, {
  FLV: 3100,
  HLS: 3200,
  MP4: 3300,
  FMP4: 3400,
  SIDX: 3410
}), ERR.REMUX, {
  FMP4: 4100,
  MP4: 4200
}), ERR.MEDIA, {
  MEDIA_ERR_ABORTED: 5101,
  MEDIA_ERR_NETWORK: 5102,
  MEDIA_ERR_DECODE: 5103,
  MEDIA_ERR_SRC_NOT_SUPPORTED: 5104,
  MEDIA_ERR_CODEC_NOT_SUPPORTED: 5105,
  MEDIA_ERR_URL_EMPTY: 5106,
  MSE_ADD_SB: 5200,
  MSE_APPEND_BUFFER: 5201,
  MSE_OTHER: 5202,
  MSE_FULL: 5203,
  MSE_HIJACK: 5204,
  MSE_CHANGE_TYPE: 5205,
  EME_HIJACK: 5301
}), ERR.DRM, {
  LICENSE: 7100,
  CUSTOM_LICENSE: 7200
}), _rollupPluginBabelHelpers_defineProperty(_rollupPluginBabelHelpers_defineProperty(_ERR_CODE, ERR.OTHER, 8e3), ERR.RUNTIME, {
  NO_CANPLAY_ERROR: 9001,
  BUFFERBREAK_ERROR: 9002,
  WAITING_TIMEOUT_ERROR: 9003
}));
var StreamingError = /* @__PURE__ */ function(_Error) {
  function StreamingError2(type, subType, origin, payload, msg) {
    var _this;
    _rollupPluginBabelHelpers_classCallCheck(this, StreamingError2);
    _this = _rollupPluginBabelHelpers_callSuper(this, StreamingError2, [msg || (origin === null || origin === void 0 ? void 0 : origin.message)]);
    _this.errorType = type === ERR.NETWORK_TIMEOUT ? ERR.NETWORK : type;
    _this.originError = origin;
    _this.ext = payload;
    _this.errorCode = ERR_CODE[type][subType] || ERR_CODE[type];
    _this.errorMessage = _this.message;
    if (!_this.errorCode) {
      _this.errorType = ERR.OTHER;
      _this.errorCode = ERR_CODE[_this.errorType];
    }
    return _this;
  }
  _rollupPluginBabelHelpers_inherits(StreamingError2, _Error);
  return _rollupPluginBabelHelpers_createClass(StreamingError2, null, [{
    key: "create",
    value: function create(type, subType, origin, payload, msg) {
      if (type instanceof StreamingError2) {
        return type;
      } else if (type instanceof Error) {
        origin = type;
        type = "";
      }
      if (!type)
        type = ERR.OTHER;
      return new StreamingError2(type, subType, origin, payload, msg);
    }
  }, {
    key: "network",
    value: function network(error) {
      var _error$response;
      return new StreamingError2(error !== null && error !== void 0 && error.isTimeout ? ERR.NETWORK_TIMEOUT : ERR.NETWORK, null, error instanceof Error ? error : null, {
        url: error === null || error === void 0 ? void 0 : error.url,
        response: error === null || error === void 0 ? void 0 : error.response,
        httpCode: error === null || error === void 0 || (_error$response = error.response) === null || _error$response === void 0 ? void 0 : _error$response.status
      });
    }
  }]);
}(/* @__PURE__ */ _rollupPluginBabelHelpers_wrapNativeSuper(Error));


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/utils.js
function createPublicPromise() {
  var res, rej;
  var promise = new Promise(function(resolve, reject) {
    res = resolve;
    rej = reject;
  });
  promise.used = false;
  promise.resolve = function() {
    promise.used = true;
    return res.apply(void 0, arguments);
  };
  promise.reject = function() {
    promise.used = true;
    return rej.apply(void 0, arguments);
  };
  return promise;
}
function utils_nowTime() {
  try {
    return parseInt(performance.now(), 10);
  } catch (e) {
    return new Date().getTime();
  }
}
var SafeJSON = {
  stringify: function stringify(obj) {
    try {
      return JSON.stringify(obj);
    } catch (e) {
      return "";
    }
  },
  parse: function parse(obj) {
    try {
      return JSON.parse(obj);
    } catch (e) {
      return void 0;
    }
  }
};


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/mse.js





function getMediaSource() {
  var preferMMS = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
  try {
    if (preferMMS && typeof ManagedMediaSource !== "undefined")
      return ManagedMediaSource;
    if (typeof MediaSource !== "undefined")
      return MediaSource;
    throw new Error("MediaSource no defined");
  } catch (e) {
  }
}
function isMMS(mediaSource) {
  return /ManagedMediaSource/gi.test(Object.prototype.toString.call(mediaSource));
}
function getTimeRanges(buffered) {
  var ranges = [];
  if (buffered instanceof TimeRanges) {
    for (var i = 0; i < buffered.length; i++) {
      ranges.push({
        start: buffered.start(i),
        end: buffered.end(i)
      });
    }
  }
  return ranges;
}
var MSEErrorType = (/* unused pure expression or super */ null && ({
  UPDATE_ERROR: "updateError"
}));
var OP_NAME = {
  APPEND: "appendBuffer",
  REMOVE: "removeBuffer",
  UPDATE_DURATION: "updateDuration"
};
var MSEError = /* @__PURE__ */ (/* unused pure expression or super */ null && (function(_Error) {
  function MSEError2(type, msg) {
    var _this;
    _classCallCheck(this, MSEError2);
    _this = _callSuper(this, MSEError2, [msg || type]);
    _this.type = type;
    _this.msg = msg;
    return _this;
  }
  _inherits(MSEError2, _Error);
  return _createClass(MSEError2);
}(/* @__PURE__ */ _wrapNativeSuper(Error))));
var MSE = /* @__PURE__ */ function() {
  function MSE2(media, config) {
    var _this2 = this;
    _rollupPluginBabelHelpers_classCallCheck(this, MSE2);
    _rollupPluginBabelHelpers_defineProperty(this, "media", null);
    _rollupPluginBabelHelpers_defineProperty(this, "mediaSource", null);
    _rollupPluginBabelHelpers_defineProperty(this, "_openPromise", createPublicPromise());
    _rollupPluginBabelHelpers_defineProperty(this, "_queue", /* @__PURE__ */ Object.create(null));
    _rollupPluginBabelHelpers_defineProperty(this, "_sourceBuffer", /* @__PURE__ */ Object.create(null));
    _rollupPluginBabelHelpers_defineProperty(this, "_mseFullFlag", {});
    _rollupPluginBabelHelpers_defineProperty(this, "_st", 0);
    _rollupPluginBabelHelpers_defineProperty(this, "_opst", 0);
    _rollupPluginBabelHelpers_defineProperty(this, "_logger", null);
    _rollupPluginBabelHelpers_defineProperty(this, "_config", null);
    _rollupPluginBabelHelpers_defineProperty(this, "_url", null);
    _rollupPluginBabelHelpers_defineProperty(this, "_onStartStreaming", function() {
      _this2._logger.debug("startstreaming");
    });
    _rollupPluginBabelHelpers_defineProperty(this, "_onEndStreaming", function() {
      _this2._logger.debug("endstreaming");
    });
    _rollupPluginBabelHelpers_defineProperty(this, "_onSBUpdateEnd", function(type) {
      var queue = _this2._queue[type];
      if (queue) {
        var op = queue[0];
        if (!((op === null || op === void 0 ? void 0 : op.opName) === OP_NAME.UPDATE_DURATION)) {
          queue.shift();
        }
        if (op) {
          var _op$context;
          var costtime = utils_nowTime() - _this2._opst;
          if (_this2.media) {
            var _this2$_sourceBuffer$;
            _this2._logger.debug("UpdateEnd(".concat(type, "/").concat(op.opName, ")"), SafeJSON.stringify(getTimeRanges((_this2$_sourceBuffer$ = _this2._sourceBuffer[type]) === null || _this2$_sourceBuffer$ === void 0 ? void 0 : _this2$_sourceBuffer$.buffered)), costtime, op.context);
          }
          op.promise.resolve({
            name: op.opName,
            context: op.context,
            costtime
          });
          var callback = (_op$context = op.context) === null || _op$context === void 0 ? void 0 : _op$context.callback;
          if (callback && typeof callback === "function") {
            callback(op.context);
          }
          _this2._startQueue(type);
        }
      }
    });
    _rollupPluginBabelHelpers_defineProperty(this, "_onSBUpdateError", function(type, event) {
      var queue = _this2._queue[type];
      if (queue) {
        var op = queue[0];
        if (op) {
          _this2._logger.error("UpdateError", type, op.opName, op.context);
          op.promise.reject(new StreamingError(ERR.MEDIA, ERR.SUB_TYPES.MSE_APPEND_BUFFER, event));
        }
      }
    });
    this._config = Object.assign(MSE2.getDefaultConfig(), config);
    if (media)
      this.bindMedia(media);
    this._logger = new Logger("MSE");
    if (this._config.openLog) {
      Logger.enable();
    }
  }
  return _rollupPluginBabelHelpers_createClass(MSE2, [{
    key: "version",
    get: function get() {
      return "3.0.28";
    }
  }, {
    key: "isOpened",
    get: function get() {
      var _this$mediaSource;
      return ((_this$mediaSource = this.mediaSource) === null || _this$mediaSource === void 0 ? void 0 : _this$mediaSource.readyState) === "open";
    }
  }, {
    key: "hasOpTasks",
    get: function get() {
      var _this3 = this;
      var flag = false;
      Object.keys(this._queue).forEach(function(k) {
        var queue = _this3._queue[k];
        if (Array.isArray(queue)) {
          flag || (flag = queue.length > 0);
        }
      });
      return flag;
    }
  }, {
    key: "url",
    get: function get() {
      return this._url;
    }
  }, {
    key: "duration",
    get: function get() {
      var _this$mediaSource2;
      return ((_this$mediaSource2 = this.mediaSource) === null || _this$mediaSource2 === void 0 ? void 0 : _this$mediaSource2.duration) || -1;
    }
  }, {
    key: "isEnded",
    get: function get() {
      return this.mediaSource ? this.mediaSource.readyState === "ended" : false;
    }
  }, {
    key: "streaming",
    get: function get() {
      return isMMS(this.mediaSource) ? this.mediaSource.streaming : true;
    }
  }, {
    key: "handle",
    get: function get() {
      var _this$mediaSource3;
      return (_this$mediaSource3 = this.mediaSource) === null || _this$mediaSource3 === void 0 ? void 0 : _this$mediaSource3.handle;
    }
  }, {
    key: "liveEdge",
    get: function get() {
      var vEnd = this.bufferEnd("video");
      var aEnd = this.bufferEnd("audio");
      if (!vEnd || !aEnd)
        return 0;
      return Math.min(vEnd, aEnd);
    }
  }, {
    key: "videoMimeType",
    get: function get() {
      var _this$_sourceBuffer$v;
      return (_this$_sourceBuffer$v = this._sourceBuffer["video"]) === null || _this$_sourceBuffer$v === void 0 ? void 0 : _this$_sourceBuffer$v.mimeType;
    }
  }, {
    key: "isFull",
    value: function isFull(type) {
      return type ? this._mseFullFlag[type] : this._mseFullFlag[MSE2.VIDEO];
    }
  }, {
    key: "getBlobUrl",
    value: function getBlobUrl() {
      if (!this._url) {
        this._url = URL.createObjectURL(this.mediaSource);
      }
      return this._url;
    }
  }, {
    key: "updateDuration",
    value: function updateDuration(duration) {
      var _this4 = this;
      var isReduceDuration = this.mediaSource && this.mediaSource.duration > duration;
      if (this.mediaSource && this.mediaSource.duration > duration) {
        var bufferEnd = 0;
        Object.keys(this._sourceBuffer).forEach(function(k) {
          try {
            bufferEnd = Math.max(_this4.bufferEnd(k) || 0, bufferEnd);
          } catch (error) {
          }
        });
        if (duration < bufferEnd) {
          return Promise.resolve();
        }
      }
      return this._enqueueBlockingOp(function() {
        if (_this4.isEnded) {
          _this4._logger.debug("setDuration but ended");
          return;
        }
        if (_this4.mediaSource) {
          _this4.mediaSource.duration = duration;
          _this4._logger.debug("setDuration", duration);
        }
      }, OP_NAME.UPDATE_DURATION, {
        isReduceDuration
      });
    }
  }, {
    key: "init",
    value: function init() {
      var _this5 = this;
      var MediaSource2 = getMediaSource(this._config.preferMMS);
      var ms = this.mediaSource = new MediaSource2();
      this._st = utils_nowTime();
      var _onOpen = function onOpen() {
        var costTime = utils_nowTime() - _this5._st;
        _this5._logger.debug("sourceopen");
        ms.removeEventListener("sourceopen", _onOpen);
        _this5._openPromise.resolve({
          costtime: costTime
        });
      };
      ms.addEventListener("sourceopen", _onOpen);
      var useMMS = isMMS(ms);
      if (useMMS) {
        ms.addEventListener("startstreaming", this._onStartStreaming);
        ms.addEventListener("endstreaming", this._onEndStreaming);
      }
      return this._openPromise;
    }
  }, {
    key: "open",
    value: function open() {
      var _this6 = this;
      if (this._openPromise.used && !this.isOpened && this.mediaSource) {
        var ms = this.mediaSource;
        var _onOpen2 = function onOpen() {
          var costTime = utils_nowTime() - _this6._st;
          _this6._logger.debug("sourceopen", costTime);
          ms.removeEventListener("sourceopen", _onOpen2);
          _this6._openPromise.resolve({
            costtime: costTime
          });
        };
        ms.addEventListener("sourceopen", _onOpen2);
        this._openPromise = createPublicPromise();
      }
      return this._openPromise;
    }
  }, {
    key: "bindMedia",
    value: function() {
      var _bindMedia = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee(media) {
        var _this7 = this;
        var MediaSource2, ms, useMMS, _onOpen3;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1)
            switch (_context.prev = _context.next) {
              case 0:
                if (!(this.mediaSource || this.media)) {
                  _context.next = 3;
                  break;
                }
                _context.next = 3;
                return this.unbindMedia();
              case 3:
                MediaSource2 = getMediaSource(this._config.preferMMS);
                if (!(!media || !MediaSource2)) {
                  _context.next = 6;
                  break;
                }
                throw new Error("Param media or MediaSource does not exist");
              case 6:
                this.media = media;
                ms = this.mediaSource = new MediaSource2();
                useMMS = isMMS(ms);
                this._st = utils_nowTime();
                _onOpen3 = function onOpen() {
                  var costTime = utils_nowTime() - _this7._st;
                  _this7._logger.debug("sourceopen");
                  ms.removeEventListener("sourceopen", _onOpen3);
                  URL.revokeObjectURL(media.src);
                  _this7._openPromise.resolve({
                    costtime: costTime
                  });
                };
                ms.addEventListener("sourceopen", _onOpen3);
                if (useMMS) {
                  ms.addEventListener("startstreaming", this._onStartStreaming);
                  ms.addEventListener("endstreaming", this._onEndStreaming);
                }
                this._url = URL.createObjectURL(ms);
                media.src = this._url;
                media.disableRemotePlayback = useMMS;
                return _context.abrupt("return", this._openPromise);
              case 17:
              case "end":
                return _context.stop();
            }
        }, _callee, this);
      }));
      function bindMedia(_x) {
        return _bindMedia.apply(this, arguments);
      }
      return bindMedia;
    }()
  }, {
    key: "unbindMedia",
    value: function() {
      var _unbindMedia = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee2() {
        var _this8 = this;
        var ms, hasMetadata, mseOpen;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1)
            switch (_context2.prev = _context2.next) {
              case 0:
                if (!this._openPromise.used)
                  this._openPromise.resolve();
                ms = this.mediaSource;
                if (ms) {
                  Object.keys(this._queue).forEach(function(t) {
                    var queue = _this8._queue[t];
                    if (queue) {
                      queue.forEach(function(x) {
                        var _x$promise, _x$promise$resolve;
                        return (_x$promise = x.promise) === null || _x$promise === void 0 || (_x$promise$resolve = _x$promise.resolve) === null || _x$promise$resolve === void 0 ? void 0 : _x$promise$resolve.call(_x$promise);
                      });
                    }
                  });
                  hasMetadata = !!this.media && this.media.readyState >= 1;
                  mseOpen = ms.readyState === "open";
                  if (hasMetadata && mseOpen) {
                    try {
                      ms.endOfStream();
                    } catch (error) {
                    }
                  }
                  Object.keys(this._sourceBuffer).forEach(function(k) {
                    try {
                      ms.removeSourceBuffer(_this8._sourceBuffer[k]);
                    } catch (error) {
                    }
                  });
                  if (isMMS(ms)) {
                    ms.removeEventListener("startstreaming", this._onStartStreaming);
                    ms.removeEventListener("endstreaming", this._onEndStreaming);
                  }
                }
                if (this.media) {
                  this.media.disableRemotePlayback = false;
                  this.media.removeAttribute("src");
                  try {
                    this.media.load();
                  } catch (error) {
                  }
                  this.media = null;
                }
                this.mediaSource = null;
                this._openPromise = createPublicPromise();
                this._queue = /* @__PURE__ */ Object.create(null);
                this._sourceBuffer = /* @__PURE__ */ Object.create(null);
              case 8:
              case "end":
                return _context2.stop();
            }
        }, _callee2, this);
      }));
      function unbindMedia() {
        return _unbindMedia.apply(this, arguments);
      }
      return unbindMedia;
    }()
  }, {
    key: "unbind",
    value: function() {
      var _unbind = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee3(hasMetadata) {
        var _this9 = this;
        var ms;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1)
            switch (_context3.prev = _context3.next) {
              case 0:
                if (!this._openPromise.used)
                  this._openPromise.resolve();
                ms = this.mediaSource;
                if (ms) {
                  Object.keys(this._queue).forEach(function(t) {
                    var queue = _this9._queue[t];
                    if (queue) {
                      queue.forEach(function(x) {
                        var _x$promise2, _x$promise2$resolve;
                        return (_x$promise2 = x.promise) === null || _x$promise2 === void 0 || (_x$promise2$resolve = _x$promise2.resolve) === null || _x$promise2$resolve === void 0 ? void 0 : _x$promise2$resolve.call(_x$promise2);
                      });
                    }
                  });
                  if (hasMetadata && this.isOpened) {
                    try {
                      ms.endOfStream();
                    } catch (error) {
                    }
                  }
                  Object.keys(this._sourceBuffer).forEach(function(k) {
                    try {
                      ms.removeSourceBuffer(_this9._sourceBuffer[k]);
                    } catch (error) {
                    }
                  });
                }
                if (isMMS(ms)) {
                  ms.removeEventListener("startstreaming", this._onStartStreaming);
                  ms.removeEventListener("endstreaming", this._onEndStreaming);
                }
                if (this._url) {
                  URL.revokeObjectURL(this._url);
                  this._url = "";
                }
                this.mediaSource = null;
                this._openPromise = createPublicPromise();
                this._queue = /* @__PURE__ */ Object.create(null);
                this._sourceBuffer = /* @__PURE__ */ Object.create(null);
              case 9:
              case "end":
                return _context3.stop();
            }
        }, _callee3, this);
      }));
      function unbind(_x2) {
        return _unbind.apply(this, arguments);
      }
      return unbind;
    }()
  }, {
    key: "createSource",
    value: function createSource(type, mimeType) {
      if (this._sourceBuffer[type] || !this.mediaSource)
        return;
      var sb;
      try {
        sb = this._sourceBuffer[type] = this.mediaSource.addSourceBuffer(mimeType);
      } catch (error) {
        throw new StreamingError(ERR.MEDIA, ERR.SUB_TYPES.MSE_ADD_SB, error);
      }
      sb.mimeType = mimeType;
      sb.addEventListener("updateend", this._onSBUpdateEnd.bind(this, type));
      sb.addEventListener("error", this._onSBUpdateError.bind(this, type));
    }
  }, {
    key: "changeType",
    value: function changeType(type, mimeType) {
      var _this0 = this;
      var sb = this._sourceBuffer[type];
      if (!this.mediaSource || !sb || sb.mimeType === mimeType)
        return Promise.resolve();
      if (typeof sb.changeType !== "function") {
        return Promise.reject(new StreamingError(ERR.MEDIA, ERR.SUB_TYPES.MSE_CHANGE_TYPE, new Error("changeType is not a function")));
      }
      return this._enqueueOp(type, function() {
        try {
          sb.changeType(mimeType);
        } catch (e) {
          throw new StreamingError(ERR.MEDIA, ERR.SUB_TYPES.MSE_CHANGE_TYPE, e);
        }
        sb.mimeType = mimeType;
        _this0._onSBUpdateEnd(type);
      }, "changeType", {
        mimeType
      });
    }
  }, {
    key: "createOrChangeSource",
    value: function createOrChangeSource(type, mimeType) {
      this.createSource(type, mimeType);
      return this.changeType(type, mimeType);
    }
  }, {
    key: "append",
    value: function append(type, buffer, context) {
      var _this1 = this;
      if (!buffer || !buffer.byteLength) {
        return Promise.resolve();
      }
      if (!this._sourceBuffer[type])
        return Promise.resolve();
      return this._enqueueOp(type, function() {
        var _this1$media, _this1$_sourceBuffer$;
        if (!_this1.mediaSource || (_this1$media = _this1.media) !== null && _this1$media !== void 0 && _this1$media.error)
          return;
        _this1._logger.debug("MSE APPEND START", context);
        _this1._opst = utils_nowTime();
        (_this1$_sourceBuffer$ = _this1._sourceBuffer[type]) === null || _this1$_sourceBuffer$ === void 0 || _this1$_sourceBuffer$.appendBuffer(buffer);
      }, OP_NAME.APPEND, context);
    }
  }, {
    key: "remove",
    value: function remove(type, startTime, endTime, context) {
      var _this10 = this;
      var isInsertHead = false;
      if (this._mseFullFlag[type]) {
        isInsertHead = true;
      }
      return this._enqueueOp(type, function() {
        var _this10$media;
        if (!_this10.mediaSource || (_this10$media = _this10.media) !== null && _this10$media !== void 0 && _this10$media.error)
          return;
        var sb = _this10._sourceBuffer[type];
        if (startTime >= endTime || !sb) {
          _this10._onSBUpdateEnd(type);
          return;
        }
        _this10._opst = utils_nowTime();
        _this10._logger.debug("MSE REMOVE START", type, startTime, endTime, context);
        sb.remove(startTime, endTime);
      }, OP_NAME.REMOVE, context, isInsertHead);
    }
  }, {
    key: "clearBuffer",
    value: function clearBuffer(startTime, endTime) {
      var _this11 = this;
      var p;
      Object.keys(this._sourceBuffer).forEach(function(k) {
        p = _this11.remove(k, startTime, endTime);
      });
      return p || Promise.resolve();
    }
  }, {
    key: "clearAllBuffer",
    value: function clearAllBuffer() {
      var _this12 = this;
      var p;
      Object.keys(this._sourceBuffer).forEach(function(k) {
        var sb = _this12._sourceBuffer[k];
        p = _this12.remove(k, 0, Buffer.end(Buffer.get(sb)));
      });
      return p;
    }
  }, {
    key: "clearOpQueues",
    value: function clearOpQueues(type, allClear) {
      var _this$_queue$type;
      this._logger.debug("MSE clearOpQueue START");
      var queue = this._queue[type];
      if (allClear && queue) {
        this._queue[type] = [];
        return;
      }
      if (!queue || !queue[type] || queue.length < 5)
        return;
      var initQueue = [];
      queue.forEach(function(op) {
        if (op.context && op.context.isinit) {
          initQueue.push(op);
        }
      });
      this._queue[type] = queue.slice(0, 2);
      initQueue.length > 0 && (_this$_queue$type = this._queue[type]).push.apply(_this$_queue$type, initQueue);
    }
  }, {
    key: "endOfStream",
    value: function endOfStream(reason) {
      var _this13 = this;
      if (!this.mediaSource || this.mediaSource.readyState !== "open")
        return Promise.resolve();
      return this._enqueueBlockingOp(function() {
        var ms = _this13.mediaSource;
        if (!ms || ms.readyState !== "open")
          return;
        _this13._logger.debug("MSE endOfStream START");
        if (reason) {
          ms.endOfStream(reason);
        } else {
          ms.endOfStream();
        }
      }, "endOfStream");
    }
  }, {
    key: "setLiveSeekableRange",
    value: function setLiveSeekableRange(start, end) {
      var ms = this.mediaSource;
      if (start < 0 || end < start || !(ms !== null && ms !== void 0 && ms.setLiveSeekableRange) || ms.readyState !== "open")
        return;
      ms.setLiveSeekableRange(start, end);
    }
  }, {
    key: "getSourceBuffer",
    value: function getSourceBuffer(type) {
      return this._sourceBuffer[type];
    }
  }, {
    key: "buffered",
    value: function buffered(type) {
      return Buffer.get(this._sourceBuffer[type]);
    }
  }, {
    key: "bufferStart",
    value: function bufferStart(type) {
      return Buffer.start(this.buffered(type));
    }
  }, {
    key: "bufferEnd",
    value: function bufferEnd(type) {
      return Buffer.end(this.buffered(type));
    }
  }, {
    key: "_enqueueOp",
    value: function _enqueueOp(type, exec, opName, context, isInsertHead) {
      var _this14 = this;
      if (!this.mediaSource)
        return Promise.resolve();
      var queue = this._queue[type] = this._queue[type] || [];
      var op = {
        exec,
        promise: createPublicPromise(),
        opName,
        context
      };
      if (isInsertHead) {
        queue.splice(0, 0, op);
        this._mseFullFlag[type] = false;
        this._startQueue(type);
      } else {
        queue.push(op);
      }
      if (this.isOpened || this.isEnded) {
        if (queue.length === 1) {
          this._startQueue(type);
        }
      } else {
        this._openPromise.then(function() {
          if (queue.length === 1) {
            _this14._startQueue(type);
          }
        });
      }
      return op.promise;
    }
  }, {
    key: "_enqueueBlockingOp",
    value: function() {
      var _enqueueBlockingOp2 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee4(exec, opName, context) {
        var _this15 = this;
        var types, waiters;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1)
            switch (_context4.prev = _context4.next) {
              case 0:
                if (this.mediaSource) {
                  _context4.next = 2;
                  break;
                }
                return _context4.abrupt("return", Promise.resolve());
              case 2:
                types = Object.keys(this._sourceBuffer);
                if (types.length) {
                  _context4.next = 5;
                  break;
                }
                return _context4.abrupt("return", exec());
              case 5:
                waiters = [];
                types.forEach(function(t) {
                  var queue = _this15._queue[t];
                  var prom = createPublicPromise();
                  waiters.push(prom);
                  queue.push({
                    exec: function exec2() {
                      prom.resolve();
                    },
                    promise: prom,
                    opName,
                    context
                  });
                  if (queue.length === 1) {
                    _this15._startQueue(t);
                  }
                });
                return _context4.abrupt("return", Promise.all(waiters).then(function() {
                  try {
                    return exec();
                  } finally {
                    types.forEach(function(t) {
                      var queue = _this15._queue[t];
                      var sb = _this15._sourceBuffer[t];
                      queue === null || queue === void 0 || queue.shift();
                      if (!sb || !sb.updating) {
                        _this15._startQueue(t);
                      }
                    });
                  }
                }));
              case 8:
              case "end":
                return _context4.stop();
            }
        }, _callee4, this);
      }));
      function _enqueueBlockingOp(_x3, _x4, _x5) {
        return _enqueueBlockingOp2.apply(this, arguments);
      }
      return _enqueueBlockingOp;
    }()
  }, {
    key: "_startQueue",
    value: function _startQueue(type) {
      var queue = this._queue[type];
      if (queue) {
        var op = queue[0];
        if (op && !this._mseFullFlag[type]) {
          try {
            op.exec();
          } catch (error) {
            if (error && error.message && error.message.indexOf("SourceBuffer is full") >= 0) {
              this._mseFullFlag[type] = true;
              if (op.context && _typeof(op.context) === "object") {
                op.context.isFull = true;
              }
              this._logger.error("[MSE error],  context,", op.context, " ,name,", op.opName, ",err,SourceBuffer is full");
              op.promise.reject(new StreamingError(ERR.MEDIA, ERR.SUB_TYPES.MSE_FULL, error));
            } else {
              this._logger.error(error);
              op.promise.reject(error.constructor === StreamingError ? error : new StreamingError(ERR.MEDIA, ERR.SUB_TYPES.MSE_OTHER, error));
              queue.shift();
              this._startQueue(type);
            }
          }
        }
      }
    }
  }, {
    key: "setTimeoffset",
    value: function setTimeoffset(type, timestampOffset, context) {
      var _this16 = this;
      return this._enqueueOp(type, function() {
        if (timestampOffset < 0) {
          timestampOffset += 1e-3;
        }
        _this16._sourceBuffer[type].timestampOffset = timestampOffset;
        _this16._onSBUpdateEnd(type);
      }, "setTimeoffset", context);
    }
  }, {
    key: "abort",
    value: function abort(type, context) {
      var _this17 = this;
      if (!this.isOpened) {
        return Promise.resolve();
      }
      return this._enqueueOp(type, function() {
        _this17._sourceBuffer[type].abort();
        _this17._onSBUpdateEnd(type);
      }, "abort", context);
    }
  }], [{
    key: "isSupported",
    value: function isSupported() {
      var mime = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 'video/mp4; codecs="avc1.42E01E,mp4a.40.2"';
      var MediaSource2 = getMediaSource();
      if (!MediaSource2)
        return false;
      try {
        return MediaSource2.isTypeSupported(mime);
      } catch (error) {
        this._logger.error(mime, error);
        return false;
      }
    }
  }, {
    key: "isMMSOnly",
    value: function isMMSOnly() {
      return typeof ManagedMediaSource !== "undefined" && typeof MediaSource === "undefined";
    }
  }, {
    key: "getDefaultConfig",
    value: function getDefaultConfig() {
      return {
        openLog: false,
        preferMMS: false
      };
    }
  }]);
}();
_rollupPluginBabelHelpers_defineProperty(MSE, "VIDEO", "video");
_rollupPluginBabelHelpers_defineProperty(MSE, "AUDIO", "audio");


// EXTERNAL MODULE: ../../node_modules/.pnpm/eventemitter3@5.0.0/node_modules/eventemitter3/index.mjs
var eventemitter3 = __webpack_require__(185127);
;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-vod-utils@0.2.18/node_modules/@byted/ttplayer-vod-utils/dist/index.esm.js
function index_esm_A() {
  Promise.withResolvers || (Promise.withResolvers = function() {
    const n = {};
    return n.promise = new Promise(
      (e, r) => {
        n.resolve = e, n.reject = r;
      }
    ), n;
  });
}
function dist_index_esm_W() {
  index_esm_A();
}
function index_esm_U(n, e, r) {
  let t;
  return function(...s) {
    const i = this, l = s, o = function() {
      t = null, r || n.apply(i, l);
    }, c = r && !t;
    clearTimeout(t), t = setTimeout(o, e), c && n.apply(i, l);
  };
}
class index_esm_C {
  static install() {
    if (window.requestAnimationFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame, window.cancelAnimationFrame = window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.cancelRequestAnimationFrame || window.webkitCancelRequestAnimationFrame || window.mozCancelRequestAnimationFrame, !window.requestAnimationFrame) {
      let e = Date.now();
      window.requestAnimationFrame = function(r) {
        const t = Date.now(), a = Math.max(16.7 - (t - e), 0), s = setTimeout(r, a);
        return e = t + a, s;
      };
    }
    window.cancelAnimationFrame || (window.cancelAnimationFrame = function(e) {
      clearTimeout(e);
    });
  }
}
class index_esm_G {
  constructor() {
    this.fps = 0, this.isStoped = !0, this.ticks = [], this.isSupport = !0, this.maxFps = 0, this.step = this._step.bind(this), this.rafId = null;
  }
  _step(e) {
    const r = this.ticks;
    if (r.unshift(e), r.length > 10) {
      const t = r.pop();
      t && (this.fps = Math.floor(1e3 * 10 / (e - t)), this.updateFpsInfo());
    }
    this.isStoped || (this.rafId = window.requestAnimationFrame(this.step));
  }
  updateFpsInfo() {
    this.fps > this.maxFps && (this.maxFps = this.fps);
  }
  start() {
    window.requestAnimationFrame !== void 0 && (this.isStoped = !1, this.rafId = window.requestAnimationFrame(this.step));
  }
  stop() {
    window.cancelAnimationFrame(this.rafId), this.isStoped = !0;
  }
  static install() {
    index_esm_C.install();
  }
}
function index_esm_K(n) {
  const e = {};
  if (n instanceof window.XMLHttpRequest)
    try {
      n.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach(function(a) {
        const s = a.split(": "), i = s.shift(), l = s.join(": ");
        e[i] = l;
      });
    } catch {
    }
  return e;
}
class index_esm_L {
  constructor() {
    this.timeID = null, this.func = null;
  }
  repeat(e, r) {
    this.timeID = 1, this.repeatInterval(e, r);
  }
  repeatInterval(e, r) {
    this.timeID && (this.func === null && (this.func = e), this.func === e && (this.timeID && clearTimeout(this.timeID), this.timeID = null, this.timeID = setTimeout(() => {
      e(), this.repeatInterval(e, r);
    }, r)));
  }
  clear() {
    clearTimeout(this.timeID), this.timeID = null;
  }
}
const dist_index_esm_y = dist_index_esm_B();
function index_esm_x() {
  try {
    return typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem;
  } catch {
    return !1;
  }
}
function dist_index_esm_Z() {
  const n = "_localstorage_support_test";
  try {
    return localStorage.setItem(n, !0), localStorage.removeItem(n), !1;
  } catch {
    return !0;
  }
}
function dist_index_esm_B() {
  return index_esm_x && !dist_index_esm_Z();
}
const index_esm_Y = {
  length: dist_index_esm_y ? localStorage.length : 0,
  clear: (n) => {
    try {
      for (let e = localStorage.length - 1; e >= 0; e--) {
        const r = localStorage.key(e);
        r.indexOf(n) === 0 && localStorage.removeItem(r);
      }
    } catch {
    }
  },
  getItem: (n) => {
    try {
      return localStorage.getItem(n);
    } catch {
      return null;
    }
  },
  key: (n) => {
    try {
      return localStorage.key(n);
    } catch {
      return null;
    }
  },
  setItem: (n, e) => {
    try {
      localStorage.setItem(n, e);
    } catch {
    }
  },
  removeItem: (n) => {
    try {
      localStorage.removeItem(n);
    } catch {
    }
  },
  isSupport: dist_index_esm_y
};
class index_esm_E {
  constructor() {
    let e, r;
    const a = new Promise((s, i) => {
      e = s, r = i;
    });
    return a.resolve = e, a.reject = r, a;
  }
  /**
   * 
   * @param {any} [_value] 
   */
  resolve(e) {
  }
  /**
   * 
   * @param {any} [_reason] 
   */
  reject(e) {
  }
}
class index_esm_j {
  constructor() {
    this._firstCheckpoint = 0, this._lastCheckpoint = 0, this._intervalBytes = 0, this._totalBytes = 0, this._lastSecondBytes = 0, typeof window < "u" && window.performance && window.performance.now ? this._now = window.performance.now.bind(window.performance) : this._now = Date.now;
  }
  reset() {
    this._firstCheckpoint = this._lastCheckpoint = 0, this._totalBytes = this._intervalBytes = 0, this._lastSecondBytes = 0;
  }
  addBytes(e) {
    this._firstCheckpoint === 0 ? (this._firstCheckpoint = this._now(), this._lastCheckpoint = this._firstCheckpoint, this._intervalBytes += e, this._totalBytes += e) : this._now() - this._lastCheckpoint < 1e3 ? (this._intervalBytes += e, this._totalBytes += e) : (this._lastSecondBytes = this._intervalBytes, this._intervalBytes = e, this._totalBytes += e, this._lastCheckpoint = this._now());
  }
  get currentKBps() {
    this.addBytes(0);
    let e = (this._now() - this._lastCheckpoint) / 1e3;
    return e === 0 && (e = 1), this._intervalBytes / e / 1024;
  }
  get lastSecondKBps() {
    return this.addBytes(0), this._lastSecondBytes !== 0 ? this._lastSecondBytes / 1024 : this._now() - this._lastCheckpoint >= 500 ? this.currentKBps : 0;
  }
  get averageKBps() {
    const e = (this._now() - this._firstCheckpoint) / 1e3;
    return this._totalBytes / e / 1024;
  }
}
function dist_index_esm_M() {
  const n = new index_esm_E(), e = window.crypto || window.msCrypto;
  if (!e)
    return n.resolve(!1), n;
  const r = new Uint8Array(16), t = new Uint8Array([1]);
  let a = null;
  try {
    e.subtle.generateKey(
      {
        name: "AES-CTR",
        length: 256
      },
      !1,
      ["encrypt", "decrypt"]
    ).then(function(s) {
      return a = s, e.subtle.encrypt(
        {
          name: "AES-CTR",
          counter: r,
          length: 128
        },
        s,
        t
      );
    }).then(function(s) {
      return e.subtle.decrypt(
        {
          name: "AES-CTR",
          counter: r,
          length: 128
        },
        a,
        s
      );
    }).then(function(s) {
      const i = new Uint8Array(s);
      n.resolve(i[0] === t[0]);
    }).catch(function() {
      n.resolve(!1);
    });
  } catch {
    n.resolve(!1);
  }
  return n;
}
const index_esm_b = "KGZ1bmN0aW9uKCl7InVzZSBzdHJpY3QiO2NvbnN0IHQ9e30se2hhc093blByb3BlcnR5OmN9PU9iamVjdC5wcm90b3R5cGU7cG9zdE1lc3NhZ2Uoe2V2ZW50OiJyZWFkeSJ9KTtmdW5jdGlvbiBvKHMsYSl7dFtzXT1zZXRUaW1lb3V0KCgpPT57cG9zdE1lc3NhZ2Uoe2RhdGE6e2Zha2VJZDpzfX0pLG8ocyxhKX0sYSl9YWRkRXZlbnRMaXN0ZW5lcigibWVzc2FnZSIsZnVuY3Rpb24ocyl7dHJ5e2NvbnN0e2RhdGE6YT17fX09cyx7YWN0aW9uOm4sZmFrZUlkOmUsdGltZTpyfT1hO3N3aXRjaChuKXtjYXNlInNldEludGVydmFsIjpvKGUscik7YnJlYWs7Y2FzZSJjbGVhckludGVydmFsIjpjLmNhbGwodCxlKSYmKGNsZWFyVGltZW91dCh0W2VdKSxkZWxldGUgdFtlXSk7YnJlYWs7Y2FzZSJzZXRUaW1lb3V0Ijp0W2VdPXNldFRpbWVvdXQoZnVuY3Rpb24oKXtwb3N0TWVzc2FnZSh7ZGF0YTp7ZmFrZUlkOmV9fSksYy5jYWxsKHQsZSkmJmRlbGV0ZSB0W2VdfSxyKTticmVhaztjYXNlImNsZWFyVGltZW91dCI6Yy5jYWxsKHQsZSkmJihjbGVhclRpbWVvdXQodFtlXSksZGVsZXRlIHRbZV0pO2JyZWFrO2RlZmF1bHQ6YnJlYWt9fWNhdGNoKGEpe3Bvc3RNZXNzYWdlKHtldmVudDoiZXJyb3IiLGRhdGE6e2Vycm9yOmF9fSl9fSl9KSgpOwo=", index_esm_O = (n) => Uint8Array.from(atob(n), (e) => e.charCodeAt(0)), index_esm_ = typeof self < "u" && self.Blob && new Blob([index_esm_O(index_esm_b)], { type: "text/javascript;charset=utf-8" });
function index_esm_V(n) {
  let e;
  try {
    if (e = index_esm_ && (self.URL || self.webkitURL).createObjectURL(index_esm_), !e) throw "";
    const r = new Worker(e, {
      name: n == null ? void 0 : n.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(e);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;base64," + index_esm_b,
      {
        name: n == null ? void 0 : n.name
      }
    );
  } finally {
    e && (self.URL || self.webkitURL).revokeObjectURL(e);
  }
}
let dist_index_esm_m, index_esm_u = {}, index_esm_p = 0, index_esm_D = 2147483647;
function index_esm_S() {
  do
    index_esm_p === index_esm_D ? index_esm_p = 0 : index_esm_p++;
  while (index_esm_p in index_esm_u);
  return index_esm_p;
}
let index_esm_v, index_esm_g, index_esm_k, index_esm_I;
if (typeof Worker < "u") {
  let n, e = !1, r = !1;
  const t = () => {
    if (!n) {
      const { promise: s, resolve: i, reject: l } = Promise.withResolvers();
      n = s;
      try {
        dist_index_esm_m = new index_esm_V(), dist_index_esm_m.addEventListener("message", (o) => {
          const { event: c, data: d } = o.data;
          switch (c) {
            case "error":
              r = !0, l(d.error);
              break;
            case "ready":
              e = !0, i();
              break;
            default: {
              const { fakeId: f } = d;
              if (f in index_esm_u) {
                const { cb: w, param: N, keepAlive: F, type: T } = index_esm_u[f] || {};
                if (T !== "setInterval" && delete index_esm_u[f], !F && document.hidden)
                  return;
                if (typeof w == "function")
                  try {
                    w.apply(window, N);
                  } catch (R) {
                    console.error("Error when parse callback function, code %s", R);
                  }
              }
            }
          }
        }), dist_index_esm_m.addEventListener("error", function(o) {
          console.error(o), r = !0, l(o);
        });
      } catch (o) {
        r = !0, l(o);
      }
    }
    return n;
  }, a = (s, i) => {
    r ? i && i() : e ? s() : t().then(s, i);
  };
  index_esm_v = function(s, i, l = !1, ...o) {
    if (typeof s != "function")
      throw new Error("cb must be a function");
    const c = index_esm_S();
    return index_esm_u[c] = {
      cb: s,
      param: o,
      keepAlive: !!l,
      type: "setInterval"
    }, a(
      () => {
        dist_index_esm_m.postMessage({
          action: "setInterval",
          fakeId: c,
          time: i
        });
      },
      () => {
        c in index_esm_u && (index_esm_u[c].degradeId = setInterval(s, i));
      }
    ), c;
  }, index_esm_k = function(s) {
    if (typeof s == "number" && s in index_esm_u) {
      const { degradeId: i } = index_esm_u[s];
      delete index_esm_u[s], a(
        () => {
          dist_index_esm_m.postMessage({ action: "clearInterval", fakeId: s });
        },
        () => {
          i && clearInterval(i);
        }
      );
    }
  }, index_esm_g = function(s, i, l = !0, ...o) {
    if (typeof s != "function")
      throw new Error("cb must be a function");
    const c = index_esm_S();
    return index_esm_u[c] = {
      cb: s,
      param: o,
      keepAlive: !!l,
      type: "setTimeout"
    }, a(
      () => {
        dist_index_esm_m.postMessage({
          action: "setTimeout",
          fakeId: c,
          time: i
        });
      },
      () => {
        c in index_esm_u && (index_esm_u[c].degradeId = setTimeout(s, i));
      }
    ), c;
  }, index_esm_I = function(s) {
    if (typeof s == "number" && s in index_esm_u) {
      const { degradeId: i } = index_esm_u[s];
      delete index_esm_u[s], a(
        () => {
          dist_index_esm_m.postMessage({ action: "clearTimeout", fakeId: s });
        },
        () => {
          i && clearTimeout(i);
        }
      );
    }
  };
} else
  index_esm_v = setInterval, index_esm_g = setTimeout, index_esm_k = clearInterval, index_esm_I = clearTimeout, console.error("the browser not support web worker, fallback to unWarp function!");
class index_esm_h {
  static parse(e) {
    const r = index_esm_h.parseXmlString(e);
    return r !== null ? index_esm_h.parseDOMChildren(r) : null;
  }
  static parseXmlString(e) {
    if (e === void 0)
      return null;
    let r;
    const t = new window.DOMParser();
    try {
      r = t.parseFromString(e, "text/xml"), r.getElementsByTagNameNS("*", "parsererror").length > 0 && (r = null);
    } catch {
      r = null;
    }
    return r;
  }
  static parseDOMChildren(e, r) {
    if (e.nodeType === Node.DOCUMENT_NODE) {
      let t = {};
      const a = e.childNodes;
      for (let s = 0; s < a.length; s++) {
        const i = a[s];
        i.nodeType === Node.ELEMENT_NODE && (t = index_esm_h.parseDOMChildren(i));
      }
      return t;
    } else if (e.nodeType === Node.ELEMENT_NODE) {
      let t = {};
      t.__cnt = 0;
      const a = e.childNodes;
      for (let i = 0; i < a.length; i++) {
        const l = a[i], o = index_esm_h.getNodeLocalName(l);
        if (l.nodeType !== Node.COMMENT_NODE) {
          const c = `${r}.${o}`;
          if (t.__cnt++, t[o] == null) {
            const d = index_esm_h.parseDOMChildren(l, c);
            if (o !== "#text" || /[^\s]/.test(d)) {
              const f = {};
              f[o] = d;
            }
            t[o] = d, index_esm_h.toArrayAccessForm(t, o);
          } else {
            t[o] != null && (t[o] instanceof Array || (t[o] = [t[o]], index_esm_h.toArrayAccessForm(t, o, c)));
            const d = index_esm_h.parseDOMChildren(l, c);
            if (o !== "#text" || /[^\s]/.test(d)) {
              const f = {};
              f[o] = d;
            }
            t[o][t[o].length] = d;
          }
        }
      }
      for (let i = 0; i < e.attributes.length; i++) {
        const l = e.attributes[i];
        t.__cnt++;
        const o = l.value;
        t[l.name] = o;
      }
      const s = e.prefix;
      return s != null && s !== "" && (t.__cnt++, t.__prefix = s), t["#text"] != null && (t.__text = t["#text"], t.__text instanceof Array && (t.__text = t.__text.join(`
`)), delete t["#text"], delete t["#text_asArray"]), t["#cdata-section"] != null && (t.__cdata = t["#cdata-section"], delete t["#cdata-section"], delete t["#cdata-section_asArray"]), t.__cnt === 1 && t.__text != null ? t = t.__text : t.__cnt === 1 && t.__cdata != null && (t = t.__cdata), delete t.__cnt, t;
    } else if (e.nodeType === Node.TEXT_NODE || e.nodeType === Node.CDATA_SECTION_NODE)
      return e.nodeValue;
  }
  static getNodeLocalName(e) {
    let r = e.localName;
    return r == null && (r = e.baseName), (r == null || r === "") && (r = e.nodeName), r;
  }
  static toArrayAccessForm(e, r) {
    e[r] instanceof Array || (e[r] = [e[r]]);
  }
}
dist_index_esm_W();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-vod-preload@0.2.18/node_modules/@byted/ttplayer-vod-preload/dist/index.esm.js


const dist_index_esm_v = "PRELOAD_NEXT", dist_index_esm_E = "PRELOAD_SEG_DONE", index_esm_f = {
  PREPARE: "PREPARE",
  IDLE: "IDLE",
  PRELOADING: "PRELOADING",
  FINISH: "FINISH"
}, dist_index_esm_q = "ONE_STEP_DONE", dist_index_esm_J = {
  DASH: 0,
  MP4: 1
}, dist_index_esm_Q = {
  VIDEO: 0,
  AUDIO: 1,
  MIXED: 2
}, dist_index_esm_ee = {
  DURATION: 0,
  SIZE: 1
}, dist_index_esm_G = {
  INDEXDB: 0,
  MEMORY: 1
}, dist_index_esm_C = {
  FAIL: -1,
  SUCCESS: 0,
  DOWNLOADING: 1
}, dist_index_esm_U = {
  MP4: "MP4",
  DASH: "DASH",
  HLS: "HLS"
}, index_esm_me = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CACHE_TYPES: dist_index_esm_G,
  DOWN_STATES: dist_index_esm_C,
  MEDIA_FORMAT: dist_index_esm_J,
  MEDIA_TYPES: dist_index_esm_Q,
  ONE_STEP_DONE: dist_index_esm_q,
  PRELOAD_NEXT: dist_index_esm_v,
  PRELOAD_SEG_DONE: dist_index_esm_E,
  PRELOAD_TYPES: dist_index_esm_ee,
  STATES: index_esm_f,
  VTYPES: dist_index_esm_U
}, Symbol.toStringTag, { value: "Module" })), dist_index_esm_te = 10;
class dist_index_esm_re extends eventemitter3/* ["default"] */.A {
  constructor(e, t, r, s, o) {
    super(), this.state = index_esm_f.PREPARE, this.options = e || {}, this.logger = e.logger || function() {
    }, this._preloadManager = t, this.player = t.player;
    const { handlers: i, predictInst: c, readyPromise: a } = r;
    this._predictInst = c, this._handlers = i, this._predictInstReadyPromise = a, this._toLoadList = [], this.retryCount = 0, this._cachedHandler = s, this._cachedDataHandler = o, this.cnt = 0;
  }
  /** 决定加载清晰度，完成加载数据优先级排序工作 */
  start() {
    const e = new index_esm_E();
    return this._handlers.start(this.options).then((t) => {
      t.onObtain().then((r) => {
        this._predictInstReadyPromise.then(() => {
          this._predictInst.updateMediaInfos(r);
          const s = this._predictInst.preloadPredict(this.options), { cachedData: o } = this._predictInst;
          this._cachedDataHandler(Object.assign({ vid: this.options.vid }, { data: o }));
          const i = Object.assign(s, this.options);
          t.onTransform(i).then((c) => {
            this._toLoadList = c, e.resolve(c);
          });
        });
      });
    }).catch(() => {
      e.reject(new Error("preload unit start error"));
    }), e;
  }
  preloadSeg() {
    if (this._toLoadList.length === 0) {
      this.state = index_esm_f.FINISH, this.emit(dist_index_esm_E, !0);
      return;
    }
    this.state = "PRELOADING";
    const e = this._toLoadList.shift();
    this._handlers.onRequest(e, (r) => {
      const s = Object.assign({}, e.extData, r);
      this._cachedHandler(s);
    }).then(() => {
      this.state = index_esm_f.IDLE, this.emit(dist_index_esm_E);
    }).catch(() => {
      this.requestError(), this.emit(dist_index_esm_E, !1);
    });
  }
  requestError() {
    this.retryCount++, this.state = index_esm_f.IDLE, this.retryCount >= dist_index_esm_te && (this.state = index_esm_f.FINISH), this.emit(dist_index_esm_q), this.logger("preload request error");
  }
  cancelLoading() {
    this._toLoadList = [];
  }
  destroy() {
    this.removeAllListeners();
  }
}
function index_esm_se() {
  try {
    if (typeof indexedDB < "u")
      return indexedDB;
  } catch {
  }
}
const index_esm_P = index_esm_se();
function index_esm_ne() {
  try {
    if (!(index_esm_P != null && index_esm_P.open))
      return !1;
    const n = /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform), e = typeof fetch == "function" && fetch.toString().indexOf("[native code") !== -1;
    return (!n || e) && typeof indexedDB < "u" && // some outdated implementations of IDB that appear on Samsung
    // and HTC Android devices <4.4 are missing IDBKeyRange
    // See: https://github.com/mozilla/localForage/issues/128
    // See: https://github.com/mozilla/localForage/issues/272
    typeof IDBKeyRange < "u";
  } catch {
    return !1;
  }
}
function dist_index_esm_g(n, e) {
  e || (e = () => {
  }), e && n.then(
    function(t) {
      e(null, t);
    },
    function(t) {
      e(t);
    }
  );
}
function index_esm_oe(n, e, t) {
  typeof e == "function" && n.then(e), typeof t == "function" && n.catch(t);
}
function dist_index_esm_b(n) {
  return typeof n != "string" && (console.warn(`${n} used as a key, but it is not a string.`), n = String(n)), n;
}
const ttplayer_vod_preload_dist_index_esm_m = {}, dist_index_esm_L = "readonly", dist_index_esm_K = "readwrite";
function dist_index_esm_V(n) {
  const e = ttplayer_vod_preload_dist_index_esm_m[n.name], t = {};
  t.promise = new Promise(function(r, s) {
    t.resolve = r, t.reject = s;
  }), e.deferredOperations.push(t), e.dbReady ? e.dbReady = e.dbReady.then(function() {
    return t.promise;
  }) : e.dbReady = t.promise;
}
function index_esm_ie(n) {
  const t = ttplayer_vod_preload_dist_index_esm_m[n.name].deferredOperations.pop();
  if (t)
    return t.resolve(), t.promise;
}
function index_esm_ae(n, e) {
  const r = ttplayer_vod_preload_dist_index_esm_m[n.name].deferredOperations.pop();
  if (r)
    return r.reject(e), r.promise;
}
function index_esm_z(n, e) {
  return new Promise(function(t, r) {
    if (ttplayer_vod_preload_dist_index_esm_m[n.name] = ttplayer_vod_preload_dist_index_esm_m[n.name] || ttplayer_vod_preload_dist_index_esm_W(), n.db)
      if (e)
        dist_index_esm_V(n), n.db.close();
      else
        return t(n.db);
    const s = [n.name];
    e && s.push(n.version);
    const o = index_esm_P == null ? void 0 : index_esm_P.open.apply(index_esm_P, s);
    e && (o.onupgradeneeded = function(i) {
      const c = o.result;
      try {
        c.createObjectStore(n.storeName);
      } catch (a) {
        const h = a;
        if (h.name === "ConstraintError") {
          const { oldVersion: d, newVersion: l } = h;
          console.warn(`The database "${n.name}" has been upgraded from version ${d} to
            version ${l}, but the storage "${n.storeName}" already exists.`);
        } else
          throw a;
      }
    }), o.onerror = function(i) {
      i.preventDefault(), r(o.error);
    }, o.onsuccess = function() {
      t(o.result), index_esm_ie(n);
    };
  });
}
function dist_index_esm_j(n) {
  return index_esm_z(n, !1);
}
function dist_index_esm_O(n) {
  return index_esm_z(n, !0);
}
function index_esm_X(n, e) {
  if (!n.db)
    return !0;
  const t = !n.db.objectStoreNames.contains(n.storeName), r = n.version < n.db.version, s = n.version > n.db.version;
  if (r && (n.version !== e && console.warn(`The database "${n.name}" can't be downgraded from version ${n.db.version} to
      version ${n.version}.`), n.version = n.db.version), s || t) {
    if (t) {
      const o = n.db.version + 1;
      o > n.version && (n.version = o);
    }
    return !0;
  }
  return !1;
}
function index_esm_ce(n) {
  dist_index_esm_V(n);
  const e = ttplayer_vod_preload_dist_index_esm_m[n.name], { forages: t } = e;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    s._dbInfo.db && (s._dbInfo.db.close(), s._dbInfo.db = null);
  }
  return n.db = null, dist_index_esm_j(n).then((r) => (n.db = r, index_esm_X(n) ? dist_index_esm_O(n) : r)).then((r) => {
    n.db = e.db = r;
    for (let s = 0; s < t.length; s++)
      t[s]._dbInfo.db = r;
  }).catch((r) => {
    throw index_esm_ae(n, r), r;
  });
}
function ttplayer_vod_preload_dist_index_esm_y(n, e, t, r) {
  var s;
  r === void 0 && (r = 1);
  try {
    const o = (s = n.db) == null ? void 0 : s.transaction(n.storeName, e);
    t(null, o);
  } catch (o) {
    const i = o;
    if (r > 0 && (!n.db || i.name === "InvalidStateError" || i.name === "NotFoundError"))
      return Promise.resolve().then(() => {
        if (!n.db || i.name === "NotFoundError" && !n.db.objectStoreNames.contains(n.storeName) && n.version <= n.db.version)
          return n.db && (n.version = n.db.version + 1), dist_index_esm_O(n);
      }).then(() => index_esm_ce(n).then(() => {
        ttplayer_vod_preload_dist_index_esm_y(n, e, t, r - 1);
      })).catch(t);
    t(i);
  }
}
function ttplayer_vod_preload_dist_index_esm_W() {
  return {
    // Running localForages sharing a database.
    forages: [],
    // Shared database.
    db: null,
    // Database readiness (promise).
    dbReady: null,
    // Deferred operations on the database.
    deferredOperations: []
  };
}
class index_esm_he {
  ready() {
    return this._ready;
  }
  _initStorage(e) {
    const t = this;
    t._defaultConfig = e;
    const r = {
      db: null,
      name: "",
      version: "",
      storeName: ""
    };
    if (e)
      for (const a in e)
        r[a] = e[a];
    let s = ttplayer_vod_preload_dist_index_esm_m[r.name];
    s || (s = ttplayer_vod_preload_dist_index_esm_W(), ttplayer_vod_preload_dist_index_esm_m[r.name] = s), s.forages.push(t), t._initReady || (t._initReady = t.ready, t._ready = t._fullyReady);
    const o = [];
    function i() {
      return Promise.resolve();
    }
    for (let a = 0; a < s.forages.length; a++) {
      const h = s.forages[a];
      h !== t && o.push(h._initReady().catch(i));
    }
    const c = s.forages.slice(0);
    return t._ready = Promise.all(o).then(function() {
      return r.db = s.db, dist_index_esm_j(r);
    }).then(function(a) {
      return r.db = a, index_esm_X(r, t._defaultConfig.version) ? dist_index_esm_O(r) : a;
    }).then(function(a) {
      r.db = s.db = a, t._dbInfo = r;
      for (let h = 0; h < c.length; h++) {
        const d = c[h];
        d !== t && (d._dbInfo.db = r.db, d._dbInfo.version = r.version);
      }
    }), t._ready;
  }
  get probeSupport() {
    return index_esm_ne();
  }
  getItem(e, t) {
    const r = this;
    e = dist_index_esm_b(e);
    const s = new Promise(function(o, i) {
      r.ready().then(function() {
        ttplayer_vod_preload_dist_index_esm_y(r._dbInfo, dist_index_esm_L, function(c, a) {
          if (c)
            return i(c);
          const h = a;
          try {
            const l = h.objectStore(r._dbInfo.storeName).get(e);
            l.onsuccess = function() {
              let u = l.result;
              u === void 0 && (u = null), o(u);
            }, l.onerror = function() {
              i(l.error);
            };
          } catch (d) {
            i(d);
          }
        });
      }).catch(i);
    });
    return dist_index_esm_g(s, t), s;
  }
  setItem(e, t, r) {
    const s = this;
    e = dist_index_esm_b(e);
    const o = new Promise(function(i, c) {
      s.ready().then(function() {
        return s._dbInfo, t;
      }).then(function(a) {
        ttplayer_vod_preload_dist_index_esm_y(s._dbInfo, dist_index_esm_K, function(h, d) {
          if (h)
            return c(h);
          const l = d;
          try {
            const u = l.objectStore(s._dbInfo.storeName);
            a === null && (a = void 0);
            const _ = u.put(a, e);
            l.oncomplete = function() {
              a === void 0 && (a = null), i(a);
            }, l.onabort = l.onerror = function() {
              var I;
              const w = _.error ? _.error : (I = _.transaction) == null ? void 0 : I.error;
              c(w);
            };
          } catch (u) {
            c(u);
          }
        });
      }).catch(c);
    });
    return dist_index_esm_g(o, r), o;
  }
  removeItem(e, t) {
    const r = this;
    e = dist_index_esm_b(e);
    const s = new Promise(function(o, i) {
      r.ready().then(function() {
        ttplayer_vod_preload_dist_index_esm_y(r._dbInfo, dist_index_esm_K, function(c, a) {
          if (c)
            return i(c);
          const h = a;
          try {
            const l = h.objectStore(r._dbInfo.storeName).delete(e);
            h.oncomplete = function() {
              o();
            }, h.onerror = function() {
              i(l.error);
            }, h.onabort = function() {
              var _;
              const u = l.error ? l.error : (_ = l.transaction) == null ? void 0 : _.error;
              i(u);
            };
          } catch (d) {
            i(d);
          }
        });
      }).catch(i);
    });
    return dist_index_esm_g(s, t), s;
  }
  clear(e) {
    const t = this, r = new Promise(function(s, o) {
      t.ready().then(function() {
        ttplayer_vod_preload_dist_index_esm_y(t._dbInfo, dist_index_esm_K, function(i, c) {
          if (i)
            return o(i);
          const a = c;
          try {
            const d = a.objectStore(t._dbInfo.storeName).clear();
            a.oncomplete = function() {
              s();
            }, a.onabort = a.onerror = function() {
              var u;
              const l = d.error ? d.error : (u = d.transaction) == null ? void 0 : u.error;
              o(l);
            };
          } catch (h) {
            o(h);
          }
        });
      }).catch(o);
    });
    return dist_index_esm_g(r, e), r;
  }
  length(e) {
    const t = this, r = new Promise(function(s, o) {
      t.ready().then(function() {
        ttplayer_vod_preload_dist_index_esm_y(t._dbInfo, dist_index_esm_L, function(i, c) {
          if (i)
            return o(i);
          const a = c;
          try {
            const d = a.objectStore(t._dbInfo.storeName).count();
            d.onsuccess = function() {
              s(d.result);
            }, d.onerror = function() {
              o(d.error);
            };
          } catch (h) {
            o(h);
          }
        });
      }).catch(o);
    });
    return dist_index_esm_g(r, e), r;
  }
  all(e) {
    const t = this, r = new Promise(function(s, o) {
      t.ready().then(function() {
        ttplayer_vod_preload_dist_index_esm_y(t._dbInfo, dist_index_esm_L, function(i, c) {
          if (i)
            return o(i);
          const a = c;
          try {
            const d = a.objectStore(t._dbInfo.storeName).openCursor(), l = [];
            d.onsuccess = function() {
              const u = d.result;
              if (!u) {
                s(l);
                return;
              }
              l.push({ key: u.key, value: u.value }), u.continue();
            }, d.onerror = function() {
              o(d.error);
            };
          } catch (h) {
            o(h);
          }
        });
      }).catch(o);
    });
    return dist_index_esm_g(r, e), r;
  }
  // Specialize the default `ready()` function by making it dependent
  // on the current database operations. Thus, the driver will be actually
  // ready when it's been initialized (default) *and* there are no pending
  // operations on the database (initiated by some other instances).
  _fullyReady(e) {
    const t = this, r = t._initReady().then(function() {
      const s = ttplayer_vod_preload_dist_index_esm_m[t._dbInfo.name];
      if (s != null && s.dbReady)
        return s.dbReady;
    });
    return index_esm_oe(r, e, e), r;
  }
}
class ttplayer_vod_preload_dist_index_esm_M {
  constructor() {
    this.key = "", this.store = {};
  }
  _initStorage(e) {
    const { name: t } = e, { storeName: r } = e, s = `${t}_${r}`;
    return this.key = s, (!window[s] || typeof window[s] != "object") && (window[s] = {}), this.store = window[s], Promise.resolve();
  }
  getItem(e, t) {
    let r = this.store[e];
    return r === void 0 && (r = null), this._internalPromise(t, r);
  }
  setItem(e, t, r) {
    return this.store[e] = t, this._internalPromise(r);
  }
  removeItem(e, t) {
    return delete this.store[e], this._internalPromise(t);
  }
  clear(e) {
    return this.store = {}, window[this.key] = {}, this._internalPromise(e);
  }
  length(e) {
    const t = Object.keys(this.store).length;
    return this._internalPromise(e, t);
  }
  _internalPromise(e, t) {
    const r = t ? Promise.resolve(t) : Promise.resolve();
    return dist_index_esm_g(r, e), r;
  }
  all(e) {
    const t = [], r = Object.keys(this.store);
    for (let s = 0; s < r.length; s++) {
      const o = r[s];
      t.push({ key: o, value: this.store[o] });
    }
    return this._internalPromise(e, t);
  }
  probeSupport() {
    return !0;
  }
}
const index_esm_$ = {
  description: "",
  name: "__PRE_CACHE__",
  storeName: "keyvaluepairs",
  version: 1
}, index_esm_H = "|", index_esm_F = "__PRE_CACHE__KEYS", dist_index_esm_Y = "$", index_esm_de = 200;
class index_esm_le {
  // private _cachedLength:number
  constructor(e, t) {
    const r = t === dist_index_esm_G.MEMORY ? ttplayer_vod_preload_dist_index_esm_M : index_esm_he;
    this._driver = new r(), this._driver._initStorage(index_esm_$).catch(() => {
    }), this._hasIdbForbidden = !1, this._maxCache = !e || e <= 0 ? index_esm_de : e, this.setMaxCache(this._maxCache), this._allCachedKeys = {}, this._allCachedTimeKeys = {}, this.getCachedKeysFromLocal(), this._readyPromise = new index_esm_E(), this.init();
  }
  getCachedKeysFromLocal() {
    const e = index_esm_Y.getItem(index_esm_F);
    if (e) {
      const t = e.split(index_esm_H);
      for (let r = 0; r < t.length; r++) {
        const s = t[r], { time: o, cachedKey: i } = this._getCacheKeyInfos(s);
        this._allCachedKeys[i] = 1, this._allCachedTimeKeys[i] = o;
      }
    }
  }
  _getCacheKeyInfos(e) {
    const t = e.split(dist_index_esm_Y);
    let r;
    return t.length === 2 && (r = t[0], e = t[1]), { time: r, cachedKey: e };
  }
  writeCachedKeysToLocal(e) {
    const t = [];
    this._allCachedKeys = {}, this._allCachedTimeKeys = {};
    for (let s = 0; s < e.length; s++) {
      const o = e[s].key, { time: i, cachedKey: c } = this._getCacheKeyInfos(o);
      this._allCachedKeys[c] = 1, this._allCachedTimeKeys[c] = i, t.push(o);
    }
    const r = t.join(index_esm_H);
    index_esm_Y.setItem(index_esm_F, r);
  }
  init() {
    this._driver.setItem("test", "test").then(() => {
    }).catch(() => {
      this._hasIdbForbidden = !0;
    }).finally(() => {
      this._driver.removeItem("test").catch(() => {
      }), this._hasIdbForbidden && (this._driver = new ttplayer_vod_preload_dist_index_esm_M(), this._driver._initStorage(index_esm_$)), this._getAll(), this._readyPromise.resolve();
    });
  }
  _getAll() {
    this._driver.all().then((e) => {
      const t = e.length - this._maxCache;
      let r = e;
      if (t > 0) {
        const s = e.slice(0, t);
        r = e.slice(t);
        for (let o = 0; o < s.length; o++)
          this.removeItem(s[o].key).then(() => {
          });
      }
      this.writeCachedKeysToLocal(r);
    }).catch(() => {
    });
  }
  getItem(e, t) {
    if (!this.hasItem(e))
      return Promise.resolve(!1);
    const { timeKey: r } = this._getTimeKey(e);
    return this._driver.getItem(r, t);
  }
  setItem(e, t, r) {
    const { timeKey: s } = this._getTimeKey(e);
    s && this.removeItem(e);
    const o = (/* @__PURE__ */ new Date()).getTime();
    this._allCachedKeys[e] = 1, this._allCachedTimeKeys[e] = o;
    const i = this._genTimeKey(e, o);
    return r ? r = () => {
      this._getAll(), r();
    } : r = () => {
      this._getAll();
    }, this._driver.setItem(i, t, r);
  }
  _getTimeKey(e) {
    const t = this._allCachedTimeKeys[e];
    let r = e;
    return t && (r = this._genTimeKey(e, t)), { timeKey: r, time: t };
  }
  _genTimeKey(e, t) {
    return `${t}${dist_index_esm_Y}${e}`;
  }
  removeItem(e, t) {
    const { timeKey: r } = this._getTimeKey(e), s = this._driver.removeItem(r, t);
    return delete this._allCachedKeys[e], delete this._allCachedTimeKeys[e], s;
  }
  hasItem(e) {
    return !!this._allCachedKeys[e];
  }
  clear(e) {
    return this._driver.clear(e);
  }
  length(e) {
    return this._driver.length(e);
  }
  setMaxCache(e) {
    typeof e == "number" && e > 0 && (this._maxCache = e);
  }
}
const index_esm_ue = "DEFAULT", dist_index_esm_D = class D extends eventemitter3/* ["default"] */.A {
  /**
  * @brief 加载流程控制器
  * @param {IPreloadManagerOptions} options
  * @param { IHandlers | null } [handlers]
  * @param { any } [predictInst]
  */
  constructor(e, t, r = null) {
    super(), this._preloadDataList = [], this._currentPreloadInst = null, this.autoPreload = e.autoPreload || !1, this._autoCheck = e.autoCheck || {
      enable: !1,
      interval: 1e3
    }, this._onPreloadNext = this.onPreloadNextReady.bind(this), this.on(dist_index_esm_v, this._onPreloadNext), this._preloaderConfigs = {}, this.update(e, t, r), this._cacheInst = new index_esm_le(e.preloadMaxCacheCount, e.preloadCacheType || 0), this._preloadCacheProgress = {}, this._ptag_ = !0, this._cachedDatas = {}, this._taskIntervalId = null;
  }
  setMaxCache(e) {
    var t;
    (t = this._cacheInst) == null || t.setMaxCache(e);
  }
  /**
   * @brief startCheckTask
   */
  startCheckTask() {
    const { _autoCheck: e, _preloadDataList: t } = this;
    if (this._taskIntervalId && (window.clearTimeout(this._taskIntervalId), this._taskIntervalId = null), t.length === 0)
      return;
    this._checkIfCanPreload() && this.onPreloadNext(), this._taskIntervalId = window.setTimeout(() => {
      this.startCheckTask();
    }, e.interval || 1e3);
  }
  stopCheckTask() {
    this._taskIntervalId && (window.clearTimeout(this._taskIntervalId), this._taskIntervalId = null);
  }
  _checkIfCanPreload() {
    if (this._currentPreloadInst == null && this._preloadDataList.length > 0) {
      const t = this._preloadDataList[0].data;
      if (t.payload) {
        const r = this._getPreloaderKey(t), s = this._preloaderConfigs[r];
        if (s != null && s.handlers) {
          const { checkIfCanPreload: o } = s.handlers;
          return o ? o(t) : (this.stopCheckTask(), !1);
        } else
          return console.warn("need to set vtype, no preloader", t), this.stopCheckTask(), !1;
      }
    }
    return !1;
  }
  _getPreloaderKey(e) {
    return e.vtype ? e.vtype : index_esm_ue;
  }
  update(e, t, r) {
    if (!r)
      throw new Error("PreloaderManager predictInst is null");
    const s = this._getPreloaderKey(e);
    this._preloaderConfigs[s] = {
      predictInst: r,
      readyPromise: r.init(e),
      handlers: t
    };
  }
  /**
     * 获取一些中间调用信息，目前用于ABR预加载产生的中间信息，需要二次使用
     */
  get cachedDatas() {
    return this._cachedDatas;
  }
  onCacheSegment(e) {
    const { vid: t, format: r, cacheKey: s, total: o, loaded: i, isInitSegment: c, mediaType: a } = e, h = this.getProgressCacheKey(t, r, a);
    let d = this._preloadCacheProgress[h];
    d || (d = this._preloadCacheProgress[h] = {}), d[s] = { total: o, loaded: i, isInitSegment: c };
  }
  /**
     *
     * @param data: {bitrate, duration, mediaType, preloadType, size}
     */
  onCachePredict(e) {
    const { vid: t, data: r } = e;
    t && r && (this._cachedDatas[t] = r);
  }
  getProgressCacheKey(e, t, r) {
    return `${e}-${t}-${r}`;
  }
  onPreloadNextReady() {
    this.onPreloadNext();
  }
  onPreloadSegDone() {
    this.autoPreload && this.emit(dist_index_esm_v);
  }
  /**
     * 单个加载模块，顺序加载完给定的 数据后切换下一个加载
     */
  onPreloadNext() {
    if (this._currentPreloadInst == null && this._preloadDataList.length > 0) {
      if (this._preloadDataList.length > 0) {
        const e = this._preloadDataList.shift(), t = e == null ? void 0 : e.data;
        if (t != null && t.payload) {
          const r = this._getPreloaderKey(t), s = this._preloaderConfigs[r];
          if (!s) {
            console.warn("need to set vtype, no preloader", t);
            return;
          }
          this._currentPreloadInst = new dist_index_esm_re(t, this, s, (o) => {
            this.onCacheSegment(o);
          }, (o) => {
            this.onCachePredict(o);
          }), this._currentPreloadInst.on(dist_index_esm_E, this.onPreloadSegDone.bind(this)), this._currentPreloadInst.start().then(() => {
            this._currentPreloadInst.preloadSeg();
          }).catch(() => {
            this._currentPreloadInst = null;
          });
        }
      }
    } else
      this._currentPreloadInst != null && (this._currentPreloadInst.state === index_esm_f.IDLE ? this._currentPreloadInst.preloadSeg() : this._currentPreloadInst.state === index_esm_f.FINISH ? (this._currentPreloadInst.destroy(), this._currentPreloadInst = null) : this._currentPreloadInst.state === index_esm_f.PREPARE && (this._currentPreloadInst.cnt++, this._currentPreloadInst.cnt > 2 && (this._currentPreloadInst.destroy(), this._currentPreloadInst = null)));
  }
  addDashPreloader(e) {
    e.data && (this._preloadDataList.push(e), this.sort(this._preloadDataList), this.autoPreload && this.emit(dist_index_esm_v), this._autoCheck.enable && !this._taskIntervalId && this.startCheckTask());
  }
  _addDashPreloader(e) {
    e.data && this._preloadDataList.push(e);
  }
  addDashPreloaderList(e = []) {
    this.sort(e);
    for (let t = 0; t < e.length; t++)
      this._addDashPreloader(e[t]);
    this._autoCheck.enable && !this._taskIntervalId && this.startCheckTask();
  }
  sort(e) {
    e.sort((t, r) => t.order === void 0 && t.order === void 0 || typeof t.order == "number" && typeof r.order == "number" && t.order < r.order ? -1 : 1);
  }
  destroy() {
    this.off(dist_index_esm_v, this._onPreloadNext);
  }
  cancelLoading() {
    this._currentPreloadInst && (this._currentPreloadInst.cancelLoading(), this._currentPreloadInst = null), this._preloadDataList = [];
  }
  static getInstance(e, t, r = null) {
    const s = D.GLOBAL_KEY + (e.globalKey ? e.globalKey : ""), o = window[s];
    if (o != null && o._ptag_)
      return o.update(e, t, r), o;
    const i = new D(e, t, r);
    return window[s] = i, i;
  }
  /**
     * 预加载 需要传入整个steam的与预请求情况，需要对数据进行合并
     * format: dash/ mp4
     * mediaType @preloadconsts.MEDIA_TYPES
     *
     * set_duration 单位ms, abr预加载抽离后需要抽离
     *
     * {
     *  key: [{isInitSegment, loaded, total}]
     * }
     * 每个类型执行一次，待确认数据交互
     */
  preloadCacheProgress(e) {
    const { vid: t, format: r, mediaType: s, prelaodType: o, bitrate: i, set_duration: c, set_size: a, media_type: h, start_time: d } = e, l = this.getProgressCacheKey(t, r, s), u = this._preloadCacheProgress[l];
    if (u) {
      const _ = Object.values(u);
      let w = 0, I = 0, A = 0, x = 0, S = 0;
      for (let T = 0; T < _.length; T++) {
        const p = _[T];
        p.isInitSegment && (w = p.total, A = p.loaded, x = p.loaded === p.total ? dist_index_esm_C.SUCCESS : dist_index_esm_C.DOWNLOADING), I += p.total, S += p.loaded;
      }
      const Z = S === I ? dist_index_esm_C.SUCCESS : dist_index_esm_C.DOWNLOADING;
      return {
        media_type: h,
        preload_type: o,
        stream_bitrate: i,
        header_size: w,
        // init分片
        content_total_size: I,
        start_time: d || -1,
        state_info: {
          set_duration: c,
          set_size: a,
          current_header_download_size: A,
          current_content_download_size: S,
          header_download_state: x,
          content_download_state: Z
        }
      };
    }
    return null;
  }
  getPreloadTaskInfos() {
  }
  getItem(e, t) {
    return this._cacheInst.getItem(e, t);
  }
  setItem(e, t, r) {
    return this._cacheInst.setItem(e, t, r);
  }
  removeItem(e, t) {
    return this._cacheInst.removeItem(e, t);
  }
};
dist_index_esm_D.GLOBAL_KEY = "__preloadcontext__";
let index_esm_R = dist_index_esm_D;
class index_esm_pe extends eventemitter3/* ["default"] */.A {
  /**
   * @brief 初始化参数
   */
  constructor(e) {
    super(), this.options = e, this.promisePolyfill(), this.before(), this.check(), this._preloadManager = index_esm_R.getInstance(e, this.handlers, this.predictInst), this.loadingTasks = [];
  }
  /**
   * @brief promise polyfill finally
   */
  promisePolyfill() {
    Promise.prototype.finally || (Promise.prototype.finally = /* Promise.prototype.finally || */
    {
      // @ts-expect-error ttt
      finally(e) {
        const t = (r) => Promise.resolve(e()).then(r);
        return this.then(
          // @ts-expect-error ttt
          (r) => t(() => r),
          // @ts-expect-error ttt
          (r) => t(() => Promise.reject(r))
        );
      }
    }.finally);
  }
  /**
   * @brief before方法
   * @returns throw new Error('need')
   */
  before() {
    throw new Error("need");
  }
  /**
   * @brief check方法
   */
  check() {
    if (this.handlers) {
      if (!this.handlers.start || !this.handlers.onRequest)
        throw new Error("handlers callback null");
    } else
      throw new Error("handlers null");
    if (!this.predictInst)
      throw new Error("predictInst null");
    if (!this.predictInst.__p__)
      throw new Error("predictInst need extends predictbase");
  }
  /**
   * @brief preloadNext方法
   */
  preloadNext() {
    this._preloadManager.emit(dist_index_esm_v);
  }
  /**
   * @brief getPreloadManager
   */
  get preloadManager() {
    return this._preloadManager;
  }
  /**
   * @brief start方法
   */
  start() {
    throw new Error("start need implment, return Promise");
  }
  /**
   * @brief 取消loading方法
   */
  cancelLoading() {
    for (let e = 0; e < this.loadingTasks.length; e++)
      try {
        const t = this.loadingTasks[e];
        typeof t.cancel == "function" && t.cancel();
      } catch {
      }
    this.loadingTasks = [], this._preloadManager.cancelLoading();
  }
  /**
   * @brief addTasker方法
   * @param {string} tasker 任务ID
   */
  addTasker(e) {
    this.loadingTasks.push(e);
  }
  /**
   * @brief removeTasker方法
   * 宏任务执行移除, Task构造回调存在立即执行情况，需要延迟执行
   * @param {string} tasker 任务ID
   */
  removeTasker(e) {
    setTimeout(() => {
      for (let t = this.loadingTasks.length - 1; t > -1; t--)
        if (this.loadingTasks[t] === e) {
          this.loadingTasks.splice(t, 1);
          break;
        }
    });
  }
  /**
   * @brief addDashPreloader方法
   * @param {any} options 配置项
   */
  addDashPreloader(e) {
    this._preloadManager.addDashPreloader(e);
  }
  /**
   * @brief addDashPreloaderList方法
   * @param {any} preloadList 配置项
   */
  addDashPreloaderList(e = []) {
    this._preloadManager.addDashPreloaderList(e);
  }
}
class index_esm_ge {
  constructor() {
    this.bandwidth2item = {}, this._mediaInfos = void 0, this.__p__ = !0;
  }
  /**
   * @brief init初始化方法
   */
  init() {
    throw new Error("init func not implement, return promise");
  }
  /**
   * @brief preloadPredict方法
   * 根据传入配置，返回预测数据
   * @returns  + executeTime: executeTime属性
   * + bandwidth: bandwidth属性
   */
  preloadPredict(e) {
    throw new Error(`preloadPredict error: ${e}`);
  }
  /**
   * @brief updateMediaInfos方法
   */
  updateMediaInfos(e) {
    if (this._mediaInfos = e, this.bandwidth2item = {}, this.dynamic_video = e.dynamic_video_list, this.dynamic_video.length > 0)
      for (let t = 0; t < this.dynamic_video.length; t++) {
        const r = this.dynamic_video[t], s = (r == null ? void 0 : r.bitrate) || (r == null ? void 0 : r.bandwidth);
        this.bandwidth2item[s] = r;
      }
  }
  /**
   * @brief getIdx方法
   * @param vl vl注释
   * @param defaultDefinition defaultDefinition注释
   */
  getIdx(e, t) {
    let r = 0;
    return e.forEach((s, o) => {
      s.definition === t && (r = o);
    }), r;
  }
  /**
   * @brief cachedData方法
   */
  get cachedData() {
    return null;
  }
}
const dist_index_esm_ye = dist_index_esm_U;


// EXTERNAL MODULE: ../../node_modules/.pnpm/concat-typed-array@1.0.2/node_modules/concat-typed-array/lib/index.js
var lib = __webpack_require__(733067);
;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/_virtual/_rollupPluginBabelHelpers.js
function _rollupPluginBabelHelpers_arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++)
    n[e] = r[e];
  return n;
}
function _arrayWithHoles(r) {
  if (Array.isArray(r))
    return r;
}
function _arrayWithoutHoles(r) {
  if (Array.isArray(r))
    return _rollupPluginBabelHelpers_arrayLikeToArray(r);
}
function _rollupPluginBabelHelpers_assertThisInitialized(e) {
  if (void 0 === e)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _rollupPluginBabelHelpers_asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n2) {
    return void e(n2);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _rollupPluginBabelHelpers_asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        _rollupPluginBabelHelpers_asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        _rollupPluginBabelHelpers_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
function _virtual_rollupPluginBabelHelpers_callSuper(t, o, e) {
  return o = _rollupPluginBabelHelpers_getPrototypeOf(o), _rollupPluginBabelHelpers_possibleConstructorReturn(t, _rollupPluginBabelHelpers_isNativeReflectConstruct() ? Reflect.construct(o, e || [], _rollupPluginBabelHelpers_getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _virtual_rollupPluginBabelHelpers_classCallCheck(a, n) {
  if (!(a instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function _rollupPluginBabelHelpers_defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _rollupPluginBabelHelpers_toPropertyKey(o.key), o);
  }
}
function _virtual_rollupPluginBabelHelpers_createClass(e, r, t) {
  return r && _rollupPluginBabelHelpers_defineProperties(e.prototype, r), t && _rollupPluginBabelHelpers_defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _virtual_rollupPluginBabelHelpers_defineProperty(e, r, t) {
  return (r = _rollupPluginBabelHelpers_toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _rollupPluginBabelHelpers_getPrototypeOf(t) {
  return _rollupPluginBabelHelpers_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
    return t2.__proto__ || Object.getPrototypeOf(t2);
  }, _rollupPluginBabelHelpers_getPrototypeOf(t);
}
function _virtual_rollupPluginBabelHelpers_inherits(t, e) {
  if ("function" != typeof e && null !== e)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(t, "prototype", {
    writable: false
  }), e && _rollupPluginBabelHelpers_setPrototypeOf(t, e);
}
function _rollupPluginBabelHelpers_isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (_rollupPluginBabelHelpers_isNativeReflectConstruct = function() {
    return !!t;
  })();
}
function _iterableToArray(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"])
    return Array.from(r);
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e, n, i, u, a = [], f = true, o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t)
          return;
        f = false;
      } else
        for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true)
          ;
    } catch (r2) {
      o = true, n = r2;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u))
          return;
      } finally {
        if (o)
          throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _rollupPluginBabelHelpers_ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _rollupPluginBabelHelpers_objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? _rollupPluginBabelHelpers_ownKeys(Object(t), true).forEach(function(r2) {
      _virtual_rollupPluginBabelHelpers_defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : _rollupPluginBabelHelpers_ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _rollupPluginBabelHelpers_objectWithoutProperties(e, t) {
  if (null == e)
    return {};
  var o, r, i = _rollupPluginBabelHelpers_objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++)
      o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _rollupPluginBabelHelpers_objectWithoutPropertiesLoose(r, e) {
  if (null == r)
    return {};
  var t = {};
  for (var n in r)
    if ({}.hasOwnProperty.call(r, n)) {
      if (-1 !== e.indexOf(n))
        continue;
      t[n] = r[n];
    }
  return t;
}
function _rollupPluginBabelHelpers_possibleConstructorReturn(t, e) {
  if (e && ("object" == typeof e || "function" == typeof e))
    return e;
  if (void 0 !== e)
    throw new TypeError("Derived constructors may only return object or undefined");
  return _rollupPluginBabelHelpers_assertThisInitialized(t);
}
function _readOnlyError(r) {
  throw new TypeError('"' + r + '" is read-only');
}
function _rollupPluginBabelHelpers_regeneratorRuntime() {
  _rollupPluginBabelHelpers_regeneratorRuntime = function() {
    return r;
  };
  var t, r = {}, e = Object.prototype, n = e.hasOwnProperty, o = "function" == typeof Symbol ? Symbol : {}, i = o.iterator || "@@iterator", a = o.asyncIterator || "@@asyncIterator", u = o.toStringTag || "@@toStringTag";
  function c(t2, r2, e2, n2) {
    return Object.defineProperty(t2, r2, {
      value: e2,
      enumerable: !n2,
      configurable: !n2,
      writable: !n2
    });
  }
  try {
    c({}, "");
  } catch (t2) {
    c = function(t3, r2, e2) {
      return t3[r2] = e2;
    };
  }
  function h(r2, e2, n2, o2) {
    var i2 = e2 && e2.prototype instanceof Generator ? e2 : Generator, a2 = Object.create(i2.prototype);
    return c(a2, "_invoke", function(r3, e3, n3) {
      var o3 = 1;
      return function(i3, a3) {
        if (3 === o3)
          throw Error("Generator is already running");
        if (4 === o3) {
          if ("throw" === i3)
            throw a3;
          return {
            value: t,
            done: true
          };
        }
        for (n3.method = i3, n3.arg = a3; ; ) {
          var u2 = n3.delegate;
          if (u2) {
            var c2 = d(u2, n3);
            if (c2) {
              if (c2 === f)
                continue;
              return c2;
            }
          }
          if ("next" === n3.method)
            n3.sent = n3._sent = n3.arg;
          else if ("throw" === n3.method) {
            if (1 === o3)
              throw o3 = 4, n3.arg;
            n3.dispatchException(n3.arg);
          } else
            "return" === n3.method && n3.abrupt("return", n3.arg);
          o3 = 3;
          var h2 = s(r3, e3, n3);
          if ("normal" === h2.type) {
            if (o3 = n3.done ? 4 : 2, h2.arg === f)
              continue;
            return {
              value: h2.arg,
              done: n3.done
            };
          }
          "throw" === h2.type && (o3 = 4, n3.method = "throw", n3.arg = h2.arg);
        }
      };
    }(r2, n2, new Context(o2 || [])), true), a2;
  }
  function s(t2, r2, e2) {
    try {
      return {
        type: "normal",
        arg: t2.call(r2, e2)
      };
    } catch (t3) {
      return {
        type: "throw",
        arg: t3
      };
    }
  }
  r.wrap = h;
  var f = {};
  function Generator() {
  }
  function GeneratorFunction() {
  }
  function GeneratorFunctionPrototype() {
  }
  var l = {};
  c(l, i, function() {
    return this;
  });
  var p = Object.getPrototypeOf, y = p && p(p(x([])));
  y && y !== e && n.call(y, i) && (l = y);
  var v = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(l);
  function g(t2) {
    ["next", "throw", "return"].forEach(function(r2) {
      c(t2, r2, function(t3) {
        return this._invoke(r2, t3);
      });
    });
  }
  function AsyncIterator(t2, r2) {
    function e2(o3, i2, a2, u2) {
      var c2 = s(t2[o3], t2, i2);
      if ("throw" !== c2.type) {
        var h2 = c2.arg, f2 = h2.value;
        return f2 && "object" == typeof f2 && n.call(f2, "__await") ? r2.resolve(f2.__await).then(function(t3) {
          e2("next", t3, a2, u2);
        }, function(t3) {
          e2("throw", t3, a2, u2);
        }) : r2.resolve(f2).then(function(t3) {
          h2.value = t3, a2(h2);
        }, function(t3) {
          return e2("throw", t3, a2, u2);
        });
      }
      u2(c2.arg);
    }
    var o2;
    c(this, "_invoke", function(t3, n2) {
      function i2() {
        return new r2(function(r3, o3) {
          e2(t3, n2, r3, o3);
        });
      }
      return o2 = o2 ? o2.then(i2, i2) : i2();
    }, true);
  }
  function d(r2, e2) {
    var n2 = e2.method, o2 = r2.i[n2];
    if (o2 === t)
      return e2.delegate = null, "throw" === n2 && r2.i.return && (e2.method = "return", e2.arg = t, d(r2, e2), "throw" === e2.method) || "return" !== n2 && (e2.method = "throw", e2.arg = new TypeError("The iterator does not provide a '" + n2 + "' method")), f;
    var i2 = s(o2, r2.i, e2.arg);
    if ("throw" === i2.type)
      return e2.method = "throw", e2.arg = i2.arg, e2.delegate = null, f;
    var a2 = i2.arg;
    return a2 ? a2.done ? (e2[r2.r] = a2.value, e2.next = r2.n, "return" !== e2.method && (e2.method = "next", e2.arg = t), e2.delegate = null, f) : a2 : (e2.method = "throw", e2.arg = new TypeError("iterator result is not an object"), e2.delegate = null, f);
  }
  function w(t2) {
    this.tryEntries.push(t2);
  }
  function m(r2) {
    var e2 = r2[4] || {};
    e2.type = "normal", e2.arg = t, r2[4] = e2;
  }
  function Context(t2) {
    this.tryEntries = [[-1]], t2.forEach(w, this), this.reset(true);
  }
  function x(r2) {
    if (null != r2) {
      var e2 = r2[i];
      if (e2)
        return e2.call(r2);
      if ("function" == typeof r2.next)
        return r2;
      if (!isNaN(r2.length)) {
        var o2 = -1, a2 = function e3() {
          for (; ++o2 < r2.length; )
            if (n.call(r2, o2))
              return e3.value = r2[o2], e3.done = false, e3;
          return e3.value = t, e3.done = true, e3;
        };
        return a2.next = a2;
      }
    }
    throw new TypeError(typeof r2 + " is not iterable");
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, c(v, "constructor", GeneratorFunctionPrototype), c(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = c(GeneratorFunctionPrototype, u, "GeneratorFunction"), r.isGeneratorFunction = function(t2) {
    var r2 = "function" == typeof t2 && t2.constructor;
    return !!r2 && (r2 === GeneratorFunction || "GeneratorFunction" === (r2.displayName || r2.name));
  }, r.mark = function(t2) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t2, GeneratorFunctionPrototype) : (t2.__proto__ = GeneratorFunctionPrototype, c(t2, u, "GeneratorFunction")), t2.prototype = Object.create(v), t2;
  }, r.awrap = function(t2) {
    return {
      __await: t2
    };
  }, g(AsyncIterator.prototype), c(AsyncIterator.prototype, a, function() {
    return this;
  }), r.AsyncIterator = AsyncIterator, r.async = function(t2, e2, n2, o2, i2) {
    void 0 === i2 && (i2 = Promise);
    var a2 = new AsyncIterator(h(t2, e2, n2, o2), i2);
    return r.isGeneratorFunction(e2) ? a2 : a2.next().then(function(t3) {
      return t3.done ? t3.value : a2.next();
    });
  }, g(v), c(v, u, "Generator"), c(v, i, function() {
    return this;
  }), c(v, "toString", function() {
    return "[object Generator]";
  }), r.keys = function(t2) {
    var r2 = Object(t2), e2 = [];
    for (var n2 in r2)
      e2.unshift(n2);
    return function t3() {
      for (; e2.length; )
        if ((n2 = e2.pop()) in r2)
          return t3.value = n2, t3.done = false, t3;
      return t3.done = true, t3;
    };
  }, r.values = x, Context.prototype = {
    constructor: Context,
    reset: function(r2) {
      if (this.prev = this.next = 0, this.sent = this._sent = t, this.done = false, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(m), !r2)
        for (var e2 in this)
          "t" === e2.charAt(0) && n.call(this, e2) && !isNaN(+e2.slice(1)) && (this[e2] = t);
    },
    stop: function() {
      this.done = true;
      var t2 = this.tryEntries[0][4];
      if ("throw" === t2.type)
        throw t2.arg;
      return this.rval;
    },
    dispatchException: function(r2) {
      if (this.done)
        throw r2;
      var e2 = this;
      function n2(t2) {
        a2.type = "throw", a2.arg = r2, e2.next = t2;
      }
      for (var o2 = e2.tryEntries.length - 1; o2 >= 0; --o2) {
        var i2 = this.tryEntries[o2], a2 = i2[4], u2 = this.prev, c2 = i2[1], h2 = i2[2];
        if (-1 === i2[0])
          return n2("end"), false;
        if (!c2 && !h2)
          throw Error("try statement without catch or finally");
        if (null != i2[0] && i2[0] <= u2) {
          if (u2 < c2)
            return this.method = "next", this.arg = t, n2(c2), true;
          if (u2 < h2)
            return n2(h2), false;
        }
      }
    },
    abrupt: function(t2, r2) {
      for (var e2 = this.tryEntries.length - 1; e2 >= 0; --e2) {
        var n2 = this.tryEntries[e2];
        if (n2[0] > -1 && n2[0] <= this.prev && this.prev < n2[2]) {
          var o2 = n2;
          break;
        }
      }
      o2 && ("break" === t2 || "continue" === t2) && o2[0] <= r2 && r2 <= o2[2] && (o2 = null);
      var i2 = o2 ? o2[4] : {};
      return i2.type = t2, i2.arg = r2, o2 ? (this.method = "next", this.next = o2[2], f) : this.complete(i2);
    },
    complete: function(t2, r2) {
      if ("throw" === t2.type)
        throw t2.arg;
      return "break" === t2.type || "continue" === t2.type ? this.next = t2.arg : "return" === t2.type ? (this.rval = this.arg = t2.arg, this.method = "return", this.next = "end") : "normal" === t2.type && r2 && (this.next = r2), f;
    },
    finish: function(t2) {
      for (var r2 = this.tryEntries.length - 1; r2 >= 0; --r2) {
        var e2 = this.tryEntries[r2];
        if (e2[2] === t2)
          return this.complete(e2[4], e2[3]), m(e2), f;
      }
    },
    catch: function(t2) {
      for (var r2 = this.tryEntries.length - 1; r2 >= 0; --r2) {
        var e2 = this.tryEntries[r2];
        if (e2[0] === t2) {
          var n2 = e2[4];
          if ("throw" === n2.type) {
            var o2 = n2.arg;
            m(e2);
          }
          return o2;
        }
      }
      throw Error("illegal catch attempt");
    },
    delegateYield: function(r2, e2, n2) {
      return this.delegate = {
        i: x(r2),
        r: e2,
        n: n2
      }, "next" === this.method && (this.arg = t), f;
    }
  }, r;
}
function _rollupPluginBabelHelpers_setPrototypeOf(t, e) {
  return _rollupPluginBabelHelpers_setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
    return t2.__proto__ = e2, t2;
  }, _rollupPluginBabelHelpers_setPrototypeOf(t, e);
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _rollupPluginBabelHelpers_unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || _iterableToArray(r) || _rollupPluginBabelHelpers_unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _rollupPluginBabelHelpers_toPrimitive(t, r) {
  if ("object" != typeof t || !t)
    return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != typeof i)
      return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _rollupPluginBabelHelpers_toPropertyKey(t) {
  var i = _rollupPluginBabelHelpers_toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _rollupPluginBabelHelpers_unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r)
      return _rollupPluginBabelHelpers_arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _rollupPluginBabelHelpers_arrayLikeToArray(r, a) : void 0;
  }
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/types.js
var LoaderType = {
  FETCH: "fetch",
  XHR: "xhr"
};
var ResponseType = {
  ARRAY_BUFFER: "arraybuffer",
  TEXT: "text",
  JSON: "json"
};


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/error.js


var NetError = /* @__PURE__ */ function(_Error) {
  function NetError2(url, request, response, msg) {
    var _this;
    _rollupPluginBabelHelpers_classCallCheck(this, NetError2);
    _this = _rollupPluginBabelHelpers_callSuper(this, NetError2, [msg]);
    _rollupPluginBabelHelpers_defineProperty(_this, "retryCount", 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "isTimeout", false);
    _rollupPluginBabelHelpers_defineProperty(_this, "loaderType", LoaderType.FETCH);
    _rollupPluginBabelHelpers_defineProperty(_this, "startTime", 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "endTime", 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "options", {});
    _this.url = url;
    _this.request = request;
    _this.response = response;
    return _this;
  }
  _rollupPluginBabelHelpers_inherits(NetError2, _Error);
  return _rollupPluginBabelHelpers_createClass(NetError2);
}(/* @__PURE__ */ _rollupPluginBabelHelpers_wrapNativeSuper(Error));


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/is.js

var is_toString = Object.prototype.toString;
function isObject(a) {
  return a !== null && _typeof(a) === "object";
}
function isPlainObject(val) {
  if (is_toString.call(val) !== "[object Object]") {
    return false;
  }
  var prototype = Object.getPrototypeOf(val);
  return prototype === null || prototype === Object.prototype;
}
function isDate(a) {
  return is_toString.call(a) === "[object Date]";
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/helper.js

function getRangeValue(value) {
  if (!value || value[0] === null || value[0] === void 0 || value[0] === 0 && (value[1] === null || value[1] === void 0)) {
    return;
  }
  var ret = "bytes=" + value[0] + "-";
  if (value[1])
    ret += value[1];
  return ret;
}
function encode(val) {
  return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function setUrlParams(url, params) {
  if (!url)
    return;
  if (!params)
    return url;
  var v;
  var str = Object.keys(params).map(function(k) {
    v = params[k];
    if (v === null || v === void 0)
      return;
    if (Array.isArray(v)) {
      k = k + "[]";
    } else {
      v = [v];
    }
    return v.map(function(x) {
      if (isDate(x)) {
        x = x.toISOString();
      } else if (isObject(x)) {
        x = JSON.stringify(x);
      }
      return "".concat(encode(k), "=").concat(encode(x));
    }).join("&");
  }).filter(Boolean).join("&");
  if (str) {
    var hashIndex = url.indexOf("#");
    if (hashIndex !== -1) {
      url = url.slice(0, hashIndex);
    }
    url += (url.indexOf("?") === -1 ? "?" : "&") + str;
  }
  return url;
}
function createResponse(data, done, response, contentLength, age, startTime, firstByteTime, index, range, vid, priOptions) {
  age = age !== null && age !== void 0 ? parseFloat(age) : null;
  contentLength = parseInt(contentLength || "0", 10);
  if (Number.isNaN(contentLength))
    contentLength = 0;
  var options = {
    range,
    vid,
    index,
    contentLength,
    age,
    startTime,
    firstByteTime,
    endTime: Date.now(),
    priOptions
  };
  return {
    data,
    done,
    options,
    response
  };
}
function calculateSpeed(byteLen, millisec) {
  return Math.round(byteLen * 8 * 1e3 / millisec / 1024);
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/event.js
var EVENT = {
  ERROR: "error",
  TTFB: "core.ttfb",
  LOAD_START: "core.loadstart",
  LOAD_RESPONSE_HEADERS: "core.loadresponseheaders",
  LOAD_COMPLETE: "core.loadcomplete",
  LOAD_RETRY: "core.loadretry",
  SOURCEBUFFER_CREATED: "core.sourcebuffercreated",
  MEDIASOURCE_OPENED: "core.mediasourceopened",
  ANALYZE_DURATION_EXCEEDED: "core.analyzedurationexceeded",
  REMOVE_BUFFER: "core.removebuffer",
  BUFFEREOS: "core.buffereos",
  KEYFRAME: "core.keyframe",
  CHASEFRAME: "core.chaseframe",
  METADATA_PARSED: "core.metadataparsed",
  SEI: "core.sei",
  SEI_IN_TIME: "core.seiintime",
  FLV_SCRIPT_DATA: "core.flvscriptdata",
  LOWDECODE: "core.lowdecode",
  SWITCH_URL_SUCCESS: "core.switchurlsuccess",
  SWITCH_URL_FAILED: "core.switchurlfailed",
  SPEED: "core.speed",
  HLS_MANIFEST_LOADED: "core.hlsmanifestloaded",
  HLS_LEVEL_LOADED: "core.hlslevelloaded",
  DEMUXED_TRACK: "core.demuxedtrack",
  STREAM_EXCEPTION: "core.streamexception",
  LARGE_AV_FIRST_FRAME_GAP_DETECT: "LARGE_AV_FIRST_FRAME_GAP_DETECT",
  LARGE_VIDEO_DTS_GAP_DETECT: "LARGE_VIDEO_DTS_GAP_DETECT",
  LARGE_AUDIO_DTS_GAP_DETECT: "LARGE_AUDIO_DTS_GAP_DETECT",
  AUDIO_GAP_DETECT: "AUDIO_GAP_DETECT",
  AUDIO_OVERLAP_DETECT: "AUDIO_OVERLAP_DETECT",
  MAX_DTS_DELTA_WITH_NEXT_SEGMENT_DETECT: "MAX_DTS_DELTA_WITH_NEXT_SEGMENT_DETECT",
  REAL_TIME_SPEED: "real_time_speed"
};


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/fetch.js






var CACHESIZE = 2 * 1024 * 1024;
var FetchLoader = /* @__PURE__ */ function(_EventEmitter) {
  function FetchLoader2() {
    var _this;
    _rollupPluginBabelHelpers_classCallCheck(this, FetchLoader2);
    _this = _rollupPluginBabelHelpers_callSuper(this, FetchLoader2);
    _rollupPluginBabelHelpers_defineProperty(_this, "_abortController", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_timeoutTimer", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_reader", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_response", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_aborted", false);
    _rollupPluginBabelHelpers_defineProperty(_this, "_index", -1);
    _rollupPluginBabelHelpers_defineProperty(_this, "_range", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_receivedLength", 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_running", false);
    _rollupPluginBabelHelpers_defineProperty(_this, "_logger", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_vid", "");
    _rollupPluginBabelHelpers_defineProperty(_this, "_onProcessMinLen", 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_onCancel", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_priOptions", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_processMaxGapTime", Infinity);
    return _this;
  }
  _rollupPluginBabelHelpers_inherits(FetchLoader2, _EventEmitter);
  return _rollupPluginBabelHelpers_createClass(FetchLoader2, [{
    key: "load",
    value: function load(_ref) {
      var _this$_abortControlle, _this2 = this;
      var url = _ref.url, vid = _ref.vid, timeout = _ref.timeout, responseType = _ref.responseType, onProgress = _ref.onProgress, index = _ref.index, onTimeout = _ref.onTimeout, onCancel = _ref.onCancel, range = _ref.range, transformResponse = _ref.transformResponse, request = _ref.request, params = _ref.params, logger = _ref.logger, method = _ref.method, headers = _ref.headers, body = _ref.body, mode = _ref.mode, credentials = _ref.credentials, cache = _ref.cache, redirect = _ref.redirect, referrer = _ref.referrer, referrerPolicy = _ref.referrerPolicy, onProcessMinLen = _ref.onProcessMinLen, processMaxGapTime = _ref.processMaxGapTime, priOptions = _ref.priOptions;
      this._logger = logger;
      this._aborted = false;
      this._onProcessMinLen = onProcessMinLen;
      this._onCancel = onCancel;
      this._abortController = typeof AbortController !== "undefined" && new AbortController();
      this._running = true;
      this._receivedLength = 0;
      this._index = index;
      this._range = range || [0, 0];
      this._vid = vid || url;
      this._priOptions = priOptions || {};
      this._processMaxGapTime = processMaxGapTime;
      var init = {
        method,
        headers,
        body,
        mode,
        credentials,
        cache,
        redirect,
        referrer,
        referrerPolicy,
        signal: (_this$_abortControlle = this._abortController) === null || _this$_abortControlle === void 0 ? void 0 : _this$_abortControlle.signal
      };
      var isTimeout = false;
      clearTimeout(this._timeoutTimer);
      url = setUrlParams(url, params);
      var rangeValue = getRangeValue(range);
      if (rangeValue) {
        if (request) {
          headers = request.headers;
        } else {
          headers = init.headers = init.headers || (Headers ? new Headers() : {});
        }
        if (Headers && headers instanceof Headers) {
          headers.append("Range", rangeValue);
        } else {
          headers.Range = rangeValue;
        }
      }
      if (timeout) {
        this._timeoutTimer = setTimeout(/* @__PURE__ */ _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee() {
          var error;
          return _regeneratorRuntime().wrap(function _callee$(_context) {
            while (1)
              switch (_context.prev = _context.next) {
                case 0:
                  isTimeout = true;
                  _context.next = 3;
                  return _this2.cancel();
                case 3:
                  if (onTimeout) {
                    error = new NetError(url, init, null, "timeout");
                    error.isTimeout = true;
                    onTimeout(error, {
                      index: _this2._index,
                      range: _this2._range,
                      vid: _this2._vid,
                      priOptions: _this2._priOptions
                    });
                  }
                case 4:
                case "end":
                  return _context.stop();
              }
          }, _callee);
        })), timeout);
      }
      var startTime = Date.now();
      this._logger.debug("[fetch load start], index,", index, ",range,", range);
      return new Promise(function(resolve, reject) {
        fetch(request || url, request ? void 0 : init).then(/* @__PURE__ */ function() {
          var _ref3 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee2(response) {
            var firstByteTime, data, costTime, speed;
            return _regeneratorRuntime().wrap(function _callee2$(_context2) {
              while (1)
                switch (_context2.prev = _context2.next) {
                  case 0:
                    clearTimeout(_this2._timeoutTimer);
                    _this2._response = response;
                    if (!(_this2._aborted || !_this2._running)) {
                      _context2.next = 4;
                      break;
                    }
                    return _context2.abrupt("return");
                  case 4:
                    if (transformResponse) {
                      response = transformResponse(response, url) || response;
                    }
                    if (response.ok) {
                      _context2.next = 7;
                      break;
                    }
                    throw new NetError(url, init, response, "bad network response");
                  case 7:
                    firstByteTime = Date.now();
                    if (!(responseType === ResponseType.TEXT)) {
                      _context2.next = 15;
                      break;
                    }
                    _context2.next = 11;
                    return response.text();
                  case 11:
                    data = _context2.sent;
                    _this2._running = false;
                    _context2.next = 37;
                    break;
                  case 15:
                    if (!(responseType === ResponseType.JSON)) {
                      _context2.next = 22;
                      break;
                    }
                    _context2.next = 18;
                    return response.json();
                  case 18:
                    data = _context2.sent;
                    _this2._running = false;
                    _context2.next = 37;
                    break;
                  case 22:
                    if (!onProgress) {
                      _context2.next = 29;
                      break;
                    }
                    _this2.resolve = resolve;
                    _this2.reject = reject;
                    _this2._loadChunk(response, onProgress, startTime, firstByteTime);
                    return _context2.abrupt("return");
                  case 29:
                    _context2.next = 31;
                    return response.arrayBuffer();
                  case 31:
                    data = _context2.sent;
                    data = new Uint8Array(data);
                    _this2._running = false;
                    costTime = Date.now() - startTime;
                    speed = calculateSpeed(data.byteLength, costTime);
                    _this2.emit(EVENT.REAL_TIME_SPEED, {
                      speed,
                      len: data.byteLength,
                      time: costTime,
                      vid: _this2._vid,
                      index: _this2._index,
                      range: _this2._range,
                      priOptions: _this2._priOptions
                    });
                  case 37:
                    _this2._logger.debug("[fetch load end], index,", index, ",range,", range);
                    resolve(createResponse(data, true, response, response.headers.get("Content-Length"), response.headers.get("age"), startTime, firstByteTime, index, range, _this2._vid, _this2._priOptions));
                  case 39:
                  case "end":
                    return _context2.stop();
                }
            }, _callee2);
          }));
          return function(_x) {
            return _ref3.apply(this, arguments);
          };
        }()).catch(function(error) {
          var _error;
          clearTimeout(_this2._timeoutTimer);
          _this2._running = false;
          if (_this2._aborted && !isTimeout)
            return;
          error = error instanceof NetError ? error : new NetError(url, init, null, (_error = error) === null || _error === void 0 ? void 0 : _error.message);
          error.startTime = startTime;
          error.endTime = Date.now();
          error.isTimeout = isTimeout;
          error.options = {
            index: _this2._index,
            range: _this2._range,
            vid: _this2._vid,
            priOptions: _this2._priOptions
          };
          reject(error);
        });
      });
    }
  }, {
    key: "cancel",
    value: function() {
      var _cancel = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee3() {
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1)
            switch (_context3.prev = _context3.next) {
              case 0:
                if (!this._aborted) {
                  _context3.next = 2;
                  break;
                }
                return _context3.abrupt("return");
              case 2:
                this._aborted = true;
                this._running = false;
                if (!this._response) {
                  _context3.next = 14;
                  break;
                }
                _context3.prev = 5;
                if (!this._reader) {
                  _context3.next = 9;
                  break;
                }
                _context3.next = 9;
                return this._reader.cancel();
              case 9:
                _context3.next = 13;
                break;
              case 11:
                _context3.prev = 11;
                _context3.t0 = _context3["catch"](5);
              case 13:
                this._response = this._reader = null;
              case 14:
                if (this._abortController) {
                  try {
                    this._abortController.abort();
                  } catch (error) {
                  }
                  this._abortController = null;
                }
                if (this._onCancel) {
                  this._onCancel({
                    index: this._index,
                    range: this._range,
                    vid: this._vid,
                    priOptions: this._priOptions
                  });
                }
              case 16:
              case "end":
                return _context3.stop();
            }
        }, _callee3, this, [[5, 11]]);
      }));
      function cancel() {
        return _cancel.apply(this, arguments);
      }
      return cancel;
    }()
  }, {
    key: "_loadChunk",
    value: function _loadChunk(response, onProgress, st, firstByteTime) {
      var _this3 = this;
      if (!response.body || !response.body.getReader) {
        this._running = false;
        var err = new NetError(response.url, "", response, "onProgress of bad response.body.getReader");
        err.options = {
          index: this._index,
          range: this._range,
          vid: this._vid,
          priOptions: this._priOptions
        };
        this.reject(err);
        return;
      }
      if (this._onProcessMinLen > 0) {
        this._cache = new Uint8Array(CACHESIZE);
        this._writeIdx = 0;
      }
      var reader = this._reader = response.body.getReader();
      var data;
      var startTime;
      var endTime;
      var lastReadDataTime = Date.now();
      var _pump = /* @__PURE__ */ function() {
        var _ref4 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee4() {
          var _this3$_range;
          var startRange, startByte, curLen, retData, temp, error, costTime, speed;
          return _regeneratorRuntime().wrap(function _callee4$(_context4) {
            while (1)
              switch (_context4.prev = _context4.next) {
                case 0:
                  startTime = Date.now();
                  _context4.prev = 1;
                  _context4.next = 4;
                  return reader.read();
                case 4:
                  data = _context4.sent;
                  endTime = Date.now();
                  _context4.next = 13;
                  break;
                case 8:
                  _context4.prev = 8;
                  _context4.t0 = _context4["catch"](1);
                  endTime = Date.now();
                  if (!_this3._aborted) {
                    _this3._running = false;
                    _context4.t0.options = {
                      index: _this3._index,
                      range: _this3._range,
                      vid: _this3._vid,
                      priOptions: _this3._priOptions
                    };
                    _this3.reject(_context4.t0);
                  }
                  return _context4.abrupt("return");
                case 13:
                  startRange = ((_this3$_range = _this3._range) === null || _this3$_range === void 0 ? void 0 : _this3$_range.length) > 0 ? _this3._range[0] : 0;
                  startByte = startRange + _this3._receivedLength;
                  if (!_this3._aborted) {
                    _context4.next = 19;
                    break;
                  }
                  _this3._running = false;
                  onProgress(void 0, false, {
                    range: [startByte, startByte],
                    vid: _this3._vid,
                    index: _this3._index,
                    startTime,
                    endTime,
                    st,
                    firstByteTime,
                    priOptions: _this3._priOptions
                  }, response);
                  return _context4.abrupt("return");
                case 19:
                  curLen = data.value ? data.value.byteLength : 0;
                  _this3._receivedLength += curLen;
                  if (_this3._onProcessMinLen > 0) {
                    if (_this3._writeIdx + curLen >= _this3._onProcessMinLen || data.done) {
                      retData = new Uint8Array(_this3._writeIdx + curLen);
                      retData.set(_this3._cache.subarray(0, _this3._writeIdx), 0);
                      curLen > 0 && retData.set(data.value, _this3._writeIdx);
                      _this3._writeIdx = 0;
                      _this3._logger.debug("\u3010fetchLoader,onProgress enough\u3011,done,", data.done, ",len,", retData.byteLength, ", writeIdx,", _this3._writeIdx);
                    } else {
                      if (curLen > 0 && _this3._writeIdx + curLen < CACHESIZE) {
                        _this3._cache.set(data.value, _this3._writeIdx);
                        _this3._writeIdx += curLen;
                        _this3._logger.debug("\u3010fetchLoader,onProgress cache\u3011,len,", curLen, ", writeIdx,", _this3._writeIdx);
                      } else if (curLen > 0) {
                        temp = new Uint8Array(_this3._writeIdx + curLen + 2048);
                        _this3._logger.debug("\u3010fetchLoader,onProgress extra start\u3011,size,", _this3._writeIdx + curLen + 2048, ", datalen,", curLen, ", writeIdx,", _this3._writeIdx);
                        temp.set(_this3._cache.subarray(0, _this3._writeIdx), 0);
                        curLen > 0 && temp.set(data.value, _this3._writeIdx);
                        _this3._writeIdx += curLen;
                        delete _this3._cache;
                        _this3._cache = temp;
                        _this3._logger.debug("\u3010fetchLoader,onProgress extra end\u3011,len,", curLen, ", writeIdx,", _this3._writeIdx);
                      }
                    }
                  } else {
                    retData = data.value;
                  }
                  if (!(retData && retData.byteLength > 0 || data.done)) {
                    _context4.next = 28;
                    break;
                  }
                  _this3._logger.debug("\u3010fetchLoader,onProgress call\u3011,task,", _this3._range, ", start,", startByte, ", end,", startRange + _this3._receivedLength, ", done,", data.done, st);
                  onProgress(retData, data.done, {
                    range: [_this3._range[0] + _this3._receivedLength - (retData ? retData.byteLength : 0), _this3._range[0] + _this3._receivedLength],
                    vid: _this3._vid,
                    index: _this3._index,
                    startTime,
                    endTime,
                    st,
                    firstByteTime,
                    priOptions: _this3._priOptions
                  }, response);
                  lastReadDataTime = Date.now();
                  _context4.next = 37;
                  break;
                case 28:
                  if (!(Date.now() - lastReadDataTime >= _this3._processMaxGapTime)) {
                    _context4.next = 37;
                    break;
                  }
                  _this3._logger.debug("[onProgress timeout],task: ".concat(JSON.stringify(_this3._range), " done: ").concat(data.done, " processMaxGapTime: ").concat(_this3._processMaxGapTime));
                  error = new NetError(response.url, null, response, "process timeout");
                  error.options = {
                    index: _this3._index,
                    range: _this3._range,
                    vid: _this3._vid,
                    priOptions: _this3._priOptions
                  };
                  _this3.running = false;
                  _context4.next = 35;
                  return _this3.cancel();
                case 35:
                  _this3.reject(error);
                  return _context4.abrupt("return");
                case 37:
                  if (!data.done) {
                    _pump();
                  } else {
                    costTime = Date.now() - st;
                    speed = calculateSpeed(_this3._receivedLength, costTime);
                    _this3.emit(EVENT.REAL_TIME_SPEED, {
                      speed,
                      len: _this3._receivedLength,
                      time: costTime,
                      vid: _this3._vid,
                      index: _this3._index,
                      range: _this3._range,
                      priOptions: _this3._priOptions
                    });
                    _this3._running = false;
                    _this3._logger.debug("[fetchLoader onProgress end],task,", _this3._range, ",done,", data.done);
                    _this3.resolve(createResponse(data, true, response, response.headers.get("Content-Length"), response.headers.get("age"), st, firstByteTime, _this3._index, _this3._range, _this3._vid, _this3._priOptions));
                  }
                case 38:
                case "end":
                  return _context4.stop();
              }
          }, _callee4, null, [[1, 8]]);
        }));
        return function pump() {
          return _ref4.apply(this, arguments);
        };
      }();
      _pump();
    }
  }, {
    key: "receiveLen",
    get: function get() {
      return this._receivedLength;
    }
  }, {
    key: "running",
    get: function get() {
      return this._running;
    },
    set: function set(status) {
      this._running = status;
    }
  }], [{
    key: "isSupported",
    value: function isSupported() {
      return !!(typeof fetch !== "undefined");
    }
  }]);
}(eventemitter3/* ["default"] */.A);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/config.js


function getConfig(cfg) {
  return _objectSpread2({
    loaderType: LoaderType.FETCH,
    retry: 0,
    retryDelay: 0,
    timeout: 0,
    request: null,
    onTimeout: void 0,
    onProgress: void 0,
    onRetryError: void 0,
    transformRequest: void 0,
    transformResponse: void 0,
    transformError: void 0,
    responseType: ResponseType.TEXT,
    range: void 0,
    url: "",
    params: void 0,
    method: "GET",
    headers: {},
    body: void 0,
    mode: void 0,
    credentials: void 0,
    cache: void 0,
    redirect: void 0,
    referrer: void 0,
    referrerPolicy: void 0,
    integrity: void 0,
    onProcessMinLen: 0,
    processMaxGapTime: Infinity
  }, cfg);
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/xhr.js






var XhrLoader = /* @__PURE__ */ function(_EventEmitter) {
  function XhrLoader2() {
    var _this;
    _rollupPluginBabelHelpers_classCallCheck(this, XhrLoader2);
    _this = _rollupPluginBabelHelpers_callSuper(this, XhrLoader2);
    _rollupPluginBabelHelpers_defineProperty(_this, "_xhr", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_aborted", false);
    _rollupPluginBabelHelpers_defineProperty(_this, "_timeoutTimer", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_range", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_receivedLength", 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_url", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_onProgress", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_index", -1);
    _rollupPluginBabelHelpers_defineProperty(_this, "_headers", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_currentChunkSizeKB", 384);
    _rollupPluginBabelHelpers_defineProperty(_this, "_timeout", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_xhr", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_withCredentials", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_startTime", -1);
    _rollupPluginBabelHelpers_defineProperty(_this, "_loadCompleteResolve", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_loadCompleteReject", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_runing", false);
    _rollupPluginBabelHelpers_defineProperty(_this, "_logger", false);
    _rollupPluginBabelHelpers_defineProperty(_this, "_vid", "");
    _rollupPluginBabelHelpers_defineProperty(_this, "_responseType", void 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_credentials", void 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_method", void 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_transformResponse", void 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_firstRtt", void 0);
    _rollupPluginBabelHelpers_defineProperty(_this, "_onCancel", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_priOptions", null);
    return _this;
  }
  _rollupPluginBabelHelpers_inherits(XhrLoader2, _EventEmitter);
  return _rollupPluginBabelHelpers_createClass(XhrLoader2, [{
    key: "load",
    value: function load(req) {
      var _this2 = this;
      clearTimeout(this._timeoutTimer);
      this._logger = req.logger;
      this._range = req.range;
      this._onProgress = req.onProgress;
      this._index = req.index;
      this._headers = req.headers;
      this._withCredentials = req.credentials === "include" || req.credentials === "same-origin";
      this._body = req.body || null;
      req.method && (this._method = req.method);
      this._timeout = req.timeout || null;
      this._runing = true;
      this._vid = req.vid || req.url;
      this._responseType = req.responseType;
      this._firstRtt = -1;
      this._onTimeout = req.onTimeout;
      this._onCancel = req.onCancel;
      this._request = req.request;
      this._priOptions = req.priOptions || {};
      this._logger.debug("\u3010xhrLoader task\u3011, range", this._range);
      this._url = setUrlParams(req.url, req.params);
      var startTime = Date.now();
      return new Promise(function(resolve, reject) {
        _this2._loadCompleteResolve = resolve;
        _this2._loadCompleteReject = reject;
        _this2._startLoad();
      }).catch(function(error) {
        clearTimeout(_this2._timeoutTimer);
        _this2._runing = false;
        if (_this2._aborted)
          return;
        error = error instanceof NetError ? error : new NetError(_this2._url, _this2._request);
        error.startTime = startTime;
        error.endTime = Date.now();
        error.options = {
          index: _this2._index,
          vid: _this2._vid,
          priOptions: _this2._priOptions
        };
        throw error;
      });
    }
  }, {
    key: "_startLoad",
    value: function _startLoad() {
      var range = null;
      if (this._responseType === ResponseType.ARRAY_BUFFER && this._range && this._range.length > 1) {
        if (this._onProgress) {
          this._firstRtt = -1;
          var chunkSize = this._currentChunkSizeKB * 1024;
          var from = this._range[0] + this._receivedLength;
          var to = this._range[1];
          if (chunkSize < this._range[1] - from) {
            to = from + chunkSize;
          }
          range = [from, to];
          this._logger.debug("[xhr_loader->],tast :", this._range, ", SubRange, ", range);
        } else {
          range = this._range;
          this._logger.debug("[xhr_loader->],tast :", this._range, ", allRange, ", range);
        }
      }
      this._internalOpen(range);
    }
  }, {
    key: "_internalOpen",
    value: function _internalOpen(range) {
      var _this3 = this;
      try {
        this._startTime = Date.now();
        var xhr = this._xhr = new XMLHttpRequest();
        xhr.open(this._method || "GET", this._url, true);
        xhr.responseType = this._responseType;
        this._timeout && (xhr.timeout = this._timeout);
        xhr.withCredentials = this._withCredentials;
        xhr.onload = this._onLoad.bind(this);
        xhr.onreadystatechange = this._onReadyStatechange.bind(this);
        xhr.onerror = function(errorEvent) {
          var _errorEvent$currentTa, _errorEvent$currentTa2, _errorEvent$currentTa3;
          _this3._running = false;
          var error = new NetError(_this3._url, _this3._request, errorEvent === null || errorEvent === void 0 || (_errorEvent$currentTa = errorEvent.currentTarget) === null || _errorEvent$currentTa === void 0 ? void 0 : _errorEvent$currentTa.response, "xhr.onerror.status:" + (errorEvent === null || errorEvent === void 0 || (_errorEvent$currentTa2 = errorEvent.currentTarget) === null || _errorEvent$currentTa2 === void 0 ? void 0 : _errorEvent$currentTa2.status) + ",statusText," + (errorEvent === null || errorEvent === void 0 || (_errorEvent$currentTa3 = errorEvent.currentTarget) === null || _errorEvent$currentTa3 === void 0 ? void 0 : _errorEvent$currentTa3.statusText));
          error.options = {
            index: _this3._index,
            range: _this3._range,
            vid: _this3._vid,
            priOptions: _this3._priOptions
          };
          _this3._loadCompleteReject(error);
        };
        xhr.ontimeout = function(event) {
          _this3.cancel();
          var error = new NetError(_this3._url, _this3._request, {
            status: 408
          }, "timeout");
          if (_this3._onTimeout) {
            error.isTimeout = true;
            _this3._onTimeout(error, {
              index: _this3._index,
              range: _this3._range,
              vid: _this3._vid,
              priOptions: _this3._priOptions
            });
          }
          error.options = {
            index: _this3._index,
            range: _this3._range,
            vid: _this3._vid,
            priOptions: _this3._priOptions
          };
          _this3._loadCompleteReject(error);
        };
        var headers = this._headers || {};
        var rangeValue = getRangeValue(range);
        if (rangeValue) {
          headers.Range = rangeValue;
        }
        if (headers) {
          Object.keys(headers).forEach(function(k) {
            xhr.setRequestHeader(k, headers[k]);
          });
        }
        this._logger.debug("[xhr.send->] tast,", this._range, ",load sub range, ", range);
        xhr.send(this._body);
      } catch (e) {
        e.options = {
          index: this._index,
          range,
          vid: this._vid,
          priOptions: this._priOptions
        };
        this._loadCompleteReject(e);
      }
    }
  }, {
    key: "_onReadyStatechange",
    value: function _onReadyStatechange(e) {
      var xhr = e.target;
      if (xhr.readyState === 2) {
        this._firstRtt < 0 && (this._firstRtt = Date.now());
      }
    }
  }, {
    key: "_onLoad",
    value: function _onLoad(e) {
      var _this$_range;
      var status = e.target.status;
      if (status < 200 || status > 299) {
        var error = new NetError(this._url, null, _objectSpread2(_objectSpread2({}, e.target.response), {}, {
          status
        }), "bad response,status:" + status);
        error.options = {
          index: this._index,
          range: this._range,
          vid: this._vid,
          priOptions: this._priOptions
        };
        return this._loadCompleteReject(error);
      }
      var data = null;
      var done = false;
      var byteStart;
      var startRange = ((_this$_range = this._range) === null || _this$_range === void 0 ? void 0 : _this$_range.length) > 0 ? this._range[0] : 0;
      if (this._responseType === ResponseType.ARRAY_BUFFER) {
        var _this$_range2;
        var chunk = new Uint8Array(e.target.response);
        byteStart = startRange + this._receivedLength;
        if (chunk && chunk.byteLength > 0) {
          this._receivedLength += chunk.byteLength;
          var costTime = Date.now() - this._startTime;
          var speed = calculateSpeed(this._receivedLength, costTime);
          this.emit(EVENT.REAL_TIME_SPEED, {
            speed,
            len: this._receivedLength,
            time: costTime,
            vid: this._vid,
            index: this._index,
            range: [byteStart, startRange + this._receivedLength],
            priOptions: this._priOptions
          });
        }
        data = chunk;
        if (((_this$_range2 = this._range) === null || _this$_range2 === void 0 ? void 0 : _this$_range2.length) > 1 && this._range[1] && this._receivedLength < this._range[1] - this._range[0]) {
          done = false;
        } else {
          done = true;
        }
        this._logger.debug("[xhr load done->], tast :", this._range, ", start", byteStart, "end ", startRange + this._receivedLength, ",dataLen,", chunk ? chunk.byteLength : 0, ",receivedLength", this._receivedLength, ",index,", this._index, ", done,", done);
      } else {
        done = true;
        data = e.target.response;
      }
      var response = {
        ok: status >= 200 && status < 300,
        status,
        statusText: this._xhr.statusText,
        url: this._xhr.responseURL,
        headers: this._getHeaders(this._xhr),
        body: this._xhr.response
      };
      if (this._transformResponse) {
        response = this._transformResponse(response, this._url) || response;
      }
      if (this._onProgress) {
        this._onProgress(data, done, {
          index: this._index,
          vid: this._vid,
          range: [byteStart, startRange + this._receivedLength],
          startTime: this._startTime,
          endTime: Date.now(),
          priOptions: this._priOptions
        }, response);
      }
      if (!done) {
        this._startLoad();
      } else {
        this._runing = false;
        this._loadCompleteResolve && this._loadCompleteResolve(createResponse(this._onProgress ? null : data, done, response, response.headers["content-length"], response.headers.age, this._startTime, this._firstRtt, this._index, this._range, this._vid, this._priOptions));
      }
    }
  }, {
    key: "cancel",
    value: function cancel() {
      if (this._aborted)
        return;
      this._aborted = true;
      this._runing = false;
      _superPropGet(XhrLoader2, "removeAllListeners", this, 3)([]);
      if (this._onCancel) {
        this._onCancel({
          index: this._index,
          range: this._range,
          vid: this._vid,
          priOptions: this._priOptions
        });
      }
      if (this._xhr) {
        return this._xhr.abort();
      }
    }
  }, {
    key: "receiveLen",
    get: function get() {
      return this._receivedLength;
    }
  }, {
    key: "running",
    get: function get() {
      return this._running;
    },
    set: function set(status) {
      this._running = status;
    }
  }, {
    key: "_getHeaders",
    value: function _getHeaders(xhr) {
      var headerLines = xhr.getAllResponseHeaders().trim().split("\r\n");
      var headers = {};
      var _iterator = _createForOfIteratorHelper(headerLines), _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done; ) {
          var header = _step.value;
          var parts = header.split(": ");
          headers[parts[0].toLowerCase()] = parts.slice(1).join(": ");
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return headers;
    }
  }], [{
    key: "isSupported",
    value: function isSupported() {
      return typeof XMLHttpRequest !== "undefined";
    }
  }]);
}(eventemitter3/* ["default"] */.A);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/task.js






var _excluded = ["retry", "retryDelay", "onRetryError", "transformError"];
var Task = /* @__PURE__ */ function() {
  function Task2(type, config) {
    _rollupPluginBabelHelpers_classCallCheck(this, Task2);
    this.promise = createPublicPromise();
    this.alive = !!config.onProgress;
    !config.logger && (config.logger = new Logger("Loader"));
    this._loaderType = type;
    this._loader = type === LoaderType.FETCH && typeof fetch !== "undefined" ? new FetchLoader() : new XhrLoader();
    this._config = config;
    this._retryCount = 0;
    this._retryTimer = null;
    this._canceled = false;
    this._retryCheckFunc = config.retryCheckFunc;
    this._logger = config.logger;
  }
  return _rollupPluginBabelHelpers_createClass(Task2, [{
    key: "exec",
    value: function exec() {
      var _this = this;
      var _this$_config = this._config, retry = _this$_config.retry, retryDelay = _this$_config.retryDelay, onRetryError = _this$_config.onRetryError, transformError = _this$_config.transformError, rest = _objectWithoutProperties(_this$_config, _excluded);
      var _request = /* @__PURE__ */ function() {
        var _ref = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee() {
          var response, error, isRetry;
          return _regeneratorRuntime().wrap(function _callee$(_context) {
            while (1)
              switch (_context.prev = _context.next) {
                case 0:
                  _context.prev = 0;
                  _context.next = 3;
                  return _this._loader.load(rest);
                case 3:
                  response = _context.sent;
                  _this.promise.resolve(response);
                  _context.next = 27;
                  break;
                case 7:
                  _context.prev = 7;
                  _context.t0 = _context["catch"](0);
                  _this._loader.running = false;
                  _this._logger.debug("[task request catch err]", _context.t0);
                  if (!_this._canceled) {
                    _context.next = 13;
                    break;
                  }
                  return _context.abrupt("return");
                case 13:
                  _context.t0.loaderType = _this._loaderType;
                  _context.t0.retryCount = _this._retryCount;
                  error = _context.t0;
                  if (transformError) {
                    error = transformError(error) || error;
                  }
                  if (onRetryError && _this._retryCount > 0)
                    onRetryError(error, _this._retryCount, {
                      index: rest.index,
                      vid: rest.vid,
                      range: rest.range,
                      priOptions: rest.priOptions
                    });
                  _this._retryCount++;
                  isRetry = true;
                  if (_this._retryCheckFunc) {
                    isRetry = _this._retryCheckFunc(_context.t0);
                  }
                  if (!(isRetry && _this._retryCount <= retry)) {
                    _context.next = 26;
                    break;
                  }
                  clearTimeout(_this._retryTimer);
                  _this._logger.debug("[task request setTimeout],retry", _this._retryCount, ",retry range,", rest.range);
                  _this._retryTimer = setTimeout(_request, retryDelay);
                  return _context.abrupt("return");
                case 26:
                  _this.promise.reject(error);
                case 27:
                case "end":
                  return _context.stop();
              }
          }, _callee, null, [[0, 7]]);
        }));
        return function request() {
          return _ref.apply(this, arguments);
        };
      }();
      _request();
      return this.promise;
    }
  }, {
    key: "cancel",
    value: function() {
      var _cancel = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee2() {
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1)
            switch (_context2.prev = _context2.next) {
              case 0:
                clearTimeout(this._retryTimer);
                this._canceled = true;
                this._loader.running = false;
                return _context2.abrupt("return", this._loader.cancel());
              case 4:
              case "end":
                return _context2.stop();
            }
        }, _callee2, this);
      }));
      function cancel() {
        return _cancel.apply(this, arguments);
      }
      return cancel;
    }()
  }, {
    key: "running",
    get: function get() {
      return this._loader && this._loader.running;
    }
  }, {
    key: "loader",
    get: function get() {
      return this._loader;
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/streaming-helper.js
var NEW_ARRAY_MAX_CNT = 10;
function isMediaPlaying(media) {
  return media && !media.paused && !media.ended && media.playbackRate !== 0 && media.readyState !== 0;
}
function getVideoPlaybackQuality(video) {
  if (!video)
    return {};
  if (typeof video.getVideoPlaybackQuality === "function") {
    var info = video.getVideoPlaybackQuality();
    return {
      droppedVideoFrames: info.droppedVideoFrames || info.corruptedVideoFrames,
      totalVideoFrames: info.totalVideoFrames,
      creationTime: info.creationTime
    };
  }
  return {
    droppedVideoFrames: video.webkitDroppedFrameCount,
    totalVideoFrames: video.webkitDecodedFrameCount,
    creationTime: performance.now()
  };
}
function concatUint8Array() {
  for (var _len = arguments.length, arr = new Array(_len), _key = 0; _key < _len; _key++) {
    arr[_key] = arguments[_key];
  }
  arr = arr.filter(Boolean);
  if (arr.length < 2)
    return arr[0];
  var size = arr.reduce(function(p, c) {
    return p + c.byteLength;
  }, 0);
  var data = newUint8Array(size);
  var prevLen = 0;
  arr.forEach(function(d) {
    data.set(d, prevLen);
    prevLen += d.byteLength;
  });
  return data;
}
function newUint8Array(size) {
  var cnt = 0;
  var array;
  while (cnt < NEW_ARRAY_MAX_CNT) {
    try {
      array = new Uint8Array(size);
      if (array && array.byteLength > 0) {
        break;
      } else {
        cnt++;
      }
    } catch (e) {
      if (cnt < NEW_ARRAY_MAX_CNT) {
        cnt++;
      } else {
        throw new Error("new array failed final,".concat(e === null || e === void 0 ? void 0 : e.message));
      }
    }
  }
  return array;
}
function sleep() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
  return new Promise(function(resolve) {
    return setTimeout(resolve, t);
  });
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-streaming-shared@3.0.28/node_modules/@byted/ttplayer-xg-streaming-shared/es/net/index.js










var NetLoader = /* @__PURE__ */ function(_EventEmitter) {
  function NetLoader2(cfg) {
    var _this;
    _rollupPluginBabelHelpers_classCallCheck(this, NetLoader2);
    _this = _rollupPluginBabelHelpers_callSuper(this, NetLoader2, [cfg]);
    _rollupPluginBabelHelpers_defineProperty(_this, "type", LoaderType.FETCH);
    _rollupPluginBabelHelpers_defineProperty(_this, "_queue", []);
    _rollupPluginBabelHelpers_defineProperty(_this, "_alive", []);
    _rollupPluginBabelHelpers_defineProperty(_this, "_currentTask", null);
    _rollupPluginBabelHelpers_defineProperty(_this, "_finnalUrl", "");
    _rollupPluginBabelHelpers_defineProperty(_this, "_config", void 0);
    _this._config = getConfig(cfg);
    if (_this._config.loaderType === LoaderType.XHR || !FetchLoader.isSupported()) {
      _this.type = LoaderType.XHR;
    }
    _this.log = cfg.logger;
    return _this;
  }
  _rollupPluginBabelHelpers_inherits(NetLoader2, _EventEmitter);
  return _rollupPluginBabelHelpers_createClass(NetLoader2, [{
    key: "isFetch",
    value: function isFetch() {
      return this.type === LoaderType.FETCH;
    }
  }, {
    key: "load",
    value: function load(url) {
      var _this2 = this;
      var config = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      if (typeof url === "string" || !url) {
        config.url = url || config.url || this._config.url;
      } else {
        config = url;
      }
      config = Object.assign({}, this._config, config);
      if (config.params)
        config.params = Object.assign({}, config.params);
      if (config.headers && isPlainObject(config.headers))
        config.headers = Object.assign({}, config.headers);
      if (config.body && isPlainObject(config.body))
        config.body = Object.assign({}, config.body);
      if (config.transformRequest) {
        config = config.transformRequest(config) || config;
      }
      config.logger = this.log;
      var task = new Task(this.type, config);
      task.loader.on(EVENT.REAL_TIME_SPEED, function(data) {
        _this2.emit(EVENT.REAL_TIME_SPEED, data);
      });
      this._queue.push(task);
      if (this._queue.length === 1 && (!this._currentTask || !this._currentTask.running)) {
        this._processTask();
      }
      return task.promise;
    }
  }, {
    key: "cancel",
    value: function() {
      var _cancel = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee() {
        var cancels;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1)
            switch (_context.prev = _context.next) {
              case 0:
                cancels = this._queue.map(function(t) {
                  return t.cancel();
                }).concat(this._alive.map(function(t) {
                  return t.cancel();
                }));
                if (this._currentTask) {
                  cancels.push(this._currentTask.cancel());
                }
                this._queue = [];
                this._alive = [];
                _context.next = 6;
                return Promise.all(cancels);
              case 6:
                _context.next = 8;
                return sleep();
              case 8:
              case "end":
                return _context.stop();
            }
        }, _callee, this);
      }));
      function cancel() {
        return _cancel.apply(this, arguments);
      }
      return cancel;
    }()
  }, {
    key: "_processTask",
    value: function _processTask() {
      var _this3 = this;
      this._currentTask = this._queue.shift();
      if (!this._currentTask)
        return;
      if (this._currentTask.alive) {
        this._alive.push(this._currentTask);
      }
      var req = this._currentTask.exec().catch(function(e) {
      });
      if (!(req && typeof req.finally === "function"))
        return;
      req.finally(function() {
        var _this3$_currentTask, _this3$_alive;
        if ((_this3$_currentTask = _this3._currentTask) !== null && _this3$_currentTask !== void 0 && _this3$_currentTask.alive && ((_this3$_alive = _this3._alive) === null || _this3$_alive === void 0 ? void 0 : _this3$_alive.length) > 0) {
          _this3._alive = _this3._alive.filter(function(task) {
            return task && task !== _this3._currentTask;
          });
        }
        _this3._processTask();
      });
    }
  }], [{
    key: "isFetchSupport",
    value: function isFetchSupport() {
      return FetchLoader.isSupported();
    }
  }]);
}(eventemitter3/* ["default"] */.A);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/_virtual/_rollupPluginBabelHelpers.js
function _virtual_rollupPluginBabelHelpers_arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++)
    n[e] = r[e];
  return n;
}
function _rollupPluginBabelHelpers_arrayWithHoles(r) {
  if (Array.isArray(r))
    return r;
}
function _rollupPluginBabelHelpers_arrayWithoutHoles(r) {
  if (Array.isArray(r))
    return _virtual_rollupPluginBabelHelpers_arrayLikeToArray(r);
}
function _virtual_rollupPluginBabelHelpers_assertThisInitialized(e) {
  if (void 0 === e)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function es_virtual_rollupPluginBabelHelpers_callSuper(t, o, e) {
  return o = _virtual_rollupPluginBabelHelpers_getPrototypeOf(o), _virtual_rollupPluginBabelHelpers_possibleConstructorReturn(t, _virtual_rollupPluginBabelHelpers_isNativeReflectConstruct() ? Reflect.construct(o, e || [], _virtual_rollupPluginBabelHelpers_getPrototypeOf(t).constructor) : o.apply(t, e));
}
function es_virtual_rollupPluginBabelHelpers_classCallCheck(a, n) {
  if (!(a instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function _virtual_rollupPluginBabelHelpers_defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _virtual_rollupPluginBabelHelpers_toPropertyKey(o.key), o);
  }
}
function es_virtual_rollupPluginBabelHelpers_createClass(e, r, t) {
  return r && _virtual_rollupPluginBabelHelpers_defineProperties(e.prototype, r), t && _virtual_rollupPluginBabelHelpers_defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _rollupPluginBabelHelpers_createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _virtual_rollupPluginBabelHelpers_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var n = 0, F = function() {
      };
      return {
        s: F,
        n: function() {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function(r2) {
          throw r2;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, u = false;
  return {
    s: function() {
      t = t.call(r);
    },
    n: function() {
      var r2 = t.next();
      return a = r2.done, r2;
    },
    e: function(r2) {
      u = true, o = r2;
    },
    f: function() {
      try {
        a || null == t.return || t.return();
      } finally {
        if (u)
          throw o;
      }
    }
  };
}
function es_virtual_rollupPluginBabelHelpers_defineProperty(e, r, t) {
  return (r = _virtual_rollupPluginBabelHelpers_toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _virtual_rollupPluginBabelHelpers_getPrototypeOf(t) {
  return _virtual_rollupPluginBabelHelpers_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
    return t2.__proto__ || Object.getPrototypeOf(t2);
  }, _virtual_rollupPluginBabelHelpers_getPrototypeOf(t);
}
function es_virtual_rollupPluginBabelHelpers_inherits(t, e) {
  if ("function" != typeof e && null !== e)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(t, "prototype", {
    writable: false
  }), e && _virtual_rollupPluginBabelHelpers_setPrototypeOf(t, e);
}
function _virtual_rollupPluginBabelHelpers_isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (_virtual_rollupPluginBabelHelpers_isNativeReflectConstruct = function() {
    return !!t;
  })();
}
function _rollupPluginBabelHelpers_iterableToArray(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"])
    return Array.from(r);
}
function _rollupPluginBabelHelpers_iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e, n, i, u, a = [], f = true, o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t)
          return;
        f = false;
      } else
        for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true)
          ;
    } catch (r2) {
      o = true, n = r2;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u))
          return;
      } finally {
        if (o)
          throw n;
      }
    }
    return a;
  }
}
function _rollupPluginBabelHelpers_nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _rollupPluginBabelHelpers_nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _virtual_rollupPluginBabelHelpers_possibleConstructorReturn(t, e) {
  if (e && ("object" == typeof e || "function" == typeof e))
    return e;
  if (void 0 !== e)
    throw new TypeError("Derived constructors may only return object or undefined");
  return _virtual_rollupPluginBabelHelpers_assertThisInitialized(t);
}
function _virtual_rollupPluginBabelHelpers_setPrototypeOf(t, e) {
  return _virtual_rollupPluginBabelHelpers_setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
    return t2.__proto__ = e2, t2;
  }, _virtual_rollupPluginBabelHelpers_setPrototypeOf(t, e);
}
function _rollupPluginBabelHelpers_slicedToArray(r, e) {
  return _rollupPluginBabelHelpers_arrayWithHoles(r) || _rollupPluginBabelHelpers_iterableToArrayLimit(r, e) || _virtual_rollupPluginBabelHelpers_unsupportedIterableToArray(r, e) || _rollupPluginBabelHelpers_nonIterableRest();
}
function _rollupPluginBabelHelpers_toConsumableArray(r) {
  return _rollupPluginBabelHelpers_arrayWithoutHoles(r) || _rollupPluginBabelHelpers_iterableToArray(r) || _virtual_rollupPluginBabelHelpers_unsupportedIterableToArray(r) || _rollupPluginBabelHelpers_nonIterableSpread();
}
function _virtual_rollupPluginBabelHelpers_toPrimitive(t, r) {
  if ("object" != typeof t || !t)
    return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != typeof i)
      return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _virtual_rollupPluginBabelHelpers_toPropertyKey(t) {
  var i = _virtual_rollupPluginBabelHelpers_toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _virtual_rollupPluginBabelHelpers_unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r)
      return _virtual_rollupPluginBabelHelpers_arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _virtual_rollupPluginBabelHelpers_arrayLikeToArray(r, a) : void 0;
  }
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/utils/index.js


function utils_concatUint8Array() {
  for (var _len = arguments.length, arr = new Array(_len), _key = 0; _key < _len; _key++) {
    arr[_key] = arguments[_key];
  }
  arr = arr.filter(Boolean);
  var data = new Uint8Array(arr.reduce(function(p, c) {
    return p + c.byteLength;
  }, 0));
  var prevLen = 0;
  arr.forEach(function(d) {
    data.set(d, prevLen);
    prevLen += d.byteLength;
  });
  return data;
}
var MAX_SIZE = Math.pow(2, 32);
function readBig16(data) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (data[i] << 8) + (data[i + 1] || 0);
}
function readBig24(data) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (data[i] << 16) + (data[i + 1] << 8) + (data[i + 2] || 0);
}
function readBig32(data) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (data[i] << 24 >>> 0) + (data[i + 1] << 16) + (data[i + 2] << 8) + (data[i + 3] || 0);
}
function readInt32(data) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  var dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  return dv.getInt32(i);
}
function readBig64(data) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return readBig32(data, i) * MAX_SIZE + readBig32(data, i + 4);
}
function readInt64(data) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  var dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  return dv.getUint32(i) << 32 | dv.getUint32(i + 4);
}
function getAvcCodec(codecs) {
  var codec = "avc1.";
  var h;
  for (var i = 0; i < 3; i++) {
    h = codecs[i].toString(16);
    if (h.length < 2)
      h = "0".concat(h);
    codec += h;
  }
  return codec;
}
function formatIV(arr) {
  var iv = "";
  arr.forEach(function(value) {
    iv += bufferToString(value);
  });
  if (iv.length <= 32) {
    var len = 32 - iv.length;
    for (var i = 0; i < len; i++) {
      iv += "0";
    }
  }
  return iv;
}
function utils_parse(a) {
  if (!Array.isArray(a)) {
    var arr = [];
    var value = "";
    for (var i = 0; i < a.length; i++) {
      if (i % 2) {
        value = a[i - 1] + a[i];
        arr.push(parseInt(value, 16));
        value = "";
      }
    }
    return arr;
  }
  return a.map(function(item) {
    return parseInt(item, 16);
  });
}
function bufferToString(value) {
  return ("0" + Number(value).toString(16)).slice(-2).toUpperCase();
}
function combineToFloat(integer, decimal) {
  return Number(integer + "." + decimal);
}
function toDegree(matrix) {
  if (matrix.length < 5)
    return 0;
  var scaled0 = Math.hypot(matrix[0], matrix[3]), scaled1 = Math.hypot(matrix[1], matrix[4]);
  return 0 === scaled0 || 0 === scaled1 ? 0 : 180 * Math.atan2(matrix[1] / scaled1, matrix[0] / scaled0) / Math.PI;
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/utils/env.js
var isBrowser = typeof window !== "undefined";
var ua = isBrowser && typeof navigator !== "undefined" && navigator.userAgent.toLocaleLowerCase();
var isSafari = isBrowser && /^((?!chrome|android).)*safari/.test(ua);
var isFirefox = isBrowser && ua.includes("firefox");
var isAndroid = isBrowser && ua.includes("android");


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/codec/aac.js



var AAC = /* @__PURE__ */ function() {
  function AAC2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, AAC2);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(AAC2, null, [{
    key: "getRateIndexByRate",
    value: function getRateIndexByRate(rate) {
      return AAC2.FREQ.indexOf(rate);
    }
  }, {
    key: "parseADTS",
    value: function parseADTS(data, pts) {
      var len = data.length;
      var i = 0;
      while (i + 2 < len) {
        if (data[i] === 255 && (data[i + 1] & 246) === 240) {
          break;
        }
        i++;
      }
      if (i >= len)
        return;
      var skip = i;
      var frames = [];
      var samplingFrequencyIndex = (data[i + 2] & 60) >>> 2;
      var sampleRate = AAC2.FREQ[samplingFrequencyIndex];
      if (!sampleRate)
        throw new Error("Invalid sampling index: ".concat(samplingFrequencyIndex));
      var objectType = ((data[i + 2] & 192) >>> 6) + 1;
      var channelCount = (data[i + 2] & 1) << 2 | (data[i + 3] & 192) >>> 6;
      var _AAC$_getConfig = AAC2._getConfig(samplingFrequencyIndex, channelCount, objectType), config = _AAC$_getConfig.config, codec = _AAC$_getConfig.codec;
      var protectionSkipBytes;
      var frameLength;
      var frameIndex = 0;
      var duration = AAC2.getFrameDuration(sampleRate);
      while (i + 7 < len) {
        if (data[i] !== 255 || (data[i + 1] & 246) !== 240) {
          i++;
          continue;
        }
        frameLength = (data[i + 3] & 3) << 11 | data[i + 4] << 3 | (data[i + 5] & 224) >> 5;
        if (!frameLength || len - i < frameLength)
          break;
        protectionSkipBytes = (~data[i + 1] & 1) * 2;
        frames.push({
          pts: pts + frameIndex * duration,
          data: data.subarray(i + 7 + protectionSkipBytes, i + frameLength)
        });
        frameIndex++;
        i += frameLength;
      }
      return {
        skip,
        remaining: i >= len ? void 0 : data.subarray(i),
        frames,
        samplingFrequencyIndex,
        sampleRate,
        objectType,
        channelCount,
        codec,
        config,
        originCodec: "mp4a.40.".concat(objectType)
      };
    }
  }, {
    key: "parseAudioSpecificConfig",
    value: function parseAudioSpecificConfig(data) {
      if (!data.length)
        return;
      var objectType = data[0] >>> 3;
      var samplingFrequencyIndex = (data[0] & 7) << 1 | data[1] >>> 7;
      var channelCount = (data[1] & 120) >>> 3;
      var sampleRate = AAC2.FREQ[samplingFrequencyIndex];
      if (!sampleRate)
        return;
      var _AAC$_getConfig2 = AAC2._getConfig(samplingFrequencyIndex, channelCount, objectType), config = _AAC$_getConfig2.config, codec = _AAC$_getConfig2.codec;
      var isHeAACExtension = false;
      if (data.length >= 4) {
        var extensionType = data[2] << 3 | (data[3] & 224) >> 5;
        isHeAACExtension = extensionType === 695;
        if (isHeAACExtension) {
          var sbrPresentFlag = (data[4] & 128) >> 7;
          if (sbrPresentFlag) {
            objectType = data[3] & 31;
          }
        }
      }
      return {
        samplingFrequencyIndex,
        sampleRate,
        objectType,
        channelCount,
        config,
        codec,
        originCodec: "mp4a.40.".concat(objectType)
      };
    }
  }, {
    key: "getFrameDuration",
    value: function getFrameDuration(rate) {
      var timescale = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 9e4;
      return 1024 * timescale / rate;
    }
  }, {
    key: "_getConfig",
    value: function _getConfig(samplingIndex, channelCount, originObjectType) {
      var config = [];
      var objectType;
      var extensionSamplingIndex;
      if (isFirefox) {
        if (samplingIndex >= 6) {
          objectType = 5;
          extensionSamplingIndex = samplingIndex - 3;
        } else {
          objectType = 2;
          extensionSamplingIndex = samplingIndex;
        }
      } else if (isAndroid) {
        objectType = 2;
        extensionSamplingIndex = samplingIndex;
      } else {
        objectType = originObjectType === 2 || originObjectType === 5 ? originObjectType : 5;
        extensionSamplingIndex = samplingIndex;
        if (samplingIndex >= 6) {
          extensionSamplingIndex = samplingIndex - 3;
        } else if (channelCount === 1) {
          objectType = 2;
          extensionSamplingIndex = samplingIndex;
        }
      }
      config[0] = objectType << 3;
      config[0] |= (samplingIndex & 14) >> 1;
      config[1] = (samplingIndex & 1) << 7;
      config[1] |= channelCount << 3;
      if (objectType === 5) {
        config[1] |= (extensionSamplingIndex & 14) >> 1;
        config[2] = (extensionSamplingIndex & 1) << 7;
        config[2] |= 2 << 2;
        config[3] = 0;
      }
      return {
        config,
        codec: "mp4a.40.".concat(objectType)
      };
    }
  }, {
    key: "getSilentFrame",
    value: function getSilentFrame(codec, channelCount, sampleRate) {
      switch (codec) {
        case "mp4a.40.2":
          if (channelCount === 1) {
            return new Uint8Array([0, 200, 0, 128, 35, 128]);
          }
          if (channelCount === 2) {
            return new Uint8Array([33, 0, 73, 144, 2, 25, 0, 35, 128]);
          }
          if (channelCount === 3) {
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 142]);
          }
          if (channelCount === 4) {
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 128, 44, 128, 8, 2, 56]);
          }
          if (channelCount === 5) {
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 56]);
          }
          if (channelCount === 6) {
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 0, 178, 0, 32, 8, 224]);
          }
          break;
        default:
          if (codec === "mp4a.40.5" && channelCount === 2 && sampleRate === 22050) {
            return new Uint8Array([33, 17, 69, 0, 20, 80, 1, 70, 173, 200, 65, 117, 0, 0, 0, 28, 96, 24, 13, 230, 66, 20, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 188]);
          }
          if (codec === "mp40.40.5" && channelCount === 2 && sampleRate === 24e3) {
            return new Uint8Array([33, 17, 69, 0, 20, 80, 1, 70, 173, 200, 65, 117, 0, 0, 0, 28, 96, 24, 13, 229, 98, 20, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 188]);
          }
          if (channelCount === 1) {
            return new Uint8Array([1, 64, 34, 128, 163, 78, 230, 128, 186, 8, 0, 0, 0, 28, 6, 241, 193, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          }
          if (channelCount === 2) {
            return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          }
          if (channelCount === 3) {
            return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          }
          break;
      }
    }
  }]);
}();
es_virtual_rollupPluginBabelHelpers_defineProperty(AAC, "FREQ", [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350]);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/codec/expGolomb.js

var ExpGolomb = /* @__PURE__ */ function() {
  function ExpGolomb2(data) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, ExpGolomb2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_bytesAvailable", void 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_bitsAvailable", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_word", 0);
    if (!data)
      throw new Error("ExpGolomb data params is required");
    this._data = data;
    this._bytesAvailable = data.byteLength;
    if (this._bytesAvailable)
      this._loadWord();
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(ExpGolomb2, [{
    key: "_loadWord",
    value: function _loadWord() {
      var position = this._data.byteLength - this._bytesAvailable;
      var availableBytes = Math.min(4, this._bytesAvailable);
      if (availableBytes === 0)
        throw new Error("No bytes available");
      var workingBytes = new Uint8Array(4);
      workingBytes.set(this._data.subarray(position, position + availableBytes));
      this._word = new DataView(workingBytes.buffer).getUint32(0);
      this._bitsAvailable = availableBytes * 8;
      this._bytesAvailable -= availableBytes;
    }
  }, {
    key: "bitsPos",
    value: function bitsPos() {
      return this._bytesAvailable * 8 - this._bitsAvailable;
    }
  }, {
    key: "bitsLeft",
    value: function bitsLeft() {
      return this._data.length * 8 - this.bitsPos();
    }
  }, {
    key: "byteAligned",
    value: function byteAligned() {
      return this.bitsPos() === 0 || this.bitsPos() % 8 === 0;
    }
  }, {
    key: "skipBits",
    value: function skipBits(count) {
      if (this._bitsAvailable > count) {
        this._word <<= count;
        this._bitsAvailable -= count;
      } else {
        count -= this._bitsAvailable;
        var skipBytes = Math.floor(count / 8);
        count -= skipBytes * 8;
        this._bytesAvailable -= skipBytes;
        this._loadWord();
        this._word <<= count;
        this._bitsAvailable -= count;
      }
    }
  }, {
    key: "readBits",
    value: function readBits(size) {
      if (size > 32) {
        throw new Error("Cannot read more than 32 bits");
      }
      var bits = Math.min(this._bitsAvailable, size);
      var val = this._word >>> 32 - bits;
      this._bitsAvailable -= bits;
      if (this._bitsAvailable > 0) {
        this._word <<= bits;
      } else if (this._bytesAvailable > 0) {
        this._loadWord();
      }
      bits = size - bits;
      if (bits > 0 && this._bitsAvailable) {
        return val << bits | this.readBits(bits);
      }
      return val;
    }
  }, {
    key: "skipLZ",
    value: function skipLZ() {
      var leadingZeroCount;
      for (leadingZeroCount = 0; leadingZeroCount < this._bitsAvailable; ++leadingZeroCount) {
        if ((this._word & 2147483648 >>> leadingZeroCount) !== 0) {
          this._word <<= leadingZeroCount;
          this._bitsAvailable -= leadingZeroCount;
          return leadingZeroCount;
        }
      }
      this._loadWord();
      return leadingZeroCount + this.skipLZ();
    }
  }, {
    key: "skipUEG",
    value: function skipUEG() {
      this.skipBits(1 + this.skipLZ());
    }
  }, {
    key: "readUEG",
    value: function readUEG() {
      var clz = this.skipLZ();
      return this.readBits(clz + 1) - 1;
    }
  }, {
    key: "readEG",
    value: function readEG() {
      var val = this.readUEG();
      if (1 & val) {
        return 1 + val >>> 1;
      }
      return -1 * (val >>> 1);
    }
  }, {
    key: "readBool",
    value: function readBool() {
      return this.readBits(1) === 1;
    }
  }, {
    key: "readUByte",
    value: function readUByte() {
      return this.readBits(8);
    }
  }, {
    key: "skipScalingList",
    value: function skipScalingList(count) {
      var lastScale = 8;
      var nextScale = 8;
      var deltaScale;
      for (var j = 0; j < count; j++) {
        if (nextScale !== 0) {
          deltaScale = this.readEG();
          nextScale = (lastScale + deltaScale + 256) % 256;
        }
        lastScale = nextScale === 0 ? lastScale : nextScale;
      }
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/codec/vvc.js


var StreamReader = /* @__PURE__ */ function() {
  function StreamReader2(uint8Arr) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, StreamReader2);
    this._buffer = uint8Arr;
    this._offset = 0;
    this._heldBits = 0;
    this._numHeldBits = 0;
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(StreamReader2, [{
    key: "readUint8",
    value: function readUint8() {
      return this._buffer[this._offset++];
    }
  }, {
    key: "readUint16",
    value: function readUint16() {
      return this._buffer[this._offset++] << 8 | this._buffer[this._offset++];
    }
  }, {
    key: "readUint32",
    value: function readUint32() {
      return this._buffer[this._offset++] << 24 | this._buffer[this._offset++] << 16 | this._buffer[this._offset++] << 8 | this._buffer[this._offset++];
    }
  }, {
    key: "readUint8Array",
    value: function readUint8Array(len) {
      var ret = this._buffer.slice(this._offset, this._offset + len);
      this._offset += len;
      return ret;
    }
  }, {
    key: "streamRead1Bytes",
    value: function streamRead1Bytes() {
      this._heldBits = this.readUint8();
      this._numHeldBits = 1 * 8;
    }
  }, {
    key: "streamRead2Bytes",
    value: function streamRead2Bytes() {
      this._heldBits = this.readUint16();
      this._numHeldBits = 2 * 8;
    }
  }, {
    key: "extractBits",
    value: function extractBits(numBits) {
      var ret = this._heldBits >> this._numHeldBits - numBits & (1 << numBits) - 1;
      this._numHeldBits -= numBits;
      return ret;
    }
  }]);
}();
var VVC = /* @__PURE__ */ function() {
  function VVC2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, VVC2);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(VVC2, null, [{
    key: "parseVVCDecoderConfigurationRecord",
    value: function parseVVCDecoderConfigurationRecord(data) {
      var reader = new StreamReader(data);
      var configurationVersion = reader.readUint8();
      reader.streamRead1Bytes();
      reader.extractBits(5);
      var lengthSizeMinusOne = reader.extractBits(2) + 1;
      var ptlPresentFlag = reader.extractBits(1);
      var olsIdx;
      var numSublayers;
      var constantFrameRate;
      var chromaFormatIdc;
      var bitDepthLumaMinus8;
      var ptlRecord = {};
      var maxPictrueWidth;
      var maxPictureHeight;
      var avgFrameRate;
      if (ptlPresentFlag) {
        reader.streamRead2Bytes();
        chromaFormatIdc = reader.extractBits(2);
        bitDepthLumaMinus8 = reader.extractBits(3);
        numSublayers = reader.extractBits(3);
        constantFrameRate = reader.extractBits(2);
        reader.extractBits(6);
        ptlRecord = VVC2.parseVVCPTLRecord(reader, numSublayers);
        olsIdx = reader.readUint16();
        maxPictrueWidth = reader.readUint16();
        maxPictureHeight = reader.readUint16();
        avgFrameRate = reader.readUint16();
      }
      var VVC_NALU_OPI = 12;
      var VVC_NALU_DEC_PARAM = 13;
      var numOfArrays = reader.readUint8();
      var vpsArr = [];
      var spsArr = [];
      var ppsArr = [];
      var spsParsed = null;
      for (var i = 0; i < numOfArrays; i++) {
        reader.streamRead1Bytes();
        reader.extractBits(1);
        reader.extractBits(2);
        var naluType = reader.extractBits(5);
        var numNalus = 1;
        if (naluType !== VVC_NALU_DEC_PARAM && naluType !== VVC_NALU_OPI) {
          numNalus = reader.readUint16();
        }
        for (var j = 0; j < numNalus; j++) {
          var len = reader.readUint16();
          switch (naluType) {
            case 14: {
              vpsArr.push(reader.readUint8Array(len));
              break;
            }
            case 15: {
              var sps = reader.readUint8Array(len);
              if (!spsParsed) {
                spsParsed = VVC2.parseSPS(VVC2.removeEPB(sps));
              }
              spsArr.push(sps);
              break;
            }
            case 16: {
              ppsArr.push(reader.readUint8Array(len));
              break;
            }
          }
        }
      }
      var ret = {
        data,
        configurationVersion,
        codec: "bvc2.1.6.L93.B0",
        nalUnitSize: lengthSizeMinusOne,
        ptlPresentFlag,
        olsIdx,
        numSublayers,
        constantFrameRate,
        chromaFormatIdc,
        bitDepthLumaMinus8,
        ptlRecord,
        width: maxPictrueWidth,
        height: maxPictureHeight,
        sampleRate: avgFrameRate,
        numOfArrays,
        vps: vpsArr,
        sps: spsArr,
        pps: ppsArr,
        spsParsed
      };
      return ret;
    }
  }, {
    key: "parseVVCPTLRecord",
    value: function parseVVCPTLRecord(reader, numSublayers) {
      reader.streamRead2Bytes();
      reader.extractBits(2);
      var numBytesConstraintInfo = reader.extractBits(6);
      var generalProfileIdc = reader.extractBits(7);
      var generalTierFlag = reader.extractBits(1);
      var generalLevelIdc = reader.readUint8();
      reader.streamRead1Bytes();
      var ptlFrameOnlyConstraintFlag = reader.extractBits(1);
      var ptlMultilayerEnabledFlag = reader.extractBits(1);
      var generalConstraintInfo = new Uint8Array(numBytesConstraintInfo);
      if (numBytesConstraintInfo) {
        for (var i = 0; i < numBytesConstraintInfo - 1; i++) {
          var cnstr1 = reader.extractBits(6);
          reader.streamRead1Bytes();
          var cnstr2 = reader.extractBits(2);
          generalConstraintInfo[i] = cnstr1 << 2 | cnstr2;
        }
        generalConstraintInfo[numBytesConstraintInfo - 1] = reader.extractBits(6);
      } else {
        reader.extractBits(6);
      }
      var subLayerLevelIdc = [];
      if (numSublayers > 1) {
        reader.streamRead1Bytes();
        var ptlSublayerPresentMask = 0;
        for (var j = numSublayers - 2; j >= 0; --j) {
          var val = reader.extractBits(1);
          ptlSublayerPresentMask |= val << j;
        }
        for (var _j = numSublayers; _j <= 8 && numSublayers > 1; ++_j) {
          reader.extractBits(1);
        }
        for (var _j2 = numSublayers - 2; _j2 >= 0; --_j2) {
          if (ptlSublayerPresentMask & 1 << _j2) {
            subLayerLevelIdc[_j2] = reader.readUint8();
          }
        }
      }
      var ptlNumSubProfiles = reader.readUint8();
      var generalSubProfileIdc = [];
      if (ptlNumSubProfiles) {
        for (var _i = 0; _i < ptlNumSubProfiles; _i++) {
          generalSubProfileIdc.push(reader.readUint32());
        }
      }
      return {
        generalProfileIdc,
        generalTierFlag,
        generalLevelIdc,
        ptlFrameOnlyConstraintFlag,
        ptlMultilayerEnabledFlag,
        generalConstraintInfo,
        subLayerLevelIdc,
        generalSubProfileIdc,
        ptlNumSubProfiles,
        numBytesConstraintInfo
      };
    }
  }, {
    key: "getAvccNals",
    value: function getAvccNals(buffer) {
      var nals = [];
      while (buffer.position < buffer.length - 4) {
        var length = buffer.dataview.getInt32(buffer.dataview.position);
        if (buffer.length - buffer.position >= length) {
          var header = buffer.buffer.slice(buffer.position, buffer.position + 4);
          buffer.skip(4);
          var body = new Uint8Array(buffer.buffer.slice(buffer.position, buffer.position + length));
          buffer.skip(length);
          nals.push({
            header,
            body
          });
          continue;
        }
        break;
      }
      return nals;
    }
  }, {
    key: "analyseNal",
    value: function analyseNal(unit) {
      var type = (unit.body[1] & 248) >> 3;
      unit.type = type;
      switch (type) {
        case 23:
        case 24:
          break;
        case 7:
        case 8:
          unit.key = true;
          break;
        case 14:
          unit.vps = true;
          break;
        case 15:
          unit.sps = true;
          break;
        case 16:
          unit.pps = true;
          break;
        case 17:
          unit.aps = true;
          break;
      }
    }
  }, {
    key: "removeEPB",
    value: function removeEPB(uint) {
      var length = uint.byteLength;
      var emulationPreventionBytesPositions = [];
      var i = 1;
      while (i < length - 2) {
        if (uint[i] === 0 && uint[i + 1] === 0 && uint[i + 2] === 3) {
          emulationPreventionBytesPositions.push(i + 2);
          i += 2;
        } else {
          i++;
        }
      }
      if (!emulationPreventionBytesPositions.length)
        return uint;
      var newLength = length - emulationPreventionBytesPositions.length;
      var newData = new Uint8Array(newLength);
      var sourceIndex = 0;
      for (i = 0; i < newLength; sourceIndex++, i++) {
        if (sourceIndex === emulationPreventionBytesPositions[0]) {
          sourceIndex++;
          emulationPreventionBytesPositions.shift();
        }
        newData[i] = uint[sourceIndex];
      }
      return newData;
    }
  }, {
    key: "parseVps",
    value: function parseVps() {
    }
  }, {
    key: "parseSPS",
    value: function parseSPS(sps) {
      var eg = new ExpGolomb(sps);
      eg.readUByte();
      eg.readUByte();
      eg.skipBits(4);
      var spsVideoParameterSetId = eg.readBits(4);
      var spsMaxSubLayerMinus1 = eg.readBits(3);
      var chromaFormatIdc = eg.readBits(2);
      var chromaFormat = 420;
      if (chromaFormatIdc <= 3)
        chromaFormat = [0, 420, 422, 444][chromaFormatIdc];
      eg.readBits(2);
      eg.readBits(1);
      var ptlInfo = VVC2._parseProfileTierLevel(eg, 1, spsMaxSubLayerMinus1);
      eg.readBits(1);
      if (eg.readBits(1)) {
        eg.readBits(1);
      }
      var width = eg.readUEG();
      var height = eg.readUEG();
      return {
        width,
        height,
        spsMaxSubLayerMinus1,
        spsVideoParameterSetId,
        chromaFormatIdc,
        chromaFormat,
        ptlInfo
      };
    }
  }, {
    key: "_parseProfileTierLevel",
    value: function _parseProfileTierLevel(eg, ptPresentFlag, spsMaxSubLayerMinus1) {
      var generalProfileIdc = eg.readBits(7);
      var generalTierFlag = eg.readBits(1);
      var generalLevelIdc = eg.readBits(8);
      var ptlFrameOnlyConstraintFlag = eg.readBits(1);
      var ptlMultilayerEnabledFlag = eg.readBits(1);
      var gciInfo;
      if (ptPresentFlag) {
        gciInfo = VVC2._parseGeneralConstraintsInfo(eg);
      }
      var loop = spsMaxSubLayerMinus1 - 1;
      var ptlSublayerLevelPresentFlags = [];
      var ptlSublayerLevelIdcs = [];
      var ptlSubProfileIdcs = [];
      for (var i = loop; i >= 0; --i) {
        ptlSublayerLevelPresentFlags[i] = eg.readBits(1);
      }
      while (!eg.byteAligned()) {
        eg.readBits(1);
      }
      for (var _i2 = loop; _i2 >= 0; --_i2) {
        if (ptlSublayerLevelPresentFlags[_i2]) {
          ptlSublayerLevelIdcs[_i2] = eg.readUByte();
        }
      }
      if (ptPresentFlag) {
        var ptlNumSubProfiles = eg.readUByte();
        for (var _i3 = 0; _i3 < ptlNumSubProfiles; _i3++) {
          ptlSubProfileIdcs[_i3] = eg.readBits(32);
        }
      }
      return {
        generalProfileIdc,
        generalTierFlag,
        generalLevelIdc,
        ptlFrameOnlyConstraintFlag,
        ptlMultilayerEnabledFlag,
        ptlSublayerLevelPresentFlags,
        ptlSublayerLevelIdcs,
        ptlSubProfileIdcs,
        gciInfo
      };
    }
  }, {
    key: "_parseGeneralConstraintsInfo",
    value: function _parseGeneralConstraintsInfo(eg) {
      var gciPresentFlag = eg.readBits(1);
      if (gciPresentFlag) {
        eg.skipBits(71);
        var gciNumReservedBits = eg.readBits(8);
        if (gciNumReservedBits) {
          eg.skipBits(gciNumReservedBits);
        }
      }
      var zeroBits = 8 - eg.bitsPos() % 8;
      eg.skipBits(zeroBits);
      return {
        gciPresentFlag
      };
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/model/types.js
var TrackType = {
  VIDEO: "video",
  AUDIO: "audio",
  METADATA: "metadata"
};
var VideoCodecType = {
  AV1: "av1",
  AVC: "avc",
  HEVC: "hevc",
  VVCC: "vvcC"
};
var AudioCodecType = {
  AAC: "aac",
  G711PCMA: "g7110a",
  G711PCMU: "g7110m"
};
var WarningType = (/* unused pure expression or super */ null && ({
  RESET_BASEDTS: "RESET_BASEDTS",
  LARGE_AV_SHIFT: "LARGE_AV_SHIFT",
  LARGE_VIDEO_GAP: "LARGE_VIDEO_GAP",
  LARGE_VIDEO_GAP_BETWEEN_CHUNK: "LARGE_VIDEO_GAP_BETWEEN_CHUNK",
  LARGE_AUDIO_GAP: "LARGE_AUDIO_GAP",
  AUDIO_FILLED: "AUDIO_FILLED",
  AUDIO_DROPPED: "AUDIO_DROPPED"
}));


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/utils/byte-reader.js

var ByteReader = /* @__PURE__ */ function() {
  function ByteReader2(buf, offset, len) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, ByteReader2);
    this.dv = new DataView(buf);
    this.start = this.offset = offset || this.dv.byteOffset;
    this.end = len ? this.start + len : this.start + this.dv.byteLength;
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(ByteReader2, [{
    key: "buffer",
    get: function get() {
      return this.dv.buffer;
    }
  }, {
    key: "unreadLength",
    get: function get() {
      return Math.max(this.end - this.offset, 0);
    }
  }, {
    key: "size",
    get: function get() {
      return this.end - this.start;
    }
  }, {
    key: "readFloat",
    value: function readFloat(byteNum) {
      var val = 0;
      switch (byteNum) {
        case 4:
          val = this.dv.getFloat32(this.offset);
          break;
        case 8:
          val = this.dv.getFloat64(this.offset);
          break;
        default:
          throw new Error("read ".concat(byteNum, "-byte float is not supported"));
      }
      this.offset += byteNum;
      return val;
    }
  }, {
    key: "back",
    value: function back(byteNum) {
      this.offset -= byteNum;
    }
  }, {
    key: "skip",
    value: function skip(byteNum) {
      this.offset += byteNum;
    }
  }, {
    key: "readInt",
    value: function readInt(byteNum) {
      var offset = this.offset;
      this.offset += byteNum;
      switch (byteNum) {
        case 1:
          return this.dv.getInt8(offset);
        case 2:
          return this.dv.getInt16(offset);
        case 4:
          return this.dv.getInt32(offset);
        default:
          throw new Error("read ".concat(byteNum, "-byte integers is not supported"));
      }
    }
  }, {
    key: "read",
    value: function read(byteNum) {
      var offset = this.offset;
      this.offset += byteNum;
      switch (byteNum) {
        case 1:
          return this.dv.getUint8(offset);
        case 2:
          return this.dv.getUint16(offset);
        case 3:
          return (this.dv.getUint16(offset) << 8) + this.dv.getUint8(offset + 2);
        case 4:
          return this.dv.getUint32(offset);
        default:
          this.back(byteNum - 4);
          return this.read(byteNum - 4) + this.dv.getUint32(offset) * Math.pow(256, byteNum - 4);
      }
    }
  }, {
    key: "write",
    value: function write(byteNum, val) {
      var offset = this.offset;
      this.offset += byteNum;
      switch (byteNum) {
        case 1:
          return this.dv.setUint8(offset, val);
        case 2:
          return this.dv.setUint16(offset, val);
        case 3:
          return this.dv.setUint8(offset, val >>> 16), this.dv.setUint16(offset + 1, 65535 & val);
        case 4:
          return this.dv.setUint32(offset, val);
        default:
          throw new Error("write ".concat(byteNum, "-byte integers is not supported"));
      }
    }
  }, {
    key: "readToBuffer",
    value: function readToBuffer(len) {
      var buffer;
      if (this.offset || len) {
        buffer = this.dv.buffer.slice(this.offset, len ? this.offset + len : this.end);
      } else {
        buffer = this.dv.buffer;
      }
      this.offset += buffer.byteLength;
      return buffer;
    }
  }, {
    key: "readToUint8",
    value: function readToUint8(len) {
      var uint8 = new Uint8Array(this.dv.buffer, this.offset, len || this.unreadLength);
      this.offset += uint8.byteLength;
      return uint8;
    }
  }, {
    key: "readString",
    value: function readString(len) {
      var i = 0, str = "";
      for (; i < len; i++) {
        str += String.fromCharCode(this.dv.getUint8(this.offset));
        this.offset++;
      }
      return str;
    }
  }], [{
    key: "fromUint8",
    value: function fromUint8(uint8) {
      return new ByteReader2(uint8.buffer, uint8.byteOffset, uint8.byteLength);
    }
  }, {
    key: "concatUint8s",
    value: function concatUint8s(args) {
      var uint8 = new Uint8Array(args.reduce(function(ret, v) {
        return ret + v.byteLength;
      }, 0));
      var offset = 0;
      args.forEach(function(v) {
        uint8.set(v, offset);
        offset += v.byteLength;
      });
      return uint8;
    }
  }, {
    key: "concatUint8",
    value: function concatUint8() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      return this.concatUint8s(args);
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/utils/bit-reader.js

var BitReader = /* @__PURE__ */ function() {
  function BitReader2(val, size) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, BitReader2);
    this.offset = 0;
    this.val = val;
    this.size = size;
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(BitReader2, [{
    key: "skip",
    value: function skip(len) {
      this.offset += len;
    }
  }, {
    key: "read",
    value: function read(len) {
      var unreadLength = this.size - this.offset - len;
      if (unreadLength >= 0) {
        var bits = 0, i = 0;
        this.offset += len;
        if (this.size > 31) {
          for (; i < len; i++) {
            bits += Math.pow(2, i);
          }
          return this.val / Math.pow(2, unreadLength) & bits;
        } else {
          for (; i < len; i++) {
            bits += 1 << i;
          }
          return this.val >>> unreadLength & bits;
        }
      }
      throw new Error("the number of the read operation exceeds the total length limit of bits");
    }
  }], [{
    key: "fromByte",
    value: function fromByte(byte, len) {
      return new BitReader2(byte.read(len), len << 3);
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/mp4-parser.js







var MP4Parser = /* @__PURE__ */ function() {
  function MP4Parser2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, MP4Parser2);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(MP4Parser2, null, [{
    key: "findBox",
    value: function findBox(data, names) {
      var start = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
      var ret = [];
      if (!data)
        return ret;
      var size = 0;
      var type = "";
      var headerSize = 0;
      while (data.length > 7) {
        size = readBig32(data);
        type = String.fromCharCode.apply(null, data.subarray(4, 8));
        headerSize = 8;
        if (size === 1) {
          size = readBig64(data, 8);
          headerSize += 8;
        } else if (!size) {
          size = data.length;
        }
        if (!names[0] || type === names[0]) {
          var subData = data.subarray(0, size);
          if (names.length < 2) {
            ret.push({
              start,
              size,
              headerSize,
              type,
              data: subData
            });
          } else {
            return MP4Parser2.findBox(subData.subarray(headerSize), names.slice(1), start + headerSize);
          }
        }
        start += size;
        data = data.subarray(size);
      }
      return ret;
    }
  }, {
    key: "tfhd",
    value: function tfhd(box) {
      return parseBox(box, true, function(ret, data) {
        ret.trackId = readBig32(data);
        var start = 4;
        var baseDataOffsetPresent = ret.flags & 255 & 1;
        var sampleDescriptionIndexPresent = ret.flags & 255 & 2;
        var defaultSampleDurationPresent = ret.flags & 255 & 8;
        var defaultSampleSizePresent = ret.flags & 255 & 16;
        var defaultSampleFlagsPresent = ret.flags & 255 & 32;
        if (baseDataOffsetPresent) {
          start += 4;
          ret.baseDataOffset = readBig32(data, start);
          start += 4;
        }
        if (sampleDescriptionIndexPresent) {
          ret.sampleDescriptionIndex = readBig32(data, start);
          start += 4;
        }
        if (defaultSampleDurationPresent) {
          ret.defaultSampleDuration = readBig32(data, start);
          start += 4;
        }
        if (defaultSampleSizePresent) {
          ret.defaultSampleSize = readBig32(data, start);
          start += 4;
        }
        if (defaultSampleFlagsPresent) {
          ret.defaultSampleFlags = readBig32(data, start);
        }
      });
    }
  }, {
    key: "sidx",
    value: function sidx(box) {
      return parseBox(box, true, function(ret, data) {
        var start = 0;
        ret.reference_ID = readBig32(data, start);
        start += 4;
        ret.timescale = readBig32(data, start);
        start += 4;
        if (ret.version === 0) {
          ret.earliest_presentation_time = readBig32(data, start);
          start += 4;
          ret.first_offset = readBig32(data, start);
          start += 4;
        } else {
          ret.earliest_presentation_time = readBig64(data, start);
          start += 8;
          ret.first_offset = readBig64(data, start);
          start += 8;
        }
        start += 2;
        ret.references = [];
        var count = readBig16(data, start);
        start += 2;
        for (var i = 0; i < count; i++) {
          var ref = {};
          ret.references.push(ref);
          var tmp32 = readBig32(data, start);
          start += 4;
          ref.reference_type = tmp32 >> 31 & 1;
          ref.referenced_size = tmp32 & 2147483647;
          ref.subsegment_duration = readBig32(data, start);
          start += 4;
          tmp32 = readBig32(data, start);
          start += 4;
          ref.starts_with_SAP = tmp32 >> 31 & 1;
          ref.SAP_type = tmp32 >> 28 & 7;
          ref.SAP_delta_time = tmp32 & 268435455;
        }
      });
    }
  }, {
    key: "moov",
    value: function moov(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.mvhd = MP4Parser2.mvhd(MP4Parser2.findBox(data, ["mvhd"], start)[0]);
        ret.trak = MP4Parser2.findBox(data, ["trak"], start).map(function(trak) {
          return MP4Parser2.trak(trak);
        });
        ret.pssh = MP4Parser2.pssh(MP4Parser2.findBox(data, ["pssh"], start)[0]);
      });
    }
  }, {
    key: "mvhd",
    value: function mvhd(box) {
      return parseBox(box, true, function(ret, data) {
        var start = 0;
        if (ret.version === 1) {
          ret.timescale = readBig32(data, 16);
          ret.duration = readBig64(data, 20);
          start += 28;
        } else {
          ret.timescale = readBig32(data, 8);
          ret.duration = readBig32(data, 12);
          start += 16;
        }
        ret.nextTrackId = readBig32(data, start + 76);
      });
    }
  }, {
    key: "trak",
    value: function trak(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.tkhd = MP4Parser2.tkhd(MP4Parser2.findBox(data, ["tkhd"], start)[0]);
        ret.mdia = MP4Parser2.mdia(MP4Parser2.findBox(data, ["mdia"], start)[0]);
        ret.edts = MP4Parser2.edts(MP4Parser2.findBox(data, ["edts"], start)[0]);
      });
    }
  }, {
    key: "tkhd",
    value: function tkhd(box) {
      return parseBox(box, true, function(ret, data) {
        var byte = ByteReader.fromUint8(data);
        if (ret.version === 1) {
          byte.read(8);
          byte.read(8);
          ret.trackId = byte.read(4);
          byte.read(4);
          ret.duration = byte.read(8);
        } else {
          byte.read(4);
          byte.read(4);
          ret.trackId = byte.read(4);
          byte.read(4);
          ret.duration = byte.read(4);
        }
        byte.skip(16);
        ret.matrix = [];
        for (var i = 0; i < 36; i++) {
          ret.matrix.push(byte.read(1));
        }
        byte.back(36);
        var caculatedMatrix = [];
        for (var _i = 0, int32; _i < 3; _i++) {
          caculatedMatrix.push(combineToFloat(byte.readInt(2), byte.readInt(2)));
          caculatedMatrix.push(combineToFloat(byte.readInt(2), byte.readInt(2)));
          int32 = byte.readInt(4);
          caculatedMatrix.push(combineToFloat(int32 >> 30, int32 & 1073741823));
        }
        ret.rotation = toDegree(caculatedMatrix);
        ret.width = byte.read(4);
        ret.height = byte.read(4);
      });
    }
  }, {
    key: "mdia",
    value: function mdia(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.mdhd = MP4Parser2.mdhd(MP4Parser2.findBox(data, ["mdhd"], start)[0]);
        ret.hdlr = MP4Parser2.hdlr(MP4Parser2.findBox(data, ["hdlr"], start)[0]);
        ret.minf = MP4Parser2.minf(MP4Parser2.findBox(data, ["minf"], start)[0]);
      });
    }
  }, {
    key: "edts",
    value: function edts(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.elst = MP4Parser2.elst(MP4Parser2.findBox(data, ["elst"], start)[0]);
      });
    }
  }, {
    key: "elst",
    value: function elst(box) {
      return parseBox(box, true, function(ret, data, start) {
        ret.entries = [];
        ret.entriesData = data;
        var offset = 0;
        var entry_count = readBig32(data, offset);
        offset += 4;
        for (var i = 0; i < entry_count; i++) {
          var entry = {};
          ret.entries.push(entry);
          if (ret.version === 1) {
            entry.segment_duration = readBig64(data, offset);
            offset += 8;
            entry.media_time = readInt64(data, offset);
            offset += 8;
          } else {
            entry.segment_duration = readBig32(data, offset);
            offset += 4;
            entry.media_time = readInt32(data, offset);
            offset += 4;
          }
          entry.media_rate_integer = readBig16(data, offset);
          offset += 2;
          entry.media_rate_fraction = readBig16(data, start);
          offset += 2;
        }
      });
    }
  }, {
    key: "mdhd",
    value: function mdhd(box) {
      return parseBox(box, true, function(ret, data) {
        var start = 0;
        if (ret.version === 1) {
          ret.timescale = readBig32(data, 16);
          ret.duration = readBig64(data, 20);
          start += 28;
        } else {
          ret.timescale = readBig32(data, 8);
          ret.duration = readBig32(data, 12);
          start += 16;
        }
        var lang = readBig16(data, start);
        ret.language = String.fromCharCode((lang >> 10 & 31) + 96, (lang >> 5 & 31) + 96, (lang & 31) + 96);
      });
    }
  }, {
    key: "hdlr",
    value: function hdlr(box) {
      return parseBox(box, true, function(ret, data) {
        if (ret.version === 0) {
          ret.handlerType = String.fromCharCode.apply(null, data.subarray(4, 8));
        }
      });
    }
  }, {
    key: "minf",
    value: function minf(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.vmhd = MP4Parser2.vmhd(MP4Parser2.findBox(data, ["vmhd"], start)[0]);
        ret.smhd = MP4Parser2.smhd(MP4Parser2.findBox(data, ["smhd"], start)[0]);
        ret.stbl = MP4Parser2.stbl(MP4Parser2.findBox(data, ["stbl"], start)[0]);
      });
    }
  }, {
    key: "vmhd",
    value: function vmhd(box) {
      return parseBox(box, true, function(ret, data) {
        ret.graphicsmode = readBig16(data);
        ret.opcolor = [readBig16(data, 2), readBig16(data, 4), readBig16(data, 6)];
      });
    }
  }, {
    key: "smhd",
    value: function smhd(box) {
      return parseBox(box, true, function(ret, data) {
        ret.balance = readBig16(data);
      });
    }
  }, {
    key: "stbl",
    value: function stbl(box) {
      return parseBox(box, false, function(ret, data, start) {
        var _ret$stsd$entries$;
        ret.stsd = MP4Parser2.stsd(MP4Parser2.findBox(data, ["stsd"], start)[0]);
        ret.stts = MP4Parser2.stts(MP4Parser2.findBox(data, ["stts"], start)[0]);
        ret.ctts = MP4Parser2.ctts(MP4Parser2.findBox(data, ["ctts"], start)[0]);
        ret.stsc = MP4Parser2.stsc(MP4Parser2.findBox(data, ["stsc"], start)[0]);
        ret.stsz = MP4Parser2.stsz(MP4Parser2.findBox(data, ["stsz"], start)[0]);
        ret.stco = MP4Parser2.stco(MP4Parser2.findBox(data, ["stco"], start)[0]);
        if (!ret.stco) {
          ret.co64 = MP4Parser2.co64(MP4Parser2.findBox(data, ["co64"], start)[0]);
          ret.stco = ret.co64;
        }
        var default_IV_size = (_ret$stsd$entries$ = ret.stsd.entries[0]) === null || _ret$stsd$entries$ === void 0 || (_ret$stsd$entries$ = _ret$stsd$entries$.sinf) === null || _ret$stsd$entries$ === void 0 || (_ret$stsd$entries$ = _ret$stsd$entries$.schi) === null || _ret$stsd$entries$ === void 0 ? void 0 : _ret$stsd$entries$.tenc.default_IV_size;
        ret.stss = MP4Parser2.stss(MP4Parser2.findBox(data, ["stss"], start)[0]);
        ret.senc = MP4Parser2.senc(MP4Parser2.findBox(data, ["senc"], start)[0], default_IV_size);
      });
    }
  }, {
    key: "senc",
    value: function senc(box) {
      var iv = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 8;
      return parseBox(box, true, function(ret, data) {
        var start = 0;
        var sampleCount = readBig32(data, start);
        start += 4;
        ret.samples = [];
        for (var i = 0; i < sampleCount; i++) {
          var sample = {};
          sample.InitializationVector = [];
          for (var j = 0; j < iv; j++) {
            sample.InitializationVector[j] = data[start + j];
          }
          start += iv;
          if (ret.flags & 2) {
            sample.subsamples = [];
            var subsampleCount = readBig16(data, start);
            start += 2;
            for (var _j = 0; _j < subsampleCount; _j++) {
              var subsample = {};
              subsample.BytesOfClearData = readBig16(data, start);
              start += 2;
              subsample.BytesOfProtectedData = readBig32(data, start);
              start += 4;
              sample.subsamples.push(subsample);
            }
          }
          ret.samples.push(sample);
        }
      });
    }
  }, {
    key: "pssh",
    value: function pssh(box) {
      return parseBox(box, true, function(ret, data) {
        var keyIds = [];
        var systemId = [];
        var start = 0;
        for (var i = 0; i < 16; i++) {
          systemId.push(toHex(data[start + i]));
        }
        start += 16;
        if (ret.version > 0) {
          var numKeyIds = readBig32(data, start);
          start += 4;
          for (var _i2 = 0; _i2 < ("" + numKeyIds).length; _i2++) {
            for (var j = 0; j < 16; j++) {
              var keyId = data[start];
              start += 1;
              keyIds.push(toHex(keyId));
            }
          }
        }
        var dataSize = readBig32(data, start);
        ret.data_size = dataSize;
        start += 4;
        ret.kid = keyIds;
        ret.system_id = systemId;
        ret.buffer = data;
      });
    }
  }, {
    key: "bvc2",
    value: function bvc2(box) {
      return parseBox(box, false, function(ret, data, start) {
        var bodyStart = parseVisualSampleEntry(ret, data);
        var bodyData = data.subarray(bodyStart);
        start += bodyStart;
        ret.vvcC = MP4Parser2.bv2C(MP4Parser2.findBox(bodyData, ["bv2C"], start)[0]);
        ret.pasp = MP4Parser2.pasp(MP4Parser2.findBox(bodyData, ["pasp"], start)[0]);
      });
    }
  }, {
    key: "bv2C",
    value: function bv2C(box) {
      return parseBox(box, false, function(ret, data, start) {
        var record = VVC.parseVVCDecoderConfigurationRecord(data);
        for (var key in record) {
          if (Object.prototype.hasOwnProperty.call(record, key)) {
            ret[key] = record[key];
          }
        }
      });
    }
  }, {
    key: "stsd",
    value: function stsd(box) {
      return parseBox(box, true, function(ret, data, start) {
        ret.entryCount = readBig32(data);
        ret.entries = MP4Parser2.findBox(data.subarray(4), [], start + 4).map(function(b) {
          switch (b.type) {
            case "av01":
              return MP4Parser2.av01(b);
            case "avc1":
            case "avc2":
            case "avc3":
            case "avc4":
              return MP4Parser2.avc1(b);
            case "hvc1":
            case "hev1":
              return MP4Parser2.hvc1(b);
            case "bvc2":
              return MP4Parser2.bvc2(b);
            case "mp4a":
              return MP4Parser2.mp4a(b);
            case "alaw":
            case "ulaw":
              return MP4Parser2.alaw(b);
            case "enca":
              return parseBox(b, false, function(ret2, data2, start2) {
                ret2.channelCount = readBig16(data2, 16);
                ret2.samplesize = readBig16(data2, 18);
                ret2.sampleRate = readBig32(data2, 24) / (1 << 16);
                data2 = data2.subarray(28);
                ret2.sinf = MP4Parser2.sinf(MP4Parser2.findBox(data2, ["sinf"], start2)[0]);
                ret2.esds = MP4Parser2.esds(MP4Parser2.findBox(data2, ["esds"], start2)[0]);
              });
            case "encv":
              return parseBox(b, false, function(ret2, data2, start2) {
                ret2.width = readBig16(data2, 24);
                ret2.height = readBig16(data2, 26);
                ret2.horizresolution = readBig32(data2, 28);
                ret2.vertresolution = readBig32(data2, 32);
                data2 = data2.subarray(78);
                ret2.sinf = MP4Parser2.sinf(MP4Parser2.findBox(data2, ["sinf"], start2)[0]);
                ret2.avcC = MP4Parser2.avcC(MP4Parser2.findBox(data2, ["avcC"], start2)[0]);
                ret2.hvcC = MP4Parser2.hvcC(MP4Parser2.findBox(data2, ["hvcC"], start2)[0]);
                ret2.pasp = MP4Parser2.pasp(MP4Parser2.findBox(data2, ["pasp"], start2)[0]);
              });
          }
        }).filter(Boolean);
      });
    }
  }, {
    key: "tenc",
    value: function tenc(box) {
      return parseBox(box, false, function(ret, data) {
        var start = 6;
        ret.default_IsEncrypted = data[start];
        start += 1;
        ret.default_IV_size = data[start];
        start += 1;
        ret.default_KID = [];
        for (var i = 0; i < 16; i++) {
          ret.default_KID.push(toHex(data[start]));
          start += 1;
        }
      });
    }
  }, {
    key: "schi",
    value: function schi(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.tenc = MP4Parser2.tenc(MP4Parser2.findBox(data, ["tenc"], start)[0]);
      });
    }
  }, {
    key: "sinf",
    value: function sinf(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.schi = MP4Parser2.schi(MP4Parser2.findBox(data, ["schi"], start)[0]);
        ret.frma = MP4Parser2.frma(MP4Parser2.findBox(data, ["frma"], start)[0]);
      });
    }
  }, {
    key: "frma",
    value: function frma(box) {
      return parseBox(box, false, function(ret, data) {
        ret.data_format = "";
        for (var i = 0; i < 4; i++) {
          ret.data_format += String.fromCharCode(data[i]);
        }
      });
    }
  }, {
    key: "colr",
    value: function colr(box) {
      return parseBox(box, false, function(ret, data) {
        var byte = ByteReader.fromUint8(data);
        ret.data = box.data;
        ret.colorType = byte.readString(4);
        if (ret.colorType === "nclx") {
          ret.colorPrimaries = byte.read(2);
          ret.transferCharacteristics = byte.read(2);
          ret.matrixCoefficients = byte.read(2);
          ret.fullRangeFlag = byte.read(1) >> 7;
        } else if (ret.colorType === "rICC" || ret.colorType === "prof") {
          ret.iccProfile = data.readToUint8();
        }
      });
    }
  }, {
    key: "av01",
    value: function av01(box) {
      return parseBox(box, false, function(ret, data, start) {
        var bodyStart = parseVisualSampleEntry(ret, data);
        var bodyData = data.subarray(bodyStart);
        start += bodyStart;
        ret.av1C = MP4Parser2.av1C(MP4Parser2.findBox(bodyData, ["av1C"], start)[0]);
        ret.colr = MP4Parser2.colr(MP4Parser2.findBox(bodyData, ["colr"], start)[0]);
      });
    }
  }, {
    key: "av1C",
    value: function av1C(box) {
      return parseBox(box, false, function(ret, data) {
        ret.data = box.data;
        var byte = ByteReader.fromUint8(data);
        var bit = BitReader.fromByte(byte, 4);
        ret.marker = bit.read(1);
        ret.version = bit.read(7);
        ret.seqProfile = bit.read(3);
        ret.seqLevelIdx0 = bit.read(5);
        ret.seqTier0 = bit.read(1);
        ret.highBitdepth = bit.read(1);
        ret.twelveBit = bit.read(1);
        ret.monochrome = bit.read(1);
        ret.chromaSubsamplingX = bit.read(1);
        ret.chromaSubsamplingY = bit.read(1);
        ret.chromaSamplePosition = bit.read(2);
        ret.reserved = bit.read(3);
        ret.initialPresentationDelayPresent = bit.read(1);
        if (ret.initialPresentationDelayPresent) {
          ret.initialPresentationDelayMinusOne = bit.read(4);
        } else {
          ret.initialPresentationDelayMinusOne = 0;
        }
        ret.configOBUs = byte.readToUint8();
        var bitdepth;
        if (ret.seqLevelIdx0 === 2 && ret.highBitdepth === 1) {
          bitdepth = ret.twelveBit === 1 ? "12" : "10";
        } else if (ret.seqProfile <= 2) {
          bitdepth = ret.highBitdepth === 1 ? "10" : "08";
        }
        ret.codec = ["av01", ret.seqProfile, (ret.seqLevelIdx0 < 10 ? "0" + ret.seqLevelIdx0 : ret.seqLevelIdx0) + (ret.seqTier0 ? "H" : "M"), bitdepth].join(".");
      });
    }
  }, {
    key: "avc1",
    value: function avc1(box) {
      return parseBox(box, false, function(ret, data, start) {
        var bodyStart = parseVisualSampleEntry(ret, data);
        var bodyData = data.subarray(bodyStart);
        start += bodyStart;
        ret.avcC = MP4Parser2.avcC(MP4Parser2.findBox(bodyData, ["avcC"], start)[0]);
        ret.pasp = MP4Parser2.pasp(MP4Parser2.findBox(bodyData, ["pasp"], start)[0]);
      });
    }
  }, {
    key: "avcC",
    value: function avcC(box) {
      return parseBox(box, false, function(ret, data) {
        ret.data = box.data;
        ret.configurationVersion = data[0];
        ret.AVCProfileIndication = data[1];
        ret.profileCompatibility = data[2];
        ret.AVCLevelIndication = data[3];
        ret.codec = getAvcCodec([data[1], data[2], data[3]]);
        ret.lengthSizeMinusOne = data[4] & 3;
        ret.spsLength = data[5] & 31;
        ret.sps = [];
        var start = 6;
        for (var i = 0; i < ret.spsLength; i++) {
          var size = readBig16(data, start);
          start += 2;
          ret.sps.push(data.subarray(start, start + size));
          start += size;
        }
        ret.ppsLength = data[start];
        start += 1;
        ret.pps = [];
        for (var _i3 = 0; _i3 < ret.ppsLength; _i3++) {
          var _size = readBig16(data, start);
          start += 2;
          ret.pps.push(data.subarray(start, start += _size));
          start += _size;
        }
      });
    }
  }, {
    key: "hvc1",
    value: function hvc1(box) {
      return parseBox(box, false, function(ret, data, start) {
        var bodyStart = parseVisualSampleEntry(ret, data);
        var bodyData = data.subarray(bodyStart);
        start += bodyStart;
        ret.hvcC = MP4Parser2.hvcC(MP4Parser2.findBox(bodyData, ["hvcC"], start)[0]);
        ret.pasp = MP4Parser2.pasp(MP4Parser2.findBox(bodyData, ["pasp"], start)[0]);
      });
    }
  }, {
    key: "hvcC",
    value: function hvcC(box) {
      return parseBox(box, false, function(ret, data) {
        ret.data = box.data;
        ret.codec = "hev1.1.6.L93.B0";
        ret.configurationVersion = data[0];
        var tmp = data[1];
        ret.generalProfileSpace = tmp >> 6;
        ret.generalTierFlag = (tmp & 32) >> 5;
        ret.generalProfileIdc = tmp & 31;
        ret.generalProfileCompatibility = readBig32(data, 2);
        ret.generalConstraintIndicatorFlags = data.subarray(6, 12);
        ret.generalLevelIdc = data[12];
        ret.avgFrameRate = readBig16(data, 19);
        ret.numOfArrays = data[22];
        ret.vps = [];
        ret.sps = [];
        ret.pps = [];
        var start = 23;
        var type = 0;
        var numNalus = 0;
        var size = 0;
        for (var i = 0; i < ret.numOfArrays; i++) {
          type = data[start] & 63;
          numNalus = readBig16(data, start + 1);
          start += 3;
          var nalus = [];
          for (var j = 0; j < numNalus; j++) {
            size = readBig16(data, start);
            start += 2;
            nalus.push(data.subarray(start, start + size));
            start += size;
          }
          if (type === 32) {
            var _ret$vps;
            (_ret$vps = ret.vps).push.apply(_ret$vps, nalus);
          } else if (type === 33) {
            var _ret$sps;
            (_ret$sps = ret.sps).push.apply(_ret$sps, nalus);
          } else if (type === 34) {
            var _ret$pps;
            (_ret$pps = ret.pps).push.apply(_ret$pps, nalus);
          }
        }
      });
    }
  }, {
    key: "pasp",
    value: function pasp(box) {
      return parseBox(box, false, function(ret, data) {
        ret.hSpacing = readBig32(data);
        ret.vSpacing = readBig32(data, 4);
      });
    }
  }, {
    key: "mp4a",
    value: function mp4a(box) {
      return parseBox(box, false, function(ret, data, start) {
        var bodyStart = parseAudioSampleEntry(ret, data);
        ret.esds = MP4Parser2.esds(MP4Parser2.findBox(data.subarray(bodyStart), ["esds"], start + bodyStart)[0]);
      });
    }
  }, {
    key: "esds",
    value: function esds(box) {
      return parseBox(box, true, function(ret, data) {
        ret.codec = "mp4a.";
        var start = 0;
        var byteRead = 0;
        var size = 0;
        var tag = 0;
        while (data.length) {
          start = 0;
          tag = data[start];
          byteRead = data[start + 1];
          start += 2;
          while (byteRead & 128) {
            size = (byteRead & 127) << 7;
            byteRead = data[start];
            start += 1;
          }
          size += byteRead & 127;
          if (tag === 3) {
            data = data.subarray(start + 3);
          } else if (tag === 4) {
            ret.codec += (data[start].toString(16) + ".").padStart(3, "0");
            data = data.subarray(start + 13);
          } else if (tag === 5) {
            var config = ret.config = data.subarray(start, start + size);
            var objectType = (config[0] & 248) >> 3;
            if (objectType === 31 && config.length >= 2) {
              objectType = 32 + ((config[0] & 7) << 3) + ((config[1] & 224) >> 5);
            }
            ret.objectType = objectType;
            ret.codec += objectType.toString(16);
            if (ret.codec[ret.codec.length - 1] === ".") {
              ret.codec = ret.codec.substring(0, ret.codec.length - 1);
            }
            return;
          } else {
            if (ret.codec[ret.codec.length - 1] === ".") {
              ret.codec = ret.codec.substring(0, ret.codec.length - 1);
            }
            return;
          }
        }
      });
    }
  }, {
    key: "alaw",
    value: function alaw(box) {
      return parseBox(box, false, function(ret, data) {
        parseAudioSampleEntry(ret, data);
      });
    }
  }, {
    key: "stts",
    value: function stts(box) {
      return parseBox(box, true, function(ret, data) {
        var entryCount = readBig32(data);
        var entries = [];
        var start = 4;
        for (var i = 0; i < entryCount; i++) {
          entries.push({
            count: readBig32(data, start),
            delta: readBig32(data, start + 4)
          });
          start += 8;
        }
        ret.entryCount = entryCount;
        ret.entries = entries;
      });
    }
  }, {
    key: "ctts",
    value: function ctts(box) {
      return parseBox(box, true, function(ret, data) {
        var entryCount = readBig32(data);
        var entries = [];
        var start = 4;
        if (ret.version === 1) {
          for (var i = 0; i < entryCount; i++) {
            entries.push({
              count: readBig32(data, start),
              offset: readBig32(data, start + 4)
            });
            start += 8;
          }
        } else {
          for (var _i4 = 0; _i4 < entryCount; _i4++) {
            entries.push({
              count: readBig32(data, start),
              offset: -(~readBig32(data, start + 4) + 1)
            });
            start += 8;
          }
        }
        ret.entryCount = entryCount;
        ret.entries = entries;
      });
    }
  }, {
    key: "stsc",
    value: function stsc(box) {
      return parseBox(box, true, function(ret, data) {
        var entryCount = readBig32(data);
        var entries = new Array(entryCount);
        var start = 4;
        for (var i = 0; i < entryCount; i++) {
          entries[i] = {
            firstChunk: readBig32(data, start),
            samplesPerChunk: readBig32(data, start + 4),
            sampleDescriptionIndex: readBig32(data, start + 8)
          };
          start += 12;
        }
        ret.entryCount = entryCount;
        ret.entries = entries;
      });
    }
  }, {
    key: "stsz",
    value: function stsz(box) {
      return parseBox(box, true, function(ret, data) {
        var sampleSize = readBig32(data);
        var sampleCount = readBig32(data, 4);
        var entrySizes = new Array(sampleCount);
        if (!sampleSize) {
          var start = 8;
          for (var i = 0; i < sampleCount; i++) {
            entrySizes[i] = readBig32(data, start);
            start += 4;
          }
        }
        ret.sampleSize = sampleSize;
        ret.sampleCount = sampleCount;
        ret.entrySizes = entrySizes;
      });
    }
  }, {
    key: "stco",
    value: function stco(box) {
      return parseBox(box, true, function(ret, data) {
        var entryCount = readBig32(data);
        var entries = new Array(entryCount);
        var start = 4;
        for (var i = 0; i < entryCount; i++) {
          entries[i] = readBig32(data, start);
          start += 4;
        }
        ret.entryCount = entryCount;
        ret.entries = entries;
      });
    }
  }, {
    key: "co64",
    value: function co64(box) {
      return parseBox(box, true, function(ret, data) {
        var entryCount = readBig32(data);
        var entries = new Array(entryCount);
        var start = 4;
        for (var i = 0; i < entryCount; i++) {
          entries[i] = readBig64(data, start);
          start += 8;
        }
        ret.entryCount = entryCount;
        ret.entries = entries;
      });
    }
  }, {
    key: "stss",
    value: function stss(box) {
      return parseBox(box, true, function(ret, data) {
        var entryCount = readBig32(data);
        var entries = new Array(entryCount);
        var start = 4;
        for (var i = 0; i < entryCount; i++) {
          entries[i] = readBig32(data, start);
          start += 4;
        }
        ret.entryCount = entryCount;
        ret.entries = entries;
      });
    }
  }, {
    key: "moof",
    value: function moof(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.mfhd = MP4Parser2.mfhd(MP4Parser2.findBox(data, ["mfhd"], start)[0]);
        ret.traf = MP4Parser2.findBox(data, ["traf"], start).map(function(t) {
          return MP4Parser2.traf(t);
        });
      });
    }
  }, {
    key: "mfhd",
    value: function mfhd(box) {
      return parseBox(box, true, function(ret, data) {
        ret.sequenceNumber = readBig32(data);
      });
    }
  }, {
    key: "traf",
    value: function traf(box) {
      return parseBox(box, false, function(ret, data, start) {
        ret.tfhd = MP4Parser2.tfhd(MP4Parser2.findBox(data, ["tfhd"], start)[0]);
        ret.tfdt = MP4Parser2.tfdt(MP4Parser2.findBox(data, ["tfdt"], start)[0]);
        ret.trun = MP4Parser2.trun(MP4Parser2.findBox(data, ["trun"], start)[0]);
      });
    }
  }, {
    key: "trun",
    value: function trun(box) {
      return parseBox(box, true, function(ret, data) {
        var version = ret.version, flags = ret.flags;
        var dataLen = data.length;
        var sampleCount = ret.sampleCount = readBig32(data);
        var offset = 4;
        if (dataLen > offset && flags & 1) {
          ret.dataOffset = -(~readBig32(data, offset) + 1);
          offset += 4;
        }
        if (dataLen > offset && flags & 4) {
          ret.firstSampleFlags = readBig32(data, offset);
          offset += 4;
        }
        if (dataLen > offset) {
          ret.samples = new Array(sampleCount);
          var sample;
          for (var i = 0; i < sampleCount; i++) {
            sample = {};
            if (flags & 256) {
              sample.duration = readBig32(data, offset);
              offset += 4;
            }
            if (flags & 512) {
              sample.size = readBig32(data, offset);
              offset += 4;
            }
            if (flags & 1024) {
              sample.flags = readBig32(data, offset);
              offset += 4;
            }
            if (flags & 2048) {
              if (version) {
                sample.cts = -(~readBig32(data, offset + 4) + 1);
              } else {
                sample.cts = readBig32(data, offset);
              }
              offset += 4;
            }
            ret.samples[i] = sample;
          }
        }
      });
    }
  }, {
    key: "tfdt",
    value: function tfdt(box) {
      return parseBox(box, true, function(ret, data) {
        if (ret.version === 1) {
          ret.baseMediaDecodeTime = readBig64(data);
        } else {
          ret.baseMediaDecodeTime = readBig32(data);
        }
      });
    }
  }, {
    key: "probe",
    value: function probe(data) {
      return !!MP4Parser2.findBox(data, ["ftyp"]);
    }
  }, {
    key: "parseSampleFlags",
    value: function parseSampleFlags(flags) {
      return {
        isLeading: (flags[0] & 12) >>> 2,
        dependsOn: flags[0] & 3,
        isDependedOn: (flags[1] & 192) >>> 6,
        hasRedundancy: (flags[1] & 48) >>> 4,
        paddingValue: (flags[1] & 14) >>> 1,
        isNonSyncSample: flags[1] & 1,
        degradationPriority: flags[2] << 8 | flags[3]
      };
    }
  }, {
    key: "moovToTrack",
    value: function moovToTrack(moov, videoTrack, audioTrack) {
      var _e$esds, _e$esds2;
      var tracks = moov.trak;
      if (!tracks || !tracks.length)
        return;
      var vTrack = tracks.find(function(t) {
        var _t$mdia;
        return ((_t$mdia = t.mdia) === null || _t$mdia === void 0 || (_t$mdia = _t$mdia.hdlr) === null || _t$mdia === void 0 ? void 0 : _t$mdia.handlerType) === "vide";
      });
      var aTrack = tracks.find(function(t) {
        var _t$mdia2;
        return ((_t$mdia2 = t.mdia) === null || _t$mdia2 === void 0 || (_t$mdia2 = _t$mdia2.hdlr) === null || _t$mdia2 === void 0 ? void 0 : _t$mdia2.handlerType) === "soun";
      });
      if (vTrack && videoTrack) {
        var _vTrack$tkhd, _vTrack$edts, _vTrack$mdia, _vTrack$mdia2;
        var v = videoTrack;
        var _vTrackId = (_vTrack$tkhd = vTrack.tkhd) === null || _vTrack$tkhd === void 0 ? void 0 : _vTrack$tkhd.trackId;
        if (_vTrackId !== null && _vTrackId !== void 0)
          v.id = vTrack.tkhd.trackId;
        v.tkhdDuration = vTrack.tkhd.duration;
        v.mvhdDurtion = moov.mvhd.duration;
        v.mvhdTimecale = moov.mvhd.timescale;
        v.timescale = v.formatTimescale = vTrack.mdia.mdhd.timescale;
        v.duration = vTrack.mdia.mdhd.duration || v.mvhdDurtion / v.mvhdTimecale * v.timescale;
        v.rotation = vTrack.tkhd.rotation;
        v.matrix = vTrack.tkhd.matrix;
        if ((_vTrack$edts = vTrack.edts) !== null && _vTrack$edts !== void 0 && _vTrack$edts.elst) {
          v.editList = vTrack.edts.elst;
          v.editListApplied = vTrack.editListApplied;
        }
        var e1 = vTrack.mdia.minf.stbl.stsd.entries[0];
        v.width = e1.width;
        v.height = e1.height;
        if (e1.pasp) {
          v.sarRatio = [e1.pasp.hSpacing, e1.pasp.vSpacing];
        }
        if (e1.av1C) {
          v.codecType = VideoCodecType.AV1;
          v.codec = e1.av1C.codec;
          v.av1C = e1.av1C.data;
          v.colr = e1.colr.data;
        } else if (e1.hvcC) {
          v.codecType = VideoCodecType.HEVC;
          v.codec = e1.hvcC.codec;
          v.vps = e1.hvcC.vps;
          v.sps = e1.hvcC.sps;
          v.pps = e1.hvcC.pps;
          v.hvcC = e1.hvcC.data;
        } else if (e1.avcC) {
          v.codec = e1.avcC.codec;
          v.sps = e1.avcC.sps;
          v.pps = e1.avcC.pps;
        } else if (e1.vvcC) {
          v.codecType = VideoCodecType.VVCC;
          v.codec = e1.vvcC.codec;
          v.sps = e1.vvcC.sps;
          v.pps = e1.vvcC.pps;
          v.vps = e1.vvcC.vps;
          v.vvcC = e1.vvcC.data;
        } else {
          throw new Error("unknown video stsd entry");
        }
        v.present = true;
        v.ext = {};
        v.ext.stss = (_vTrack$mdia = vTrack.mdia) === null || _vTrack$mdia === void 0 || (_vTrack$mdia = _vTrack$mdia.minf) === null || _vTrack$mdia === void 0 || (_vTrack$mdia = _vTrack$mdia.stbl) === null || _vTrack$mdia === void 0 ? void 0 : _vTrack$mdia.stss;
        v.ext.ctts = (_vTrack$mdia2 = vTrack.mdia) === null || _vTrack$mdia2 === void 0 || (_vTrack$mdia2 = _vTrack$mdia2.minf) === null || _vTrack$mdia2 === void 0 || (_vTrack$mdia2 = _vTrack$mdia2.stbl) === null || _vTrack$mdia2 === void 0 ? void 0 : _vTrack$mdia2.ctts;
        if (e1 && e1.type === "encv") {
          var _e1$sinf, _e1$sinf2, _e1$sinf3, _e1$sinf4;
          v.isVideoEncryption = true;
          e1.default_KID = (_e1$sinf = e1.sinf) === null || _e1$sinf === void 0 || (_e1$sinf = _e1$sinf.schi) === null || _e1$sinf === void 0 ? void 0 : _e1$sinf.tenc.default_KID;
          e1.default_IsEncrypted = (_e1$sinf2 = e1.sinf) === null || _e1$sinf2 === void 0 || (_e1$sinf2 = _e1$sinf2.schi) === null || _e1$sinf2 === void 0 ? void 0 : _e1$sinf2.tenc.default_IsEncrypted;
          e1.default_IV_size = (_e1$sinf3 = e1.sinf) === null || _e1$sinf3 === void 0 || (_e1$sinf3 = _e1$sinf3.schi) === null || _e1$sinf3 === void 0 ? void 0 : _e1$sinf3.tenc.default_IV_size;
          v.videoSenc = vTrack.mdia.minf.stbl.senc && vTrack.mdia.minf.stbl.senc.samples;
          e1.data_format = (_e1$sinf4 = e1.sinf) === null || _e1$sinf4 === void 0 || (_e1$sinf4 = _e1$sinf4.frma) === null || _e1$sinf4 === void 0 ? void 0 : _e1$sinf4.data_format;
          v.useEME = moov.useEME;
          v.kidValue = moov.kidValue;
          v.pssh = moov.pssh;
          v.encv = e1;
        }
      }
      if (aTrack && audioTrack) {
        var _aTrack$tkhd, _aTrack$edts, _e$esds3, _e$esds4, _aTrack$mdia, _aTrack$mdia2;
        var a = audioTrack;
        var _aTrackId = (_aTrack$tkhd = aTrack.tkhd) === null || _aTrack$tkhd === void 0 ? void 0 : _aTrack$tkhd.trackId;
        if (_aTrackId !== null && _aTrackId !== void 0)
          a.id = aTrack.tkhd.trackId;
        a.tkhdDuration = aTrack.tkhd.duration;
        a.mvhdDurtion = moov.mvhd.duration;
        a.mvhdTimecale = moov.mvhd.timescale;
        a.timescale = a.formatTimescale = aTrack.mdia.mdhd.timescale;
        a.duration = aTrack.mdia.mdhd.duration || a.mvhdDurtion / a.mvhdTimecale * a.timescale;
        if ((_aTrack$edts = aTrack.edts) !== null && _aTrack$edts !== void 0 && _aTrack$edts.elst) {
          a.editList = aTrack.edts.elst;
          a.editListApplied = aTrack.editListApplied;
        }
        var _e = aTrack.mdia.minf.stbl.stsd.entries[0];
        a.sampleSize = _e.sampleSize;
        a.sampleRate = _e.sampleRate;
        a.channelCount = _e.channelCount;
        a.present = true;
        switch (_e.type) {
          case "alaw":
            a.codecType = a.codec = AudioCodecType.G711PCMA;
            a.sampleRate = 8e3;
            break;
          case "ulaw":
            a.codecType = a.codec = AudioCodecType.G711PCMU;
            a.sampleRate = 8e3;
            break;
          default:
            a.sampleDuration = AAC.getFrameDuration(a.sampleRate, a.timescale);
            a.sampleRateIndex = AAC.getRateIndexByRate(a.sampleRate);
            a.objectType = ((_e$esds = _e.esds) === null || _e$esds === void 0 ? void 0 : _e$esds.objectType) || 2;
            if (_e.esds)
              a.config = Array.from(_e.esds.config);
            a.codec = ((_e$esds2 = _e.esds) === null || _e$esds2 === void 0 ? void 0 : _e$esds2.codec) || "mp4a.40.2";
            break;
        }
        a.sampleDuration = AAC.getFrameDuration(a.sampleRate, a.timescale);
        a.objectType = ((_e$esds3 = _e.esds) === null || _e$esds3 === void 0 ? void 0 : _e$esds3.objectType) || 2;
        if (_e.esds) {
          if (_e.esds.config) {
            a.config = Array.from(_e.esds.config);
          } else {
            console.warn("esds config is null");
          }
        }
        a.codec = ((_e$esds4 = _e.esds) === null || _e$esds4 === void 0 ? void 0 : _e$esds4.codec) || "mp4a.40.2";
        a.sampleRateIndex = AAC.getRateIndexByRate(a.sampleRate);
        a.ext = {};
        a.ext.stss = (_aTrack$mdia = aTrack.mdia) === null || _aTrack$mdia === void 0 || (_aTrack$mdia = _aTrack$mdia.minf) === null || _aTrack$mdia === void 0 || (_aTrack$mdia = _aTrack$mdia.stbl) === null || _aTrack$mdia === void 0 ? void 0 : _aTrack$mdia.stss;
        a.ext.ctts = (_aTrack$mdia2 = aTrack.mdia) === null || _aTrack$mdia2 === void 0 || (_aTrack$mdia2 = _aTrack$mdia2.minf) === null || _aTrack$mdia2 === void 0 || (_aTrack$mdia2 = _aTrack$mdia2.stbl) === null || _aTrack$mdia2 === void 0 ? void 0 : _aTrack$mdia2.ctts;
        a.present = true;
        if (_e && _e.type === "enca") {
          var _e$sinf, _e$sinf2, _e$sinf3, _e$sinf4;
          a.isAudioEncryption = true;
          _e.data_format = (_e$sinf = _e.sinf) === null || _e$sinf === void 0 || (_e$sinf = _e$sinf.frma) === null || _e$sinf === void 0 ? void 0 : _e$sinf.data_format;
          _e.default_KID = (_e$sinf2 = _e.sinf) === null || _e$sinf2 === void 0 || (_e$sinf2 = _e$sinf2.schi) === null || _e$sinf2 === void 0 ? void 0 : _e$sinf2.tenc.default_KID;
          _e.default_IsEncrypted = (_e$sinf3 = _e.sinf) === null || _e$sinf3 === void 0 || (_e$sinf3 = _e$sinf3.schi) === null || _e$sinf3 === void 0 ? void 0 : _e$sinf3.tenc.default_IsEncrypted;
          _e.default_IV_size = (_e$sinf4 = _e.sinf) === null || _e$sinf4 === void 0 || (_e$sinf4 = _e$sinf4.schi) === null || _e$sinf4 === void 0 ? void 0 : _e$sinf4.tenc.default_IV_size;
          a.audioSenc = aTrack.mdia.minf.stbl.senc && aTrack.mdia.minf.stbl.senc.samples;
          a.useEME = moov.useEME;
          a.kidValue = moov.kidValue;
          a.enca = _e;
        }
      }
      audioTrack && (audioTrack.isVideoEncryption = videoTrack ? videoTrack.isVideoEncryption : false);
      videoTrack && (videoTrack.isAudioEncryption = audioTrack ? audioTrack.isAudioEncryption : false);
      if (videoTrack !== null && videoTrack !== void 0 && videoTrack.encv || audioTrack !== null && audioTrack !== void 0 && audioTrack.enca) {
        var _videoTrack$encv, _audioTrack$enca;
        var vkid = videoTrack === null || videoTrack === void 0 || (_videoTrack$encv = videoTrack.encv) === null || _videoTrack$encv === void 0 ? void 0 : _videoTrack$encv.default_KID;
        var akid = audioTrack === null || audioTrack === void 0 || (_audioTrack$enca = audioTrack.enca) === null || _audioTrack$enca === void 0 ? void 0 : _audioTrack$enca.default_KID;
        var kid = vkid || akid ? (vkid || akid).join("") : null;
        videoTrack && (videoTrack.kid = kid);
        audioTrack && (audioTrack.kid = kid);
      }
      videoTrack && (videoTrack.flags = 3841);
      audioTrack && (audioTrack.flags = 1793);
      return {
        videoTrack,
        audioTrack
      };
    }
  }, {
    key: "evaluateDefaultDuration",
    value: function evaluateDefaultDuration(videoTrack, audioTrack, videoSampleCount) {
      var _audioTrack$samples;
      var audioSampleCount = audioTrack === null || audioTrack === void 0 || (_audioTrack$samples = audioTrack.samples) === null || _audioTrack$samples === void 0 ? void 0 : _audioTrack$samples.length;
      if (!audioSampleCount)
        return 1024;
      var segmentDuration = 1024 * audioSampleCount / audioTrack.timescale;
      return segmentDuration * videoTrack.timescale / videoSampleCount;
    }
  }, {
    key: "moofToSamples",
    value: function moofToSamples(moof, videoTrack, audioTrack) {
      var ret = {};
      if (moof.mfhd) {
        if (videoTrack)
          videoTrack.sequenceNumber = moof.mfhd.sequenceNumber;
        if (audioTrack)
          audioTrack.sequenceNumber = moof.mfhd.sequenceNumber;
      }
      moof.traf.forEach(function(_ref) {
        var tfhd = _ref.tfhd, tfdt = _ref.tfdt, trun = _ref.trun;
        if (!tfhd || !trun)
          return;
        if (tfdt) {
          if (videoTrack && videoTrack.id === tfhd.trackId)
            videoTrack.baseMediaDecodeTime = tfdt.baseMediaDecodeTime;
          if (audioTrack && audioTrack.id === tfhd.trackId)
            audioTrack.baseMediaDecodeTime = tfdt.baseMediaDecodeTime;
        }
        var defaultSize = tfhd.defaultSampleSize || 0;
        var defaultDuration = tfhd.defaultSampleDuration || MP4Parser2.evaluateDefaultDuration(videoTrack, audioTrack, trun.samples.length || trun.sampleCount);
        var offset = trun.dataOffset || 0;
        var dts = 0;
        var gopId = -1;
        if (!trun.samples.length && trun.sampleCount) {
          ret[tfhd.trackId] = new Array(trun.sampleCount);
          for (var i = 0; i < trun.sampleCount; i++) {
            ret[tfhd.trackId][i] = {
              offset,
              dts,
              duration: defaultDuration,
              size: defaultSize
            };
            dts += defaultDuration;
            offset += defaultSize;
          }
        } else {
          ret[tfhd.trackId] = trun.samples.map(function(s, index) {
            s = {
              offset,
              dts,
              pts: dts + (s.cts || 0),
              duration: s.duration || defaultDuration,
              size: s.size || defaultSize,
              gopId,
              keyframe: index === 0 || s.flags !== null && s.flags !== void 0 && (s.flags & 65536) >>> 0 !== 65536
            };
            if (s.keyframe) {
              gopId++;
              s.gopId = gopId;
            }
            dts += s.duration;
            offset += s.size;
            return s;
          });
        }
      });
      return ret;
    }
  }, {
    key: "moovToSamples",
    value: function moovToSamples(moov) {
      var tracks = moov.trak;
      if (!tracks || !tracks.length)
        return;
      var vTrack = tracks.find(function(t) {
        var _t$mdia3;
        return ((_t$mdia3 = t.mdia) === null || _t$mdia3 === void 0 || (_t$mdia3 = _t$mdia3.hdlr) === null || _t$mdia3 === void 0 ? void 0 : _t$mdia3.handlerType) === "vide";
      });
      var aTrack = tracks.find(function(t) {
        var _t$mdia4;
        return ((_t$mdia4 = t.mdia) === null || _t$mdia4 === void 0 || (_t$mdia4 = _t$mdia4.hdlr) === null || _t$mdia4 === void 0 ? void 0 : _t$mdia4.handlerType) === "soun";
      });
      if (!vTrack && !aTrack)
        return;
      var videoSamples;
      var audioSamples;
      if (vTrack) {
        var _vTrack$mdia3;
        var videoStbl = (_vTrack$mdia3 = vTrack.mdia) === null || _vTrack$mdia3 === void 0 || (_vTrack$mdia3 = _vTrack$mdia3.minf) === null || _vTrack$mdia3 === void 0 ? void 0 : _vTrack$mdia3.stbl;
        if (!videoStbl)
          return;
        var stts = videoStbl.stts, stsc = videoStbl.stsc, stsz = videoStbl.stsz, stco = videoStbl.stco, stss = videoStbl.stss, ctts = videoStbl.ctts;
        if (!stts || !stsc || !stsz || !stco || !stss)
          return;
        videoSamples = getSamples(stts, stsc, stsz, stco, ctts, stss);
      }
      if (aTrack) {
        var _aTrack$mdia3, _aTrack$mdia$mdhd;
        var audioStbl = (_aTrack$mdia3 = aTrack.mdia) === null || _aTrack$mdia3 === void 0 || (_aTrack$mdia3 = _aTrack$mdia3.minf) === null || _aTrack$mdia3 === void 0 ? void 0 : _aTrack$mdia3.stbl;
        if (!audioStbl)
          return;
        var timescale = (_aTrack$mdia$mdhd = aTrack.mdia.mdhd) === null || _aTrack$mdia$mdhd === void 0 ? void 0 : _aTrack$mdia$mdhd.timescale;
        var _stts = audioStbl.stts, _stsc = audioStbl.stsc, _stsz = audioStbl.stsz, _stco = audioStbl.stco;
        if (!timescale || !_stts || !_stsc || !_stsz || !_stco)
          return;
        audioSamples = getSamples(_stts, _stsc, _stsz, _stco);
      }
      return {
        videoSamples,
        audioSamples
      };
    }
  }]);
}();
function getSamples(stts, stsc, stsz, stco, ctts, stss) {
  var samples = [];
  var cttsEntries = ctts === null || ctts === void 0 ? void 0 : ctts.entries;
  var stscEntries = stsc.entries;
  var stcoEntries = stco.entries;
  var stszEntrySizes = stsz.entrySizes;
  var stssEntries = stss === null || stss === void 0 ? void 0 : stss.entries;
  var keyframeMap;
  if (stssEntries) {
    keyframeMap = {};
    stssEntries.forEach(function(x) {
      keyframeMap[x - 1] = true;
    });
  }
  var cttsArr;
  if (cttsEntries) {
    cttsArr = [];
    cttsEntries.forEach(function(_ref2) {
      var count = _ref2.count, offset = _ref2.offset;
      for (var i = 0; i < count; i++) {
        cttsArr.push(offset);
      }
    });
  }
  var sample;
  var gopId = -1;
  var dts = 0;
  var pos = 0;
  var chunkIndex = 0;
  var chunkRunIndex = 0;
  var offsetInChunk = 0;
  var lastSampleInChunk = stscEntries[0].samplesPerChunk;
  var lastChunkInRun = stscEntries[1] ? stscEntries[1].firstChunk - 1 : Infinity;
  stts.entries.forEach(function(_ref3) {
    var count = _ref3.count, delta = _ref3.delta;
    for (var i = 0; i < count; i++) {
      sample = {
        dts,
        duration: delta,
        size: stszEntrySizes[pos] || stsz.sampleSize,
        offset: stcoEntries[chunkIndex] + offsetInChunk,
        index: pos
      };
      if (stssEntries) {
        sample.keyframe = keyframeMap[pos];
        if (sample.keyframe) {
          gopId++;
        }
        sample.gopId = gopId;
      }
      if (cttsArr && pos < cttsArr.length) {
        sample.pts = sample.dts + cttsArr[pos];
      }
      samples.push(sample);
      dts += delta;
      pos++;
      if (pos < lastSampleInChunk) {
        offsetInChunk += sample.size;
      } else {
        chunkIndex++;
        offsetInChunk = 0;
        if (chunkIndex >= lastChunkInRun) {
          chunkRunIndex++;
          lastChunkInRun = stscEntries[chunkRunIndex + 1] ? stscEntries[chunkRunIndex + 1].firstChunk - 1 : Infinity;
        }
        lastSampleInChunk += stscEntries[chunkRunIndex].samplesPerChunk;
      }
    }
  });
  return samples;
}
function parseVisualSampleEntry(ret, data) {
  ret.dataReferenceIndex = readBig16(data, 6);
  ret.width = readBig16(data, 24);
  ret.height = readBig16(data, 26);
  ret.horizresolution = readBig32(data, 28);
  ret.vertresolution = readBig32(data, 32);
  ret.frameCount = readBig16(data, 40);
  ret.depth = readBig16(data, 74);
  return 78;
}
function parseAudioSampleEntry(ret, data) {
  ret.dataReferenceIndex = readBig16(data, 6);
  ret.channelCount = readBig16(data, 16);
  ret.sampleSize = readBig16(data, 18);
  ret.sampleRate = readBig32(data, 24) / (1 << 16);
  return 28;
}
function parseBox(box, isFullBox, parse) {
  if (!box)
    return;
  if (box.size !== box.data.length) {
    throw new Error("box ".concat(box.type, " size !== data.length"));
  }
  var ret = {
    start: box.start,
    size: box.size,
    headerSize: box.headerSize,
    type: box.type
  };
  if (isFullBox) {
    ret.version = box.data[box.headerSize];
    ret.flags = readBig24(box.data, box.headerSize + 1);
    ret.headerSize += 4;
  }
  parse(ret, box.data.subarray(ret.headerSize), ret.start + ret.headerSize);
  return ret;
}
var padStart = function padStart2(str, length, pad) {
  var charstr = String(pad);
  var len = length >> 0;
  var maxlen = Math.ceil(len / charstr.length);
  var chars = [];
  var r = String(str);
  while (maxlen--) {
    chars.push(charstr);
  }
  return chars.join("").substring(0, len - r.length) + r;
};
var toHex = function toHex2() {
  var hex = [];
  for (var _len = arguments.length, value = new Array(_len), _key = 0; _key < _len; _key++) {
    value[_key] = arguments[_key];
  }
  value.forEach(function(item) {
    hex.push(padStart(Number(item).toString(16), 2, 0));
  });
  return hex[0];
};


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/config.js

function config_getConfig(cfg) {
  if (typeof cfg.fixEditListOffset !== "boolean") {
    delete cfg.fixEditListOffset;
  }
  return _rollupPluginBabelHelpers_objectSpread2({
    vid: "",
    moovEnd: 8e4,
    segmentDuration: 2,
    maxDownloadInfoSize: 30,
    responseType: "arraybuffer",
    fixEditListOffset: true,
    cache: null
  }, cfg);
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/error.js

var MediaError = /* @__PURE__ */ _virtual_rollupPluginBabelHelpers_createClass(function MediaError2(msg, data) {
  _virtual_rollupPluginBabelHelpers_classCallCheck(this, MediaError2);
  this.type = "file";
  this.message = msg;
  this.data = data;
});


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/cache.js

var Cache = /* @__PURE__ */ function() {
  function Cache2() {
    _virtual_rollupPluginBabelHelpers_classCallCheck(this, Cache2);
    _virtual_rollupPluginBabelHelpers_defineProperty(this, "_data", /* @__PURE__ */ Object.create(null));
  }
  return _virtual_rollupPluginBabelHelpers_createClass(Cache2, [{
    key: "set",
    value: function set(id, data) {
      this._data[id] = data;
    }
  }, {
    key: "get",
    value: function get(id) {
      return this._data[id];
    }
  }, {
    key: "clear",
    value: function clear() {
      this._data = /* @__PURE__ */ Object.create(null);
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/gopItem.js

var GopItem = /* @__PURE__ */ function() {
  function GopItem2() {
    _virtual_rollupPluginBabelHelpers_classCallCheck(this, GopItem2);
    this.frames = [];
    this.dur = 0;
    this.minPts = Number.MAX_VALUE;
    this.maxPts = 0;
  }
  return _virtual_rollupPluginBabelHelpers_createClass(GopItem2, [{
    key: "appendFrame",
    value: function appendFrame(frame) {
      this.frames.push(frame);
      this.dur += frame.duration;
    }
  }, {
    key: "calMinMaxPts",
    value: function calMinMaxPts(frame) {
      if (frame.pts < this.minPts) {
        this.minPts = frame.pts;
      }
      var pts = frame.pts + frame.duration;
      if (pts > this.maxPts) {
        this.maxPts = pts;
      }
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/utils.js


function sidxToSegments(moov, sidx) {
  var tracks = moov.trak;
  if (!tracks || !tracks.length)
    return;
  var videoTrack = tracks.find(function(t) {
    var _t$mdia;
    return ((_t$mdia = t.mdia) === null || _t$mdia === void 0 || (_t$mdia = _t$mdia.hdlr) === null || _t$mdia === void 0 ? void 0 : _t$mdia.handlerType) === "vide";
  });
  var audioTrack = tracks.find(function(t) {
    var _t$mdia2;
    return ((_t$mdia2 = t.mdia) === null || _t$mdia2 === void 0 || (_t$mdia2 = _t$mdia2.hdlr) === null || _t$mdia2 === void 0 ? void 0 : _t$mdia2.handlerType) === "soun";
  });
  if (!videoTrack && !audioTrack)
    return;
  var audioSegments = [];
  var videoSegments = [];
  if (sidx) {
    var segments = [];
    var prevTime = 0;
    var prevOffset = sidx.start + sidx.size;
    sidx.references.forEach(function(ref, i) {
      segments.push({
        index: i,
        startTime: prevTime,
        endTime: prevTime + ref.subsegment_duration / sidx.timescale,
        duration: ref.subsegment_duration / sidx.timescale,
        range: [prevOffset, prevOffset + ref.referenced_size],
        frames: []
      });
      prevTime += ref.subsegment_duration / sidx.timescale;
      prevOffset += ref.referenced_size;
    });
    audioSegments = segments;
    videoSegments = segments;
  } else {
    var _videoTrack$mdia, _audioTrack$mdia;
    var getTrakSegments = function getTrakSegments2(box) {
      if (!box)
        return [];
      return [{
        index: 0,
        startTime: 0,
        endTime: box.duration / box.timescale,
        duration: box.duration / box.timescale,
        range: [moov.start + moov.size, ""],
        frames: []
      }];
    };
    videoSegments = getTrakSegments(moov.mvhd.duration ? moov.mvhd : (_videoTrack$mdia = videoTrack.mdia) === null || _videoTrack$mdia === void 0 ? void 0 : _videoTrack$mdia.mdhd);
    audioSegments = getTrakSegments(moov.mvhd.duration ? moov.mvhd : (_audioTrack$mdia = audioTrack.mdia) === null || _audioTrack$mdia === void 0 ? void 0 : _audioTrack$mdia.mdhd);
  }
  return {
    videoSegments,
    audioSegments
  };
}
function isEdtsApplicable() {
  var flag = true;
  var userAgent = navigator.userAgent || "";
  var isChrome = /Chrome/gi.test(userAgent) && !/Edge\//gi.test(userAgent);
  if (isChrome) {
    var result = userAgent.match(/Chrome\/(\d+)/i);
    var chromeVersion = result ? parseInt(result[1], 10) : 0;
    flag = !!chromeVersion && chromeVersion >= 75;
  }
  return flag;
}
function moovToSegments(moov, config) {
  var segmentDuration = config.segmentDuration;
  var tracks = moov.trak;
  if (!tracks || !tracks.length)
    return;
  var videoTrack = tracks.find(function(t) {
    var _t$mdia3;
    return ((_t$mdia3 = t.mdia) === null || _t$mdia3 === void 0 || (_t$mdia3 = _t$mdia3.hdlr) === null || _t$mdia3 === void 0 ? void 0 : _t$mdia3.handlerType) === "vide";
  });
  var audioTrack = tracks.find(function(t) {
    var _t$mdia4;
    return ((_t$mdia4 = t.mdia) === null || _t$mdia4 === void 0 || (_t$mdia4 = _t$mdia4.hdlr) === null || _t$mdia4 === void 0 ? void 0 : _t$mdia4.handlerType) === "soun";
  });
  if (!videoTrack && !audioTrack)
    return;
  var videoSegments = [];
  var audioSegments = [];
  var segmentDurations;
  if (videoTrack) {
    videoSegments = getSegments("video", videoTrack, segmentDuration, config);
    segmentDurations = videoSegments.map(function(x) {
      return x.duration;
    });
  }
  if (audioTrack) {
    audioSegments = getSegments("audio", audioTrack, segmentDuration, config, segmentDurations, videoSegments);
  }
  return {
    videoSegments,
    audioSegments
  };
}
function getSegments(type, track, segDuration, config) {
  var _track$mdia, _track$mdia$mdhd, _track$edts;
  var segmentDurations = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : [];
  var videoSegments = arguments.length > 5 ? arguments[5] : void 0;
  var fixEditListOffset = config.fixEditListOffset, fixEditListOffsetThreshold = config.fixEditListOffsetThreshold, audioGroupingStrategy = config.audioGroupingStrategy, memoryOpt = config.memoryOpt;
  var stbl = (_track$mdia = track.mdia) === null || _track$mdia === void 0 || (_track$mdia = _track$mdia.minf) === null || _track$mdia === void 0 ? void 0 : _track$mdia.stbl;
  if (!stbl) {
    return [];
  }
  var timescale = (_track$mdia$mdhd = track.mdia.mdhd) === null || _track$mdia$mdhd === void 0 ? void 0 : _track$mdia$mdhd.timescale;
  var stts = stbl.stts, stsc = stbl.stsc, stsz = stbl.stsz, stco = stbl.stco, stss = stbl.stss, ctts = stbl.ctts;
  if (!timescale || !stts || !stsc || !stsz || !stco || type === "video" && !stss) {
    return [];
  }
  var editListOffset = 0;
  var editList = (_track$edts = track.edts) === null || _track$edts === void 0 || (_track$edts = _track$edts.elst) === null || _track$edts === void 0 ? void 0 : _track$edts.entries;
  if (fixEditListOffset && isEdtsApplicable() && Array.isArray(editList) && editList.length > 0) {
    var media_time = editList[0].media_time;
    var maxAllowedTime = fixEditListOffsetThreshold ? fixEditListOffsetThreshold * timescale : 5 * timescale;
    if (media_time > 0 && media_time < maxAllowedTime) {
      editListOffset = media_time;
    }
  }
  var frames = [];
  var gop = [];
  var gopDuration = [];
  var gopMinPtsArr = [];
  var gopMaxPtsFrameIdxArr = [];
  var stscEntries = stsc.entries;
  var stcoEntries = stco.entries;
  var stszEntrySizes = stsz.entrySizes;
  var stssEntries = stss === null || stss === void 0 ? void 0 : stss.entries;
  var cttsEntries = ctts === null || ctts === void 0 ? void 0 : ctts.entries;
  var cttsArr = [];
  var keyframeMap = {};
  if (!memoryOpt) {
    if (cttsEntries) {
      cttsEntries.forEach(function(_ref) {
        var count = _ref.count, offset = _ref.offset;
        for (var i2 = 0; i2 < count; i2++) {
          cttsArr.push(offset);
        }
      });
    }
    if (stssEntries) {
      stssEntries.forEach(function(x) {
        keyframeMap[x - 1] = true;
      });
    }
  }
  var frame;
  var duration;
  var pos = 0;
  var chunkIndex = 0;
  var chunkRunIndex = 0;
  var offsetInChunk = 0;
  var lastSampleInChunk = stscEntries.length > 0 ? stscEntries[0].samplesPerChunk : 0;
  var lastChunkInRun = stscEntries.length > 1 && stscEntries[1] ? stscEntries[1].firstChunk - 1 : Infinity;
  var dts = 0;
  var gopId = -1;
  var editListApplied = false;
  var beforeCttsInfo = {};
  if ((cttsEntries === null || cttsEntries === void 0 ? void 0 : cttsEntries.length) > 0 && editListOffset > 0) {
    dts -= editListOffset;
    editListApplied = true;
  }
  track.editListApplied = editListApplied;
  var curSyncSampleNum;
  if (memoryOpt) {
    curSyncSampleNum = stssEntries === null || stssEntries === void 0 ? void 0 : stssEntries.shift();
  }
  stts.entries.forEach(function(_ref2) {
    var count = _ref2.count, delta = _ref2.delta;
    duration = delta;
    for (var i2 = 0; i2 < count; i2++) {
      frame = {
        dts,
        duration,
        size: stszEntrySizes[pos] || stsz.sampleSize,
        offset: stcoEntries[chunkIndex] + offsetInChunk,
        index: pos
      };
      if (cttsEntries) {
        if (memoryOpt) {
          getCTTSOffset(cttsEntries, pos, beforeCttsInfo);
          frame.pts = dts + ((beforeCttsInfo === null || beforeCttsInfo === void 0 ? void 0 : beforeCttsInfo.offset) || 0);
        } else {
          if (cttsArr && pos < cttsArr.length) {
            frame.pts = dts + cttsArr[pos];
          }
        }
      }
      if (editListOffset === 0 && pos === 0) {
        frame.pts = 0;
      }
      if (frame.pts === void 0) {
        frame.pts = frame.dts;
      }
      if (stssEntries) {
        if (memoryOpt) {
          if (pos + 1 === curSyncSampleNum) {
            frame.keyframe = true;
            curSyncSampleNum = stssEntries.shift();
          }
        } else {
          frame.keyframe = keyframeMap[pos];
        }
        if (frame.keyframe) {
          gopId++;
          if (!memoryOpt) {
            gop.push([frame]);
            gopDuration.push(frame.duration);
          } else {
            var gopItem = new GopItem();
            gopItem.appendFrame(frame);
            gop.push(gopItem);
          }
        } else {
          if (!memoryOpt) {
            gop[gop.length - 1].push(frame);
            gopDuration[gop.length - 1] += frame.duration;
          } else {
            gop[gop.length - 1].appendFrame(frame);
          }
        }
        frame.gopId = gopId;
        if (memoryOpt) {
          gop[gop.length - 1].calMinMaxPts(frame);
        }
      }
      if (!memoryOpt) {
        if (frame.keyframe) {
          gopMinPtsArr[gopMinPtsArr.length] = frame.pts;
        } else {
          if (frame.pts < gopMinPtsArr[gop.length - 1]) {
            gopMinPtsArr[gop.length - 1] = frame.pts;
          }
        }
        if (frame.keyframe) {
          gopMaxPtsFrameIdxArr[gopMaxPtsFrameIdxArr.length] = frame.index;
        } else if (gop.length > 0 && gopMaxPtsFrameIdxArr[gop.length - 1] !== void 0) {
          var _frames$gopMaxPtsFram;
          var curMaxPts = (_frames$gopMaxPtsFram = frames[gopMaxPtsFrameIdxArr[gop.length - 1]]) === null || _frames$gopMaxPtsFram === void 0 ? void 0 : _frames$gopMaxPtsFram.pts;
          if (curMaxPts !== void 0 && frame.pts > curMaxPts) {
            gopMaxPtsFrameIdxArr[gop.length - 1] = frame.index;
          }
        }
      }
      frames[frames.length] = frame;
      dts += delta;
      pos++;
      if (pos < lastSampleInChunk) {
        offsetInChunk += frame.size;
      } else {
        chunkIndex++;
        offsetInChunk = 0;
        if (chunkIndex >= lastChunkInRun) {
          chunkRunIndex++;
          lastChunkInRun = stscEntries[chunkRunIndex + 1] ? stscEntries[chunkRunIndex + 1].firstChunk - 1 : Infinity;
        }
        lastSampleInChunk += stscEntries[chunkRunIndex].samplesPerChunk;
      }
    }
  });
  var l = frames.length;
  if (!l || stss && !frames[0].keyframe) {
    return [];
  }
  var segments = [];
  var segFrames = [];
  var time = 0;
  var adjust = 0;
  var segMinPts = 0;
  var segMaxPts = 0;
  var segLastFrames;
  var segMaxPtsFrame;
  var pushSegment = function pushSegment2(duration2, startGopIdx, endGopIdx) {
    segLastFrames = segFrames[segFrames.length - 1];
    if (memoryOpt) {
      segMinPts = (gop === null || gop === void 0 ? void 0 : gop.length) > 0 ? gop[startGopIdx].minPts : segFrames[0].pts;
      segMaxPts = (gop === null || gop === void 0 ? void 0 : gop.length) > 0 ? gop[endGopIdx].maxPts : segLastFrames.pts + segLastFrames.duration;
    } else {
      segMinPts = gopMinPtsArr[startGopIdx];
      segMaxPtsFrame = frames[gopMaxPtsFrameIdxArr[endGopIdx]];
      segMaxPts = segMaxPtsFrame.pts + segMaxPtsFrame.duration;
    }
    if (segments.length === 0) {
      var diff = segMaxPts - segMinPts;
      duration2 = diff / timescale;
    }
    segments.push({
      index: segments.length,
      startTime: segMinPts / timescale,
      endTime: segMaxPts / timescale,
      duration: duration2,
      range: [segFrames[0].offset, segLastFrames.offset + segLastFrames.size - 1],
      frames: segFrames
    });
    if (audioGroupingStrategy !== 1) {
      time = 0;
    }
    segFrames = [];
  };
  var segGopStartIdx = 0;
  if (stss) {
    var _duration = segDuration * timescale;
    for (var i = 0, _l = gop.length; i < _l; i++) {
      if (memoryOpt) {
        var _segFrames;
        time += gop[i].dur;
        (_segFrames = segFrames).push.apply(_segFrames, _toConsumableArray(gop[i].frames));
      } else {
        var _segFrames2;
        time += gopDuration[i];
        (_segFrames2 = segFrames).push.apply(_segFrames2, _toConsumableArray(gop[i]));
      }
      if (i + 1 < _l) {
        if (i === 0 || time > _duration) {
          pushSegment(time / timescale, segGopStartIdx, i);
          time = 0;
          segGopStartIdx = i + 1;
        }
      } else {
        pushSegment(time / timescale, segGopStartIdx, i);
        time = 0;
        segGopStartIdx = i + 1;
      }
    }
  } else {
    if (!memoryOpt) {
      gopMinPtsArr = [];
      gopMaxPtsFrameIdxArr = [];
    }
    var _duration2 = segmentDurations[0] || segDuration;
    if (audioGroupingStrategy === 1) {
      for (var _i2 = 0, nextEndTime; _i2 < l; _i2++) {
        var curFrame = frames[_i2];
        var nextFrame = frames[_i2 + 1];
        var isFinalFrame = _i2 === l - 1;
        segFrames.push(curFrame);
        time += curFrame.duration;
        var curEndTime = nextEndTime || time / timescale;
        nextEndTime = (nextFrame ? time + nextFrame.duration : 0) / timescale;
        if (isFinalFrame || (videoSegments[segments.length] ? nextEndTime > videoSegments[segments.length].endTime : nextEndTime - segFrames[0].pts / timescale >= _duration2)) {
          if (!memoryOpt) {
            gopMinPtsArr.push(segFrames[0].pts);
            gopMaxPtsFrameIdxArr.push(segFrames[segFrames.length - 1].index);
          }
          pushSegment(curEndTime, segments.length, segments.length);
          _duration2 = segmentDurations[segments.length] || segDuration;
        }
      }
    } else {
      for (var _i3 = 0, _nextEndTime; _i3 < l; _i3++) {
        var _curFrame = frames[_i3];
        var _nextFrame = frames[_i3 + 1];
        var _isFinalFrame = _i3 === l - 1;
        segFrames.push(_curFrame);
        time += _curFrame.duration;
        var _curEndTime = _nextEndTime || time / timescale;
        _nextEndTime = (_nextFrame ? time + _nextFrame.duration : 0) / timescale;
        if (_isFinalFrame || _nextEndTime + adjust >= _duration2) {
          if (audioGroupingStrategy === 2) {
            adjust += time / timescale - _duration2;
          } else {
            adjust += _nextEndTime - _duration2;
          }
          if (!memoryOpt) {
            gopMinPtsArr.push(segFrames[0].pts);
            gopMaxPtsFrameIdxArr.push(segFrames[segFrames.length - 1].index);
          }
          pushSegment(_curEndTime, segments.length, segments.length);
          _duration2 = segmentDurations[segments.length] || segDuration;
        }
      }
    }
  }
  return segments;
}
function getCTTSOffset(cttsEntries, frameIndex, beforeCttsInfo) {
  beforeCttsInfo.offset = 0;
  var beforeFrameNum = (beforeCttsInfo === null || beforeCttsInfo === void 0 ? void 0 : beforeCttsInfo.beforeFrameNum) || 0;
  var currentCttsIdx = (beforeCttsInfo === null || beforeCttsInfo === void 0 ? void 0 : beforeCttsInfo.usedCttsIdx) || 0;
  if (!cttsEntries || (cttsEntries === null || cttsEntries === void 0 ? void 0 : cttsEntries.length) <= 0 || (beforeCttsInfo === null || beforeCttsInfo === void 0 ? void 0 : beforeCttsInfo.usedCttsIdx) >= cttsEntries.length) {
    beforeCttsInfo.offset = 0;
    beforeCttsInfo.usedCttsIdx = currentCttsIdx;
    beforeCttsInfo.beforeFrameNum = beforeFrameNum;
  } else {
    var curerentCTTS = cttsEntries[currentCttsIdx];
    var count = (curerentCTTS === null || curerentCTTS === void 0 ? void 0 : curerentCTTS.count) || 1;
    if (frameIndex < beforeFrameNum + count) {
      beforeCttsInfo.offset = (curerentCTTS === null || curerentCTTS === void 0 ? void 0 : curerentCTTS.offset) || 0;
    } else {
      currentCttsIdx++;
      var newCTTS = cttsEntries[currentCttsIdx];
      if (!newCTTS) {
        beforeCttsInfo.offset = 0;
        beforeCttsInfo.beforeFrameNum = beforeFrameNum + 1;
      } else {
        beforeCttsInfo.offset = newCTTS.offset || 0;
        beforeCttsInfo.beforeFrameNum = beforeFrameNum + curerentCTTS.count;
      }
      beforeCttsInfo.usedCttsIdx = currentCttsIdx;
    }
  }
}
function moovToMeta(moov, isFragmentMP4) {
  var videoCodec = "";
  var audioCodec = "";
  var width = 0;
  var height = 0;
  var audioChannelCount = 0;
  var audioSampleRate = 0;
  var duration = 0;
  var videoTimescale = 0;
  var audioTimescale = 0;
  if (moov.mvhd) {
    duration = moov.mvhd.duration / moov.mvhd.timescale;
  }
  var tracks = moov.trak;
  if (tracks) {
    var videoTrack = tracks.find(function(t) {
      var _t$mdia5;
      return ((_t$mdia5 = t.mdia) === null || _t$mdia5 === void 0 || (_t$mdia5 = _t$mdia5.hdlr) === null || _t$mdia5 === void 0 ? void 0 : _t$mdia5.handlerType) === "vide";
    });
    var audioTrack = tracks.find(function(t) {
      var _t$mdia6;
      return ((_t$mdia6 = t.mdia) === null || _t$mdia6 === void 0 || (_t$mdia6 = _t$mdia6.hdlr) === null || _t$mdia6 === void 0 ? void 0 : _t$mdia6.handlerType) === "soun";
    });
    var e1 = null;
    var defaultKID;
    if (videoTrack) {
      var _videoTrack$mdia2;
      e1 = (_videoTrack$mdia2 = videoTrack.mdia) === null || _videoTrack$mdia2 === void 0 || (_videoTrack$mdia2 = _videoTrack$mdia2.minf) === null || _videoTrack$mdia2 === void 0 || (_videoTrack$mdia2 = _videoTrack$mdia2.stbl) === null || _videoTrack$mdia2 === void 0 ? void 0 : _videoTrack$mdia2.stsd.entries[0];
      if (e1) {
        var _videoTrack$mdia3, _ref3;
        width = e1.width;
        height = e1.height;
        videoTimescale = (_videoTrack$mdia3 = videoTrack.mdia) === null || _videoTrack$mdia3 === void 0 || (_videoTrack$mdia3 = _videoTrack$mdia3.mdhd) === null || _videoTrack$mdia3 === void 0 ? void 0 : _videoTrack$mdia3.timescale;
        videoCodec = (_ref3 = e1.avcC || e1.hvcC || e1.av1C || e1.vvcC) === null || _ref3 === void 0 ? void 0 : _ref3.codec;
        if (e1.type === "encv") {
          var _e1$sinf;
          defaultKID = (_e1$sinf = e1.sinf) === null || _e1$sinf === void 0 || (_e1$sinf = _e1$sinf.schi) === null || _e1$sinf === void 0 ? void 0 : _e1$sinf.tenc.default_KID;
        }
      }
    }
    if (audioTrack) {
      var _audioTrack$mdia2;
      e1 = (_audioTrack$mdia2 = audioTrack.mdia) === null || _audioTrack$mdia2 === void 0 || (_audioTrack$mdia2 = _audioTrack$mdia2.minf) === null || _audioTrack$mdia2 === void 0 || (_audioTrack$mdia2 = _audioTrack$mdia2.stbl) === null || _audioTrack$mdia2 === void 0 ? void 0 : _audioTrack$mdia2.stsd.entries[0];
      if (e1) {
        var _e1$esds, _audioTrack$mdia3;
        audioChannelCount = e1.channelCount;
        audioSampleRate = e1.sampleRate;
        audioCodec = (_e1$esds = e1.esds) === null || _e1$esds === void 0 ? void 0 : _e1$esds.codec;
        audioTimescale = (_audioTrack$mdia3 = audioTrack.mdia) === null || _audioTrack$mdia3 === void 0 || (_audioTrack$mdia3 = _audioTrack$mdia3.mdhd) === null || _audioTrack$mdia3 === void 0 ? void 0 : _audioTrack$mdia3.timescale;
        if (e1.type === "enca") {
          var _e1$sinf2;
          defaultKID = defaultKID || ((_e1$sinf2 = e1.sinf) === null || _e1$sinf2 === void 0 || (_e1$sinf2 = _e1$sinf2.schi) === null || _e1$sinf2 === void 0 ? void 0 : _e1$sinf2.tenc.default_KID);
        }
      }
    }
    return {
      kid: defaultKID ? defaultKID.join("") : null,
      videoCodec,
      audioCodec,
      width,
      height,
      videoTimescale,
      audioChannelCount,
      audioSampleRate,
      duration,
      audioTimescale,
      moov,
      isFragmentMP4
    };
  }
}
function isNumber(n) {
  return typeof n === "number" && !Number.isNaN(n);
}
function isSegmentsOk(segments) {
  if (!segments) {
    return false;
  }
  var audioSegments = segments.audioSegments, videoSegments = segments.videoSegments;
  var v = !videoSegments || videoSegments.length === 0;
  var a = !audioSegments || audioSegments.length === 0;
  if (v && a) {
    return false;
  }
  return true;
}


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-mp4-loader@3.0.28/node_modules/@byted/ttplayer-xg-mp4-loader/es/loader.js








var loader_excluded = ["vid", "cache"];
var MP4Loader = /* @__PURE__ */ function(_EventEmitter) {
  function MP4Loader2(config) {
    var _this;
    _virtual_rollupPluginBabelHelpers_classCallCheck(this, MP4Loader2);
    _this = _virtual_rollupPluginBabelHelpers_callSuper(this, MP4Loader2);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "vid", "");
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "url", "");
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "meta", {});
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "downloadInfo", []);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "videoSegments", []);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "audioSegments", []);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "cache", null);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "_currentSegmentIndex", -1);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "_currentLoadingSegmentIndex", -1);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "buffer", void 0);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "bufferDataLen", 0);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "_error", void 0);
    _virtual_rollupPluginBabelHelpers_defineProperty(_this, "_transformError", function(error) {
      return error;
    });
    _this._config = config_getConfig(config);
    var _this$_config = _this._config, vid = _this$_config.vid, cache = _this$_config.cache, rest = _rollupPluginBabelHelpers_objectWithoutProperties(_this$_config, loader_excluded);
    _this.cache = cache || new Cache();
    _this.vid = vid || rest.url;
    _this.url = rest.url;
    rest.transformError = _this._transformError;
    _this.logger = new Logger("MP4Loader_" + _this.vid);
    !!config.openLog && Logger.enable();
    rest.logger = _this.logger;
    _this._loader = new NetLoader(rest);
    _this._loader.on(EVENT.REAL_TIME_SPEED, function(data) {
      _this.emit(EVENT.REAL_TIME_SPEED, data);
    });
    return _this;
  }
  _virtual_rollupPluginBabelHelpers_inherits(MP4Loader2, _EventEmitter);
  return _virtual_rollupPluginBabelHelpers_createClass(MP4Loader2, [{
    key: "isMetaLoaded",
    get: function get() {
      return this.videoSegments.length || this.audioSegments.length;
    }
  }, {
    key: "setCurrentSegment",
    value: function setCurrentSegment(segIndex) {
      if (isNumber(segIndex)) {
        this._currentSegmentIndex = segIndex;
      }
    }
  }, {
    key: "isLastSegment",
    value: function isLastSegment(segIndex) {
      if (isNumber(segIndex)) {
        var _this$videoSegments, _this$audioSegments;
        var lastIndex = ((_this$videoSegments = this.videoSegments[this.videoSegments.length - 1]) === null || _this$videoSegments === void 0 ? void 0 : _this$videoSegments.index) || ((_this$audioSegments = this.audioSegments[this.audioSegments.length - 1]) === null || _this$audioSegments === void 0 ? void 0 : _this$audioSegments.index) || 0;
        return segIndex >= lastIndex;
      }
      return false;
    }
  }, {
    key: "isSegmentLoading",
    value: function isSegmentLoading(segIndex) {
      return segIndex === this._currentLoadingSegmentIndex;
    }
  }, {
    key: "changeUrl",
    value: function() {
      var _changeUrl = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee(url) {
        var vid, moovEnd, notCancelLoader, _args = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee$(_context) {
          while (1)
            switch (_context.prev = _context.next) {
              case 0:
                vid = _args.length > 1 && _args[1] !== void 0 ? _args[1] : url;
                moovEnd = _args.length > 2 ? _args[2] : void 0;
                notCancelLoader = _args.length > 3 ? _args[3] : void 0;
                _context.next = 5;
                return this.reset(notCancelLoader);
              case 5:
                if (url)
                  this.url = url;
                if (vid)
                  this.vid = vid;
                if (moovEnd)
                  this._config.moovEnd = moovEnd;
              case 8:
              case "end":
                return _context.stop();
            }
        }, _callee, this);
      }));
      function changeUrl(_x) {
        return _changeUrl.apply(this, arguments);
      }
      return changeUrl;
    }()
  }, {
    key: "getOrLoadMeta",
    value: function() {
      var _getOrLoadMeta = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee2(cache) {
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1)
            switch (_context2.prev = _context2.next) {
              case 0:
                if (this.isMetaLoaded) {
                  _context2.next = 3;
                  break;
                }
                _context2.next = 3;
                return this.loadMeta(cache);
              case 3:
                return _context2.abrupt("return", this.meta);
              case 4:
              case "end":
                return _context2.stop();
            }
        }, _callee2, this);
      }));
      function getOrLoadMeta(_x2) {
        return _getOrLoadMeta.apply(this, arguments);
      }
      return getOrLoadMeta;
    }()
  }, {
    key: "newBufferArray",
    value: function newBufferArray(size, isExp) {
      var _this$buffer;
      if (!this.buffer) {
        this.buffer = newUint8Array(size);
        this.bufferDataLen = 0;
      } else if (isExp || ((_this$buffer = this.buffer) === null || _this$buffer === void 0 ? void 0 : _this$buffer.byteLength) < size) {
        var _this$buffer2;
        var data = this.buffer.subarray(0, this.bufferDataLen);
        var temp = newUint8Array((((_this$buffer2 = this.buffer) === null || _this$buffer2 === void 0 ? void 0 : _this$buffer2.byteLength) || 0) + size);
        temp.set(data, 0);
        delete this.buffer;
        this.buffer = temp;
      }
    }
  }, {
    key: "loadMetaProcess",
    value: function() {
      var _loadMetaProcess = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee5(cache, _ref, onProgress) {
        var _this$_config2, _this2 = this;
        var _ref2, moovStart, moovEnd, config, OnProgressHandle, _args5 = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1)
            switch (_context5.prev = _context5.next) {
              case 0:
                _ref2 = _slicedToArray(_ref, 2), moovStart = _ref2[0], moovEnd = _ref2[1];
                config = _args5.length > 3 && _args5[3] !== void 0 ? _args5[3] : {};
                this._error = false;
                this.logger.debug("[loadMetaProcess start], range,", [moovStart, moovEnd]);
                if ((_this$_config2 = this._config) !== null && _this$_config2 !== void 0 && _this$_config2.memoryOpt) {
                  if (!this.buffer || config !== null && config !== void 0 && config.isExp) {
                    try {
                      this.newBufferArray(moovEnd - moovStart + 1, config === null || config === void 0 ? void 0 : config.isExp);
                    } catch (e) {
                      onProgress(null, true, {}, new MediaError(e === null || e === void 0 ? void 0 : e.message), {});
                    }
                  }
                }
                OnProgressHandle = /* @__PURE__ */ function() {
                  var _ref3 = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee4(data, state, options, response) {
                    var parseData, _this2$_config, moov, mdat, _moovStart, res, _this2$_config2, parsedMoov, segments, getCompletedBox, isFragmentMP4, sidx, parsedSidx, _segments, videoSegments, audioSegments;
                    return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee4$(_context4) {
                      while (1)
                        switch (_context4.prev = _context4.next) {
                          case 0:
                            if (_this2.meta && options !== null && options !== void 0 && options.range && options.range.length > 0 && options.range[1] >= moovEnd) {
                              state = true;
                              _this2.logger.debug("[loadMetaProcess],data done,setstate true,[", moovStart, moovEnd, "]");
                            }
                            if (state && options !== null && options !== void 0 && options.range && options.range.length > 0 && options.range[1] < moovEnd) {
                              state = false;
                              _this2.logger.debug("[loadMetaProcess],data not done,setstate false,[", moovStart, moovEnd, "]");
                            }
                            _this2.logger.debug("[loadMetaProcess],task,[", moovStart, moovEnd, "], range,", options.range, ",dataLen,", data ? data.byteLength : void 0, ", state,", state, ",err,", _this2._error);
                            !_this2._error && data && data.byteLength > 0 && onProgress(data, state, options, null, response);
                            if (!(_this2.meta.moov || _this2._error)) {
                              _context4.next = 6;
                              break;
                            }
                            return _context4.abrupt("return");
                          case 6:
                            if (!(data && data.byteLength > 0)) {
                              _context4.next = 59;
                              break;
                            }
                            _context4.prev = 7;
                            if ((_this2$_config = _this2._config) !== null && _this2$_config !== void 0 && _this2$_config.memoryOpt) {
                              _this2.buffer.set(data, _this2.bufferDataLen);
                              _this2.bufferDataLen += (data === null || data === void 0 ? void 0 : data.byteLength) || 0;
                              parseData = _this2.buffer.subarray(0, _this2.bufferDataLen);
                            } else {
                              _this2.buffer = concatUint8Array(_this2.buffer, data);
                              parseData = _this2.buffer;
                            }
                            _context4.next = 15;
                            break;
                          case 11:
                            _context4.prev = 11;
                            _context4.t0 = _context4["catch"](7);
                            onProgress(null, state, options, new MediaError(_context4.t0 === null || _context4.t0 === void 0 ? void 0 : _context4.t0.message), response);
                            return _context4.abrupt("return");
                          case 15:
                            moov = MP4Parser.findBox(parseData, ["moov"])[0];
                            if (moov) {
                              _context4.next = 30;
                              break;
                            }
                            mdat = MP4Parser.findBox(parseData, ["mdat"])[0];
                            if (!state) {
                              _context4.next = 30;
                              break;
                            }
                            if (mdat) {
                              _context4.next = 25;
                              break;
                            }
                            _this2._error = true;
                            onProgress(null, state, options, new MediaError("cannot find moov or mdat box"), response);
                            return _context4.abrupt("return");
                          case 25:
                            _moovStart = mdat.start + mdat.size;
                            _context4.next = 28;
                            return _this2.loadData([_moovStart, ""], cache, config);
                          case 28:
                            res = _context4.sent;
                            if (res) {
                              moov = MP4Parser.findBox(res.data, ["moov"])[0];
                            }
                          case 30:
                            if (!(moov && state && moov.size > moov.data.length)) {
                              _context4.next = 34;
                              break;
                            }
                            _this2.logger.debug("[loadMetaProcess],moov not all, range,", options.range[1], ",dataLen,", _this2.bufferDataLen, ", state,", state);
                            _context4.next = 34;
                            return _this2.loadMetaProcess(cache, [options.range[1], moov.start + moov.size - 1], onProgress, {
                              isExp: true
                            });
                          case 34:
                            if (!(moov && moov.size <= moov.data.length && !_this2.meta.moov)) {
                              _context4.next = 59;
                              break;
                            }
                            parsedMoov = MP4Parser.moov(moov);
                            if (parsedMoov) {
                              _context4.next = 40;
                              break;
                            }
                            _this2._error = true;
                            onProgress(null, state, options, new MediaError("cannot parse moov box"), response);
                            return _context4.abrupt("return");
                          case 40:
                            segments = moovToSegments(parsedMoov, _this2._config);
                            getCompletedBox = /* @__PURE__ */ function() {
                              var _ref4 = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee3(name) {
                                var box, _res;
                                return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee3$(_context3) {
                                  while (1)
                                    switch (_context3.prev = _context3.next) {
                                      case 0:
                                        box = MP4Parser.findBox(_this2.buffer, [name])[0];
                                        if (!box) {
                                          _context3.next = 11;
                                          break;
                                        }
                                        if (!(box.size > box.data.length)) {
                                          _context3.next = 10;
                                          break;
                                        }
                                        _context3.next = 5;
                                        return _this2.loadData([box.start, box.start + box.size - 1], cache, config);
                                      case 5:
                                        _res = _context3.sent;
                                        if (!_res) {
                                          _context3.next = 8;
                                          break;
                                        }
                                        return _context3.abrupt("return", MP4Parser.findBox(_res.data, [name])[0]);
                                      case 8:
                                        _context3.next = 11;
                                        break;
                                      case 10:
                                        return _context3.abrupt("return", box);
                                      case 11:
                                      case "end":
                                        return _context3.stop();
                                    }
                                }, _callee3);
                              }));
                              return function getCompletedBox2(_x0) {
                                return _ref4.apply(this, arguments);
                              };
                            }();
                            isFragmentMP4 = false;
                            if (segments && segments.videoSegments.length && segments.audioSegments.length) {
                              _context4.next = 48;
                              break;
                            }
                            _context4.next = 46;
                            return getCompletedBox("sidx");
                          case 46:
                            sidx = _context4.sent;
                            if (sidx) {
                              parsedSidx = MP4Parser.sidx(sidx);
                              if (parsedSidx) {
                                sidxToSegments(parsedMoov, parsedSidx), _readOnlyError("segments");
                                isFragmentMP4 = true;
                              }
                            }
                          case 48:
                            if (isSegmentsOk(segments)) {
                              _context4.next = 52;
                              break;
                            }
                            _this2._error = true;
                            onProgress(null, state, options, new MediaError("cannot parse segments"), response);
                            return _context4.abrupt("return");
                          case 52:
                            _this2.meta = moovToMeta(parsedMoov, isFragmentMP4);
                            _segments = segments, videoSegments = _segments.videoSegments, audioSegments = _segments.audioSegments;
                            _this2.videoSegments = videoSegments;
                            _this2.audioSegments = audioSegments;
                            if ((_this2$_config2 = _this2._config) !== null && _this2$_config2 !== void 0 && _this2$_config2.memoryOpt) {
                              delete _this2.buffer;
                              _this2.bufferDataLen = 0;
                            }
                            _this2.logger.debug("[loadMetaProcess] moov ok");
                            onProgress(void 0, state, {
                              meta: {
                                meta: _this2.meta,
                                videoSegments,
                                audioSegments
                              }
                            }, null, response);
                          case 59:
                          case "end":
                            return _context4.stop();
                        }
                    }, _callee4, null, [[7, 11]]);
                  }));
                  return function OnProgressHandle2(_x6, _x7, _x8, _x9) {
                    return _ref3.apply(this, arguments);
                  };
                }();
                _context5.next = 8;
                return this.loadData([moovStart, moovEnd || this._config.moovEnd], cache, _rollupPluginBabelHelpers_objectSpread2({
                  onProgress: OnProgressHandle
                }, config));
              case 8:
              case "end":
                return _context5.stop();
            }
        }, _callee5, this);
      }));
      function loadMetaProcess(_x3, _x4, _x5) {
        return _loadMetaProcess.apply(this, arguments);
      }
      return loadMetaProcess;
    }()
  }, {
    key: "loadMeta",
    value: function() {
      var _loadMeta = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee6(cache, moovEnd) {
        var config, responses, res, moov, mdat, moovStart, parsedMoov, segments, parsedSidx, moof, sidx, parsedMoof, _segments2, videoSegments, audioSegments, _args6 = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee6$(_context6) {
          while (1)
            switch (_context6.prev = _context6.next) {
              case 0:
                config = _args6.length > 2 && _args6[2] !== void 0 ? _args6[2] : {};
                responses = [];
                this.logger.debug("[loadMeta start]");
                _context6.next = 5;
                return this.loadData([0, moovEnd || this._config.moovEnd], cache, config);
              case 5:
                res = _context6.sent;
                if (res) {
                  _context6.next = 8;
                  break;
                }
                return _context6.abrupt("return");
              case 8:
                responses.push(res);
                moov = MP4Parser.findBox(res.data, ["moov"])[0];
                if (moov) {
                  _context6.next = 24;
                  break;
                }
                mdat = MP4Parser.findBox(res.data, ["mdat"])[0];
                if (mdat) {
                  _context6.next = 14;
                  break;
                }
                throw new MediaError("cannot find moov or mdat box", res.data);
              case 14:
                moovStart = mdat.start + mdat.size;
                _context6.next = 17;
                return this.loadData([moovStart], cache, config);
              case 17:
                res = _context6.sent;
                if (res) {
                  _context6.next = 20;
                  break;
                }
                return _context6.abrupt("return");
              case 20:
                responses.push(res);
                moov = MP4Parser.findBox(res.data, ["moov"], moovStart)[0];
                if (moov) {
                  _context6.next = 24;
                  break;
                }
                throw new MediaError("cannot find moov box", res.data);
              case 24:
                if (!(moov.size > moov.data.length)) {
                  _context6.next = 32;
                  break;
                }
                _context6.next = 27;
                return this.loadData([res.data.length, moov.start + moov.size - 1], cache, config);
              case 27:
                res = _context6.sent;
                if (res) {
                  _context6.next = 30;
                  break;
                }
                return _context6.abrupt("return");
              case 30:
                responses.push(res);
                moov.data = concatUint8Array(moov.data, res.data);
              case 32:
                parsedMoov = MP4Parser.moov(moov);
                if (parsedMoov) {
                  _context6.next = 35;
                  break;
                }
                throw new MediaError("cannot parse moov box", moov.data);
              case 35:
                segments = moovToSegments(parsedMoov, this._config);
                if (isSegmentsOk(segments)) {
                  _context6.next = 38;
                  break;
                }
                throw new MediaError("cannot parse segments", moov.data);
              case 38:
                if (!(segments.videoSegments.length && segments.audioSegments.length)) {
                  moof = MP4Parser.findBox(this.buffer, ["moof"])[0];
                  sidx = MP4Parser.findBox(this.buffer, ["sidx"])[0];
                  if (moof && moof.size <= moof.data.length && sidx) {
                    parsedMoof = MP4Parser.moof(moof);
                    parsedSidx = MP4Parser.sidx(sidx);
                    if (parsedMoof && parsedSidx) {
                      sidxToSegments(parsedMoov, parsedSidx), _readOnlyError("segments");
                    }
                  }
                }
                this.meta = moovToMeta(parsedMoov, parsedSidx);
                _segments2 = segments, videoSegments = _segments2.videoSegments, audioSegments = _segments2.audioSegments;
                this.videoSegments = videoSegments;
                this.audioSegments = audioSegments;
                delete this.buffer;
                this.bufferDataLen = 0;
                this.logger.debug("[load moov end!!!!!]");
                return _context6.abrupt("return", {
                  meta: this.meta,
                  videoSegments,
                  audioSegments,
                  responses
                });
              case 47:
              case "end":
                return _context6.stop();
            }
        }, _callee6, this);
      }));
      function loadMeta(_x1, _x10) {
        return _loadMeta.apply(this, arguments);
      }
      return loadMeta;
    }()
  }, {
    key: "loadCacheMeta",
    value: function loadCacheMeta(meta, segmentIndex) {
      var moov = meta.moov;
      var segments = moovToSegments(moov, this._config);
      var videoSegments = segments.videoSegments, audioSegments = segments.audioSegments;
      this.videoSegments = videoSegments;
      this.audioSegments = audioSegments;
      this._currentSegmentIndex = segmentIndex;
      this.meta = meta;
    }
  }, {
    key: "getSegmentByTime",
    value: function getSegmentByTime(time) {
      var video;
      var audio;
      if (!this.videoSegments.length) {
        audio = this.audioSegments.find(function(x) {
          return x.startTime <= time && x.endTime > time;
        });
      } else {
        video = this.videoSegments.find(function(x) {
          return x.startTime <= time && x.endTime > time;
        });
        if (video) {
          audio = this.audioSegments[video.index];
        }
      }
      return {
        video,
        audio
      };
    }
  }, {
    key: "loadSegmentByTime",
    value: function() {
      var _loadSegmentByTime = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee7(time, cache) {
        var changeCurrent, config, _this$getSegmentByTim, video, audio, _args7 = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee7$(_context7) {
          while (1)
            switch (_context7.prev = _context7.next) {
              case 0:
                changeCurrent = _args7.length > 2 && _args7[2] !== void 0 ? _args7[2] : true;
                config = _args7.length > 3 && _args7[3] !== void 0 ? _args7[3] : {};
                if (this.isMetaLoaded) {
                  _context7.next = 5;
                  break;
                }
                _context7.next = 5;
                return this.loadMeta(cache);
              case 5:
                _this$getSegmentByTim = this.getSegmentByTime(time), video = _this$getSegmentByTim.video, audio = _this$getSegmentByTim.audio;
                return _context7.abrupt("return", this._loadSegment(video, audio, cache, changeCurrent, config));
              case 7:
              case "end":
                return _context7.stop();
            }
        }, _callee7, this);
      }));
      function loadSegmentByTime(_x11, _x12) {
        return _loadSegmentByTime.apply(this, arguments);
      }
      return loadSegmentByTime;
    }()
  }, {
    key: "loadNextSegment",
    value: function() {
      var _loadNextSegment = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee8(cache) {
        var changeCurrent, config, video, audio, _args8 = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee8$(_context8) {
          while (1)
            switch (_context8.prev = _context8.next) {
              case 0:
                changeCurrent = _args8.length > 1 && _args8[1] !== void 0 ? _args8[1] : true;
                config = _args8.length > 2 && _args8[2] !== void 0 ? _args8[2] : {};
                if (this.isMetaLoaded) {
                  _context8.next = 5;
                  break;
                }
                _context8.next = 5;
                return this.loadMeta();
              case 5:
                video = this.videoSegments[this._currentSegmentIndex + 1];
                audio = this.audioSegments[this._currentSegmentIndex + 1];
                return _context8.abrupt("return", this._loadSegment(video, audio, cache, changeCurrent, config));
              case 8:
              case "end":
                return _context8.stop();
            }
        }, _callee8, this);
      }));
      function loadNextSegment(_x13) {
        return _loadNextSegment.apply(this, arguments);
      }
      return loadNextSegment;
    }()
  }, {
    key: "preload",
    value: function() {
      var _preload = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee0(time) {
        var _this3 = this;
        var _this$getSegmentByTim2, video, audio, index, videos, audios, _load;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee0$(_context0) {
          while (1)
            switch (_context0.prev = _context0.next) {
              case 0:
                if (this.isMetaLoaded) {
                  _context0.next = 3;
                  break;
                }
                _context0.next = 3;
                return this.loadMeta(true);
              case 3:
                if (!(!time || time < 0)) {
                  _context0.next = 5;
                  break;
                }
                return _context0.abrupt("return");
              case 5:
                _this$getSegmentByTim2 = this.getSegmentByTime(time), video = _this$getSegmentByTim2.video, audio = _this$getSegmentByTim2.audio;
                index = Math.max((video === null || video === void 0 ? void 0 : video.index) || 0, (audio === null || audio === void 0 ? void 0 : audio.index) || 0);
                if (index) {
                  _context0.next = 9;
                  break;
                }
                return _context0.abrupt("return");
              case 9:
                videos = this.videoSegments.slice(0, index);
                audios = this.audioSegments.slice(0, index);
                _load = /* @__PURE__ */ function() {
                  var _ref5 = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee9(i) {
                    return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee9$(_context9) {
                      while (1)
                        switch (_context9.prev = _context9.next) {
                          case 0:
                            if (!(i > index)) {
                              _context9.next = 2;
                              break;
                            }
                            return _context9.abrupt("return");
                          case 2:
                            _context9.next = 4;
                            return _this3._loadSegment(videos[i], audios[i], true, false);
                          case 4:
                            _context9.next = 6;
                            return _load(i + 1);
                          case 6:
                          case "end":
                            return _context9.stop();
                        }
                    }, _callee9);
                  }));
                  return function load(_x15) {
                    return _ref5.apply(this, arguments);
                  };
                }();
                _context0.next = 14;
                return _load(0);
              case 14:
              case "end":
                return _context0.stop();
            }
        }, _callee0, this);
      }));
      function preload(_x14) {
        return _preload.apply(this, arguments);
      }
      return preload;
    }()
  }, {
    key: "cancel",
    value: function cancel() {
      return this._loader.cancel();
    }
  }, {
    key: "reset",
    value: function() {
      var _reset = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee1() {
        var _this$_config3;
        var notCancelLoader, _args1 = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee1$(_context1) {
          while (1)
            switch (_context1.prev = _context1.next) {
              case 0:
                notCancelLoader = _args1.length > 0 && _args1[0] !== void 0 ? _args1[0] : false;
                if (notCancelLoader) {
                  _context1.next = 5;
                  break;
                }
                this.logger.debug("[MP4loader reset func call loader.cancel]");
                _context1.next = 5;
                return this._loader.cancel();
              case 5:
                this.vid = this.url = "";
                this.meta = {};
                this.downloadInfo = [];
                this.videoSegments = [];
                this.audioSegments = [];
                this._currentSegmentIndex = -1;
                this._currentLoadingSegmentIndex = -1;
                if ((_this$_config3 = this._config) !== null && _this$_config3 !== void 0 && _this$_config3.memoryOpt) {
                  delete this.buffer;
                  this.bufferDataLen = 0;
                }
              case 13:
              case "end":
                return _context1.stop();
            }
        }, _callee1, this);
      }));
      function reset() {
        return _reset.apply(this, arguments);
      }
      return reset;
    }()
  }, {
    key: "destroy",
    value: function() {
      var _destroy = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee10() {
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee10$(_context10) {
          while (1)
            switch (_context10.prev = _context10.next) {
              case 0:
                _context10.next = 2;
                return this.reset();
              case 2:
                this.cache.clear();
              case 3:
              case "end":
                return _context10.stop();
            }
        }, _callee10, this);
      }));
      function destroy() {
        return _destroy.apply(this, arguments);
      }
      return destroy;
    }()
  }, {
    key: "_loadSegment",
    value: function() {
      var _loadSegment2 = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee11(video, audio, cache, changeCurrent, config) {
        var segIndex, res;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee11$(_context11) {
          while (1)
            switch (_context11.prev = _context11.next) {
              case 0:
                if (!(!video && !audio)) {
                  _context11.next = 2;
                  break;
                }
                return _context11.abrupt("return");
              case 2:
                segIndex = (video === null || video === void 0 ? void 0 : video.index) || (audio === null || audio === void 0 ? void 0 : audio.index) || 0;
                this._currentLoadingSegmentIndex = segIndex;
                _context11.prev = 4;
                _context11.next = 7;
                return this.loadData([Math.min((video === null || video === void 0 ? void 0 : video.range[0]) || Infinity, (audio === null || audio === void 0 ? void 0 : audio.range[0]) || Infinity), Math.max((video === null || video === void 0 ? void 0 : video.range[1]) || 0, (audio === null || audio === void 0 ? void 0 : audio.range[1]) || 0)], cache, config);
              case 7:
                res = _context11.sent;
              case 8:
                _context11.prev = 8;
                this._currentLoadingSegmentIndex = -1;
                return _context11.finish(8);
              case 11:
                if (res) {
                  _context11.next = 13;
                  break;
                }
                return _context11.abrupt("return");
              case 13:
                if (changeCurrent) {
                  this._currentSegmentIndex = segIndex;
                }
                res.video = video;
                res.audio = audio;
                return _context11.abrupt("return", res);
              case 17:
              case "end":
                return _context11.stop();
            }
        }, _callee11, this, [[4, , 8, 11]]);
      }));
      function _loadSegment(_x16, _x17, _x18, _x19, _x20) {
        return _loadSegment2.apply(this, arguments);
      }
      return _loadSegment;
    }()
  }, {
    key: "loadData",
    value: function() {
      var _loadData = _rollupPluginBabelHelpers_asyncToGenerator(/* @__PURE__ */ _rollupPluginBabelHelpers_regeneratorRuntime().mark(function _callee12(range, cache) {
        var config, cacheKey, data, res, url, _args12 = arguments;
        return _rollupPluginBabelHelpers_regeneratorRuntime().wrap(function _callee12$(_context12) {
          while (1)
            switch (_context12.prev = _context12.next) {
              case 0:
                config = _args12.length > 2 && _args12[2] !== void 0 ? _args12[2] : {};
                cacheKey = this._getCacheKey(range);
                _context12.next = 4;
                return this.cache.get(cacheKey);
              case 4:
                data = _context12.sent;
                if (data) {
                  _context12.next = 12;
                  break;
                }
                url = config !== null && config !== void 0 && config.url ? config.url : this.url;
                _context12.next = 9;
                return this._loader.load(url, _rollupPluginBabelHelpers_objectSpread2({
                  range,
                  vid: this.vid
                }, config));
              case 9:
                res = _context12.sent;
                _context12.next = 13;
                break;
              case 12:
                res = {
                  data,
                  state: true,
                  options: {
                    fromCache: true,
                    range,
                    vid: this.vid
                  }
                };
              case 13:
                if (res) {
                  _context12.next = 15;
                  break;
                }
                return _context12.abrupt("return");
              case 15:
                if (!data) {
                  res.data && this.downloadInfo.push({
                    startTime: res.startTime,
                    endTime: res.endTime,
                    size: res.data.byteLength,
                    range
                  });
                  if (this.downloadInfo && this.downloadInfo.length > this._config.maxDownloadInfoSize) {
                    this.downloadInfo = this.downloadInfo.slice(-this._config.maxDownloadInfoSize);
                  }
                }
                return _context12.abrupt("return", res);
              case 18:
              case "end":
                return _context12.stop();
            }
        }, _callee12, this);
      }));
      function loadData(_x21, _x22) {
        return _loadData.apply(this, arguments);
      }
      return loadData;
    }()
  }, {
    key: "_getCacheKey",
    value: function _getCacheKey(range) {
      return (this.vid || this.url) + ":" + range;
    }
  }]);
}(eventemitter3/* ["default"] */.A);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/model/video-track.js


var VideoTrack = /* @__PURE__ */ function() {
  function VideoTrack2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, VideoTrack2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "id", 1);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "type", TrackType.VIDEO);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "codecType", VideoCodecType.AVC);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "pid", -1);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "hvcC", void 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "codec", "");
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "timescale", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "formatTimescale", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sequenceNumber", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "baseMediaDecodeTime", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "baseDts", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "duration", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "warnings", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "samples", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "pps", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sps", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "vps", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "fpsNum", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "fpsDen", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sarRatio", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "width", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "height", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "nalUnitSize", 4);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "present", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "isVideoEncryption", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "isAudioEncryption", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "isVideo", true);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "kid", null);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "pssh", null);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "ext", void 0);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(VideoTrack2, [{
    key: "reset",
    value: function reset() {
      this.sequenceNumber = this.width = this.height = this.fpsDen = this.fpsNum = this.duration = this.baseMediaDecodeTime = this.timescale = 0;
      this.codec = "";
      this.present = false;
      this.pid = -1;
      this.pps = [];
      this.sps = [];
      this.vps = [];
      this.sarRatio = [];
      this.samples = [];
      this.warnings = [];
      this.hvcC = null;
    }
  }, {
    key: "firstDts",
    get: function get() {
      return this.samples.length ? this.samples[0].dts : null;
    }
  }, {
    key: "firstPts",
    get: function get() {
      return this.samples.length ? this.samples[0].pts : null;
    }
  }, {
    key: "samplesDuration",
    get: function get() {
      if (this.samples.length > 0) {
        var first = this.samples[0];
        var last = this.samples[this.samples.length - 1];
        return last.dts - first.dts + last.duration;
      }
      return 0;
    }
  }, {
    key: "exist",
    value: function exist() {
      if (/av01/.test(this.codec)) {
        return true;
      }
      return !!(this.pps.length && this.sps.length && this.codec);
    }
  }, {
    key: "hasSample",
    value: function hasSample() {
      return !!this.samples.length;
    }
  }, {
    key: "isEncryption",
    get: function get() {
      return this.isVideoEncryption;
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/model/audio-track.js


var AudioTrack = /* @__PURE__ */ function() {
  function AudioTrack2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, AudioTrack2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "id", 2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "type", TrackType.AUDIO);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "codecType", AudioCodecType.AAC);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "pid", -1);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "codec", "");
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sequenceNumber", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sampleDuration", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "timescale", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "formatTimescale", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "baseMediaDecodeTime", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "duration", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "warnings", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "samples", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "baseDts", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sampleSize", 16);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sampleRate", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "channelCount", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "objectType", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "sampleRateIndex", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "config", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "present", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "isVideoEncryption", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "isAudioEncryption", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "kid", null);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "isHeAACExt", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "ext", void 0);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(AudioTrack2, [{
    key: "reset",
    value: function reset() {
      this.sequenceNumber = 0;
      this.timescale = 0;
      this.sampleDuration = 0;
      this.sampleRate = 0;
      this.channelCount = 0;
      this.baseMediaDecodeTime = 0;
      this.present = false;
      this.isHeAACExt = false;
      this.pid = -1;
      this.codec = "";
      this.samples = [];
      this.config = [];
      this.warnings = [];
    }
  }, {
    key: "exist",
    value: function exist() {
      return !!(this.sampleRate && this.channelCount && this.codec && this.codecType === AudioCodecType.AAC);
    }
  }, {
    key: "hasSample",
    value: function hasSample() {
      return !!this.samples.length;
    }
  }, {
    key: "isEncryption",
    get: function get() {
      return this.isAudioEncryption;
    }
  }, {
    key: "firstDts",
    get: function get() {
      return this.samples.length ? this.samples[0].dts : null;
    }
  }, {
    key: "firstPts",
    get: function get() {
      return this.samples.length ? this.samples[0].pts : null;
    }
  }, {
    key: "samplesDuration",
    get: function get() {
      if (this.samples.length > 0) {
        var first = this.samples[0];
        var last = this.samples[this.samples.length - 1];
        return last.dts - first.dts + last.duration;
      }
      return 0;
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/model/video-sample.js

var VideoSample = /* @__PURE__ */ function() {
  function VideoSample2(pts, dts, units) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, VideoSample2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "flag", {});
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "keyframe", false);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "gopId", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "duration", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "size", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "units", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "chromaFormat", 420);
    this.originPts = this.pts = pts;
    this.originDts = this.dts = dts;
    if (units)
      this.units = units;
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(VideoSample2, [{
    key: "cts",
    get: function get() {
      return this.pts - this.dts;
    }
  }, {
    key: "setToKeyframe",
    value: function setToKeyframe() {
      this.keyframe = true;
      this.flag.dependsOn = 2;
      this.flag.isNonSyncSample = 0;
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/model/audio-sample.js

var AudioSample = /* @__PURE__ */ es_virtual_rollupPluginBabelHelpers_createClass(
  function AudioSample2(pts, data, duration, sampleOffset) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, AudioSample2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "duration", 1024);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "flag", {
      dependsOn: 2,
      isNonSyncSample: 0
    });
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "keyframe", true);
    this.originPts = this.pts = this.dts = pts;
    this.data = data;
    this.size = data.byteLength;
    this.sampleOffset = sampleOffset;
    if (duration)
      this.duration = duration;
  }
);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/model/metadata-track.js


var Sample = /* @__PURE__ */ (/* unused pure expression or super */ null && (_createClass(
  function Sample2(data, pts) {
    _classCallCheck(this, Sample2);
    _defineProperty(this, "time", 0);
    this.data = data;
    this.originPts = this.pts = pts;
  }
)));
var FlvScriptSample = /* @__PURE__ */ (/* unused pure expression or super */ null && (function(_Sample2) {
  function FlvScriptSample2() {
    _classCallCheck(this, FlvScriptSample2);
    return _callSuper(this, FlvScriptSample2, arguments);
  }
  _inherits(FlvScriptSample2, _Sample2);
  return _createClass(FlvScriptSample2);
}(Sample)));
var SeiSample = /* @__PURE__ */ (/* unused pure expression or super */ null && (function(_Sample3) {
  function SeiSample2() {
    _classCallCheck(this, SeiSample2);
    return _callSuper(this, SeiSample2, arguments);
  }
  _inherits(SeiSample2, _Sample3);
  return _createClass(SeiSample2);
}(Sample)));
var MetadataTrack = /* @__PURE__ */ function() {
  function MetadataTrack2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, MetadataTrack2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "id", 3);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "type", TrackType.METADATA);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "timescale", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "flvScriptSamples", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "seiSamples", []);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(MetadataTrack2, [{
    key: "exist",
    value: function exist() {
      return !!((this.flvScriptSamples.length || this.seiSamples.length) && this.timescale);
    }
  }, {
    key: "reset",
    value: function reset() {
      this.timescale = 0;
      this.flvScriptSamples = [];
      this.seiSamples = [];
    }
  }, {
    key: "hasSample",
    value: function hasSample() {
      return !!(this.flvScriptSamples.length || this.seiSamples.length);
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/logger.js

var logger_Logger = /* @__PURE__ */ function() {
  function Logger2(name, enable) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, Logger2);
    this.name = name || "";
    this._prefix = "[".concat(this.name, "]");
    Logger2.disabled = enable;
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(Logger2, [{
    key: "debug",
    value: function debug() {
      var _console;
      if (Logger2.disabled)
        return;
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      (_console = console).debug.apply(_console, [this._prefix].concat(args));
    }
  }, {
    key: "log",
    value: function log() {
      var _console2;
      if (Logger2.disabled)
        return;
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      (_console2 = console).log.apply(_console2, [this._prefix].concat(args));
    }
  }, {
    key: "warn",
    value: function warn() {
      var _console3;
      if (Logger2.disabled)
        return;
      for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        args[_key3] = arguments[_key3];
      }
      (_console3 = console).warn.apply(_console3, [this._prefix].concat(args));
    }
  }, {
    key: "error",
    value: function error() {
      var _console4;
      if (Logger2.disabled)
        return;
      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        args[_key4] = arguments[_key4];
      }
      (_console4 = console).error.apply(_console4, [this._prefix].concat(args));
    }
  }, {
    key: "table",
    value: function table() {
      var _console5;
      if (Logger2.disabled)
        return;
      console.group(this._prefix);
      (_console5 = console).table.apply(_console5, arguments);
      console.groupEnd();
    }
  }], [{
    key: "enable",
    value: function enable() {
      Logger2.disabled = false;
    }
  }, {
    key: "disable",
    value: function disable() {
      Logger2.disabled = true;
    }
  }]);
}();
es_virtual_rollupPluginBabelHelpers_defineProperty(logger_Logger, "disabled", true);


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/mp4-demuxer.js









var __Crypto__ = null;
var mp4_demuxer_NEW_ARRAY_MAX_CNT = 20;
var DELETE_BOX_LIST = ["stts", "stsc", "stsz", "stco", "co64", "stss", "ctts"];
var MP4Demuxer = /* @__PURE__ */ function() {
  function MP4Demuxer2(videoSegmnents, audioSegmnents, metadataTrack, options) {
    var _this = this, _this$videoSegmnents, _this$audioSegmnents;
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, MP4Demuxer2);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_videoSamples", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_audioSamples", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_lastRemainBuffer", []);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "_lastRemainBufferStartPos", 0);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "videoMaxFrameIdx", -1);
    es_virtual_rollupPluginBabelHelpers_defineProperty(this, "audioMaxFrameIdx", -1);
    this.videoTrack = new VideoTrack();
    this.audioTrack = new AudioTrack();
    this.metadataTrack = metadataTrack || new MetadataTrack();
    this.videoSegmnents = videoSegmnents;
    this.audioSegmnents = audioSegmnents;
    this.log = new logger_Logger("MP4Demuxer", options && options.openLog ? !options.openLog : true);
    this.memoryOpt = options === null || options === void 0 ? void 0 : options.memoryOpt;
    if (!this.memoryOpt) {
      videoSegmnents && videoSegmnents.forEach(function(item) {
        var _this$_videoSamples;
        (_this$_videoSamples = _this._videoSamples).push.apply(_this$_videoSamples, _rollupPluginBabelHelpers_toConsumableArray(item.frames));
      });
      audioSegmnents && audioSegmnents.forEach(function(item) {
        var _this$_audioSamples;
        (_this$_audioSamples = _this._audioSamples).push.apply(_this$_audioSamples, _rollupPluginBabelHelpers_toConsumableArray(item.frames));
      });
    }
    if (((_this$videoSegmnents = this.videoSegmnents) === null || _this$videoSegmnents === void 0 ? void 0 : _this$videoSegmnents.length) > 0) {
      var lastVideoSegFrames = this.videoSegmnents[this.videoSegmnents.length - 1].frames;
      this.videoMaxFrameIdx = lastVideoSegFrames[lastVideoSegFrames.length - 1].index;
    }
    if (((_this$audioSegmnents = this.audioSegmnents) === null || _this$audioSegmnents === void 0 ? void 0 : _this$audioSegmnents.length) > 0) {
      var lastAudioSegFrames = this.audioSegmnents[this.audioSegmnents.length - 1].frames;
      this.audioMaxFrameIdx = lastAudioSegFrames[lastAudioSegFrames.length - 1].index;
    }
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(MP4Demuxer2, [{
    key: "parseSamples",
    value: function parseSamples(moov) {
      if (!moov) {
        throw new Error("moov is required");
      }
      if (!this.videoTrack.codec && !this.audioTrack.codec) {
        MP4Parser.moovToTrack(moov, this.videoTrack, this.audioTrack);
        this.videoSenc = this.videoTrack.videoSenc;
        this.audioSenc = this.audioTrack.audioSenc;
        this.memoryOpt && this.clearBoxEntries(moov);
      }
    }
  }, {
    key: "demux",
    value: function demux(data, dataStart, videoIndexRange, audioIndexRange, moov) {
      this.parseSamples(moov);
      var videoTrack = this.videoTrack;
      var audioTrack = this.audioTrack;
      videoTrack.samples = [];
      audioTrack.samples = [];
      var sample;
      var sampleData;
      var startByte;
      var findRes = {};
      if (videoIndexRange) {
        var frame;
        var nalSize = 0;
        if (this.memoryOpt && this.videoSegmnents) {
          findRes = this.getFramePosByIdx("video", videoIndexRange[0]);
          if (!findRes) {
            throw new Error("cannot found video frame #".concat(videoIndexRange[0]));
          }
        }
        var _findRes = findRes, frameIdx = _findRes.frameIdx, segmentIdx = _findRes.segmentIdx;
        for (var i = videoIndexRange[0], l = videoIndexRange[1]; i <= l; i++) {
          if (!this._videoSamples.length && this.videoSegmnents) {
            var ret = this.getFrameInfo("video", segmentIdx, frameIdx);
            sample = ret.sample;
            segmentIdx = ret.segmentIdx;
            frameIdx = ret.frameIdx;
          } else {
            sample = this._videoSamples[i];
          }
          if (!sample) {
            throw new Error("cannot found video frame #".concat(i));
          }
          startByte = sample.offset - dataStart;
          sampleData = data.subarray(startByte, startByte + sample.size);
          frame = new VideoSample(typeof sample.pts === "number" ? sample.pts : sample.dts, sample.dts);
          frame.duration = sample.duration;
          frame.gopId = sample.gopId;
          if (sample.keyframe)
            frame.setToKeyframe();
          var start = 0;
          var len = sampleData.length - 1;
          while (start < len) {
            nalSize = readBig32(sampleData, start);
            start += 4;
            frame.units.push(sampleData.subarray(start, start + nalSize));
            start += nalSize;
          }
          videoTrack.samples.push(frame);
        }
        videoTrack.baseMediaDecodeTime = videoTrack.samples[0].dts;
      }
      findRes = {};
      if (audioIndexRange) {
        if (this.memoryOpt && this.audioSegmnents) {
          findRes = this.getFramePosByIdx("audio", audioIndexRange[0]);
          if (!findRes) {
            throw new Error("cannot found video frame #".concat(audioIndexRange[0]));
          }
        }
        var _findRes2 = findRes, _frameIdx = _findRes2.frameIdx, _segmentIdx = _findRes2.segmentIdx;
        for (var _i = audioIndexRange[0], _l = audioIndexRange[1]; _i <= _l; _i++) {
          if (!this._audioSamples.length && this.audioSegmnents) {
            var _ret = this.getFrameInfo("audio", _segmentIdx, _frameIdx);
            sample = _ret.sample;
            _segmentIdx = _ret.segmentIdx;
            _frameIdx = _ret.frameIdx;
          } else {
            sample = this._audioSamples[_i];
          }
          if (!sample) {
            throw new Error("cannot found video frame #".concat(_i));
          }
          startByte = sample.offset - dataStart;
          sampleData = data.subarray(startByte, startByte + sample.size);
          audioTrack.samples.push(new AudioSample(sample.dts, sampleData, sample.duration));
        }
        audioTrack.baseMediaDecodeTime = audioTrack.samples[0].dts;
      }
      return {
        videoTrack,
        audioTrack,
        metadataTrack: this.metadataTrack
      };
    }
  }, {
    key: "demuxPart",
    value: function demuxPart(data, dataStart, videoIndexRange, audioIndexRange, moov, useEME, kidValue, customDescryptHandler) {
      this.parseSamples(moov);
      this.videoTrack.useEME = useEME;
      this.audioTrack.useEME = useEME;
      if (this._lastRemainBuffer && this._lastRemainBuffer.byteLength > 0 && dataStart > this._lastRemainBufferStartPos && dataStart <= this._lastRemainBufferStartPos + this._lastRemainBuffer.byteLength) {
        var tryCnt = 0;
        while (tryCnt < mp4_demuxer_NEW_ARRAY_MAX_CNT) {
          try {
            var buffer = this._lastRemainBuffer.subarray(0, dataStart - this._lastRemainBufferStartPos);
            var temp = new Uint8Array(data.byteLength + buffer.byteLength);
            temp.set(buffer, 0);
            temp.set(new Uint8Array(data), buffer.byteLength);
            data = temp;
            dataStart -= buffer.byteLength;
            this._lastRemainBuffer = null;
            this._lastRemainBufferStartPos = 0;
            break;
          } catch (e) {
            if (tryCnt < mp4_demuxer_NEW_ARRAY_MAX_CNT) {
              tryCnt++;
            } else {
              throw new Error("new Uint8Array error:," + e.errorMessage);
            }
          }
        }
      }
      var videoTrack = this.videoTrack;
      var audioTrack = this.audioTrack;
      videoTrack.samples = [];
      audioTrack.samples = [];
      videoTrack.videoSenc = null;
      audioTrack.audioSenc = null;
      if ((videoIndexRange === null || videoIndexRange === void 0 ? void 0 : videoIndexRange[1]) > this.videoMaxFrameIdx && this.videoMaxFrameIdx > 0) {
        videoIndexRange[1] = this.videoMaxFrameIdx;
      }
      if ((audioIndexRange === null || audioIndexRange === void 0 ? void 0 : audioIndexRange[1]) > this.audioMaxFrameIdx && this.audioMaxFrameIdx > 0) {
        audioIndexRange[1] = this.audioMaxFrameIdx;
      }
      var sample;
      var sampleData;
      var startByte;
      var videoEndByte = 0;
      var audioEndByte = 0;
      var findRes = {};
      var end = data.byteLength + dataStart;
      if (videoIndexRange.length > 0) {
        var frame;
        if (this.memoryOpt && this.videoSegmnents) {
          findRes = this.getFramePosByIdx("video", videoIndexRange[0]);
          if (!findRes) {
            throw new Error("cannot found video frame #".concat(videoIndexRange[0]));
          }
        }
        var _findRes3 = findRes, frameIdx = _findRes3.frameIdx, segmentIdx = _findRes3.segmentIdx;
        for (var i = videoIndexRange[0]; i <= videoIndexRange[1]; i++) {
          if (!this._videoSamples.length && this.videoSegmnents) {
            var ret = this.getFrameInfo("video", segmentIdx, frameIdx);
            sample = ret.sample;
            segmentIdx = ret.segmentIdx;
            frameIdx = ret.frameIdx;
          } else {
            sample = this._videoSamples[i];
          }
          if (!sample) {
            throw new Error("cannot found video frame #".concat(i));
          }
          if (this.memoryOpt && sample.offset + sample.size > end) {
            break;
          }
          if (sample.offset >= dataStart && sample.offset + sample.size <= end) {
            startByte = sample.offset - dataStart;
            videoEndByte = startByte + sample.size;
            sampleData = data.subarray(startByte, videoEndByte);
            frame = new VideoSample(typeof sample.pts === "number" ? sample.pts : sample.dts, sample.dts);
            frame.duration = sample.duration;
            frame.gopId = sample.gopId;
            frame.sampleOffset = sample.index;
            if (sample.keyframe)
              frame.setToKeyframe();
            frame.data = sampleData;
            frame.size = sample.size;
            videoTrack.samples.push(frame);
          }
        }
        if (videoTrack.samples.length > 0) {
          videoTrack.gopId = videoTrack.samples[0].gopId;
          videoTrack.baseMediaDecodeTime = videoTrack.samples[0].dts;
          videoTrack.startPts = videoTrack.samples[0].pts / videoTrack.timescale;
          videoTrack.endPts = videoTrack.samples[videoTrack.samples.length - 1].pts / videoTrack.timescale;
          videoTrack.startDts = videoTrack.samples[0].dts / videoTrack.timescale;
          videoTrack.endDts = videoTrack.samples[videoTrack.samples.length - 1].dts / videoTrack.timescale;
          if (this.videoSenc) {
            videoTrack.videoSenc = this.videoSenc.slice(videoTrack.samples[0].sampleOffset, videoTrack.samples[0].sampleOffset + videoTrack.samples.length);
            videoTrack.kidValue = kidValue;
          }
        }
      }
      if (audioIndexRange.length > 0) {
        if (this.memoryOpt && this.audioSegmnents) {
          findRes = this.getFramePosByIdx("audio", audioIndexRange[0]);
          if (!findRes) {
            throw new Error("cannot found video frame #".concat(audioIndexRange[0]));
          }
        }
        var _findRes4 = findRes, _frameIdx2 = _findRes4.frameIdx, _segmentIdx2 = _findRes4.segmentIdx;
        for (var _i2 = audioIndexRange[0]; _i2 <= audioIndexRange[1]; _i2++) {
          if (!this._audioSamples.length && this.audioSegmnents) {
            var _ret2 = this.getFrameInfo("audio", _segmentIdx2, _frameIdx2);
            sample = _ret2.sample;
            _segmentIdx2 = _ret2.segmentIdx;
            _frameIdx2 = _ret2.frameIdx;
          } else {
            sample = this._audioSamples[_i2];
          }
          if (!sample) {
            throw new Error("cannot found video frame #".concat(_i2));
          }
          if (this.memoryOpt && sample.offset + sample.size > end) {
            break;
          }
          if (sample.offset >= dataStart && sample.offset + sample.size <= end) {
            startByte = sample.offset - dataStart;
            audioEndByte = startByte + sample.size;
            sampleData = data.subarray(startByte, audioEndByte);
            audioTrack.samples.push(new AudioSample(sample.dts, sampleData, sample.duration, sample.index));
          }
        }
        if (audioTrack.samples.length > 0) {
          audioTrack.gopId = audioTrack.samples[0].gopId || videoTrack.gopId;
          audioTrack.baseMediaDecodeTime = audioTrack.samples[0].dts;
          audioTrack.startPts = audioTrack.samples[0].pts / audioTrack.timescale;
          audioTrack.endPts = audioTrack.samples[audioTrack.samples.length - 1].pts / audioTrack.timescale;
          if (this.audioSenc) {
            audioTrack.audioSenc = this.audioSenc.slice(audioTrack.samples[0].sampleOffset, audioTrack.samples[0].sampleOffset + audioTrack.samples.length);
            audioTrack.kidValue = kidValue;
          }
        }
      }
      this.decoderData(videoTrack, audioTrack, customDescryptHandler);
      var nalSize = 0;
      for (var _i3 = 0; _i3 < videoTrack.samples.length; _i3++) {
        var start = 0;
        var _sampleData = videoTrack.samples[_i3].data;
        var len = _sampleData.length - 1;
        while (start < len) {
          nalSize = readBig32(_sampleData, start);
          start += 4;
          videoTrack.samples[_i3].units.push(_sampleData.subarray(start, start + nalSize));
          start += nalSize;
        }
      }
      var usedPos = Math.max(videoEndByte, audioEndByte);
      this._lastRemainBuffer = data.subarray(usedPos);
      if (this._lastRemainBuffer.byteLength > 0) {
        this._lastRemainBufferStartPos = dataStart + data.byteLength - this._lastRemainBuffer.byteLength;
      } else {
        this._lastRemainBufferStartPos = 0;
      }
      return {
        videoTrack,
        audioTrack,
        metadataTrack: this.metadataTrack,
        lastRemainBufferInfo: {
          data: this._lastRemainBuffer,
          pos: this._lastRemainBufferStartPos
        }
      };
    }
  }, {
    key: "setLastRemainBufferInfo",
    value: function setLastRemainBufferInfo(data, startPos) {
      this._lastRemainBuffer = data;
      this._lastRemainBufferStartPos = startPos;
    }
  }, {
    key: "reset",
    value: function reset() {
      this._lastRemainBuffer = null;
      this._lastRemainBufferStartPos = 0;
      this.videoTrack.reset();
      this.audioTrack.reset();
      this.metadataTrack.reset();
    }
  }, {
    key: "decoderData",
    value: function decoderData(videoTrack, audioTrack, customDescryptHandler) {
      if (videoTrack.useEME || audioTrack.useEME || !(videoTrack !== null && videoTrack !== void 0 && videoTrack.videoSenc) && !(audioTrack !== null && audioTrack !== void 0 && audioTrack.audioSenc)) {
        return;
      }
      if (!MP4Demuxer2.Crypto) {
        throw new Error("Crypto is not defined");
      }
      MP4Demuxer2.Crypto.decoderAESCTRData(videoTrack, audioTrack, customDescryptHandler);
    }
  }, {
    key: "getFramePosByIdx",
    value: function getFramePosByIdx(type, frameIdx) {
      var trak = type === "video" ? this.videoSegmnents : this.audioSegmnents;
      if (!trak || !(trak !== null && trak !== void 0 && trak.length))
        return null;
      var segmentIdx = 0;
      var frames;
      for (var idx = 0; idx < trak.length; idx++) {
        var _trak$idx$frames, _frames;
        frames = trak[idx].frames;
        if (frameIdx <= ((_trak$idx$frames = trak[idx].frames) === null || _trak$idx$frames === void 0 ? void 0 : _trak$idx$frames[((_frames = frames) === null || _frames === void 0 ? void 0 : _frames.length) - 1].index)) {
          segmentIdx = idx;
          break;
        }
      }
      var findFrameIdx = frames.findIndex(function(frame) {
        return frame.index === frameIdx;
      });
      return {
        frameIdx: findFrameIdx,
        segmentIdx
      };
    }
  }, {
    key: "getFrameInfo",
    value: function getFrameInfo(type, segmentIdx, frameIdx) {
      var _trak$segmentIdx;
      var trak = type === "video" ? this.videoSegmnents : this.audioSegmnents;
      if (!trak)
        return {};
      var curSegmentFrameLen = (_trak$segmentIdx = trak[segmentIdx]) === null || _trak$segmentIdx === void 0 || (_trak$segmentIdx = _trak$segmentIdx.frames) === null || _trak$segmentIdx === void 0 ? void 0 : _trak$segmentIdx.length;
      if (frameIdx < curSegmentFrameLen) {
        var _trak$segmentIdx2;
        return {
          sample: (_trak$segmentIdx2 = trak[segmentIdx]) === null || _trak$segmentIdx2 === void 0 ? void 0 : _trak$segmentIdx2.frames[frameIdx],
          segmentIdx,
          frameIdx: frameIdx + 1
        };
      } else {
        var _trak;
        return {
          sample: (_trak = trak[segmentIdx + 1]) === null || _trak === void 0 ? void 0 : _trak.frames[0],
          segmentIdx: segmentIdx + 1,
          frameIdx: 1
        };
      }
    }
  }, {
    key: "clearBoxEntries",
    value: function clearBoxEntries(moov) {
      if (this.memoryOpt) {
        moov.trak.forEach(function(trak) {
          DELETE_BOX_LIST.forEach(function(type) {
            var box = trak.mdia.minf.stbl[type];
            if (box) {
              box.entries && (box.entries = null);
              box.entrySizes && (box.entrySizes = null);
            }
          });
        });
      }
    }
  }], [{
    key: "Crypto",
    get: function get() {
      return __Crypto__;
    },
    set: function set(val) {
      __Crypto__ = val;
    }
  }, {
    key: "probe",
    value: function probe(data) {
      return MP4Parser.probe(data);
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/buffer.js

function Concat(ResultConstructor) {
  var totalLength = 0;
  for (var _len = arguments.length, arrays = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    arrays[_key - 1] = arguments[_key];
  }
  arrays.forEach(function(arr) {
    totalLength += arr.length;
  });
  var result = new ResultConstructor(totalLength);
  var offset = 0;
  arrays.forEach(function(arr) {
    result.set(arr, offset);
    offset += arr.length;
  });
  return result;
}
var buffer_Buffer = /* @__PURE__ */ function() {
  function Buffer2() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, Buffer2);
    this.buffer = new Uint8Array(0);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(Buffer2, [{
    key: "write",
    value: function write() {
      var self = this;
      for (var _len2 = arguments.length, buffer = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        buffer[_key2] = arguments[_key2];
      }
      buffer.forEach(function(item) {
        if (item) {
          self.buffer = Concat(Uint8Array, self.buffer, item);
        } else {
          window.console.warn(item);
        }
      });
    }
  }], [{
    key: "writeUint16",
    value: function writeUint16(value) {
      return new Uint8Array([value >> 8 & 255, value & 255]);
    }
  }, {
    key: "writeUint32",
    value: function writeUint32(value) {
      return new Uint8Array([value >> 24, value >> 16 & 255, value >> 8 & 255, value & 255]);
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/mp4.js




var _MP;
var UINT32_MAX = Math.pow(2, 32) - 1;
var MP4 = /* @__PURE__ */ function() {
  function MP42() {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, MP42);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(MP42, null, [{
    key: "box",
    value: function box(type) {
      for (var _len = arguments.length, payload = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        payload[_key - 1] = arguments[_key];
      }
      payload = payload.filter(Boolean);
      var size = 8 + payload.reduce(function(p, c) {
        return p + c.byteLength;
      }, 0);
      var ret = new Uint8Array(size);
      ret[0] = size >> 24 & 255;
      ret[1] = size >> 16 & 255;
      ret[2] = size >> 8 & 255;
      ret[3] = size & 255;
      ret.set(type, 4);
      var offset = 8;
      payload.forEach(function(data) {
        ret.set(data, offset);
        offset += data.byteLength;
      });
      return ret;
    }
  }, {
    key: "FullBox",
    value: function FullBox(type, version, flags) {
      for (var _len2 = arguments.length, payload = new Array(_len2 > 3 ? _len2 - 3 : 0), _key2 = 3; _key2 < _len2; _key2++) {
        payload[_key2 - 3] = arguments[_key2];
      }
      return MP42.box.apply(MP42, [type, new Uint8Array([version, flags >> 16 & 255, flags >> 8 & 255, flags & 255])].concat(payload));
    }
  }, {
    key: "ftyp",
    value: function ftyp(tracks) {
      var isHevc = tracks.find(function(t) {
        return t.type === TrackType.VIDEO && t.codecType === VideoCodecType.HEVC;
      });
      return isHevc ? MP42.FTYPHEV1 : MP42.FTYPAVC1;
    }
  }, {
    key: "initSegment",
    value: function initSegment(tracks) {
      var ftyp = MP42.ftyp(tracks);
      var init = utils_concatUint8Array(ftyp, MP42.moov(tracks));
      return init;
    }
  }, {
    key: "pssh",
    value: function pssh(data) {
      var content = new Uint8Array([
        1,
        0,
        0,
        0
      ].concat([16, 119, 239, 236, 192, 178, 77, 2, 172, 227, 60, 30, 82, 226, 251, 75], [0, 0, 0, 1], utils_parse(data.kid), [0, 0, 0, 0]));
      return MP42.box(MP42.types.pssh, content);
    }
  }, {
    key: "moov",
    value: function moov(tracks) {
      if (tracks[0].useEME && (tracks[0].encv || tracks[0].enca)) {
        if (!tracks[0].pssh) {
          tracks[0].pssh = {
            kid: tracks[0].kid
          };
        }
        var pssh = this.pssh(tracks[0].pssh);
        return MP42.box.apply(MP42, [MP42.types.moov, MP42.mvhd(tracks[0].mvhdDurtion || tracks[0].duration, tracks[0].mvhdTimecale || tracks[0].timescale), MP42.mvex(tracks)].concat(_rollupPluginBabelHelpers_toConsumableArray(tracks.map(function(t) {
          return MP42.trak(t);
        })), [pssh]));
      } else {
        return MP42.box.apply(MP42, [MP42.types.moov, MP42.mvhd(tracks[0].mvhdDurtion || tracks[0].duration, tracks[0].mvhdTimecale || tracks[0].timescale)].concat(_rollupPluginBabelHelpers_toConsumableArray(tracks.map(function(t) {
          return MP42.trak(t);
        })), [MP42.mvex(tracks)]));
      }
    }
  }, {
    key: "mvhd",
    value: function mvhd(duration) {
      var timescale = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 9e4;
      var mvhd2 = MP42.box(MP42.types.mvhd, new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        timescale >> 24 & 255,
        timescale >> 16 & 255,
        timescale >> 8 & 255,
        timescale & 255,
        duration >> 24 & 255,
        duration >> 16 & 255,
        duration >> 8 & 255,
        duration & 255,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        64,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        255,
        255,
        255,
        255
      ]));
      return mvhd2;
    }
  }, {
    key: "trak",
    value: function trak(track) {
      var trak2 = MP42.box(
        MP42.types.trak,
        MP42.tkhd(track.id, track.tkhdDuration || 0, track.width, track.height),
        MP42.mdia(track)
      );
      return trak2;
    }
  }, {
    key: "tkhd",
    value: function tkhd(id, duration) {
      var width = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
      var height = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
      var tkhd2 = MP42.box(MP42.types.tkhd, new Uint8Array([
        0,
        0,
        0,
        7,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        id >> 24 & 255,
        id >> 16 & 255,
        id >> 8 & 255,
        id & 255,
        0,
        0,
        0,
        0,
        duration >> 24 & 255,
        duration >> 16 & 255,
        duration >> 8 & 255,
        duration & 255,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        64,
        0,
        0,
        0,
        width >> 8 & 255,
        width & 255,
        0,
        0,
        height >> 8 & 255,
        height & 255,
        0,
        0
      ]));
      return tkhd2;
    }
  }, {
    key: "edts",
    value: function edts(elstData) {
      return MP42.box(MP42.types.edts, MP42.elst(elstData));
    }
  }, {
    key: "elst",
    value: function elst(_ref) {
      _ref.entries;
      var entriesData = _ref.entriesData, version = _ref.version;
      return MP42.FullBox(MP42.types.elst, version, 0, entriesData);
    }
  }, {
    key: "mdia",
    value: function mdia(track) {
      var mdia2 = MP42.box(MP42.types.mdia, MP42.mdhd(track.duration, track.timescale), MP42.hdlr(track.type), MP42.minf(track));
      return mdia2;
    }
  }, {
    key: "mdhd",
    value: function mdhd(duration) {
      var timescale = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 9e4;
      var mdhd2 = MP42.box(MP42.types.mdhd, new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        timescale >> 24 & 255,
        timescale >> 16 & 255,
        timescale >> 8 & 255,
        timescale & 255,
        duration >> 24 & 255,
        duration >> 16 & 255,
        duration >> 8 & 255,
        duration & 255,
        85,
        196,
        0,
        0
      ]));
      return mdhd2;
    }
  }, {
    key: "hdlr",
    value: function hdlr(type) {
      var hdlr2 = MP42.box(MP42.types.hdlr, MP42.HDLR_TYPES[type]);
      return hdlr2;
    }
  }, {
    key: "minf",
    value: function minf(track) {
      var minf2 = MP42.box(MP42.types.minf, track.type === TrackType.VIDEO ? MP42.VMHD : MP42.SMHD, MP42.DINF, MP42.stbl(track));
      return minf2;
    }
  }, {
    key: "stbl",
    value: function stbl(track) {
      var extBox = [];
      if (track && track.ext)
        ;
      var stbl2 = MP42.box(MP42.types.stbl, MP42.stsd(track), MP42.STTS, extBox[0], MP42.STSC, MP42.STSZ, MP42.STCO);
      return stbl2;
    }
  }, {
    key: "stsd",
    value: function stsd(track) {
      var content;
      if (track.type === "audio") {
        if (track.useEME && track.enca) {
          content = MP42.enca(track);
        } else {
          content = MP42.mp4a(track);
        }
      } else if (track.useEME && track.encv) {
        content = MP42.encv(track);
      } else if (track.av1C) {
        content = MP42.av01(track);
      } else {
        content = MP42.avc1hev1vvc1(track);
      }
      var stsd2 = MP42.box(MP42.types.stsd, new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1
      ]), content);
      return stsd2;
    }
  }, {
    key: "enca",
    value: function enca(data) {
      var channelCount = data.enca.channelCount;
      var sampleRate = data.enca.sampleRate;
      var content = new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        channelCount,
        0,
        16,
        0,
        0,
        0,
        0,
        sampleRate >> 8 & 255,
        sampleRate & 255,
        0,
        0
      ]);
      var esds = MP42.esds(data.config);
      var sinf = MP42.sinf(data.enca);
      return MP42.box(MP42.types.enca, content, esds, sinf);
    }
  }, {
    key: "encv",
    value: function encv(track) {
      var _concat$concat, _ref2;
      var sps = track.sps.length > 0 ? track.sps[0] : [];
      var pps = track.pps.length > 0 ? track.pps[0] : [];
      var width = track.width;
      var height = track.height;
      var hSpacing = track.sarRatio[0];
      var vSpacing = track.sarRatio[1];
      var content = new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        width >> 8 & 255,
        width & 255,
        height >> 8 & 255,
        height & 255,
        0,
        72,
        0,
        0,
        0,
        72,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        18,
        100,
        97,
        105,
        108,
        121,
        109,
        111,
        116,
        105,
        111,
        110,
        47,
        104,
        108,
        115,
        46,
        106,
        115,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        17,
        17
      ]);
      var avcc = new Uint8Array((_concat$concat = (_ref2 = [
        1,
        sps[1],
        sps[2],
        sps[3],
        252 | 3,
        224 | 1,
        sps.length >>> 8 & 255,
        sps.length & 255
      ]).concat.apply(_ref2, _rollupPluginBabelHelpers_toConsumableArray(sps)).concat([1, pps.length >>> 8 & 255, pps.length & 255])).concat.apply(_concat$concat, _rollupPluginBabelHelpers_toConsumableArray(pps)));
      var btrt = new Uint8Array([0, 0, 88, 57, 0, 15, 200, 192, 0, 4, 86, 72]);
      var sinf = MP42.sinf(track.encv);
      var pasp = new Uint8Array([
        hSpacing >> 24,
        hSpacing >> 16 & 255,
        hSpacing >> 8 & 255,
        hSpacing & 255,
        vSpacing >> 24,
        vSpacing >> 16 & 255,
        vSpacing >> 8 & 255,
        vSpacing & 255
      ]);
      return MP42.box(MP42.types.encv, content, MP42.box(MP42.types.avcC, avcc), MP42.box(MP42.types.btrt, btrt), sinf, MP42.box(MP42.types.pasp, pasp));
    }
  }, {
    key: "schi",
    value: function schi(data) {
      var content = new Uint8Array([]);
      var tenc = MP42.tenc(data);
      return MP42.box(MP42.types.schi, content, tenc);
    }
  }, {
    key: "tenc",
    value: function tenc(data) {
      var content = new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        data.default_IsEncrypted & 255,
        data.default_IV_size & 255
      ].concat(utils_parse(data.default_KID)));
      return MP42.box(MP42.types.tenc, content);
    }
  }, {
    key: "sinf",
    value: function sinf(data) {
      var content = new Uint8Array([]);
      var frma = new Uint8Array([data.data_format.charCodeAt(0), data.data_format.charCodeAt(1), data.data_format.charCodeAt(2), data.data_format.charCodeAt(3)]);
      var schm = new Uint8Array([
        0,
        0,
        0,
        0,
        99,
        101,
        110,
        99,
        0,
        1,
        0,
        0
      ]);
      var schi = MP42.schi(data);
      return MP42.box(MP42.types.sinf, content, MP42.box(MP42.types.frma, frma), MP42.box(MP42.types.schm, schm), schi);
    }
  }, {
    key: "av01",
    value: function av01(track) {
      return MP42.box(MP42.types.av01, new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        track.width >> 8 & 255,
        track.width & 255,
        track.height >> 8 & 255,
        track.height & 255,
        0,
        72,
        0,
        0,
        0,
        72,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        17,
        17
      ]), track.av1C, track.colr);
    }
  }, {
    key: "avc1hev1vvc1",
    value: function avc1hev1vvc1(track) {
      var config;
      var typ;
      if (track.codecType === VideoCodecType.HEVC) {
        config = MP42.hvcC(track);
        typ = MP42.types.hvc1;
      } else if (track.codecType === VideoCodecType.VVCC) {
        config = MP42.vvcC(track);
        typ = MP42.types.bvc2;
      } else {
        config = MP42.avcC(track);
        typ = MP42.types.avc1;
      }
      var boxes = [new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        track.width >> 8 & 255,
        track.width & 255,
        track.height >> 8 & 255,
        track.height & 255,
        0,
        72,
        0,
        0,
        0,
        72,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        17,
        17
      ]), config];
      if (track.codecType === VideoCodecType.HEVC) {
        boxes.push(MP42.box(MP42.types.fiel, new Uint8Array([1, 0])));
      } else if (track.sarRatio && track.sarRatio.length > 1) {
        boxes.push(MP42.pasp(track.sarRatio));
      }
      return MP42.box.apply(MP42, [typ].concat(boxes));
    }
  }, {
    key: "avcC",
    value: function avcC(track) {
      var _concat$concat2, _ref3;
      var sps = [];
      var pps = [];
      var len;
      track.sps.forEach(function(s) {
        len = s.byteLength;
        sps.push(len >>> 8 & 255);
        sps.push(len & 255);
        sps.push.apply(sps, _rollupPluginBabelHelpers_toConsumableArray(s));
      });
      track.pps.forEach(function(p) {
        len = p.byteLength;
        pps.push(len >>> 8 & 255);
        pps.push(len & 255);
        pps.push.apply(pps, _rollupPluginBabelHelpers_toConsumableArray(p));
      });
      return MP42.box(MP42.types.avcC, new Uint8Array((_concat$concat2 = (_ref3 = [
        1,
        sps[3],
        sps[4],
        sps[5],
        252 | 3,
        224 | track.sps.length
      ]).concat.apply(_ref3, sps).concat([track.pps.length])).concat.apply(_concat$concat2, pps)));
    }
  }, {
    key: "vvcC",
    value: function vvcC(track) {
      var vvcC2 = track.vvcC;
      return MP42.box(MP42.types.bv2C, new Uint8Array(vvcC2));
    }
  }, {
    key: "hvcC",
    value: function hvcC(track) {
      var hvcC2 = track.hvcC;
      if (hvcC2 instanceof ArrayBuffer || hvcC2 instanceof Uint8Array)
        return hvcC2;
      var vps = track.vps, sps = track.sps, pps = track.pps;
      var data;
      if (hvcC2) {
        var pcf = hvcC2.generalProfileCompatibilityFlags;
        var cif = hvcC2.generalConstraintIndicatorFlags;
        var numOfArrays = (vps.length && 1) + (sps.length && 1) + (pps.length && 1);
        data = [
          1,
          hvcC2.generalProfileSpace << 6 | hvcC2.generalTierFlag << 5 | hvcC2.generalProfileIdc,
          pcf >>> 24,
          pcf >>> 16,
          pcf >>> 8,
          pcf,
          cif[0],
          cif[1],
          cif[2],
          cif[3],
          cif[4],
          cif[5],
          hvcC2.generalLevelIdc,
          240,
          0,
          252,
          hvcC2.chromaFormatIdc | 252,
          hvcC2.bitDepthLumaMinus8 | 248,
          hvcC2.bitDepthChromaMinus8 | 248,
          0,
          0,
          hvcC2.numTemporalLayers << 3 | hvcC2.temporalIdNested << 2 | 3,
          numOfArrays
        ];
        var write = function write2(x) {
          var _data;
          data.push(x.length >> 8, x.length);
          (_data = data).push.apply(_data, _rollupPluginBabelHelpers_toConsumableArray(x));
        };
        if (vps.length) {
          data.push(160, 0, vps.length);
          vps.forEach(write);
        }
        if (sps.length) {
          data.push(161, 0, sps.length);
          sps.forEach(write);
        }
        if (pps.length) {
          data.push(162, 0, pps.length);
          pps.forEach(write);
        }
      } else {
        data = [
          1,
          1,
          96,
          0,
          0,
          0,
          144,
          0,
          0,
          0,
          0,
          0,
          93,
          240,
          0,
          252,
          253,
          248,
          248,
          0,
          0,
          15,
          3,
          160,
          0,
          1,
          0,
          24,
          64,
          1,
          12,
          1,
          255,
          255,
          1,
          96,
          0,
          0,
          3,
          0,
          144,
          0,
          0,
          3,
          0,
          0,
          3,
          0,
          93,
          153,
          152,
          9,
          161,
          0,
          1,
          0,
          45,
          66,
          1,
          1,
          1,
          96,
          0,
          0,
          3,
          0,
          144,
          0,
          0,
          3,
          0,
          0,
          3,
          0,
          93,
          160,
          2,
          128,
          128,
          45,
          22,
          89,
          153,
          164,
          147,
          43,
          154,
          128,
          128,
          128,
          130,
          0,
          0,
          3,
          0,
          2,
          0,
          0,
          3,
          0,
          50,
          16,
          162,
          0,
          1,
          0,
          7,
          68,
          1,
          193,
          114,
          180,
          98,
          64
        ];
      }
      return MP42.box(MP42.types.hvcC, new Uint8Array(data));
    }
  }, {
    key: "pasp",
    value: function pasp(_ref4) {
      var _ref5 = _rollupPluginBabelHelpers_slicedToArray(_ref4, 2), hSpacing = _ref5[0], vSpacing = _ref5[1];
      return MP42.box(MP42.types.pasp, new Uint8Array([hSpacing >> 24, hSpacing >> 16 & 255, hSpacing >> 8 & 255, hSpacing & 255, vSpacing >> 24, vSpacing >> 16 & 255, vSpacing >> 8 & 255, vSpacing & 255]));
    }
  }, {
    key: "mp4a",
    value: function mp4a(track) {
      return MP42.box(MP42.types.mp4a, new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        track.channelCount,
        0,
        16,
        0,
        0,
        0,
        0,
        track.sampleRate >> 8 & 255,
        track.sampleRate & 255,
        0,
        0
      ]), track.config.length ? MP42.esds(track.config) : void 0);
    }
  }, {
    key: "esds",
    value: function esds(config) {
      var len = config.length;
      var esds2 = MP42.box(MP42.types.esds, new Uint8Array([
        0,
        0,
        0,
        0,
        3,
        23 + len,
        0,
        0,
        0,
        4,
        15 + len,
        64,
        21,
        0,
        6,
        0,
        0,
        0,
        218,
        192,
        0,
        0,
        218,
        192,
        5
      ].concat([len]).concat(config).concat(
        [6, 1, 2]
      )));
      return esds2;
    }
  }, {
    key: "mvex",
    value: function mvex(tracks) {
      var mvex2 = MP42.box.apply(MP42, [MP42.types.mvex].concat(_rollupPluginBabelHelpers_toConsumableArray(tracks.map(function(t) {
        return MP42.trex(t.id);
      }))));
      return mvex2;
    }
  }, {
    key: "trex",
    value: function trex(id) {
      var trex2 = MP42.box(MP42.types.trex, new Uint8Array([
        0,
        0,
        0,
        0,
        id >> 24,
        id >> 16 & 255,
        id >> 8 & 255,
        id & 255,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        1
      ]));
      return trex2;
    }
  }, {
    key: "trex1",
    value: function trex1(id) {
      var trex = MP42.box(MP42.types.trex, new Uint8Array([
        0,
        0,
        0,
        0,
        id >> 24,
        id >> 16 & 255,
        id >> 8 & 255,
        id & 255,
        0,
        0,
        0,
        1,
        0,
        0,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0
      ]));
      return trex;
    }
  }, {
    key: "trex2",
    value: function trex2(id) {
      var trex = MP42.box(MP42.types.trex, new Uint8Array([
        0,
        0,
        0,
        0,
        id >> 24,
        id >> 16 & 255,
        id >> 8 & 255,
        id & 255,
        0,
        0,
        0,
        1,
        0,
        0,
        4,
        0,
        0,
        0,
        0,
        0,
        2,
        0,
        0,
        0
      ]));
      return trex;
    }
  }, {
    key: "moof",
    value: function moof(tracks) {
      var moof2 = MP42.box.apply(MP42, [MP42.types.moof, MP42.mfhd(tracks[0].samples ? tracks[0].samples[0].gopId : 0)].concat(_rollupPluginBabelHelpers_toConsumableArray(tracks.map(function(t) {
        return MP42.traf(t);
      }))));
      return moof2;
    }
  }, {
    key: "mfhd",
    value: function mfhd(sequenceNumber) {
      var mfhd2 = MP42.box(MP42.types.mfhd, new Uint8Array([
        0,
        0,
        0,
        0,
        sequenceNumber >> 24,
        sequenceNumber >> 16 & 255,
        sequenceNumber >> 8 & 255,
        sequenceNumber & 255
      ]));
      return mfhd2;
    }
  }, {
    key: "traf",
    value: function traf(track) {
      var tfhd = MP42.tfhd(track.id);
      var tfdt = MP42.tfdt(track.baseMediaDecodeTime);
      var sencLength = 0;
      var samples;
      if (track.isVideo && track.videoSenc) {
        samples = track.videoSenc;
        samples.forEach(function(item) {
          sencLength = sencLength + 8;
          if (item.subsamples && item.subsamples.length) {
            sencLength = sencLength + 2;
            sencLength = sencLength + item.subsamples.length * 6;
          }
        });
      }
      track.videoSencLength = sencLength;
      if (!track.useEME || !track.isVideoEncryption && !track.isAudioEncryption) {
        var sdtp = MP42.sdtp(track);
        var offset = 16 + 20 + 8 + 16 + 8 + 8;
        return MP42.box(MP42.types.traf, tfhd, tfdt, sdtp, MP42.trun(track.samples, sdtp.byteLength + offset));
      } else if (track.isVideoEncryption) {
        if (track.isVideo) {
          var saiz = MP42.saiz(track);
          var saio = MP42.saio(track);
          var trun = MP42.trun1(track);
          var senc = MP42.senc(track);
          var _traf = MP42.box(MP42.types.traf, tfhd, tfdt, saiz, saio, trun, senc);
          return _traf;
        } else {
          if (!track.isAudioEncryption) {
            var sbgp = MP42.sbgp();
            var _trun = MP42.trun1(track);
            return MP42.box(MP42.types.traf, tfhd, tfdt, sbgp, _trun);
          } else {
            var _sbgp = MP42.sbgp();
            var _saiz = MP42.saiz(track);
            var _saio = MP42.saio(track);
            var _senc = MP42.senc(track);
            var _trun2 = MP42.trun1(track);
            var _traf2 = MP42.box(MP42.types.traf, tfhd, tfdt, _sbgp, _saiz, _saio, _senc, _trun2);
            return _traf2;
          }
        }
      } else {
        if (track.isVideo) {
          var _trun3 = MP42.trun1(track);
          return MP42.box(MP42.types.traf, tfhd, tfdt, _trun3);
        } else {
          var _sbgp2 = MP42.sbgp();
          var _saiz2 = MP42.saiz(track);
          var _saio2 = MP42.saio(track);
          var _senc2 = MP42.senc(track);
          var _trun4 = MP42.trun1(track);
          var _traf3 = MP42.box(MP42.types.traf, tfhd, tfdt, _sbgp2, _saiz2, _saio2, _senc2, _trun4);
          return _traf3;
        }
      }
    }
  }, {
    key: "sdtp",
    value: function sdtp(data) {
      var buffer = new buffer_Buffer();
      data.samples.forEach(function(item) {
        buffer.write(new Uint8Array(data.isVideo ? [item.keyframe ? 32 : 16] : [16]));
      });
      return MP42.box(MP42.types.sdtp, this.extension(0, 0), buffer.buffer);
    }
  }, {
    key: "trun1",
    value: function trun1(data) {
      var buffer = new buffer_Buffer();
      var sampleCount = buffer_Buffer.writeUint32(data.samples.length);
      var baseOffset = 16 + 20 + 8 + 16 + 8 + 8;
      var offset = null;
      if (data.isVideo) {
        var sencLength = data.videoSencLength;
        offset = buffer_Buffer.writeUint32(baseOffset + data.samples.length * 16 + sencLength + 77);
        if (!data.isVideoEncryption && data.isAudioEncryption) {
          offset = buffer_Buffer.writeUint32(baseOffset + data.samples.length * 16 + 20);
        }
      } else {
        var len = baseOffset + data.samples.length * 12 + 52;
        if (data.isAudioEncryption) {
          len = baseOffset + data.samples.length * 12 + 8 * data.audioSenc.length + 105;
        }
        offset = buffer_Buffer.writeUint32(len);
      }
      data.samples.forEach(function(item) {
        buffer.write(buffer_Buffer.writeUint32(item.duration));
        buffer.write(buffer_Buffer.writeUint32(item.size));
        buffer.write(buffer_Buffer.writeUint32(item.keyframe ? 33554432 : 65536));
        if (data.isVideo) {
          buffer.write(buffer_Buffer.writeUint32(item.cts ? item.cts : 0));
        }
      });
      return MP42.box(MP42.types.trun, this.extension(0, data.flags), sampleCount, offset, buffer.buffer);
    }
  }, {
    key: "senc",
    value: function senc(data) {
      var buffer = new buffer_Buffer();
      var len = data.samples.length;
      var ceil = data.isVideo ? 16 : 8;
      var flag = data.isVideo ? 2 : 0;
      var samples = [];
      var samplesLength = 0;
      if (data.isVideo) {
        samples = data.videoSenc;
        samplesLength = data.videoSencLength;
      } else {
        samples = data.audioSenc;
      }
      samplesLength = samplesLength || ceil * len;
      buffer.write(buffer_Buffer.writeUint32(16 + samplesLength), MP42.types.senc, this.extension(0, flag));
      buffer.write(buffer_Buffer.writeUint32(len));
      samples.forEach(function(item) {
        for (var i = 0; i < item.InitializationVector.length; i++) {
          buffer.write(new Uint8Array([item.InitializationVector[i]]));
        }
        if (item.subsamples && item.subsamples.length) {
          buffer.write(buffer_Buffer.writeUint16(item.subsamples.length));
          item.subsamples.forEach(function(value) {
            buffer.write(buffer_Buffer.writeUint16(value.BytesOfClearData));
            buffer.write(buffer_Buffer.writeUint32(value.BytesOfProtectedData));
          });
        }
      });
      return buffer.buffer;
    }
  }, {
    key: "saio",
    value: function saio(data) {
      var length = data.samples.length * 12 + 141;
      if (!data.isVideo && data.isAudioEncryption) {
        length = 149;
      }
      var content = new Uint8Array([1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, length >> 24 & 255, length >> 16 & 255, length >> 8 & 255, length & 255]);
      return MP42.box(MP42.types.saio, content);
    }
  }, {
    key: "saiz",
    value: function saiz(data) {
      var samplesLength = data.samples.length;
      var content = new Uint8Array([
        0,
        0,
        0,
        0,
        16,
        samplesLength >> 24 & 255,
        samplesLength >> 16 & 255,
        samplesLength >> 8 & 255,
        samplesLength & 255
      ]);
      return MP42.box(MP42.types.saiz, content);
    }
  }, {
    key: "sbgp",
    value: function sbgp() {
      var content = new Uint8Array([
        114,
        111,
        108,
        108,
        0,
        0,
        0,
        1,
        0,
        0,
        1,
        25,
        0,
        0,
        0,
        1
      ]);
      return MP42.box(MP42.types.sbgp, this.extension(0, 0), content);
    }
  }, {
    key: "extension",
    value: function extension(version, flag) {
      return new Uint8Array([version, flag >> 16 & 255, flag >> 8 & 255, flag & 255]);
    }
  }, {
    key: "tfhd",
    value: function tfhd(id) {
      return MP42.box(MP42.types.tfhd, new Uint8Array([
        0,
        0,
        0,
        0,
        id >> 24,
        id >> 16 & 255,
        id >> 8 & 255,
        id & 255
      ]));
    }
  }, {
    key: "tfdt",
    value: function tfdt(baseMediaDecodeTime) {
      var upperWordBaseMediaDecodeTime = Math.floor(baseMediaDecodeTime / (UINT32_MAX + 1));
      var lowerWordBaseMediaDecodeTime = Math.floor(baseMediaDecodeTime % (UINT32_MAX + 1));
      return MP42.box(MP42.types.tfdt, new Uint8Array([
        1,
        0,
        0,
        0,
        upperWordBaseMediaDecodeTime >> 24,
        upperWordBaseMediaDecodeTime >> 16 & 255,
        upperWordBaseMediaDecodeTime >> 8 & 255,
        upperWordBaseMediaDecodeTime & 255,
        lowerWordBaseMediaDecodeTime >> 24,
        lowerWordBaseMediaDecodeTime >> 16 & 255,
        lowerWordBaseMediaDecodeTime >> 8 & 255,
        lowerWordBaseMediaDecodeTime & 255
      ]));
    }
  }, {
    key: "trun",
    value: function trun(samples, offset) {
      var sampleLen = samples.length;
      var dataLen = 12 + 16 * sampleLen;
      offset += 8 + dataLen;
      var data = new Uint8Array(dataLen);
      data.set([
        0,
        0,
        15,
        1,
        sampleLen >>> 24 & 255,
        sampleLen >>> 16 & 255,
        sampleLen >>> 8 & 255,
        sampleLen & 255,
        offset >>> 24 & 255,
        offset >>> 16 & 255,
        offset >>> 8 & 255,
        offset & 255
      ], 0);
      for (var i = 0; i < sampleLen; i++) {
        var _samples$i = samples[i], duration = _samples$i.duration, size = _samples$i.size, _samples$i$flag = _samples$i.flag, flag = _samples$i$flag === void 0 ? {} : _samples$i$flag, _samples$i$cts = _samples$i.cts, cts = _samples$i$cts === void 0 ? 0 : _samples$i$cts;
        data.set([
          duration >>> 24 & 255,
          duration >>> 16 & 255,
          duration >>> 8 & 255,
          duration & 255,
          size >>> 24 & 255,
          size >>> 16 & 255,
          size >>> 8 & 255,
          size & 255,
          flag.isLeading << 2 | (flag.dependsOn === null || flag.dependsOn === void 0 ? 1 : flag.dependsOn),
          flag.isDependedOn << 6 | flag.hasRedundancy << 4 | flag.paddingValue << 1 | (flag.isNonSyncSample === null || flag.isNonSyncSample === void 0 ? 1 : flag.isNonSyncSample),
          flag.degradationPriority & 240 << 8,
          flag.degradationPriority & 15,
          cts >>> 24 & 255,
          cts >>> 16 & 255,
          cts >>> 8 & 255,
          cts & 255
        ], 12 + 16 * i);
      }
      return MP42.box(MP42.types.trun, data);
    }
  }, {
    key: "moovMP4",
    value: function moovMP4(tracks) {
      return MP42.box.apply(MP42, [MP42.types.moov, MP42.mvhd(tracks[0].duration, tracks[0].timescale)].concat(_rollupPluginBabelHelpers_toConsumableArray(tracks.map(function(t) {
        return MP42.trackMP4(t);
      }))));
    }
  }, {
    key: "trackMP4",
    value: function trackMP4(track) {
      return MP42.box(MP42.types.trak, MP42.tkhd(track.id, track.duration, track.width, track.height), MP42.mdiaMP4(track));
    }
  }, {
    key: "mdiaMP4",
    value: function mdiaMP4(track) {
      return MP42.box(MP42.types.mdia, MP42.mdhd(track.duration, track.timescale), MP42.hdlr(track.type), MP42.minfMP4(track));
    }
  }, {
    key: "minfMP4",
    value: function minfMP4(track) {
      return MP42.box(MP42.types.minf, track.type === TrackType.VIDEO ? MP42.VMHD : MP42.SMHD, MP42.DINF, MP42.stblMP4(track));
    }
  }, {
    key: "stblMP4",
    value: function stblMP4(track) {
      var ext = track.ext;
      var boxes = [MP42.stsd(track), MP42.stts(ext.stts), MP42.stsc(ext.stsc), MP42.stsz(ext.stsz), MP42.stco(ext.stco)];
      if (ext.stss.length) {
        boxes.push(MP42.stss(ext.stss));
      }
      if (ext.ctts.length) {
        boxes.push(MP42.ctts(ext.ctts));
      }
      return MP42.box.apply(MP42, [MP42.types.stbl].concat(boxes));
    }
  }, {
    key: "stts",
    value: function stts(samples) {
      var len = samples.length;
      var data = new Uint8Array(8 * len);
      var offset = 0;
      samples.forEach(function(_ref6) {
        var value = _ref6.value, count = _ref6.count;
        data.set([count >> 24, count >> 16 & 255, count >> 8 & 255, count & 255, value >> 24, value >> 16 & 255, value >> 8 & 255, value & 255], offset);
        offset += 8;
      });
      return MP42.box(MP42.types.stts, utils_concatUint8Array(new Uint8Array([0, 0, 0, 0, len >> 24, len >> 16 & 255, len >> 8 & 255, len & 255]), data));
    }
  }, {
    key: "stsc",
    value: function stsc(entries) {
      var len = entries.length;
      var data = new Uint8Array(12 * len);
      var offset = 0;
      entries.forEach(function(_ref7) {
        var firstChunk = _ref7.firstChunk, samplesPerChunk = _ref7.samplesPerChunk, sampleDescIndex = _ref7.sampleDescIndex;
        data.set([firstChunk >> 24, firstChunk >> 16 & 255, firstChunk >> 8 & 255, firstChunk & 255, samplesPerChunk >> 24, samplesPerChunk >> 16 & 255, samplesPerChunk >> 8 & 255, samplesPerChunk & 255, sampleDescIndex >> 24, sampleDescIndex >> 16 & 255, sampleDescIndex >> 8 & 255, sampleDescIndex & 255], offset);
        offset += 12;
      });
      return MP42.box(MP42.types.stsc, utils_concatUint8Array(new Uint8Array([0, 0, 0, 0, len >> 24, len >> 16 & 255, len >> 8 & 255, len & 255]), data));
    }
  }, {
    key: "stsz",
    value: function stsz(samplesSizes) {
      var len = samplesSizes.length;
      var data = new Uint8Array(4 * len);
      var offset = 0;
      samplesSizes.forEach(function(x) {
        data.set([x >> 24, x >> 16 & 255, x >> 8 & 255, x & 255], offset);
        offset += 4;
      });
      return MP42.box(MP42.types.stsz, utils_concatUint8Array(new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, len >> 24, len >> 16 & 255, len >> 8 & 255, len & 255]), data));
    }
  }, {
    key: "stco",
    value: function stco(offsets) {
      var len = offsets.length;
      var data = new Uint8Array(4 * len);
      var offset = 0;
      offsets.forEach(function(x) {
        data.set([x >> 24, x >> 16 & 255, x >> 8 & 255, x & 255], offset);
        offset += 4;
      });
      return MP42.box(MP42.types.stco, utils_concatUint8Array(new Uint8Array([0, 0, 0, 0, len >> 24, len >> 16 & 255, len >> 8 & 255, len & 255]), data));
    }
  }, {
    key: "stss",
    value: function stss(keyframeIndexes) {
      var len = keyframeIndexes.length;
      var data = new Uint8Array(4 * len);
      var offset = 0;
      keyframeIndexes.forEach(function(x) {
        data.set([x >> 24, x >> 16 & 255, x >> 8 & 255, x & 255], offset);
        offset += 4;
      });
      return MP42.box(MP42.types.stss, utils_concatUint8Array(new Uint8Array([0, 0, 0, 0, len >> 24, len >> 16 & 255, len >> 8 & 255, len & 255]), data));
    }
  }, {
    key: "ctts",
    value: function ctts(samples) {
      var len = samples.length;
      var data = new Uint8Array(8 * len);
      var offset = 0;
      samples.forEach(function(_ref8) {
        var value = _ref8.value, count = _ref8.count;
        data.set([count >> 24, count >> 16 & 255, count >> 8 & 255, count & 255, value >> 24, value >> 16 & 255, value >> 8 & 255, value & 255], offset);
        offset += 8;
      });
      return MP42.box(MP42.types.ctts, utils_concatUint8Array(new Uint8Array([0, 0, 0, 0, len >> 24, len >> 16 & 255, len >> 8 & 255, len & 255]), data));
    }
  }, {
    key: "styp",
    value: function styp() {
      return MP42.box(MP42.types.styp, new Uint8Array([109, 115, 100, 104, 0, 0, 0, 0, 109, 115, 100, 104, 109, 115, 105, 120]));
    }
  }, {
    key: "sidx",
    value: function sidx(data) {
      var timescale = data.timescale;
      var duration = data.samples[0].duration;
      var durationCount = duration * data.samples.length;
      var earliestTime = data.samples[0].sampleOffset * duration;
      var mdatSize = 8;
      data.samples.forEach(function(item) {
        mdatSize += item.size;
      });
      var length = 0;
      if (data.isVideo) {
        var sencLength = 0;
        var samples;
        if (data.videoSenc) {
          samples = data.videoSenc;
        }
        if (data.isVideo) {
          samples.forEach(function(item) {
            sencLength = sencLength + 8;
            if (item.subsamples && item.subsamples.length) {
              sencLength = sencLength + 2;
              sencLength = sencLength + item.subsamples.length * 6;
            }
          });
        }
        data.videoSencLength = sencLength;
        length = mdatSize + 141 + data.samples.length * 16 + sencLength;
        if (data.useEME && data.isAudioEncryption && !data.isVideoEncryption) {
          length = mdatSize + data.samples.length * 16 + 84;
        }
      } else {
        length = mdatSize + 116 + data.samples.length * 12;
        if (data.useEME && data.isAudioEncryption) {
          length = mdatSize + 169 + data.samples.length * 12 + 8 * data.audioSenc.length;
        }
      }
      var content = new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        data.id & 255,
        timescale >> 24 & 255,
        timescale >> 16 & 255,
        timescale >> 8 & 255,
        timescale & 255,
        earliestTime >> 24 & 255,
        earliestTime >> 16 & 255,
        earliestTime >> 8 & 255,
        earliestTime & 255,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        length >> 16 & 255,
        length >> 8 & 255,
        length & 255,
        durationCount >> 24 & 255,
        durationCount >> 16 & 255,
        durationCount >> 8 & 255,
        durationCount & 255,
        144,
        0,
        0,
        0
      ]);
      return MP42.box(MP42.types.sidx, content);
    }
  }, {
    key: "mdat",
    value: function mdat(data) {
      var mdat2 = MP42.box(MP42.types.mdat, data);
      return mdat2;
    }
  }]);
}();
_MP = MP4;
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "types", ["av01", "av1C", "avc1", "avcC", "hvc1", "hvcC", "dinf", "dref", "edts", "elst", "esds", "ftyp", "hdlr", "mdat", "mdhd", "mdia", "mfhd", "minf", "moof", "moov", "mp4a", "mvex", "mvhd", "pasp", "stbl", "stco", "stsc", "stsd", "stsz", "stts", "tfdt", "tfhd", "traf", "trak", "trex", "tkhd", "vmhd", "smhd", "ctts", "stss", "styp", "pssh", "sidx", "sbgp", "saiz", "saio", "senc", "trun", "encv", "enca", "sinf", "btrt", "frma", "tenc", "schm", "schi", "mehd", "fiel", "sdtp", "bvc2", "bv2C"].reduce(function(p, c) {
  p[c] = [c.charCodeAt(0), c.charCodeAt(1), c.charCodeAt(2), c.charCodeAt(3)];
  return p;
}, /* @__PURE__ */ Object.create(null)));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "HDLR_TYPES", {
  video: new Uint8Array([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    118,
    105,
    100,
    101,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    86,
    105,
    100,
    101,
    111,
    72,
    97,
    110,
    100,
    108,
    101,
    114,
    0
  ]),
  audio: new Uint8Array([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    115,
    111,
    117,
    110,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    83,
    111,
    117,
    110,
    100,
    72,
    97,
    110,
    100,
    108,
    101,
    114,
    0
  ])
});
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "FTYPAVC1", _MP.box(_MP.types.ftyp, new Uint8Array([
  105,
  115,
  111,
  109,
  0,
  0,
  0,
  1,
  105,
  115,
  111,
  109,
  97,
  118,
  99,
  49
])));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "FTYPHEV1", _MP.box(_MP.types.ftyp, new Uint8Array([
  105,
  115,
  111,
  109,
  0,
  0,
  0,
  1,
  105,
  115,
  111,
  109,
  104,
  101,
  118,
  49
])));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "DINF", _MP.box(_MP.types.dinf, _MP.box(_MP.types.dref, new Uint8Array([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  12,
  117,
  114,
  108,
  32,
  0,
  0,
  0,
  1
]))));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "VMHD", _MP.box(_MP.types.vmhd, new Uint8Array([
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
])));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "SMHD", _MP.box(_MP.types.smhd, new Uint8Array([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
])));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "StblTable", new Uint8Array([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
]));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "STTS", _MP.box(_MP.types.stts, _MP.StblTable));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "STSC", _MP.box(_MP.types.stsc, _MP.StblTable));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "STSZ", _MP.box(_MP.types.stsz, new Uint8Array([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
])));
es_virtual_rollupPluginBabelHelpers_defineProperty(MP4, "STCO", _MP.box(_MP.types.stco, _MP.StblTable));


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/fmp4-remuxer.js




var FMP4Remuxer = /* @__PURE__ */ function() {
  function FMP4Remuxer2(videoTrack, audioTrack, options) {
    es_virtual_rollupPluginBabelHelpers_classCallCheck(this, FMP4Remuxer2);
    this.videoTrack = videoTrack;
    this.audioTrack = audioTrack;
    var browserVersions = /Chrome\/([^.]+)/.exec(navigator.userAgent);
    this.forceFirstIDR = browserVersions && Number(browserVersions[1]) < 50;
    this.log = new logger_Logger("FMP4Remuxer", options && options.openLog ? !options.openLog : true);
  }
  return es_virtual_rollupPluginBabelHelpers_createClass(FMP4Remuxer2, [{
    key: "remux",
    value: function remux() {
      var createInit = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
      var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      var videoTrack = this.videoTrack;
      var audioTrack = this.audioTrack;
      var hasVideo = videoTrack.exist();
      var hasAudio = audioTrack.exist();
      var videoInitSegment;
      var audioInitSegment;
      var initSegment;
      var tracks = [];
      if (createInit) {
        if (options && options.initMerge) {
          if (hasVideo) {
            tracks.push(this.videoTrack);
          }
          if (hasAudio) {
            tracks.push(this.audioTrack);
          }
          initSegment = MP4.initSegment(tracks);
        } else {
          if (hasVideo)
            videoInitSegment = MP4.initSegment([this.videoTrack]);
          if (hasAudio)
            audioInitSegment = MP4.initSegment([this.audioTrack]);
        }
      }
      var videoSegment;
      var audioSegment;
      if (hasVideo && videoTrack.hasSample()) {
        videoSegment = this._remuxVideo();
      }
      if (hasAudio && audioTrack.hasSample()) {
        audioSegment = this._remuxAudio();
      }
      videoTrack.samples = [];
      audioTrack.samples = [];
      return {
        initSegment,
        videoInitSegment,
        audioInitSegment,
        videoSegment,
        audioSegment
      };
    }
  }, {
    key: "_remuxVideo",
    value: function _remuxVideo() {
      var track = this.videoTrack;
      if (this.forceFirstIDR) {
        track.samples[0].flag = {
          dependsOn: 2,
          isNonSyncSample: 0
        };
      }
      var samples = track.samples;
      var isAV01 = /av01/.test(track.codec);
      var mdatSize = 0;
      if (isAV01) {
        samples.forEach(function(s) {
          mdatSize += s.data.byteLength;
        });
      } else {
        samples.forEach(function(s) {
          mdatSize += s.units.reduce(function(t, c) {
            return t + c.byteLength;
          }, 0);
          mdatSize += s.units.length * 4;
        });
      }
      var mdata = new Uint8Array(mdatSize);
      if (isAV01) {
        for (var i = 0, l = samples.length, offset = 0, sample; i < l; i++) {
          sample = samples[i];
          mdata.set(sample.data, offset);
          sample.size = sample.data.byteLength;
          offset += sample.size;
        }
      } else {
        var mdatView = new DataView(mdata.buffer);
        var _loop = function _loop2(_offset2, _sample2) {
          _sample2 = samples[_i];
          var sampleSize = 0;
          _sample2.units.forEach(function(u) {
            mdatView.setUint32(_offset2, u.byteLength);
            _offset2 += 4;
            mdata.set(u, _offset2);
            _offset2 += u.byteLength;
            sampleSize += 4 + u.byteLength;
          });
          _sample2.size = sampleSize;
          _offset = _offset2, _sample = _sample2;
        };
        for (var _i = 0, _l = samples.length, _offset = 0, _sample; _i < _l; _i++) {
          _loop(_offset, _sample);
        }
      }
      var mdat = MP4.mdat(mdata);
      var moof = MP4.moof([track]);
      return utils_concatUint8Array(moof, mdat);
    }
  }, {
    key: "_remuxAudio",
    value: function _remuxAudio() {
      var track = this.audioTrack;
      var mdata = new Uint8Array(track.samples.reduce(function(t, c) {
        return t + c.size;
      }, 0));
      track.samples.reduce(function(offset, s) {
        mdata.set(s.data, offset);
        return offset + s.size;
      }, 0);
      var mdat = MP4.mdat(mdata);
      var moof = MP4.moof([track]);
      return utils_concatUint8Array(moof, mdat);
    }
  }, {
    key: "reset",
    value: function reset() {
      this.videoTrack.reset();
      this.audioTrack.reset();
    }
  }]);
}();


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-encrypt-mp4@0.2.18_@byted+ttplayer-xg@3.0.28/node_modules/@byted/ttplayer-encrypt-mp4/dist/preloader-B9mJP-HW.js
var preloader_B9mJP_HW_We = Object.defineProperty;
var preloader_B9mJP_HW_qe = (n, a, e) => a in n ? preloader_B9mJP_HW_We(n, a, { enumerable: !0, configurable: !0, writable: !0, value: e }) : n[a] = e;
var preloader_B9mJP_HW_$ = (n, a, e) => preloader_B9mJP_HW_qe(n, typeof a != "symbol" ? a + "" : a, e);






const Bt = {
  MEDIA_EXPIRED: "MEDIA_EXPIRED",
  INIT_FAIL: "INIT_FAIL",
  PARSE_ERROR: "PARSE_ERROR",
  PLAYER_LOG: "PLAYER_LOG",
  BUFFERED_RESET: "BUFFERED_RESET"
}, preloader_B9mJP_HW_se = "real_time_speed", preloader_B9mJP_HW_Ut = "is unsupported", Gt = "buffer_control", Ft = {
  WAITING: "waiting",
  PLAYING: "playing"
}, preloader_B9mJP_HW_S = {
  CDN: "cdn",
  PCDN: "pcdn"
}, $t = /* @__PURE__ */ new Map(), preloader_B9mJP_HW_j = /* @__PURE__ */ new Map(), preloader_B9mJP_HW_tt = /* @__PURE__ */ new Map(), preloader_B9mJP_HW_ne = 10, zt = 2, Vt = 10, preloader_B9mJP_HW_xe = {
  GOP: "gop",
  SIZE: "size"
}, Ht = {
  BUFFER_CONTROLS: "buffer_control"
}, Kt = "timer_update", preloader_B9mJP_HW_Se = 5, Wt = {
  H264: "h264",
  H265: "h265",
  H266: "h266"
}, preloader_B9mJP_HW_Ae = "0.2.18", preloader_B9mJP_HW_V = {
  416: ERR_CODE[ERR.NETWROK_RANGE_NOT_SATISFIABLE],
  // -499899
  403: ERR_CODE[ERR.NETWORK_FORBIDDEN],
  // -499897,
  404: ERR_CODE[ERR.NETWORK_NOTFOUND],
  // -499896,
  timeout: ERR_CODE[ERR.NETWORK_TIMEOUT],
  // -499895,
  "4xx": `${ERR_CODE[ERR.NETWORK]}4XX`,
  // -499894,
  "5xx": `${ERR_CODE[ERR.NETWORK]}5XX`,
  // -499893,
  networkError: ERR_CODE[ERR.NETWORK],
  // -499892,
  contentError: `${ERR_CODE[ERR.NETWORK]}contentError`,
  // -499891,
  mse: ERR_CODE[ERR.MEDIA][ERR.SUB_TYPES.MSE_OTHER],
  // -499971,
  mseOpen: ERR_CODE[ERR.MEDIA][ERR.SUB_TYPES.MSE_ADD_SB],
  // -499972,
  mseAppend: ERR_CODE[ERR.MEDIA][ERR.SUB_TYPES.MSE_APPEND_BUFFER],
  // -499973,
  mse_hijack: ERR_CODE[ERR.MEDIA][ERR.SUB_TYPES.MSE_HIJACK],
  // -499974,
  eme_hijack: ERR_CODE[ERR.MEDIA][ERR.SUB_TYPES.EME_HIJACK],
  // -499975,
  metaError: ERR_CODE[ERR.DEMUX][ERR.SUB_TYPES.MP4],
  // -499985,
  muxError: ERR_CODE[ERR.REMUX][ERR.SUB_TYPES.FMP4],
  // -499986,
  other: ERR_CODE[ERR.OTHER],
  // -499989,
  waitTimeout: ERR_CODE[ERR.RUNTIME][ERR.SUB_TYPES.BUFFERBREAK_ERROR],
  // -499791,
  waitTimeoutWithHidden: ERR_CODE[ERR.RUNTIME][ERR.SUB_TYPES.WAITING_TIMEOUT_ERROR],
  drm: ERR_CODE[ERR.DRM][ERR.SUB_TYPES.LICENSE]
}, preloader_B9mJP_HW_De = ERR;
function preloader_B9mJP_HW_it(n) {
  return preloader_B9mJP_HW_V[n] || n;
}
class preloader_B9mJP_HW_st {
  constructor(a, e, t) {
    let i = 0, s = 0;
    t && t.range && t.range.length > 1 && (i = t.range[0], s = t.range[1]);
    const r = preloader_B9mJP_HW_it(e);
    return {
      errorCode: r,
      errorType: a,
      // errorTypeCode: ERROR_TYPES[type],
      errorMessage: (t == null ? void 0 : t.httpText) || (t == null ? void 0 : t.message),
      url: t == null ? void 0 : t.url,
      httpCode: e,
      version: preloader_B9mJP_HW_Ae,
      rangeStart: i,
      rangeEnd: s,
      ext: t,
      mediaError: {
        code: r,
        message: (t == null ? void 0 : t.httpText) || (t == null ? void 0 : t.message)
      }
    };
  }
}
class preloader_B9mJP_HW_Oe {
  constructor(a, e, t) {
    return {
      errorCode: e,
      errorType: a,
      // errorTypeCode: ERROR_TYPES[type],
      version: preloader_B9mJP_HW_Ae,
      errorMessage: t.msg,
      ext: t,
      mediaError: {
        code: e,
        message: t.msg
      }
    };
  }
}
const preloader_B9mJP_HW_Y = [
  { range: [0, 90], size: 600 * 1024 },
  { range: [90, 120], size: 800 * 1024 },
  { range: [120, Number.MAX_VALUE], size: 1e3 * 1024 }
];
function preloader_B9mJP_HW_Be(n, a, e) {
  let t = e > 51200 ? Math.min(e, a) : a;
  if (!n)
    return t;
  for (let i = 0; i < preloader_B9mJP_HW_Y.length; i++)
    if (n >= preloader_B9mJP_HW_Y[i].range[0] && n < preloader_B9mJP_HW_Y[i].range[1]) {
      t = Math.min(Math.max(t, preloader_B9mJP_HW_Y[i].size), e > 0 ? e : a);
      break;
    }
  return t;
}
const preloader_B9mJP_HW_Ue = preloader_B9mJP_HW_ot(), preloader_B9mJP_HW_ae = preloader_B9mJP_HW_Ge(), qt = preloader_B9mJP_HW_ht(), preloader_B9mJP_HW_nt = {
  1: "debug",
  2: "log",
  3: "warn",
  4: "error"
};
function preloader_B9mJP_HW_at() {
  try {
    return typeof localStorage < "u" && "setItem" in window.localStorage && !!window.localStorage.setItem;
  } catch {
    return !1;
  }
}
function preloader_B9mJP_HW_rt() {
  const n = "_localstorage_support_test";
  try {
    return window.localStorage.setItem(n, !0), window.localStorage.removeItem(n), !1;
  } catch {
    return !0;
  }
}
function preloader_B9mJP_HW_Ge() {
  if (preloader_B9mJP_HW_Ue)
    try {
      return !!window.localStorage.getItem("playerlog");
    } catch {
      return !1;
    }
  return !1;
}
function preloader_B9mJP_HW_ot() {
  return preloader_B9mJP_HW_at() && !preloader_B9mJP_HW_rt();
}
function preloader_B9mJP_HW_C(n, a, e, ...t) {
  const i = preloader_B9mJP_HW_nt[a];
  i && n && n[i] && n[i](e, ...t);
}
function preloader_B9mJP_HW_ht() {
  if (preloader_B9mJP_HW_Ue)
    try {
      return !!window.localStorage.getItem("playertestlog");
    } catch {
      return !1;
    }
  return !1;
}
function Jt(n = "div", a = "", e = {}, t = "") {
  const i = document.createElement(n);
  return i.className = t, i.innerHTML = a, Object.keys(e).forEach((s) => {
    const r = s, o = e[s];
    n === "video" || n === "audio" || n === "live-video" ? o && i.setAttribute(r, o) : i.setAttribute(r, o);
  }), i;
}
function preloader_B9mJP_HW_A(n) {
  return Object.prototype.toString.call(n).match(/([^\s.*]+)(?=]$)/g)[0];
}
function preloader_B9mJP_HW_U() {
  try {
    return parseInt(performance.now(), 10);
  } catch {
    return (/* @__PURE__ */ new Date()).getTime();
  }
}
function preloader_B9mJP_HW_Z(n, a) {
  try {
    const e = n.indexOf("?");
    return e < 0 ? Object.keys(a).forEach((t, i) => {
      i === 0 ? n += `?${t}=${a[t]}` : n += `&${t}=${a[t]}`;
    }) : Object.keys(a).forEach((t) => {
      e === n.length - 1 ? n += `${t}=${a[t]}` : n += `&${t}=${a[t]}`;
    }), n;
  } catch {
    return n;
  }
}
function preloader_B9mJP_HW_de(n, a) {
  return Object.keys(a).forEach((e) => {
    const t = preloader_B9mJP_HW_A(a[e]), i = preloader_B9mJP_HW_A(n[e]);
    t === "Array" ? (i !== "Array" && (n[e] = []), n[e].push(...a[e])) : t === "Object" ? (i !== "Object" && (n[e] = {}), preloader_B9mJP_HW_de(n[e], a[e])) : n[e] = a[e];
  }), n;
}
function preloader_B9mJP_HW_lt(n) {
  const a = [];
  if (!n || !n.length || n.length === 0)
    return a;
  for (let e = 0; e < n.length; e++) {
    const t = n[e], i = {};
    for (const s in t)
      Object.prototype.hasOwnProperty.call(t, s) && (i[s] = t[s]);
    a.push(i);
  }
  return a;
}
function preloader_B9mJP_HW_re(n, a) {
  try {
    return !n || !a ? 0 : parseInt(a * n / 8, 10);
  } catch {
    return 0;
  }
}
function preloader_B9mJP_HW_Fe(n, a) {
  const e = [];
  let t = 0;
  n && e.push(n), a && e.push(a), e.every((r) => (r && (t += r.byteLength), !0));
  const i = new Uint8Array(t);
  let s = 0;
  return e.every((r) => (r && (i.set(r, s), s += r.byteLength), !0)), i;
}
function preloader_B9mJP_HW_Ee(n, a, e) {
  let t = null, i = null;
  return n < a.length - 1 ? t = a[n] : t = a[a.length - 1], n < e.length - 1 ? i = e[n] : i = e[e.length - 1], [
    Math.min((t == null ? void 0 : t.range[0]) || 1 / 0, (i == null ? void 0 : i.range[0]) || 1 / 0),
    Math.max(t == null ? void 0 : t.range[1], i == null ? void 0 : i.range[1])
  ];
}
function preloader_B9mJP_HW_X(n) {
  if (preloader_B9mJP_HW_A(n) !== "String" || !n)
    return "";
  const a = n.split("/");
  let e = "";
  return a.length > 3 && a[2] && (e = a[2]), e;
}
function preloader_B9mJP_HW_jt(n) {
  if (!n || preloader_B9mJP_HW_A(n) !== "String")
    return 0;
  let a = 0;
  try {
    const e = new RegExp("(\\?|&)x-tos-expires=([^&]*)(&|$)"), t = n.match(e);
    if (t !== null)
      a = parseInt(t[2], 10);
    else {
      const i = n.split("/");
      i.length > 5 && i[4].length === 8 && (a = parseInt(i[4], 16));
    }
    if (a > 0) {
      const i = parseInt((/* @__PURE__ */ new Date()).getTime() / 1e3, 10);
      return a < i ? 1 : 2;
    }
    return 0;
  } catch {
    return 0;
  }
}
function preloader_B9mJP_HW_Ie(n) {
  let a = 0, e;
  for (; a < preloader_B9mJP_HW_ne; )
    try {
      if (e = new Uint8Array(n), e && e.byteLength > 0)
        break;
      a++;
    } catch {
      a < preloader_B9mJP_HW_ne ? a++ : console.error("repeat data cache  new array failed final", preloader_B9mJP_HW_ne);
    }
  return e;
}
const Yt = {
  playBtnClick: (n, a, e, t) => {
    n.paused || n.waitingMoreBuffer && (n.waitingMoreBuffer = !1), t.call(n, a, e);
  }
}, Xt = {
  waiting: (n, a) => {
    const { player: e, eventName: t } = n;
    e.waitingMoreBuffer = !0, a(t, n);
  },
  play: (n, a) => {
    const { player: e, eventName: t } = n;
    e.waitingMoreBuffer || a(t, n);
  },
  pause: (n, a) => {
    const { player: e, eventName: t } = n;
    e.waitingMoreBuffer || a(t, n);
  },
  seeking: (n, a) => {
    const { player: e, eventName: t } = n;
    e.isSeekingStart = !0, a(t, n);
  },
  progress: (n, a) => {
    preloader_B9mJP_HW_C(">>>>progress");
    const { player: e, eventName: t } = n;
    if (e.waitingMoreBuffer) {
      const i = e.getBufferedRange(e.buffered2);
      i[0] === 0 && i[1] === 0 || (e.inWaitingStart !== void 0 && !e.isSeekingStart ? (preloader_B9mJP_HW_C("progress video waiting end"), i[1] - e.currentTime >= (e.config.bufferWaterLevel || 5) || i[1] > e.duration - 1 ? (preloader_B9mJP_HW_C("progress out bufferWaterLevel"), e.play()) : (preloader_B9mJP_HW_C("progress not out bufferWaterLevel"), e.emit("waiting"))) : (preloader_B9mJP_HW_C("progress startplay or seek ended"), i[1] - e.currentTime >= (e.config.canplayWaterLevel || 1) || i[1] > e.duration - 1 ? (preloader_B9mJP_HW_C("progress out bufferWaterLevel"), e.play()) : (preloader_B9mJP_HW_C("progress not out bufferWaterLevel"), e.emit("waiting"))));
    }
    a(t, n);
  },
  playing: (n, a) => {
    const { player: e, eventName: t } = n;
    preloader_B9mJP_HW_C("playing");
    const i = e.getBufferedRange(e.buffered2);
    if (i[0] === 0 && i[1] === 0) {
      preloader_B9mJP_HW_C("playing currentTime no buffer, not out bufferWaterLevel"), e.waitingMoreBuffer = !0, e.pause(), a.call("waiting", n);
      return;
    }
    e.inWaitingStart !== void 0 && !e.isSeekingStart ? (preloader_B9mJP_HW_C("playing video waiting ended"), i[1] - e.currentTime >= (e.config.bufferWaterLevel || 5) || i[1] > e.duration - 1 ? (preloader_B9mJP_HW_C("playing out bufferWaterLevel"), e.waitingMoreBuffer = !1, a(t, n)) : (preloader_B9mJP_HW_C("playing not out bufferWaterLevel"), e.waitingMoreBuffer = !0, e.pause(), a.call("waiting", n))) : (preloader_B9mJP_HW_C("playing startplay or seek ended"), i[1] - e.currentTime >= (e.config.canplayWaterLevel || 1) || i[1] > e.duration - 1 ? (preloader_B9mJP_HW_C("playing out bufferWaterLevel"), e.waitingMoreBuffer = !1, e.isSeekingStart = !1, a(t, n)) : (preloader_B9mJP_HW_C("playing not out bufferWaterLevel"), e.waitingMoreBuffer = !0, e.pause(), a.call("waiting", n)));
  }
};
function preloader_B9mJP_HW_ce(n, a) {
  return Math.round(n * 8 * 1e3 / a / 1024);
}
function preloader_B9mJP_HW_ge(n) {
  var a, e;
  return !(((a = n == null ? void 0 : n.message) == null ? void 0 : a.indexOf("Failed to fetch")) >= 0 || n != null && n.response && ((e = n.response) == null ? void 0 : e.status) >= 400 && n.response.status <= 599);
}
function Zt(n) {
  let a = "", e = null;
  const t = n ? n.list : [];
  if (t && t.length > 0 && n.defaultDefinition && (t.forEach((i) => {
    i.definition === n.defaultDefinition && (a = i.url, e = i);
  }), !a)) {
    const i = t[0];
    a = i.url, n.defaultDefinition = i.definition, e = i;
  }
  return e;
}
function Qt(n, a, e) {
  n.video && n.video.addEventListener(a, e);
}
function ei(n, a, e) {
  n.video && n.video.removeEventListener(a, e);
}
function ti(n) {
  return !n || !n.video ? null : typeof n.video.getStats == "function" ? n.video.getStats() : null;
}
function ii(n, a) {
  const e = n && n.checkCodecH265(), t = n && n.checkCodecH266(), i = !!a.videoCodec, s = !!a.audioCodec;
  let r;
  return i && s ? e ? r = 'video/mp4; codecs="hev1.1.6.L93.B0, mp4a.40.5"' : t ? r = 'video/mp4; codecs="bvc2.1.6.L93.B0, mp4a.40.5"' : r = 'video/mp4; codecs="avc1.64001E, mp4a.40.5"' : i ? e ? r = 'video/mp4; codecs="hev1.1.6.L93.B0"' : t ? r = 'video/mp4; codecs="bvc2.1.6.L93.B0"' : r = 'video/mp4; codecs="avc1.64001E"' : r = 'video/mp4; codecs="mp4a.40.5"', r;
}
function si(n) {
  const { kid: a, drmKeyToken: e, secretKey: t, keyValue: i, drm: s } = n;
  return a || e || t || i || s;
}
function ni(n) {
  window && window.location.href.indexOf("playerInstance=true") > -1 && (window.mp4PlayerInstanceList === void 0 && (window.mp4PlayerInstanceList = []), window.mp4PlayerInstanceList.push(n));
}
function ai(n) {
  var m, p;
  const a = [], { video: e, currentTime: t, duration: i } = n.player, { playerConfig: s, mp4: r, mse: o, debugInfo: h, _curLoadSegmentIdx: c, states: f, _requestTimer: g, timerStepList: d } = n, u = e ? e.buffered : [];
  if (u.length > 0)
    for (let L = 0, R = (u == null ? void 0 : u.length) || 0; L < R; L++)
      a.push([u.start(L), u.end(L)]);
  return {
    type: "MP4",
    usevideo: n.useVideoLoad ? 1 : 0,
    curTime: t,
    duration: ((m = r == null ? void 0 : r.meta) == null ? void 0 : m.duration) || i,
    loadIdx: c,
    curload: r != null && r.adaptTimeRange ? r.adaptTimeRange[c] : {},
    buffer: a,
    speed: h == null ? void 0 : h.speed,
    states: f,
    msequeLen: (o == null ? void 0 : o.opQueues) && ((p = o.opQueues.video) == null ? void 0 : p.length),
    timer: !!g,
    timerlist: JSON.stringify(d),
    maxtimerstep: Math.max(...d),
    url: s == null ? void 0 : s.url
  };
}
function ri(n, a) {
  const e = n ? n.loadInfo : null, t = e ? e[preloader_B9mJP_HW_S.CDN] : null, i = e ? e[preloader_B9mJP_HW_S.PCDN] : null;
  return {
    vid: a,
    cdn: {
      speed: t == null ? void 0 : t.loadSpeed,
      size: t ? t.loadLen : 0
    },
    pcdn: {
      size: i ? i.loadLen : 0,
      ...n == null ? void 0 : n.pcdnTraceInfo
    }
  };
}
function oi(n, a, e = {}) {
  const { vid: t, taskType: i, changeCnt: s, traceId: r } = e, { bitrate: o, definition: h, file_id: c } = a, f = (n == null ? void 0 : n.load_type) || preloader_B9mJP_HW_S.CDN, g = {
    vid: t,
    task_type: i,
    change_cnt: s,
    definition: h,
    bitrate: o,
    fileid: c
  };
  return f === preloader_B9mJP_HW_S.CDN ? g.cdn_size = n.len : (g.pcdn_size = n.len, g.trace_id = r), g;
}
function hi(n) {
  const { cachedBufferDur: a, loadTarDuration: e, loadDuration: t, forceSetMin: i } = n, { PCDNInBuffer: s, PCDNOutBuffer: r, loadSize: o } = n;
  return {
    buffer_dur: a || -1,
    load_tar_dur: e || -1,
    load_dur: t || -1,
    force_set_min: i,
    in_buf: s || -1,
    out_buf: r || -1,
    load_size: o || -1
  };
}
function li(n, a) {
  const e = preloader_B9mJP_HW_ce(a.len, a.time), t = {
    cdn_size: 0,
    cdn_speed: 0,
    pcdn_size: 0,
    pcdn_speed: 0
  };
  return n === preloader_B9mJP_HW_S.CDN ? (t.cdn_size = a.len, t.cdn_speed = e) : (t.pcdn_size = a.len, t.pcdn_speed = e), t;
}
function di(n, a) {
  n.speed || (n.speed = []);
  const { speed: e } = n;
  e.push(a), e.length > 10 && e.shift();
}
function ci(n, a) {
  const { getRequestOptionsCallback: e, reqOptions: t } = n;
  let i = null;
  return a.reqOptions ? i = a.reqOptions : i = preloader_B9mJP_HW_A(e) === "Function" ? e(a) : t, {
    ...t,
    ...i
  };
}
const preloader_B9mJP_HW_ue = {
  "x-cache": "x_cache",
  "x-response-sinfo": "server_ip",
  "x-response-cinfo": "x-response-cinfo",
  "content-range": "content-range",
  "content-length": "content-length",
  "content-type": "content-type"
}, preloader_B9mJP_HW_$e = 2;
function preloader_B9mJP_HW_oe(n) {
  const a = {};
  return !n || !n.get || Object.keys(preloader_B9mJP_HW_ue).forEach((e) => {
    const t = preloader_B9mJP_HW_ue[e];
    n.get(e) && (a[t] = n.get(e));
  }), a;
}
function preloader_B9mJP_HW_fe(n) {
  const a = preloader_B9mJP_HW_ue["content-range"];
  if (n && n.get && n.get(a)) {
    const t = n.get(a).split("/");
    if ((t == null ? void 0 : t.length) === preloader_B9mJP_HW_$e)
      return t[1];
  }
  return null;
}
function preloader_B9mJP_HW_dt(n) {
  try {
    const a = Object.keys(n).filter((e) => e === "content-range");
    if (a.length > 0) {
      const t = n[a[0]].split("/");
      if ((t == null ? void 0 : t.length) === preloader_B9mJP_HW_$e)
        return parseInt(t[1], 10);
    }
    return 0;
  } catch (a) {
    return console.error(a), 0;
  }
}
const preloader_B9mJP_HW_E = {
  ERROR: "error",
  META_READY: "metaReady",
  MOOV_REQ_PROGRESS: "moov_request_Progress",
  TASK_PROGRESS: "progress_event",
  REMOVE_URL: "remove_url",
  FRAGMENT: "fragment",
  UPDATEEME: "updateEME",
  INITMSE: "init_MSE",
  CHANGE_URL: "chaneg_url",
  UPDATE_LOAD_IDX: "update_load_fragmentIdx",
  REMOVE_PCDN_NODE: "remove_pcdn_node",
  LOAD_ERROR: "load_error",
  CANCEL_LOADRD_LEN: "cancel_loaded_len",
  LOAD_LEN_NOT_MATCH_ERROR: "load_len_not_match_error"
}, preloader_B9mJP_HW_G = {
  CLOSE: "close",
  OPEN: "open",
  FORBIDDEN: "forbidden"
}, preloader_B9mJP_HW_Me = {}, preloader_B9mJP_HW_b = class b extends eventemitter3/* ["default"] */.A {
  /**
   * [constructor 构造函数]
   * @param { string } url                      [视频地址]
   * @param { Object } options
   * @param { Number } [chunk_size=Math.pow(25, 4)]           [请求的数据块大小，对于长视频设置的较大些可以避免二次请求]
   * @param { any } preloader [预加载器]
   * @param { any } preloadTimeCache  [预加载信息]
   */
  constructor(e, t, i, s = [], r) {
    var o;
    super();
    preloader_B9mJP_HW_$(this, "markErrHost", (e) => {
      e && (preloader_B9mJP_HW_Me[e] = !0, this.log(LogCacheLevel.WARN, "[mp4loader markErrHost]", e));
    });
    preloader_B9mJP_HW_$(this, "onprogressDataArrive", async (e, t, i, s) => {
      var h;
      const r = ((h = i == null ? void 0 : i.priOptions) == null ? void 0 : h.type) || preloader_B9mJP_HW_S.CDN, o = this.adaptTimeRange[i.index].range;
      if (e && e.byteLength > 0 ? (!this._optionDataLenInfo[r] && (this._optionDataLenInfo[r] = 0), this._optionDataLenInfo[r] += e.byteLength, this._receiveDataPos = i == null ? void 0 : i.range[1], o && i.range[1] > o[1] && !t && (t = !0, this.log(
        LogCacheLevel.LOG,
        "[onprogressDataArrive] receive data, check state set true >>> index,",
        i.index,
        ",range,",
        JSON.stringify(i.range)
      )), this.cacheRepeatData(this.adaptTimeRange[i.index].repeatRange, i.range, e), this.log(
        LogCacheLevel.LOG,
        "[onprogressDataArrive] receive data, >>> index,",
        i.index,
        ",range,",
        JSON.stringify(i.range),
        ", dataLen,",
        e.byteLength,
        ",loadType,",
        r,
        t
      ), this._mux(e, i.range[0], i.index, t)) : this.log(
        LogCacheLevel.LOG,
        "[onprogressDataArrive] receive data null, >>> index,",
        i.index,
        ",range,",
        JSON.stringify(i.range),
        ", dataLen,",
        e == null ? void 0 : e.byteLength,
        ",loadType,",
        r,
        t
      ), t) {
        this._optionDataLenInfo[r] = 0;
        const c = preloader_B9mJP_HW_oe(s.headers);
        this.totalSize || (this.totalSize = preloader_B9mJP_HW_dt(c));
        const f = o && o.length >= 0 ? Number(o[1]) : 0;
        if ((o == null ? void 0 : o.length) > 0 && (!f || f && ((i == null ? void 0 : i.range[1]) === f + 1 || this.totalSize === f)))
          this.adaptTimeRange[i.index].downloaded = !0, this.log(LogCacheLevel.LOG, "[FragLoadDowned],fragmentIdx,", i.index, ",rangeEnd,", i.range[1]);
        else {
          await this.cancelLoading();
          const { startTime: g, endTime: d } = this.adaptTimeRange[i.index];
          this.emit(preloader_B9mJP_HW_E.LOAD_LEN_NOT_MATCH_ERROR, [g, d]);
          const u = r === preloader_B9mJP_HW_S.CDN ? this.url : this._pcdnNodeList[0].url, m = preloader_B9mJP_HW_X(u);
          this.emit(preloader_B9mJP_HW_E.LOAD_ERROR, {
            src: u,
            host: m,
            errorCode: preloader_B9mJP_HW_V.contentError,
            message: "progress dataLen not match",
            range: JSON.stringify(o),
            headers: c
          }), this.log(
            LogCacheLevel.LOG,
            "[FragLoadDowned check false, len is not match],fragmentIdx,",
            i.index,
            ",rangeEnd,",
            i.range[1],
            JSON.stringify(o),
            JSON.stringify(c),
            u,
            s == null ? void 0 : s.url
          ), await this.loadAllFragmentData(this._curLoadSegIdx, this._loadSuccessCallBack);
        }
      }
    });
    this.timeRecord = {
      startMuxTime: -1,
      startLoadTime: -1,
      newMP4Time: preloader_B9mJP_HW_U(),
      startLoadMetaTime: -1
    }, this.updateUrl(e, s || []), this._bitRate = t || 0, this.options = b.getDefaultConfig(), Object.keys(i).map((h) => {
      i[h] !== void 0 && i[h] !== null && (this.options[h] = i[h]);
    }), this.logger = i.logger, this.timeRange = [], this.adaptTimeRange = [], this.firstFrameTime = r || {}, this.fileSize = i == null ? void 0 : i.fileSize, this.totalSize = 0, this.CHUNK_SIZE = ((o = this.options) == null ? void 0 : o.firstLoadSize) || preloader_B9mJP_HW_Be(i.duration, this.options.chunkSize, this.fileSize), this._firstLoadSize = this.CHUNK_SIZE, this.log(
      LogCacheLevel.LOG,
      "[getFirstLoadSize], firstLoadSize ",
      this._firstLoadSize,
      ",dur,",
      i.duration,
      ",chunkSize,",
      this.CHUNK_SIZE,
      ",fileSize,",
      this.fileSize
    ), this._repeatInfo = {
      startPos: -1,
      // data数据开始的range
      curDataPos: 0,
      // data数据里有效数据结束的位置
      usedPos: 0,
      // data数据里已经用过的数据位置
      data: preloader_B9mJP_HW_Ie(1024 * 1024)
    }, this.meta = null, this.preloadCache = null, this.videoTrak = null, this.audioTrak = null, this._loadSuccessCallBack = null, this._isPending = !1, this.metaLoading = !1, this.MP4Loader = new MP4Loader({
      url: e,
      vid: `${i.vid}-${t}`,
      retry: i.retryCount || 2,
      retryDelay: i.retryDelay || 1e3,
      timeout: i.timeout || 3e3,
      segmentDuration: i.segmentDuration,
      fixEditListOffset: i.fixEditListOffset,
      ...i.reqOptions,
      // onRetryError: this.onRetry,
      loaderType: i.loaderType,
      retryCheckFunc: preloader_B9mJP_HW_ge,
      // onTimeout:this._ontimeout,
      openLog: preloader_B9mJP_HW_ae
    }), this.MP4Demuxer = null, this.FMP4Remuxer = null, this._needInitSegment = !0, this._bitRateInfoMap = /* @__PURE__ */ new Map(), this._switchBitRate = !1, this._segmentToBitRateMap = /* @__PURE__ */ new Map(), this.useEME = !1, this.secretKey = null, this.decryptKey = null, this.keyValue = null, this.initTransMuxWorker(), this.seekTime = -1, this.changeBitRateTime = -1, this._PCDNState = preloader_B9mJP_HW_G.CLOSE, this._pcdnNodeList = [], this.loadInfo = {}, this.pcdnTraceInfo = null, this._loadedDataState = !1, this._PCDNSwitchCnt = 0, this._isUseCDN = !0, this._curLoadSegIdx = 0, this._receiveDataPos = -1, this._optionDataLenInfo = {}, this._lastPCDNUrl = "", this._lastTargetDur = 0, this.pcdnVVStat = this.resetPCDNVVStat(), this.pSCCancelCnt = 0, this._lastDemuxSampleIdxRange = { video: 0, audio: 0 }, this._mediaEndTime = -1;
  }
  static get pcdnDownLoadReqCnt() {
    const { pcdn_download_request_cnt: e, pcdn_download_failed_cnt: t } = b;
    return b.pcdn_download_request_cnt = 0, b.pcdn_download_failed_cnt = 0, { pcdn_download_request_cnt: e, pcdn_download_failed_cnt: t };
  }
  static getDefaultConfig() {
    return {
      onProcessMinLen: 1024,
      // 当fetch用onprocess渐进式回调数据时，当收到的数据量最少到配置值时才回调
      xhrSetup: null,
      chunkSize: 8e5,
      // Math.pow(25, 4), // [请求的数据块大小，对于长视频设置的较大些可以避免二次请求]
      isCache: !1,
      playerId: "",
      vid: "",
      afterLoadeddataCallBackLen: 0,
      ext: {}
    };
  }
  get size() {
    return this.fileSize;
  }
  initTransMuxWorker() {
  }
  updateSecretKey(e, t, i, s) {
    var r;
    this.useEME = e, !e && t ? (this.log(LogCacheLevel.LOG, "[updateSecretKey] ,force enableWorker"), this.options.enableWorker = !0, this.transmuxerWorkerControl || this.initTransMuxWorker()) : !e && s && (this.keyValue = s), this.log(
      LogCacheLevel.LOG,
      "[updateSecretKey] ,useEME, ",
      e,
      ",secretKey,",
      t,
      ",decryptKey",
      i
    ), (r = this.transmuxerWorkerControl) == null || r.updateValue({ secretKey: t, decryptKey: i });
  }
  updateLoadedDataDone() {
    this._loadedDataState = !0;
  }
  get PCDNSwitchCnt() {
    return this._PCDNSwitchCnt;
  }
  updateLoadInfo(e, t) {
    this.loadInfo || (this.loadInfo = {}), this.loadInfo[e] || (this.loadInfo[e] = {}, this.loadInfo[e].loadLen = 0), this.loadInfo[e].loadLen += t;
  }
  /**
   * [是否使用pcdn]
   * @param { boolean }
   */
  async updatePCDNState(e) {
    if (this._PCDNState !== preloader_B9mJP_HW_G.FORBIDDEN && this._PCDNState !== e && this.log(LogCacheLevel.LOG, "[pcdn state update]", this._PCDNState, " - ", e), e === preloader_B9mJP_HW_G.FORBIDDEN)
      this._PCDNState = e;
    else if (this._PCDNState !== preloader_B9mJP_HW_G.FORBIDDEN && this._PCDNState !== e) {
      if (!this._isUseCDN && e === preloader_B9mJP_HW_G.CLOSE) {
        if (this._PCDNState = e, this.adaptTimeRange[this._curLoadSegIdx].downloaded || this._switchBitRate) {
          this.log(
            LogCacheLevel.LOG,
            "[pcdn] switch cdn ",
            this._curLoadSegIdx,
            "downloaded",
            ",switchBitRate, ",
            this._switchBitRate
          );
          return;
        }
        await this.cancelLoading(), this.pSCCancelCnt++;
        const t = this._curLoadSegIdx;
        this.log(LogCacheLevel.LOG, "[pcdn] cancelLoading ", t, "switch cdn load");
        const i = this.getFragRange(t);
        if (this._receiveDataPos && this._receiveDataPos >= i[0] && this._receiveDataPos <= i[1]) {
          const s = i[0];
          i[0] = this._receiveDataPos, this.log(
            LogCacheLevel.LOG,
            "[pcdn] switch cdn, adject range",
            t,
            JSON.stringify(i),
            ",oldRange,",
            `${s} - ${i[1]}`
          );
        }
        this._receiveDataPos = -1, await this.startLoad(i, t);
      } else
        this._PCDNState = e;
      this.log(LogCacheLevel.LOG, "[pcdn] openPCDN ", e);
    }
  }
  /**
   * [更新pcdn node 节点]
   * @param { array<obj> } nodeList
   */
  updateNode(e) {
    if (e && e.length > 0) {
      const t = e.filter((i) => {
        if (!Object.prototype.hasOwnProperty.call(preloader_B9mJP_HW_Me, preloader_B9mJP_HW_X(i == null ? void 0 : i.url)))
          return i;
      });
      this._pcdnNodeList = t;
    }
  }
  clearPCDNNodeList() {
    this.log(LogCacheLevel.LOG, "[pcdn] clearPCDNNodeList"), this._pcdnNodeList = [];
  }
  get isUpdateNode() {
    return !this._pcdnNodeList || !this._pcdnNodeList.length;
  }
  isUsePCDN() {
    var e;
    return this._PCDNState === preloader_B9mJP_HW_G.OPEN && ((e = this._pcdnNodeList) == null ? void 0 : e.length) > 0;
  }
  async changeBitRate(e) {
    e.bitrate !== this._bitRate && (this.updateUrl(e._mainURL, e._backupURL), this._bitRate = e.bitrate, this._receiveDataPos = -1, await this.MP4Loader.changeUrl(this.url, `${this.options.vid}-${this._bitRate}`, this.CHUNK_SIZE), this._pcdnNodeList = null, this.emit(preloader_B9mJP_HW_E.CHANGE_URL, this.url), this._switchBitRate = !0, this._mediaEndTime = -1, this.log(LogCacheLevel.LOG, "[switchBitrate] changeUrl, bitRate,", this._bitRate, "url", this.url));
  }
  _getByPreload(e, t, i, s) {
    try {
      if (e && e.byteLength >= t) {
        const r = {
          endTime: (/* @__PURE__ */ new Date()).getTime(),
          startTime: (/* @__PURE__ */ new Date()).getTime(),
          index: s,
          range: [],
          vid: this.options.vid,
          from: "local"
        };
        if (i <= e.byteLength) {
          const o = e.slice(t, i);
          return r.range = [t, i], r.state = !0, {
            buffer: o,
            context: r,
            state: !0
          };
        } else {
          const o = e.byteLength - 1, h = e.slice(t, o);
          return r.range = [t, o], {
            context: r,
            buffer: h,
            state: !1
          };
        }
      }
      return null;
    } catch (r) {
      return console.error("[MP4] _getByPreload", t, i, r), null;
    }
  }
  log(e, t, ...i) {
    const { options: s } = this, r = s && s.vid ? `[MP4]${this._logTag} ${s.vid} ${t}` : `[MP4]${this._logTag} ${t}`;
    preloader_B9mJP_HW_C(this.logger, e, r, ...i);
  }
  /**
   * 错误处理
   * @param { Error } error
   * @param { string } state
   */
  async errorHandler(e, t, i = {}) {
    const { response: s, message: r } = e, o = this.options ? this.options.vid : "";
    let h = null;
    if (this._isPending = !0, s) {
      const c = preloader_B9mJP_HW_oe(s.headers);
      if (h = new preloader_B9mJP_HW_st("network", s.status, {
        httpText: s.httpText,
        message: r,
        url: s.url,
        range: i.range,
        headers: c
      }), this.log(
        LogCacheLevel.LOG,
        `[MP4] [${o}] errorHandler error state:[${t}],
          _isPending:[${this._isPending}] `,
        s == null ? void 0 : s.status,
        r
      ), this.backUrl && this.backUrl.length > 0) {
        const f = this.backUrl.shift();
        if (this.updateUrl(f, this.backUrl), this.log(LogCacheLevel.LOG, `[${o}] errorHandler start backUpUrl retry`, this.backUrl.length, f), this._isPending = !1, this.MP4Loader && (await this.MP4Loader.changeUrl(this.url, `${this.url}-${this._bitRate}`, this.CHUNK_SIZE), this.emit(preloader_B9mJP_HW_E.CHANGE_URL, this.url)), this.emit(preloader_B9mJP_HW_E.TASK_PROGRESS, { type: "error", error: e }), t === "getMetaInfo") {
          this.getMetaInfo();
          return;
        } else if (t === "loadFragment") {
          const { fragIndex: g, range: d } = i;
          if (g !== null && g >= 0 && d) {
            this.resetFragmentLoadState(g), this.loadFragment(g, d);
            return;
          }
        }
      }
      h.context = i, h.response = s, this.log(LogCacheLevel.LOG, `errorHandler end, ${JSON.stringify(i)}`), this.emit(preloader_B9mJP_HW_E.ERROR, h, t);
    } else
      this.log(LogCacheLevel.LOG, `errorHandler other end, ${t},${s == null ? void 0 : s.status}, ${r}`), h = e, h.context = i, this.emit(preloader_B9mJP_HW_E.ERROR, h, t);
  }
  async init(e) {
    var g, d, u;
    this.url && await this.MP4Loader.changeUrl(this.url, `${this.options.vid}-${this._bitRate}`, this.CHUNK_SIZE), this.emit(preloader_B9mJP_HW_E.CHANGE_URL, this.url), this.meta = null;
    const { meta: t, mediaSegList: i, buffer: s, fileSize: r, initSeg: o, bitrate: h, adaptTimeRange: c, repeatData: f } = e;
    if (t && t.ext) {
      r && (this.fileSize = r), this.meta = t, this.videoTrak = t.ext.videoTrak, this.audioTrak = t.ext.audioTrak, this.meta.videoSamplesLen = this.videoTrak.reduce((p, L) => p + L.frames.length, 0), this.meta.audioSamplesLen = this.audioTrak.reduce((p, L) => p + L.frames.length, 0), this._bitRate = h, this.timeRange = this.getTimeRange(), this.adaptTimeRange = preloader_B9mJP_HW_lt(c), i ? (this.preloadCache = {
        segList: i || [],
        initSeg: o
      }, ((g = this.adaptTimeRange) == null ? void 0 : g.length) > 0 && (f == null ? void 0 : f.byteLength) > 0 && this.cacheRepeatData(this.adaptTimeRange[0].repeatRange, this.adaptTimeRange[0].repeatRange, f)) : s && ((d = this.adaptTimeRange) == null ? void 0 : d.length) > 0 && (s == null ? void 0 : s.byteLength) > 0 && this.cacheRepeatData(this.adaptTimeRange[0].range, this.adaptTimeRange[0].range, s), this.adaptTimeRange.map((p) => {
        p.downloaded = !1, p.isLoading = !1;
      });
      for (let p = 0; p < this.adaptTimeRange.length; p++)
        (u = this.updateTimeRangeInAdaptTimeRangeIdx) == null || u.call(this, this.adaptTimeRange[p].timeRangeIdx, p);
      const m = {
        meta: t,
        videoSegments: t.ext.videoTrak,
        audioSegments: t.ext.audioTrak,
        bufferLoaded: s || null
      };
      this._bitRateInfoMap.set(this._bitRate, m), this.emit(preloader_B9mJP_HW_E.META_READY, this.meta);
    } else
      await this.getMetaInfo();
  }
  getTimeRange() {
    const e = [];
    let t = null;
    for (let i = 0; this.videoTrak && i < this.videoTrak.length; i++) {
      const { startTime: s } = this.videoTrak[i], { endTime: r } = this.videoTrak[i];
      t = {
        startTime: s,
        endTime: r,
        duration: r - s,
        downloaded: !1,
        isLoading: !1
      }, e.push(t);
    }
    if (this.audioTrak && this.audioTrak.length > e.length)
      for (let i = e.length; i < this.audioTrak.length; i++) {
        const s = Math.max(this.audioTrak[i].startTime, t ? t.endTime : 0), r = Math.max(this.audioTrak[i].endTime, t ? t.endTime : 0);
        t = {
          startTime: s,
          endTime: r,
          duration: r - s,
          downloaded: !1,
          isLoading: !1
        }, e.push(t);
      }
    return e;
  }
  async getMetaInfo(e = !0) {
    var t;
    try {
      const i = preloader_B9mJP_HW_U();
      this.metaLoading = !0, this.log(LogCacheLevel.LOG, "getMetaInfo start, bitRate,", this._bitRate, ",url,", this.MP4Loader.url), this.resetRepeatInfo();
      const s = async (o, h, c, f, g) => {
        var u;
        if (f) {
          await this.cancelLoading();
          const m = new preloader_B9mJP_HW_Oe(preloader_B9mJP_HW_De.DEMUX, preloader_B9mJP_HW_V.metaError, { msg: JSON.stringify(f) });
          this.errorHandler(m, "getMetaInfo", { range: [0, this._firstLoadSize] });
          return;
        }
        !this.fileSize && g && (this.fileSize = Number(preloader_B9mJP_HW_fe(g.headers)));
        const d = ((u = c == null ? void 0 : c.priOptions) == null ? void 0 : u.type) || preloader_B9mJP_HW_S.CDN;
        if (o && (this.cacheRepeatData([0, this._firstLoadSize], c.range, o), !this._optionDataLenInfo[d] && (this._optionDataLenInfo[d] = 0), this._optionDataLenInfo[d] += o.byteLength), h && this._optionDataLenInfo[d] && (this._optionDataLenInfo[d] = 0), c.meta && !this.meta) {
          this.firstFrameTime.metaload = preloader_B9mJP_HW_U() - i;
          const m = c.meta;
          this.videoTrak = m.videoSegments, this.audioTrak = m.audioSegments, this.timeRange = this.getTimeRange();
          const p = this.videoTrak.reduce((R, y) => R + y.frames.length, 0), L = this.audioTrak.reduce((R, y) => R + y.frames.length, 0);
          this.meta = {
            ...m.meta,
            ext: { videoTrak: this.videoTrak, audioTrak: this.audioTrak },
            videoSamplesLen: p,
            audioSamplesLen: L,
            fileSize: this.fileSize
          }, this._bitRateInfoMap.set(this._bitRate, m), this.log(LogCacheLevel.LOG, "meta reach, bitRate,", this._bitRate, this._repeatInfo.curDataPos), e && this.emit(preloader_B9mJP_HW_E.META_READY, this.meta);
        }
        if (this.meta && h && (this.log(LogCacheLevel.LOG, "[getMetaInfo req end]", this._repeatInfo.curDataPos), this.metaLoading = !1), !this._loadedDataState)
          this.meta && (o || h) && (this.log(LogCacheLevel.LOG, "emit moov_req_progress loadeddata before", JSON.stringify(c.range)), this.emit(preloader_B9mJP_HW_E.MOOV_REQ_PROGRESS));
        else {
          let m = !1;
          this._repeatInfo.curDataPos - this._repeatInfo.usedPos >= this.options.afterLoadeddataCallBackLen && (m = !0), this.meta && (m || h) && (this.log(LogCacheLevel.LOG, "emit moov_req_progress loadeddata after", JSON.stringify(c.range)), this.emit(preloader_B9mJP_HW_E.MOOV_REQ_PROGRESS));
        }
      }, r = this._firstLoadSize - 1;
      await this.MP4Loader.loadMetaProcess(this.MP4Loader.cache, [0, r], s);
    } catch (i) {
      this.log(LogCacheLevel.ERROR, "[MP4] trigger errorHandler getMetaInfo", (t = i == null ? void 0 : i.response) == null ? void 0 : t.status, i == null ? void 0 : i.message), this.loadError(i, "getMetaInfo", !1, { url: i.url || this.url, range: [0, this._firstLoadSize] });
    }
  }
  getFragmentIdx(e) {
    let t, i;
    if (this.videoTrak.length) {
      if (t = this.videoTrak.find((s) => s.startTime <= e && s.endTime > e), i = this.audioTrak.find((s) => s.startTime <= e && s.endTime > e), t && i)
        return Math.min(t.index, i.index);
      if (t || i)
        return t ? t.index : i.index;
      {
        let s = Number.MAX_VALUE;
        return this.videoTrak && this.videoTrak.length > 0 && (s = this.videoTrak.length - 1), this.audioTrak && this.audioTrak.length > 0 && (s = Math.min(this.audioTrak.length - 1, s)), s;
      }
    } else
      return i = this.audioTrak.find((s) => s.startTime <= e && s.endTime > e), i ? i.index : 0;
  }
  async _checkHasMeta() {
    var t, i, s, r;
    let e = this._bitRateInfoMap.get(this._bitRate);
    if (e)
      this.log(LogCacheLevel.LOG, "[switchBitrate], not need load InitSegment, bitRate, ", this._bitRate), this.meta = e.meta;
    else {
      this.log(LogCacheLevel.LOG, "[switchBitrate], need load InitSegment, bitRate, ", this._bitRate), this.metaLoading = !0;
      const o = await this.MP4Loader.loadMeta(this.MP4Loader.cache, Math.round(this.CHUNK_SIZE / 2));
      this.log(LogCacheLevel.LOG, "[switchBitrate], loadMeta end, ", this._bitRate), this.metaLoading = !1;
      const { videoTrak: h, audioTrak: c } = this, f = h.reduce((u, m) => u + m.frames.length, 0), g = c.reduce((u, m) => u + m.frames.length, 0), d = Number(preloader_B9mJP_HW_fe((s = (i = (t = o == null ? void 0 : o.responses) == null ? void 0 : t[0]) == null ? void 0 : i.response) == null ? void 0 : s.headers));
      this.fileSize = d, this.log(LogCacheLevel.LOG, "[switchBitrate], fileSize set , ", d), this.meta = {
        ...o.meta,
        ext: { videoTrak: o.videoSegments, audioTrak: o.videoSegments },
        videoSamplesLen: f,
        audioSamplesLen: g,
        fileSize: d
      }, e = o, e.fileSize = d, this._bitRateInfoMap.set(this._bitRate, o);
    }
    this.videoTrak = e.videoSegments, this.audioTrak = e.audioSegments, this.fileSize = e.fileSize, this.emit(preloader_B9mJP_HW_E.UPDATEEME, this.meta), this.emit(preloader_B9mJP_HW_E.INITMSE, this.meta), this.timeRange = this.getTimeRange();
    for (let o = 0; o < this.adaptTimeRange.length; o++)
      (r = this.updateTimeRangeInAdaptTimeRangeIdx) == null || r.call(this, this.adaptTimeRange[o].timeRangeIdx, o);
    return this._firstLoadSize = 0, !0;
  }
  async load(e, t) {
    var r;
    if (this._loadSuccessCallBack = t, this._switchBitRate && !this.metaLoading) {
      this.log(
        LogCacheLevel.LOG,
        "[switchBitrate], switch bitRate start load, bitRate,",
        this._bitRate,
        ", fragIndex,",
        e
      );
      const o = await this._checkHasMeta();
      if (this.changeBitRateTime > 0) {
        this.resetFragmentLoadState(e, !0), this.resetRepeatInfo();
        const h = this.getFragmentIdx(this.changeBitRateTime), c = e;
        if (e = this.getAdaptIdxBySrcIdx(h), e < 0) {
          this.log(LogCacheLevel.ERROR, "[switchBitrate] start new bitrate fragIndex error");
          return;
        }
        c !== e && this.resetFragmentLoadState(e), this._curLoadSegIdx = e;
        const f = this.adaptTimeRange[e];
        this.log(
          LogCacheLevel.LOG,
          "[switchBitrate], need update load fragIndex",
          e,
          ",oldFragIndex",
          c,
          ",stTime,",
          this.changeBitRateTime,
          ",newBitrateadaptTimeRange,",
          f.startTime,
          "-",
          f.endTime
        ), this.emit(preloader_B9mJP_HW_E.UPDATE_LOAD_IDX, e), this.seekTime = this.changeBitRateTime, this.changeBitRateTime = -1;
      }
      this.log(LogCacheLevel.LOG, "[switchBitrate], reset adaptTimeRange state,", e), this._needInitSegment = !0, this.resetTansmuxer(), o && (this._switchBitRate = !1);
    }
    if (this._switchBitRate && this.metaLoading)
      return;
    const i = this.getFragRange(e);
    let s = this.getFragmentFromCache(e, i);
    if (s && this._needInitSegment && !s.initSeg && (s = null, this.log(
      LogCacheLevel.LOG,
      "[mp4.load], segment ,",
      e,
      "Data In Cache but not has init, so not use cacheData"
    )), s) {
      const { video: o, audio: h } = s.muxSampleIdxRange;
      this._lastDemuxSampleIdxRange.video = o, this._lastDemuxSampleIdxRange.audio = h, this.log(
        LogCacheLevel.LOG,
        "[mp4.load], segment ,",
        e,
        "Data In Cache",
        JSON.stringify(i),
        ", needInit,",
        this._needInitSegment,
        ",muxSampleIdxRange,",
        JSON.stringify(s.muxSampleIdxRange)
      );
      const c = this.adaptTimeRange[e];
      c.downloaded = !0, c.isLoading = !0, this._needInitSegment = !1, this._loadSuccessCallBack && this._loadSuccessCallBack(s);
    } else if (this.log(
      LogCacheLevel.LOG,
      "loadFragment,",
      e,
      ",bitRate,",
      this._bitRate,
      ",range,",
      JSON.stringify(i)
    ), this.seekTime > 0) {
      const o = this.getSubRange(e, this.seekTime, i);
      (r = this.resetDemuxSampleIdx) == null || r.call(this, this.seekTime, o), this.loadFragment(e, o), this.seekTime = -1;
    } else
      this.loadFragment(e, i);
  }
  getFragmentFromCache(e, t) {
    const { preloadCache: i } = this;
    if (!i || !i.segList)
      return null;
    let s = -1;
    const { segList: r, initSeg: o } = i;
    for (let h = 0; h < r.length; h++)
      if (r[h].index === e) {
        s = h;
        break;
      }
    if (s < 0)
      return null;
    {
      const h = r[s];
      if (h.range[1] >= t[1]) {
        const { startTime: c = 0, endTime: f = 0 } = this.adaptTimeRange[e], g = [c, f];
        return {
          buffer: h.buffer,
          range: t,
          muxSampleIdxRange: h.muxSampleIdxRange,
          context: { range: t, fragIndex: e, state: !0, adaptTimeRange: [g[0], g[1]] },
          state: !0,
          initSeg: this._needInitSegment ? o : void 0
        };
      } else
        return null;
    }
  }
  cacheRepeatData(e, t, i) {
    var s;
    if (!(!e || !(e != null && e.length) || !((s = this._repeatInfo.data) != null && s.byteLength)) && (this._repeatInfo.startPos < 0 && t[0] + i.byteLength >= e[0] && t[0] + i.byteLength <= e[1] + 1 && (this._repeatInfo.startPos = e[0]), this._repeatInfo.startPos >= 0 && t[0] + i.byteLength >= e[0] && t[0] + i.byteLength <= e[1] + 1)) {
      const r = this._repeatInfo.startPos + this._repeatInfo.curDataPos - t[0];
      if (r < 0)
        return;
      const o = i.slice(r);
      if (this._repeatInfo.curDataPos + o.byteLength < this._repeatInfo.data.byteLength)
        this._repeatInfo.data.set(o, this._repeatInfo.curDataPos), this._repeatInfo.curDataPos += o.byteLength, this.log(
          LogCacheLevel.LOG,
          ", repeatInfo,startPos,",
          this._repeatInfo.startPos,
          ", curDataPos,",
          this._repeatInfo.startPos + this._repeatInfo.curDataPos,
          ",curAppendLen,",
          o.byteLength
        );
      else
        try {
          const h = Math.max(this._repeatInfo.data.byteLength * 2, (e[1] - e[0]) * 2), c = preloader_B9mJP_HW_Ie(h);
          if (!c)
            return;
          c.set(this._repeatInfo.data.slice(0, this._repeatInfo.curDataPos), 0), c.set(o, this._repeatInfo.curDataPos), this._repeatInfo.curDataPos += o.byteLength, delete this._repeatInfo.data, this._repeatInfo.data = c, this.log(
            LogCacheLevel.LOG,
            "_repeatInfo,startPos,",
            this._repeatInfo.startPos,
            ", curDataPos,",
            this._repeatInfo.curDataPos
          );
        } catch {
          console.error("repeat data cache  new array failed");
        }
    }
  }
  _mux(e, t, i, s) {
    const { firstFrameTime: r, timeRecord: o } = this;
    r.firstmux < 0 && o.startMuxTime < 0 && (this.timeRecord.startMuxTime = preloader_B9mJP_HW_U(), r.startMuxTime = preloader_B9mJP_HW_U() - o.startLoadTime);
    const h = this.getSamplesRange(i, "video"), c = this.getSamplesRange(i, "audio");
    this.log(LogCacheLevel.LOG, "mux videoSampleRange,", h, c);
    const f = [t, t + e.byteLength];
    if (this.transmuxerWorkerControl) {
      const g = {
        range: f,
        state: s,
        fragIndex: i
      };
      this.log(
        LogCacheLevel.LOG,
        "[transmuxerworker start] ,range, ",
        JSON.stringify(f),
        ",dataLen,",
        e.byteLength,
        g
      ), this.transmuxerWorkerControl.transmux(
        this.workerSequence,
        e,
        t,
        h,
        c,
        this.meta.moov,
        this.useEME,
        this.secretKey,
        g
      );
    } else
      try {
        this.MP4Demuxer || (this.MP4Demuxer = new MP4Demuxer(this.videoTrak, this.audioTrak, null, { openLog: preloader_B9mJP_HW_ae }));
        const g = this.MP4Demuxer.demuxPart(
          e,
          t,
          h,
          c,
          this.meta.moov,
          this.useEME,
          this.keyValue
        );
        !this.FMP4Remuxer && (!this.checkCodecH265() || this.options.supportHevc) && (this.FMP4Remuxer = new FMP4Remuxer(this.MP4Demuxer.videoTrack, this.MP4Demuxer.audioTrack, { openLog: preloader_B9mJP_HW_ae }));
        const { videoTrack: d, audioTrack: u } = g, m = d == null ? void 0 : d.samples, p = (m == null ? void 0 : m.length) > 0 ? m[0].sampleOffset : -1, L = (m == null ? void 0 : m.length) > 0 ? m[m.length - 1].sampleOffset : -1, R = u == null ? void 0 : u.samples, y = (R == null ? void 0 : R.length) > 0 ? R[0].sampleOffset : -1, O = (R == null ? void 0 : R.length) > 0 ? R[R.length - 1].sampleOffset : -1;
        this.updateDemuxSampleIdxRange([p, L], [y, O]);
        let v;
        this.log(
          LogCacheLevel.LOG,
          "[mux],videoTimeRange,",
          d == null ? void 0 : d.startPts,
          "-",
          d == null ? void 0 : d.endPts,
          ",videoSampleIdx",
          p,
          "-",
          L,
          ",audioTimeRange,",
          u == null ? void 0 : u.startPts,
          "-",
          u == null ? void 0 : u.endPts,
          ",audioSampleIdx",
          y,
          "-",
          O,
          i,
          JSON.stringify(f),
          s
        );
        const T = s || (m == null ? void 0 : m.length) > 0 ? d == null ? void 0 : d.startPts : -1, I = s || (m == null ? void 0 : m.length) > 0 ? d == null ? void 0 : d.endPts : -1, _ = s || (R == null ? void 0 : R.length) > 0 ? u == null ? void 0 : u.startPts : -1, D = s || (R == null ? void 0 : R.length) > 0 ? u == null ? void 0 : u.endPts : -1, N = [Math.min(T, _), Math.max(I, D)];
        if (this.FMP4Remuxer) {
          const M = this.FMP4Remuxer.remux(this._needInitSegment, { initMerge: !0, range: f });
          M.initSegment && (this._needInitSegment = !1), v = {
            buffer: preloader_B9mJP_HW_Fe(M.audioSegment, M.videoSegment),
            range: f,
            state: s,
            context: {
              range: f,
              fragIndex: i,
              timeRange: N
            },
            initSeg: M.initSegment
          };
        } else
          v = {
            videoTrack: d,
            audioTrack: u,
            buffer: null,
            range: f,
            state: s,
            context: {
              range: f,
              fragIndex: i,
              timeRange: N
            }
          };
        r.firstmux < 0 && o.startMuxTime > 0 && (r.firstmux = preloader_B9mJP_HW_U() - o.startMuxTime), this._loadSuccessCallBack && this._loadSuccessCallBack(v);
      } catch (g) {
        const d = g == null ? void 0 : g.message;
        this.log(LogCacheLevel.ERROR, "mux err:", d);
        const u = new preloader_B9mJP_HW_Oe(preloader_B9mJP_HW_De.REMUX, preloader_B9mJP_HW_V.muxError, { msg: d });
        this.errorHandler(u, "mux", { fragIndex: i, range: [t, t + e.byteLength] });
      }
  }
  updateDemuxSampleIdxRange(e, t) {
    (e == null ? void 0 : e[1]) >= 0 && (this._lastDemuxSampleIdxRange.video = e[1]), (t == null ? void 0 : t[1]) >= 0 && (this._lastDemuxSampleIdxRange.audio = t[1]), this.log(LogCacheLevel.LOG, "updateDemuxSampleIdxRange", JSON.stringify(this._lastDemuxSampleIdxRange));
  }
  async loadFragment(e, t) {
    this._curLoadSegIdx = e;
    const i = this.adaptTimeRange[e];
    if (this._isPending || (t == null ? void 0 : t[1]) === 0 || !i || i.isLoading || (t == null ? void 0 : t.length) === 0)
      return;
    this._segmentToBitRateMap.set(e, this._bitRate), this.timeRecord.startLoadTime < 0 && (this.timeRecord.startLoadTime = preloader_B9mJP_HW_U());
    const { startPos: s, curDataPos: r } = this._repeatInfo, { usedPos: o } = this._repeatInfo;
    if (t.length >= 2 && t[1] && t[1] > 0 && t[0] >= s && t[1] < s + r) {
      i.isLoading = !0;
      const h = Math.max(t[0], s + o), c = new Uint8Array(
        this._repeatInfo.data.slice(h - s, t[1] - s + 1)
      );
      if (this.log(LogCacheLevel.LOG, "[mp4.loadFragment] has all data: ", h, t[1]), this.log(
        LogCacheLevel.LOG,
        "[mp4.loadFragment] ",
        ",repeatInfo, startPos,",
        s,
        ", usedPos,",
        s + o,
        ",curDataPos, ",
        s + r
      ), i.downloaded = !0, !this.metaLoading && s !== 0) {
        const f = i.range[0] - s, g = i.range[1] + 1 - s, d = new Uint8Array(this._repeatInfo.data.slice(f, g));
        this.resetRepeatInfo(), this.cacheRepeatData(i.repeatRange, i.range, d);
      } else
        this._repeatInfo.usedPos = 0, this.log(LogCacheLevel.LOG, "[mp4.loadFragment] has all data set repeatInfo.usedPos = 0");
      this._mux(c, h, e, !0);
    } else if (t.length >= 2 && t[0] && t[0] >= s && t[0] <= s + r) {
      if (!i.isLoading) {
        const h = Math.max(t[0], s + o), c = Math.min(t[1] + 1, s + r), f = new Uint8Array(
          this._repeatInfo.data.slice(h - s, c - s)
        );
        if (f.byteLength > 0) {
          this._repeatInfo.usedPos = c - this._repeatInfo.startPos;
          const g = this._repeatInfo.usedPos;
          this.log(LogCacheLevel.LOG, "[mp4.loadFragment] has part data: ", h, h + f.byteLength), this.log(
            LogCacheLevel.LOG,
            "[mp4.loadFragment] ",
            ",repeatInfo, startPos,",
            s,
            ", usedPos,",
            s + g,
            ",curDataPos, ",
            s + r
          ), this._mux(f, h, e, t[1] <= s + g);
          return;
        }
        if (!this.metaLoading && !i.isLoading) {
          this.log(
            LogCacheLevel.LOG,
            "[mp4.loadFragment] load part data >>> ",
            s + r,
            t[1]
          ), i.isLoading = !0;
          const g = [s + o, t[1]], d = i == null ? void 0 : i.repeatRange;
          if (d && d[0] < g[0]) {
            const u = [i.repeatRange[0], g[0]], { startPos: m, curDataPos: p, data: L } = this._repeatInfo, R = L.slice(u[0] - m, p);
            this.resetRepeatInfo(), this.cacheRepeatData(i.repeatRange, u, R);
          } else
            this.resetRepeatInfo();
          await this.startLoad(g, e);
        }
      }
    } else
      (!this.metaLoading || t[0] > s) && !i.isLoading && (i.isLoading = !0, this.log(
        LogCacheLevel.LOG,
        "[mp4.loadFragment],ready to load all data ,segmentIdx, ",
        e,
        ",range >>> ",
        t
      ), this.resetRepeatInfo(), await this.startLoad(t, e));
  }
  resetRepeatInfo() {
    this.log(LogCacheLevel.LOG, ", resetRepeatInfo"), this._repeatInfo.startPos = -1, this._repeatInfo.curDataPos = 0, this._repeatInfo.usedPos = 0;
  }
  setSwitchPCDNCallBack(e) {
    this._switchPCDNCallBack = e;
  }
  updateChangeBitRateTime(e) {
    this.changeBitRateTime = e;
  }
  async startLoad(e, t, i = !1) {
    var h, c, f, g;
    const { firstFrameTime: s } = this;
    t === 0 && (s == null ? void 0 : s.first_gop_req_cnt) < 0 ? s.first_gop_req_cnt = 1 : t > 0 && (s == null ? void 0 : s.first_gop_req_cnt) < 0 && (s.first_gop_req_cnt = 0);
    const r = this.selectedPCDN(i), o = r || this.url;
    this.log(LogCacheLevel.LOG, "[startLoad], ", t, JSON.stringify(e), o);
    try {
      await this.MP4Loader.loadData(e, this.MP4Loader.cache, {
        index: t,
        onProgress: this.onprogressDataArrive,
        onProcessMinLen: this.options.onProcessMinLen,
        url: o,
        headers: r ? { "X-Origin-Server-Host": this._domain } : null,
        priOptions: { type: r ? preloader_B9mJP_HW_S.PCDN : preloader_B9mJP_HW_S.CDN }
      });
    } catch (d) {
      const u = ((c = (h = d == null ? void 0 : d.options) == null ? void 0 : h.priOptions) == null ? void 0 : c.type) === preloader_B9mJP_HW_S.PCDN || !!r;
      let m = null;
      const p = d.url || (u ? r : this.url);
      u ? (this.pcdnVVStat.conn_fail_num++, b.pcdn_download_failed_cnt++, m = this._pcdnNodeList.shift(), this.emit(preloader_B9mJP_HW_E.REMOVE_PCDN_NODE, m), this.log(
        LogCacheLevel.ERROR,
        "pcdn load err, retry use cdn,range",
        e,
        ",fragIndex",
        t,
        (d == null ? void 0 : d.isTimeout) || ((f = d == null ? void 0 : d.response) == null ? void 0 : f.status),
        d == null ? void 0 : d.message,
        p
      ), await this.startLoad(e, t, !0)) : this.log(
        LogCacheLevel.ERROR,
        "cdn load err,range",
        JSON.stringify(e),
        ",fragIndex",
        t,
        (d == null ? void 0 : d.isTimeout) || ((g = d == null ? void 0 : d.response) == null ? void 0 : g.status),
        d == null ? void 0 : d.message,
        p
      ), this.loadError(d, "loadFragment", u, { range: e, fragIndex: t, url: p });
    }
  }
  loadError(e, t, i, s) {
    var o, h;
    !e.response && (e.response = {}), e.isTimeout ? e.response.status = preloader_B9mJP_HW_V.timeout : (o = e == null ? void 0 : e.response) != null && o.status || (e.response.status = preloader_B9mJP_HW_V.networkError);
    const r = preloader_B9mJP_HW_X(s == null ? void 0 : s.url);
    this.markErrHost(r), this.emit(preloader_B9mJP_HW_E.LOAD_ERROR, {
      src: s == null ? void 0 : s.url,
      host: r,
      errorCode: (h = e == null ? void 0 : e.response) == null ? void 0 : h.status,
      message: e == null ? void 0 : e.message,
      range: (s == null ? void 0 : s.range) && JSON.stringify(s.range),
      headers: s == null ? void 0 : s.headers
    }), i || this.errorHandler(e, t, s);
  }
  async loadAllFragmentData(e, t, i, s = !1) {
    var c, f, g, d, u, m;
    if (this.hasDestroyed)
      return;
    this.resetRepeatInfo();
    const r = ((c = this.adaptTimeRange[e]) == null ? void 0 : c.range) || this.getFragRange(e);
    this._curLoadSegIdx = e;
    const o = this.selectedPCDN(s), h = preloader_B9mJP_HW_Z(o || this.url, { __rand: (/* @__PURE__ */ new Date()).getTime() });
    try {
      this.log(
        LogCacheLevel.LOG,
        ",[loadAllFragmentData], index,",
        e,
        ",rang,",
        JSON.stringify(r),
        ", use-pcdn,",
        !!o
      );
      const p = await this.MP4Loader.loadData(r, this.MP4Loader.cache, {
        index: e,
        url: h,
        headers: o ? { "X-Origin-Server-Host": this._domain } : null,
        priOptions: { type: o ? preloader_B9mJP_HW_S.PCDN : preloader_B9mJP_HW_S.CDN }
      });
      if (this.log(LogCacheLevel.LOG, "loadAllFragmentData after", e, JSON.stringify(r)), !p || !p.data) {
        const y = new Error("response null");
        i ? i(y) : this.loadError(y, "loadFragment", !!o, {
          range: r,
          fragIndex: e,
          url: o || this.url
        });
        return;
      }
      const { data: L } = p;
      if ((L == null ? void 0 : L.byteLength) > 0 && r && r.length >= 2)
        this._receiveDataPos = r[0] + (L == null ? void 0 : L.byteLength), this._loadSuccessCallBack = t, this.adaptTimeRange[e].downloaded = !0, this.cacheRepeatData(this.adaptTimeRange[e].repeatRange, r, L), this._mux(L, r[0], e, !0);
      else {
        const y = preloader_B9mJP_HW_oe((f = p == null ? void 0 : p.response) == null ? void 0 : f.headers);
        this.log(
          LogCacheLevel.LOG,
          "[FragLoadDowned check false, retry load],fragmentIdx,",
          e,
          ",dataLen,",
          L == null ? void 0 : L.byteLength,
          JSON.stringify(r),
          JSON.stringify(y),
          h
        );
        const O = new Error("dataLen not match");
        this.resetRepeatInfo();
        const v = this.adaptTimeRange[e];
        this.emit(preloader_B9mJP_HW_E.LOAD_LEN_NOT_MATCH_ERROR, [v.startTime, v.endTime]), this.loadError(O, "loadFragment", !!o, { range: r, fragIndex: e, url: h, headers: y });
      }
    } catch (p) {
      const L = ((d = (g = p == null ? void 0 : p.options) == null ? void 0 : g.priOptions) == null ? void 0 : d.type) === preloader_B9mJP_HW_S.PCDN || !!o;
      L ? (b.pcdn_download_failed_cnt++, this._pcdnNodeList.shift(), this.log(
        LogCacheLevel.ERROR,
        "[loadAllFragmentData] ,pcdn load err, retry use cdn,fragIndex",
        e,
        p.isTimeout || ((u = p == null ? void 0 : p.response) == null ? void 0 : u.status),
        p == null ? void 0 : p.message
      ), await this.loadAllFragmentData(e, t, i, !0)) : this.log(
        LogCacheLevel.ERROR,
        "[MP4] loadAllFragmentData error",
        { fragIndex: e, range: JSON.stringify(r) },
        p.isTimeout || ((m = p == null ? void 0 : p.response) == null ? void 0 : m.status),
        p == null ? void 0 : p.message
      ), this.loadError(p, "loadFragment", L, {
        range: r,
        fragIndex: e,
        url: p.url || (L ? o : this.url)
      });
    }
  }
  currentLoadUseUrl() {
    var e;
    return this._isUseCDN ? this.url : ((e = this._pcdnNodeList) == null ? void 0 : e.length) > 0 ? this._pcdnNodeList[0].url : "";
  }
  getCurSwitchPCDNCnt() {
    return this._PCDNSwitchCnt;
  }
  selectedPCDN(e) {
    if (this._PCDNState === preloader_B9mJP_HW_G.FORBIDDEN || e) {
      this._isUseCDN = !0;
      return;
    }
    let t;
    if (this.isUsePCDN()) {
      if (this._isUseCDN) {
        if (this._switchPCDNCallBack) {
          const s = this._switchPCDNCallBack();
          s > 0 && (this.options.switchPCDNMaxCnt = s);
        }
        if (this._PCDNSwitchCnt >= this.options.switchPCDNMaxCnt)
          return this._isUseCDN = !0, this.log(
            LogCacheLevel.LOG,
            "cdn switch pcdn outlimit, curSwitchCnt ,",
            this._PCDNSwitchCnt,
            ",maxCnt,",
            this.options.switchPCDNMaxCnt
          ), null;
        this._PCDNSwitchCnt++, this.log(
          LogCacheLevel.LOG,
          "cdn switch pcdn, curSwitchCnt,",
          this._PCDNSwitchCnt,
          ",maxCnt,",
          this.options.switchPCDNMaxCnt
        );
      }
      this._isUseCDN = !1, t = preloader_B9mJP_HW_Z(this._pcdnNodeList[0].url, { __vid: this.options.vid }), this._lastPCDNUrl !== t && (this.emit(preloader_B9mJP_HW_E.CHANGE_URL, t), this._lastPCDNUrl = t, this.pcdnVVStat.conn_req_num += 1), b.pcdn_download_request_cnt++;
    } else
      this._isUseCDN || (this.log(
        LogCacheLevel.LOG,
        "pcdn switch cdn PCDNSwitchCnt,",
        this._PCDNSwitchCnt,
        ",maxCnt,",
        this.options.switchPCDNMaxCnt
      ), this.pcdnVVStat.conn_jump_num += 1), this._isUseCDN = !0;
    return t;
  }
  async cancelLoading() {
    this.MP4Loader && await this.MP4Loader.cancel(), this._optionDataLenInfo[preloader_B9mJP_HW_S.PCDN] && this._optionDataLenInfo[preloader_B9mJP_HW_S.PCDN] > 0 && (this.emit(preloader_B9mJP_HW_E.CANCEL_LOADRD_LEN, {
      load_type: preloader_B9mJP_HW_S.PCDN,
      len: this._optionDataLenInfo[preloader_B9mJP_HW_S.PCDN]
    }), this._optionDataLenInfo[preloader_B9mJP_HW_S.PCDN] = 0), this._optionDataLenInfo[preloader_B9mJP_HW_S.CDN] && this._optionDataLenInfo[preloader_B9mJP_HW_S.CDN] > 0 && (this.emit(preloader_B9mJP_HW_E.CANCEL_LOADRD_LEN, { load_type: preloader_B9mJP_HW_S.CDN, len: this._optionDataLenInfo[preloader_B9mJP_HW_S.CDN] }), this._optionDataLenInfo[preloader_B9mJP_HW_S.CDN] = 0);
  }
  updateUrl(e, t) {
    const i = preloader_B9mJP_HW_X(e);
    this._defaultDomain || (this._defaultDomain = i), i.indexOf("www.") < 0 ? this._domain = i : this._domain = this._defaultDomain, this.url = e, this.backUrl = t || [];
  }
  getDataBitRate(e) {
    return this._segmentToBitRateMap.get(e);
  }
  checkCodecH265() {
    return this.meta && (this.meta.videoCodec.indexOf("hvc1") > -1 || this.meta.videoCodec.indexOf("hev1") > -1);
  }
  checkCodecH266() {
    return this.meta && this.meta.videoCodec.indexOf("bvc2") > -1;
  }
  destroy() {
    this.hasDestroyed || (this.resetTansmuxer(), this.transmuxerWorkerControl && this.transmuxerWorkerControl.destroy(), this.fileSize = 0, this.totalSize = 0, this._isPending = !1, this.metaLoading = !1, this.resetRepeatInfo(), delete this._repeatInfo.data, this._bitRateInfoMap.clear(), this._segmentToBitRateMap.clear(), this.MP4Loader && (this.MP4Loader.cancel(), this.MP4Loader.destroy()), this.removeAllListeners(), this.hasDestroyed = !0, this.pcdnVVStat = this.resetPCDNVVStat());
  }
  resetPCDNVVStat() {
    return {
      try_req_node: 0,
      req_node_succ: 0,
      has_ret_node: 0,
      conn_req_num: 0,
      conn_fail_num: 0,
      conn_jump_num: 0
    };
  }
  resetTansmuxer() {
    var e;
    (e = this.resetDemuxSampleIdx) == null || e.call(this), this.MP4Demuxer && this.MP4Demuxer.reset(), this.MP4Demuxer = null, this.FMP4Remuxer && this.FMP4Remuxer.reset(), this.FMP4Remuxer = null, this.transmuxerWorkerControl && this.transmuxerWorkerControl.reset();
  }
  getMediaEndTime() {
    if (this._mediaEndTime > 0)
      return this._mediaEndTime;
    const { videoTrak: e, audioTrak: t } = this;
    if ((e == null ? void 0 : e.length) > 0) {
      const { endTime: i } = e[e.length - 1];
      this._mediaEndTime = this._mediaEndTime < 0 ? i : Math.min(i, this._mediaEndTime);
    }
    if ((t == null ? void 0 : t.length) > 0) {
      const { endTime: i } = t[t.length - 1];
      this._mediaEndTime = this._mediaEndTime < 0 ? i : Math.min(i, this._mediaEndTime);
    }
    return this._mediaEndTime;
  }
};
preloader_B9mJP_HW_$(preloader_B9mJP_HW_b, "pcdn_download_request_cnt", 0), preloader_B9mJP_HW_$(preloader_B9mJP_HW_b, "pcdn_download_failed_cnt", 0);
let preloader_B9mJP_HW_me = preloader_B9mJP_HW_b;
class preloader_B9mJP_HW_ct extends preloader_B9mJP_HW_me {
  /**
   * [constructor 构造函数]
   * @param { string } url                      [视频地址]
   * @param { Object } options
   * @param { Number } [chunk_size=Math.pow(25, 4)]           [请求的数据块大小，对于长视频设置的较大些可以避免二次请求]
   * @param { any } preloader [预加载器]
   * @param { any } preloadTimeCache  [预加载信息]
   */
  constructor(a, e, t, i = [], s, r) {
    super(a, e, t, i, s, r), this._logTag = `${r}_${preloader_B9mJP_HW_xe.GOP}`;
  }
  updateAdaptTimeRange(a, e) {
    this._lastTargetDur = e;
    const t = this.adaptTimeRange;
    for (let d = 0; d < t.length; d++) {
      const { timeRangeIdx: u } = t[d];
      if (a >= u[0] && a < u[1])
        return this.log(
          LogCacheLevel.LOG,
          "has adaptTimeRange,startSrcIdx, ",
          a,
          ",adaptTimeRangeIdx",
          d,
          ", dur,",
          e,
          JSON.stringify(t[d])
        ), d;
    }
    let i = t.length > 0 ? t[t.length - 1].timeRangeIdx[1] : 0;
    if (i >= this.timeRange.length)
      return t.length - 1;
    for (; i < a; ) {
      const { startTime: d } = this.timeRange[i], { endTime: u } = this.timeRange[i], m = {
        startTime: d,
        endTime: u,
        timeRangeIdx: [i, i + 1],
        duration: u - d,
        downloaded: !1,
        isLoading: !1
      };
      this.adaptTimeRange.push(m), this.updateTimeRangeInAdaptTimeRangeIdx(m.timeRangeIdx, this.adaptTimeRange.length - 1), this.log(
        LogCacheLevel.LOG,
        "gap adaptTimeRange,adaptTimeRangeIdx, ",
        this.adaptTimeRange.length - 1,
        JSON.stringify(m)
      ), i++;
    }
    let s = 0, r = i, o = i;
    for (; o < this.timeRange.length; o++)
      if (s < e)
        s += this.timeRange[o].endTime - this.timeRange[o].startTime;
      else {
        r = o;
        break;
      }
    o === this.timeRange.length && (r = this.timeRange.length);
    const h = [i, r], { startTime: c } = this.timeRange[h[0]], f = h[1] === this.timeRange.length ? this.timeRange[h[1] - 1].endTime : this.timeRange[h[1]].startTime, g = {
      startTime: c,
      endTime: f,
      timeRangeIdx: h,
      duration: f - c,
      downloaded: !1,
      isLoading: !1
    };
    return this.log(
      LogCacheLevel.LOG,
      "update adaptTimeRange,startIdx,",
      h[0],
      ", dur,",
      e,
      JSON.stringify(g)
    ), this.adaptTimeRange.push(g), this.updateTimeRangeInAdaptTimeRangeIdx(h, this.adaptTimeRange.length - 1), this.adaptTimeRange.length - 1;
  }
  updateTimeRangeInAdaptTimeRangeIdx(a, e) {
    for (let t = a[0]; t < a[1]; t++)
      t < this.timeRange.length && (this.timeRange[t].adaptTimeRangeIdx = e);
  }
  getAdaptIdxBySrcIdx(a, e) {
    var i;
    const t = this.adaptTimeRange.length;
    if (!e && a >= ((i = this.adaptTimeRange[t - 1]) == null ? void 0 : i.timeRangeIdx[1])) {
      const s = this._lastTargetDur || 5;
      this.updateAdaptTimeRange(a, s);
    }
    for (let s = 0; s < this.adaptTimeRange.length; s++) {
      const { timeRangeIdx: r } = this.adaptTimeRange[s];
      if (r && a >= r[0] && a < r[1])
        return s;
    }
    return -1;
  }
  getFragmentIdx(a) {
    let e, t;
    if (this.videoTrak.length) {
      if (e = this.videoTrak.find((i) => i.startTime <= a && i.endTime > a), t = this.audioTrak.find((i) => i.startTime <= a && i.endTime > a), e && t)
        return Math.min(e.index, t.index);
      if (e || t)
        return e ? e.index : t.index;
      {
        let i = Number.MAX_VALUE;
        return this.videoTrak && this.videoTrak.length > 0 && (i = this.videoTrak.length - 1), this.audioTrak && this.audioTrak.length > 0 && (i = Math.min(this.audioTrak.length - 1, i)), i;
      }
    } else
      return t = this.audioTrak.find((i) => i.startTime <= a && i.endTime > a), t ? t.index : 0;
  }
  resetFragmentLoadState(a, e = !1) {
    this.log(LogCacheLevel.LOG, ", resetFragmentLoadState, fragIndex, ", a, ",changeBitrate,", e);
    for (let t = 0; t < this.adaptTimeRange.length; t++)
      if (t < a ? (this.adaptTimeRange[t].downloaded = !0, this.adaptTimeRange[t].isLoading = !0) : (this.adaptTimeRange[t].downloaded = !1, this.adaptTimeRange[t].isLoading = !1), e) {
        this.adaptTimeRange[t].range = null;
        const { timeRangeIdx: i } = this.adaptTimeRange[t];
        if (i[0] >= this.timeRange.length) {
          this.log(
            LogCacheLevel.WARN,
            "fix adaptTimeRange fragIndex",
            a,
            " ,timeRangeIdx[0] >= this.timeRange.length, so end",
            i[0],
            this.timeRange.length,
            ",endFragment,",
            t
          ), this.adaptTimeRange = this.adaptTimeRange.slice(0, t);
          break;
        }
        i[1] >= this.timeRange.length && (this.log(
          LogCacheLevel.WARN,
          "fix adaptTimeRange fragIndex",
          a,
          " ,timeRangeIdx[1],",
          i[1],
          ">>>>",
          this.timeRange.length,
          ",endFragment,",
          t
        ), i[1] = this.timeRange.length, this.adaptTimeRange = this.adaptTimeRange.slice(0, t + 1)), this.adaptTimeRange[t].startTime = this.timeRange[i[0]].startTime, this.adaptTimeRange[t].endTime = i[1] >= this.timeRange.length ? this.timeRange[this.timeRange.length - 1].endTime : this.timeRange[i[1]].endTime, this.adaptTimeRange[t].range = this.getFragRange(t);
      }
  }
  calculateRange(a) {
    let e = null, t = null, i = null, s = null;
    const r = this.adaptTimeRange.length, o = a < r ? this.adaptTimeRange[a].timeRangeIdx : null;
    if (!o)
      return this.log(LogCacheLevel.warn, "calculateRange err", a, JSON.stringify(this.adaptTimeRange)), [];
    const h = o[0], c = o[1];
    this.log(LogCacheLevel.LOG, "getFragRange, timeRangeIdx,", JSON.stringify(o));
    const f = this.videoTrak;
    f && (e = h < f.length ? f[h] : f[f.length - 1], t = c < f.length ? f[c - 1] : f[f.length - 1]);
    const g = this.audioTrak;
    g && (i = h < g.length ? g[h] : g[g.length - 1], s = c < g.length ? g[c - 1] : g[g.length - 1]);
    const d = Math.min((e == null ? void 0 : e.range[0]) || 1 / 0, (i == null ? void 0 : i.range[0]) || 1 / 0), u = Math.max(d, (t == null ? void 0 : t.range[1]) || 0, (s == null ? void 0 : s.range[1]) || 0), m = [d, u];
    return this.log(LogCacheLevel.LOG, "calculateRange", a, m[0], "-", m[1]), m;
  }
  getTimeRangeByIdx(a) {
    let e = null;
    const t = this.videoTrak;
    t && (e = a < t.length ? t[a] : t[t.length - 1]);
    let i = null;
    const s = this.audioTrak;
    return s && (i = a < s.length ? s[a] : s[s.length - 1]), [
      Math.min((e == null ? void 0 : e.range[0]) || 1 / 0, (i == null ? void 0 : i.range[0]) || 1 / 0),
      Math.max((e == null ? void 0 : e.range[1]) - 1 || 0, (i == null ? void 0 : i.range[1]) - 1 || 0)
    ];
  }
  getFragRange(a) {
    var t;
    if (a < this.adaptTimeRange.length && ((t = this.adaptTimeRange[a]) != null && t.range))
      return this.log(LogCacheLevel.LOG, "getFragRange exist", a, JSON.stringify(this.adaptTimeRange[a].range)), this.adaptTimeRange[a].range;
    const e = this.calculateRange(a);
    if (a < this.adaptTimeRange.length) {
      this.adaptTimeRange[a].range = e;
      const i = this.adaptTimeRange[a].timeRangeIdx[1];
      if (i < this.timeRange.length) {
        const s = this.getTimeRangeByIdx(i);
        (s == null ? void 0 : s.length) > 1 && s[0] < s[1] && e[1] > s[0] && (this.adaptTimeRange[a].repeatRange = [s[0], e[1]]);
      }
    }
    return e;
  }
  /**
   * 查找离time最近的左边的关键帧的开始的range
   * @param { fragIndex }
   * @param { time }
   * @param { range }
   * @return {
   *  range: array<number>,
   * }
   */
  getSubRange(a, e, t) {
    const i = this.adaptTimeRange[a].timeRangeIdx;
    let s = i[0];
    for (let h = i[0]; h < i[1]; h++)
      if (e >= this.timeRange[h].startTime && e < this.timeRange[h].endTime) {
        s = h;
        break;
      }
    const o = [this.getSrcFragRange(s)[0], t[1]];
    return this.log(
      LogCacheLevel.LOG,
      ">>>>>getSubRange finalRange ",
      JSON.stringify(o),
      ",oldRange,",
      JSON.stringify(t)
    ), o;
  }
  getSrcFragRange(a) {
    let e = null, t = null;
    this.log(LogCacheLevel.LOG, "getFragRange, timeRangeIdx, srcFragment,", JSON.stringify(a));
    const i = this.videoTrak;
    i && (e = a < i.length ? i[a] : i[i.length - 1]);
    const s = this.audioTrak;
    s && (t = a < s.length ? s[a] : s[s.length - 1]);
    const r = [
      Math.min((e == null ? void 0 : e.range[0]) || 1 / 0, (t == null ? void 0 : t.range[0]) || 1 / 0),
      Math.max((e == null ? void 0 : e.range[1]) - 1 || 0, (t == null ? void 0 : t.range[1]) - 1 || 0)
    ];
    return this.log(LogCacheLevel.LOG, ",getSrcFragRange", a, r), r;
  }
  getSamplesRange(a, e) {
    const t = [], i = this.adaptTimeRange[a].timeRangeIdx;
    switch (e) {
      case "video":
        if (this.videoTrak && i[0] < this.videoTrak.length) {
          const { frames: s } = this.videoTrak[i[0]];
          t.push(s[0].index);
          const r = this.videoTrak.length, o = i[1] - 1, h = o < r ? this.videoTrak[o].frames : this.videoTrak[r - 1].frames;
          t.push(h[h.length - 1].index);
        }
        break;
      case "audio":
        if (this.audioTrak && i[0] < this.audioTrak.length) {
          const { frames: s } = this.audioTrak[i[0]];
          t.push(s[0].index);
          const r = this.audioTrak.length, o = i[1] - 1, h = o < r ? this.audioTrak[o].frames : this.audioTrak[r - 1].frames;
          t.push(h[h.length - 1].index);
        }
        break;
      default:
        console.warn("[getSamplesRange] type ", e, " is invalid");
        break;
    }
    return t;
  }
}
function preloader_B9mJP_HW_e() {
  const n = window.navigator.userAgent, a = n.indexOf("MSIE "), e = n.indexOf("Trident/");
  return a > 0 || e > 0;
}
function preloader_B9mJP_HW_gt() {
  const { mimeTypes: n } = navigator, a = navigator.userAgent;
  let e = !1;
  return n && a.indexOf("Chrome") > 1 && (e = Object.keys(n).some((t) => !!(n[t].type && n[t].type.indexOf("360") > -1 || n[t].type && n[t].type.indexOf("application/vnd.chromium.remoting-viewer") > -1 || n[t].description && n[t].description.indexOf("360") > -1))), e;
}
function preloader_B9mJP_HW_ut() {
  return /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
}
function gi() {
  const n = function() {
    const a = preloader_B9mJP_HW_ut(), e = preloader_B9mJP_HW_e(), t = preloader_B9mJP_HW_gt(), i = navigator.userAgent.indexOf("Firefox") > 0, s = navigator.userAgent.indexOf("Edge") > 0;
    return a || e || t || i || s;
  };
  return !!navigator.requestMediaKeySystemAccess && !n();
}
function preloader_B9mJP_HW_ze() {
  try {
    if (typeof WebAssembly == "object" && typeof WebAssembly.instantiate == "function") {
      const n = new WebAssembly.Module(
        Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0)
      );
      if (n instanceof WebAssembly.Module)
        return new WebAssembly.Instance(n) instanceof WebAssembly.Instance;
    }
  } catch (n) {
    console.log(n);
  }
  return !1;
}
function preloader_B9mJP_HW_ft() {
  const n = window.MediaSource = window.MediaSource || window.WebKitMediaSource;
  return n && typeof n.isTypeSupported == "function";
}
function ui() {
  return preloader_B9mJP_HW_ft() && preloader_B9mJP_HW_ze() && !preloader_B9mJP_HW_e();
}
function fi() {
  return preloader_B9mJP_HW_ze() && !preloader_B9mJP_HW_e();
}
function preloader_B9mJP_HW_mt() {
  return typeof MediaSource > "u" || !MediaSource.isTypeSupported ? !1 : MediaSource.isTypeSupported('video/mp4;codecs="hev1.1.6.L120.90"') || MediaSource.isTypeSupported('video/mp4;codecs="hev1.2.4.L120.90"') || MediaSource.isTypeSupported('video/mp4;codecs="hev1.3.E.L120.90"') || MediaSource.isTypeSupported('video/mp4;codecs="hev1.4.10.L120.90"');
}
function mi() {
  return typeof MediaSource > "u" || !MediaSource.isTypeSupported ? !1 : MediaSource.isTypeSupported("video/mp4;codecs=bvc2.1.6.L93.B0");
}
class preloader_B9mJP_HW_H {
  constructor() {
    let a, e;
    const i = new Promise((s, r) => {
      a = s, e = r;
    });
    return i.id = `${(/* @__PURE__ */ new Date()).getTime()}_${parseInt(Math.random() * 100)}`, i.resolve = function(s) {
      a(s), i.state = "fulfilled";
    }, i.reject = function(s) {
      e(s), i.state = "rejected", i.isBreak = s === "DESTROYED";
    }, i.state = "pending", i;
  }
  /** @param {T=} value */
  resolve(a) {
  }
  /** @param {*=} reason */
  reject(a) {
  }
}
class preloader_B9mJP_HW_pt extends index_esm_ge {
  init() {
    return Promise.resolve();
  }
  /**
   * 预加载传入的配置
   */
  preloadPredict(a) {
    return a;
  }
}
function preloader_B9mJP_HW_t() {
  return {
    supportHevc: !1,
    // 是否支持h265加载
    preloadTime: 5,
    // 默认预加载时
    preloadSize: 0,
    // 默认预加载数据长度
    preloadType: 0,
    // 数据加载类型 0 - duration 1 - 
    segmentMinDuration: 5,
    // 使用时长缓存的时候存储时候gop合并的时长
    vtype: "MP4",
    // 默认预加载类型
    codecType: "h264",
    preloadCacheType: 1,
    // 预加载数据存储类型
    preloadMaxCacheCount: 5,
    // 最大缓存视频数
    globalKey: null,
    autoPreload: !1,
    reqOptions: null,
    getRequestOptionsCallback: null,
    minBufferLength: 5,
    // 最小缓存时长, 用于触发预加载下一个视频
    timeout: 3e3,
    // 请求超时时长
    autoCheck: {
      // 是否开启自动check预加载流程
      enable: !0,
      interval: 1e3
    },
    logCacheConfig: {
      logCacheLevel: 2,
      logMaxSize: 200 * 1024
    },
    pcdnConfig: {
      // pcdn配置信息
      openPreloadPCDN: !1,
      enterMinBuffer: 10,
      outMaxBuffer: 5,
      pcdn_duration: 2,
      pcdn_open: !0,
      openPCDN: !0,
      minDuration: 25,
      trackerUrl: ""
    },
    switchPCDNMaxCnt: 2,
    retryCount: 1,
    // 请求重试次数
    retryDelay: 1e3,
    // 请求重试延迟时长
    loaderType: "fetch"
    // 请求类型
  };
}
const preloader_B9mJP_HW_pe = {
  H264: "h264",
  H265: "h265"
}, preloader_B9mJP_HW_Ce = 1, preloader_B9mJP_HW_Lt = 8e5;
function preloader_B9mJP_HW_Rt(n, a) {
  const e = [0, 0];
  if (n)
    for (let t = 0, i = n.length; t < i && (e[0] = n.start(t), e[1] = n.end(t), !(e[0] <= a && a <= e[1])); t++)
      ;
  return e[0] - a <= 0 && a - e[1] <= 0 ? e : [0, 0];
}
function preloader_B9mJP_HW_Tt(n, a) {
  if (!n)
    return !1;
  const e = preloader_B9mJP_HW_Rt(n.buffered, n.currentTime), { startPreloadControl: t, startPreloadMinBuffer: i, startPreloadMinPosTime: s, minBufferLength: r } = a;
  if (t) {
    const o = Math.max(e[1] - n.currentTime, 0);
    if (o > i) {
      if (n.currentTime > s)
        return !0;
      if (n.currentTime > n.duration / 2)
        return !0;
    } else if (
      // 即将播到片尾
      n.currentTime + i + 1 > n.duration && n.currentTime + o > n.duration - 1
    )
      return !0;
  } else {
    const o = n.duration > r + 5 ? r : n.duration / 2, h = Math.min(n.currentTime + r, n.duration), c = e[1] - h;
    if (n.currentTime > o && (c > 0 || Math.abs(c) < 1))
      return !0;
  }
  return !1;
}
function preloader_B9mJP_HW_yt(n) {
  if (!n)
    throw new Error(`key ${n} is empty`);
  const a = n.split("#");
  if (a.length < 5)
    throw new Error(`key ${n} is not right format`);
  const t = a[0], i = a[1], s = a[2], r = a[3], o = a[4];
  return {
    vid: t,
    mediaType: i,
    codecType: s,
    vtype: r,
    definition: o,
    order: -1,
    timeStamp: 0,
    total: 0
  };
}
function preloader_B9mJP_HW_Pt(n) {
  const a = [];
  return Object.keys(n).forEach((e) => {
    a.push(Number(n[e]));
  }), a.sort((e, t) => e - t);
}
function preloader_B9mJP_HW_St(n, a) {
  for (let e = 0; e < n.length; e++)
    if (n[e] === a)
      return e;
  return -1;
}
function preloader_B9mJP_HW_Dt(n, a, e) {
  const t = [];
  let i = "";
  Object.keys(a).forEach((r) => {
    const o = preloader_B9mJP_HW_yt(r);
    o.vid === n && (t.push(o), i = r);
  });
  let s = null;
  if (i) {
    const r = preloader_B9mJP_HW_Pt(e), o = Number(e[i]), h = preloader_B9mJP_HW_St(r, o);
    s = t[0], s.timeStamp = o, s.order = h, s.total = r.length;
  }
  return s;
}
function preloader_B9mJP_HW_Ot(n) {
  const a = n.split("#"), e = ["vid", "mediaType", "codecType", "vtype", "definition"], t = {};
  return a.forEach((i, s) => {
    t[e[s]] = i;
  }), t;
}
function preloader_B9mJP_HW_Ne(n) {
  let { mediaType: a, definition: e, codecType: t, vtype: i } = n;
  const { vid: s } = n;
  return a = a || "video", e = e || "-1", t = t || preloader_B9mJP_HW_pe.H264, i = i || dist_index_esm_ye.MP4, s ? `${s}#${a}#${t}#${i}#${e}` : null;
}
function preloader_B9mJP_HW_Et(n, a) {
  let e = null;
  if (!n || n.length < 1)
    return e;
  for (let t = 0; t < n.length; t++) {
    const i = n[t];
    if (i.definition === a) {
      e = i;
      break;
    }
  }
  return e || (e = n[0]), e;
}
function preloader_B9mJP_HW_It(n, a) {
  let e = -1;
  for (let t = 0; t < n.length; t++)
    if (a === n[t].data.vid) {
      e = t;
      break;
    }
  return e;
}
function preloader_B9mJP_HW_we(n, a) {
  return preloader_B9mJP_HW_It(n, a) >= 0;
}
function preloader_B9mJP_HW_Ve(n, a) {
  for (let e = 0; e < n.length; e++)
    if (n[e] === a)
      return e;
  return -1;
}
function preloader_B9mJP_HW_he(n, a) {
  return preloader_B9mJP_HW_Ve(n, a) >= 0;
}
function preloader_B9mJP_HW_Mt(n, a) {
  return n.filter((e) => e.data.vid !== a);
}
const { PRELOAD_TYPES: preloader_B9mJP_HW_x } = index_esm_me, preloader_B9mJP_HW_K = {
  PRELOAD_START: "preload_start",
  PRELOAD_ENDED: "preload_ended",
  PRF_DATA_SIZE: "prf_data_size",
  PRF_META_READY: "prf_meta_ready"
};
let preloader_B9mJP_HW_ve = 0, preloader_B9mJP_HW_le = !0, preloader_B9mJP_HW_be = null;
class preloader_B9mJP_HW_F extends index_esm_pe {
  /**
   *
   * @param {IPreloaderOptions} [options]
   * @param {any} [player]
   */
  constructor(e, t) {
    var o;
    const i = preloader_B9mJP_HW_F.getDefaultConfig(e);
    Object.keys(e).forEach((h) => {
      i[h] = e[h];
    });
    super(i);
    preloader_B9mJP_HW_$(this, "_updateRealTimeSpeed", (e) => {
      preloader_B9mJP_HW_ve = e.speed, this.emit(preloader_B9mJP_HW_se, e);
    });
    this.video = null, this._mp4 = null, this._pendingPromise = null, this.playerId = t.playerId || "default", this._nextPreloadCount = 0, this.isActive = !0, this.MP4Loader = null, this.playingVids = [], this.playingVids1 = [], this.loadingCount = 0;
    const { logCacheLevel: s, logMaxSize: r } = this.options.logCacheConfig;
    this.logger = new Logger("[Mp4Preloader]", { logCacheLevel: s, logMaxSize: r }), e.supportHevc === void 0 && preloader_B9mJP_HW_mt() && (this.options.supportHevc = !0), this.loadRangeType = ((o = this.options) == null ? void 0 : o.loadRangeType) || preloader_B9mJP_HW_xe.GOP, preloader_B9mJP_HW_C(LogCacheLevel.DEBUG, "[Preloader] new preloader, playerId", this.playerId), this.update({
      preloadMaxCacheCount: this.options.preloadMaxCacheCount
    });
  }
  static get PRELOAD_TYPES() {
    return preloader_B9mJP_HW_x;
  }
  /**
   * @description 获取当前的选档模块
   * @type {any}
   */
  static get BitRateAdapter() {
    return preloader_B9mJP_HW_be;
  }
  /**
   * @description 获取当前的选档模块
   * @type {any}
   */
  static set BitRateAdapter(e) {
    preloader_B9mJP_HW_be = e;
  }
  /**
   * @description 获取默认配置信息
   * @returns {IPreloaderOptions}
   */
  static getDefaultConfig() {
    return preloader_B9mJP_HW_t();
  }
  /**
   * @description 注册预加载实例
   * @param {IPreloaderOptions} [config]
   * @param {any} [bitrateSelector] 给预加载器注册一个选档器
   */
  static registerPreloader(e, t) {
    return e.vtype = dist_index_esm_ye.MP4, preloader_B9mJP_HW_F.BitRateAdapter = t, new preloader_B9mJP_HW_F(e, this);
  }
  static getInfoByUniqueKey(e) {
    return preloader_B9mJP_HW_Ot(e);
  }
  /**
   * 根据视频信息获取缓存key
   * @param {IBaseVInfo} vinfo
   * @returns { string } cacheKey
   */
  static generateUniqueKey(e) {
    return preloader_B9mJP_HW_Ne(e);
  }
  static disable() {
    preloader_B9mJP_HW_le = !1;
  }
  static enable() {
    preloader_B9mJP_HW_le = !0;
  }
  /**
   * @type {string}
   */
  set codecType(e) {
    this.options.codecType = e;
  }
  get codecType() {
    return this.options.codecType;
  }
  get vtype() {
    return this.options.vtype;
  }
  log(e, t, ...i) {
    preloader_B9mJP_HW_C(this.logger, e, t, ...i);
  }
  update(e) {
    Object.keys(e).forEach((t) => {
      this.options[t] = e[t];
    }), this.preloadManager.setMaxCache ? this.preloadManager.setMaxCache(this.options.preloadMaxCacheCount) : this.preloadManager._cacheInst._maxCache = this.options.preloadMaxCacheCount;
  }
  /**
   * @description 当前正在加载的对象
   */
  get currentPreloadInst() {
    return this.preloadManager._currentPreloadInst;
  }
  startCheckTask() {
    this.preloadManager.startCheckTask();
  }
  stopCheckTask() {
    this.preloadManager.stopCheckTask();
  }
  /**
   * @param {string} vid 
   * @returns { IPreloadMeta | null }
   */
  getPreloadMetaByVid(e) {
    const { allCachedKeys: t, allCachedTimeKeys: i } = this;
    return preloader_B9mJP_HW_Dt(e, t, i);
  }
  async getPreloadMemoryInfo() {
    const { allCachedKeys: e } = this;
    let t = 0, i = 0;
    for (const s in e)
      if (e.hasOwnProperty(s)) {
        i++;
        try {
          const r = await this.getPreLoadData(s);
          t += (r == null ? void 0 : r.memory) || 0;
        } catch {
        }
      }
    return { memory: t, cnt: i };
  }
  getPreloadUnuseInfo() {
    const e = [];
    for (const [t, i] of preloader_B9mJP_HW_j)
      if (preloader_B9mJP_HW_tt.get(t))
        preloader_B9mJP_HW_j.delete(t);
      else {
        const s = t.split("#"), r = (s == null ? void 0 : s.length) > 0 ? s[0] : t;
        e.push({ vid: r, bw: (i == null ? void 0 : i.bw) || 0, pbw: (i == null ? void 0 : i.pbw) || 0 });
      }
    return e;
  }
  /**
   * 根据视频信息获取缓存key
   * @param {{
   *    vid: number | string,
   *    mediaType: number | string,
   *    definition: number | string,
   *    codecType?: 'h265' | 'h264',
   *    vtype?: string
   * }} param
   * @returns { string } cacheKey
   */
  generateUniqueKey(e) {
    return preloader_B9mJP_HW_Ne(e);
  }
  /**
   * @description 添加和某个player实例添加的所有队列数据
   * @param {string|number} pid
   * @param {string|number} vid
   */
  addPlayingItem(e, t) {
    const i = this.checkPlaying("_playerId", e);
    i > -1 ? this.playingVids[i].vid = t : this.playingVids.push({
      vid: t,
      _playerId: e
    }), this.log(LogCacheLevel.LOG, "addPlayingItem", i, e, t, this.playingVids);
  }
  /**
   * @description 移除和某个实例对象绑定的视频id
   * @param {string | number} pid
   */
  delPlayingItem(e) {
    const t = this.checkPlaying("_playerId", e);
    this.log(LogCacheLevel.LOG, "delPlayingItem", t, e, this.playingVids), t > -1 && this.playingVids.splice(t, 1);
  }
  /**
   * @description 检查当前player实例是否有添加相关的视频
   * @param {string} key
   * @param {any} val
   * @returns
   */
  checkPlaying(e, t) {
    const i = this.playingVids;
    for (let s = 0; s < i.length; s++)
      if (t === i[s][e])
        return s;
    return -1;
  }
  before() {
    this.handlers = {
      checkIfCanPreload: () => this.checkIfCanPreload(),
      start: (e) => {
        const t = e.payload || [];
        if (t.length === 0)
          return Promise.reject(new Error("preload_is_null"));
        const { vid: i } = e;
        let s = e.vtype || dist_index_esm_ye.MP4, r = e.codecType || preloader_B9mJP_HW_pe.H264;
        const o = this.getUserSelectDefinition(), h = this.checkCacheKey(i, t, o, s, r);
        if (this.log(
          LogCacheLevel.LOG,
          `${this.playerId} ${i}`,
          `codecType:${r} vtype:${s} hasCache:${h}`
        ), h || s === "MP3")
          return Promise.reject(new Error(`vtype_${s}`));
        const c = this.getInitDefinition(t, this.options.definition, o);
        if (this.log(LogCacheLevel.LOG, ` ${this.playerId} ${i} getInitDefinition`, c == null ? void 0 : c.definition), !c)
          return Promise.reject(new Error("definition_error"));
        const { definition: f, orgDefinition: g } = c, d = c.vtype || s, u = c.codecType || r, m = e.preloadTime || this.options.preloadTime, p = e.preloadSize || this.options.preloadSize || Math.pow(25, 4) - 1, L = this.generateUniqueKey({ vid: i, definition: f, vtype: d, codecType: u });
        this._nextPreloadCount > 0 && this._nextPreloadCount--, preloader_B9mJP_HW_C(
          LogCacheLevel.LOG,
          `${i} start duration:${c.duration} preloadTime:${m} cacheKey:${L},playerId:${this.playerId}`
        );
        const R = {
          vid: i,
          definition: f,
          orgDefinition: g,
          preloadTime: m,
          preloadSize: p,
          cacheKey: L,
          codecType: u,
          vtype: d,
          ...c
        };
        return e.reqOptions && (R.reqOptions = e.reqOptions), this.loadingCount++, this.log(LogCacheLevel.LOG, `start preload,${i} loadingCount:${this.loadingCount},playerId:${this.playerId}`), this.start(R);
      },
      onRequest: ({ url: e, range: t, extData: i }, s) => this.getData(e, t, i, s)
    }, this.loggerConfig = { logger: () => {
    }, openLog: !1 }, this.predictInst = new preloader_B9mJP_HW_pt(this.loggerConfig);
  }
  /**
   *
   * @param {*} preload
   * @returns
   */
  start(e) {
    const t = {
      mediaInfos: {
        dynamic_video_list: [],
        dynamic_audio_list: []
      },
      onObtain: () => {
        const i = new preloader_B9mJP_HW_H();
        return i.resolve(t.mediaInfos), i;
      },
      onTransform: () => {
        const i = new preloader_B9mJP_HW_H();
        this._pendingPromise = i;
        const { preloadType: s } = this.options;
        return this.emit(preloader_B9mJP_HW_K.PRELOAD_START, {
          ...e,
          type: s
        }), s === preloader_B9mJP_HW_x.DURATION ? this.loadByPreloadTime(e, i) : this.loadByChunkSize(e, i), i;
      }
    };
    return Promise.resolve(t);
  }
  /**
   * 根据预加载数据列表和默认清晰度获取要加载的数据清晰度
   * @param {*} preLoadData
   * @param {*} defaultDefinition
   * @returns
   */
  getInitDefinition(e, t, i = null) {
    let s = null;
    return preloader_B9mJP_HW_F.BitRateAdapter ? (s = preloader_B9mJP_HW_F.BitRateAdapter.select(e, this.codecType, this.vtype), this.log(
      LogCacheLevel.DEBUG,
      "Mp4Preloader.BitRateAdapter",
      s == null ? void 0 : s.type,
      s == null ? void 0 : s.definition,
      s == null ? void 0 : s.bitrate
    )) : s = preloader_B9mJP_HW_Et(e, t), s || (s = e[0]), s;
  }
  /**
   * 根据cacheKey获取预加载数据
   * @param { string | number } cacheKey
   * @returns
   */
  getPreLoadData(e) {
    const t = new preloader_B9mJP_HW_H();
    return this.getItemSameVid(e).then((i) => {
      if (this.log(LogCacheLevel.DEBUG, "[Preloader] getPreLoadData", !!i.value), i.value) {
        const {
          mediaSegList: s,
          meta: r,
          type: o,
          buffer: h,
          preloadTime: c,
          vid: f,
          cacheKey: g,
          definition: d,
          orgDefinition: u,
          byteLength: m,
          duration: p,
          fileSize: L,
          from: R,
          vtype: y,
          codecType: O,
          initSeg: v,
          bitrate: T,
          adaptTimeRange: I,
          repeatData: _,
          memory: D
        } = i.value, N = {
          vid: f,
          type: o,
          vtype: y,
          codecType: O,
          definition: d,
          orgDefinition: u,
          bitrate: T,
          cacheKey: g,
          duration: p || 0,
          byteLength: m,
          from: R,
          adaptTimeRange: I,
          repeatData: _,
          memory: D,
          meta: r,
          preloadTime: c
        };
        o === preloader_B9mJP_HW_x.SIZE ? (N.buffer = h, N.fileSize = L || 0) : (N.mediaSegList = s, N.fileSize = L || 0, N.initSeg = v), t.resolve(N);
      } else
        t.resolve(null);
    }).catch((i) => {
      t.reject(i);
    }), t;
  }
  /**
   * @description 设置预加载数据
   * @param { string | number } cacheKey
   * @param { IPreCacheData } preCacheData
   * @returns { boolean } isSet
   */
  async setPreLoadData(e, t) {
    var D, N;
    const i = new preloader_B9mJP_HW_H(), {
      mediaSegList: s,
      meta: r,
      vid: o,
      definition: h,
      orgDefinition: c,
      type: f,
      buffer: g,
      duration: d,
      byteLength: u,
      preloadTime: m,
      fileSize: p,
      from: L,
      vtype: R,
      codecType: y,
      initSeg: O,
      bitrate: v,
      adaptTimeRange: T,
      repeatData: I
    } = t, _ = {
      codecType: y,
      vtype: R,
      vid: o,
      definition: h,
      orgDefinition: c,
      cacheKey: e,
      type: f,
      from: L,
      meta: r,
      fileSize: p,
      adaptTimeRange: T,
      repeatData: I,
      bitrate: v
    };
    if (_.memory = 0, _.memory += (I == null ? void 0 : I.byteLength) || 0, f === preloader_B9mJP_HW_x.SIZE)
      _.buffer = g, _.byteLength = u || 0, _.preloadSize = u || 0, _.preloadTime = m || 0, _.fileSize = p, _.buffer && _.buffer.byteLength > 0 && (_.memory += (g == null ? void 0 : g.byteLength) || 0, this.setItem(e, _), i.resolve(!0));
    else if (_.mediaSegList = [], _.duration = d, _.byteLength = u || 0, _.preloadTime = m || 0, _.initSeg = O, _.memory += (O == null ? void 0 : O.byteLength) || 0, _.fileSize = p, s.forEach((M) => {
      var k;
      _.memory += ((k = M == null ? void 0 : M.buffer) == null ? void 0 : k.byteLength) || 0, _.mediaSegList.push(M);
    }), r && s.length === 0)
      this.log(LogCacheLevel.LOG, "[Preloader] meta setPreLoadData1 success", e, (D = _ == null ? void 0 : _.mediaSegList) == null ? void 0 : D.length), this.setItem(e, _), i.resolve(!0);
    else {
      const M = s.every((k) => !!k.buffer && k.state);
      this.log(
        LogCacheLevel.LOG,
        "[Preloader] mediaSegList setPreLoadData1 success",
        e,
        (N = _ == null ? void 0 : _.mediaSegList) == null ? void 0 : N.length,
        M
      ), M || i.resolve(!1), this.setItem(e, _).then(() => {
        this.log(LogCacheLevel.LOG, "[Preloader] setPreLoadData1 success", e);
      }), i.resolve(!0);
    }
    return i;
  }
  /**
   * 根据适配信息和预加载类型获取初始预加载信息对象
   * @param { IPreInitData } videoInfo
   * @returns { IPreCacheData } cacheData
   */
  getInitCacheData(e, t) {
    const i = {
      type: e,
      meta: null,
      byteLength: 0,
      fileSize: 0,
      bitrate: 0,
      preloadTime: 0
    };
    return e === preloader_B9mJP_HW_x.DURATION ? (i.mediaSegList = [], i.initSeg = null, i.duration = 0) : i.buffer = null, Object.keys(t).map((s) => {
      i[s] = t[s];
    }), i;
  }
  /**
   * 更新预加载信息对象
   * @param { IPreCacheData } preCacheInfo
   * @param { ArrayBuffer} buffer
   * @param { Array<number> } range
   * @param { boolean } state
   * @param { number } [fragIndex=-1]
   * @param { Array<number> } [timeRange = [0,0]]
   * @param {any} muxSampleIdxRange
   * @returns
   */
  updatePreCacheData(e, t, i, s, r, o, h, c, f) {
    const { mediaSegList: g, type: d } = e;
    if (d === preloader_B9mJP_HW_x.SIZE || r === -1)
      return e.buffer = lib(Uint8Array, e.buffer.buffer || [], new Uint8Array(t)), e;
    let u = -1;
    for (let p = 0; p < g.length; p++)
      if (g[p].index === r) {
        u = p;
        break;
      }
    const m = o || [0, 0];
    if (u > -1)
      t && (g[u].buffer = lib(Uint8Array, g[u].buffer || [], new Uint8Array(t))), i.length > 1 && (g[u].range.length > 1 ? g[u].range[1] = i[1] : g[u].range = i), h[1] !== -1 && (s = g[u].range[1] >= h[1]), g[u].state = s;
    else {
      const { video: p, audio: L } = c;
      e.duration = m[1], g.push({
        buffer: t,
        range: i || [],
        index: r,
        totalRange: h || [],
        timeRange: [m[0], m[1]],
        muxSampleIdxRange: { video: p, audio: L },
        state: s
      });
      const R = `${t == null ? void 0 : t.byteLength},${JSON.stringify(i)},${r},${JSON.stringify(
        h
      )},${JSON.stringify(o)}`;
      this.log(LogCacheLevel.DEBUG, `[Preloader] ${e.cacheKey} mediaSegList set, dataLen`, R);
    }
    return s && (e.byteLength += i[1] - i[0], e.preloadTime += f), s;
  }
  /**
   * 检查当前视频和清晰度是否有缓存数据
   * @param { string | number } vid
   * @param {Array<IPreload> } list
   * @param { number | string } userDefinition
   * @param { string } vtype
   * @param { string } codecType
   * @returns null | string
   */
  checkCacheKey(e, t, i, s = dist_index_esm_ye.MP4, r = preloader_B9mJP_HW_pe.H264) {
    const o = this.getPreloadMetaByVid(e);
    if (o)
      return this.generateUniqueKey(o);
    if (i) {
      const h = this.generateUniqueKey({
        vid: e,
        definition: i,
        vtype: s,
        codecType: r
      });
      return this.hasItemSameVid(h) ? h : null;
    }
    for (let h = 0; h < t.length; h++) {
      const c = this.generateUniqueKey({
        vid: e,
        definition: t[h].definition,
        vtype: s,
        codecType: r
      });
      if (this.hasItemSameVid(c))
        return c;
    }
    return null;
  }
  attachPlayer(e) {
    this.video = e.video ? e.video : e;
  }
  detachPlayer() {
    this.video = null;
  }
  /**
   * 
   * @returns {boolean}
   */
  checkIfCanPreload() {
    let e;
    if (!preloader_B9mJP_HW_le || this.loadingCount >= preloader_B9mJP_HW_Ce || !this.isActive)
      return e = !1, e;
    if (this.video) {
      const { minBufferLength: t, startPreloadControl: i, startPreloadMinBuffer: s, startPreloadMinPosTime: r } = this.options;
      e = preloader_B9mJP_HW_Tt(this.video, {
        startPreloadControl: i,
        startPreloadMinBuffer: s,
        startPreloadMinPosTime: r,
        minBufferLength: t
      });
    } else
      e = this._nextPreloadCount > 0;
    return preloader_B9mJP_HW_C(LogCacheLevel.DEBUG, "[Preloader] checkIfCanPreload", !!this.video, `nextPreloadCount:${this._nextPreloadCount} ret:${e}`), e;
  }
  /**
   * @description 检查是否需要开始加载下一个视频
   * @param {number} count 连续下载的个数
   * @returns {boolean}
   */
  startPreloadNext(e = 1) {
    let t = !0;
    return this._nextPreloadCount = e, (this.loadingCount >= preloader_B9mJP_HW_Ce || !this.isActive) && (t = !1), t && this.preloadNext(), t;
  }
  get realTimeSpeed() {
    return preloader_B9mJP_HW_ve;
  }
  getRequestOption(e) {
    const { getRequestOptionsCallback: t, reqOptions: i } = this.options;
    let s = null;
    return e.reqOptions ? s = e.reqOptions : s = preloader_B9mJP_HW_A(t) === "Function" ? t(e) : i, s || {};
  }
  /**
   * 使用时长的方式预加载数据
   * @param { IPreload } preload
   * @param { Promise } promise
   * @returns
   */
  loadByPreloadTime(e, t) {
    var I;
    const { vid: i, cacheKey: s, preloadTime: r, definition: o, orgDefinition: h, duration: c, bitrate: f } = e, { codecType: g, vtype: d, size: u } = e;
    let m = preloader_B9mJP_HW_A(e.url) === "Array" ? e.url[0].src : e.url;
    if (!m) {
      this._endLoadFragments();
      return;
    }
    m = preloader_B9mJP_HW_Z(m, { __vid: i });
    const { segmentMinDuration: p } = this.options, L = r >= p ? p : r, R = this.getRequestOption({
      ...e,
      url: m
    });
    this.log(
      LogCacheLevel.DEBUG,
      "[Preloader] loadByPreloadTime",
      `${e.cacheKey}, definition:${e.definition},segmentMinDuration:${L}`
    );
    const y = u || preloader_B9mJP_HW_re(f, c), O = (I = e == null ? void 0 : e.pktOffsetMap) == null ? void 0 : I.find(
      (_) => {
        var D;
        return (_ == null ? void 0 : _.time) === (((D = this.options) == null ? void 0 : D.firstLoadTimePos) || preloader_B9mJP_HW_Se);
      }
    ), v = O == null ? void 0 : O.offset;
    this._mp4 = new preloader_B9mJP_HW_ct(
      m,
      f,
      {
        segmentDuration: L,
        codecType: this.codecType,
        chunkSize: this.options.preloadSize,
        firstLoadSize: v,
        duration: c,
        fileSize: y,
        playerId: this.playerId,
        vid: i,
        useUrlRange: !1,
        retryCount: 1,
        retryDelay: 1e3,
        supportHevc: this.options.supportHevc,
        retryCheckFunc: preloader_B9mJP_HW_ge,
        switchPCDNMaxCnt: Number.MAX_VALUE,
        logger: this.logger,
        reqOptions: R,
        fixEditListOffset: this.options.fixEditListOffset
      },
      [],
      this.firstFrameTime,
      "[Preloader]"
    );
    const T = this.getInitCacheData(preloader_B9mJP_HW_x.DURATION, {
      vid: i,
      // preloadTime,
      definition: o,
      orgDefinition: h,
      cacheKey: s,
      codecType: g,
      vtype: d,
      bitrate: f || 0
    });
    this._mp4.once("metaReady", async (_) => {
      var N;
      const D = this._mp4;
      D && (this.log(
        LogCacheLevel.DEBUG,
        `[Preloader] ${i} metaReady ${(N = T == null ? void 0 : T.mediaSegList) == null ? void 0 : N.length}`
      ), T.meta = _, T.from = 2, T.fileSize = D.size, await D.cancelLoading(), !D.hasDestroyed && (D.metaLoading = !1, this.emit(preloader_B9mJP_HW_K.PRF_META_READY, {
        ...T
      }), await this.setPreLoadData(s, T), !D.hasDestroyed && this.startLoadByFragments(T, e, t)));
    }), this._mp4.on(preloader_B9mJP_HW_E.ERROR, (_) => {
      this.log(LogCacheLevel.ERROR, `[Preloader] ${i} loadByPreloadTime error`), this._endLoadFragments(), this.emit("error", _);
    }), this._mp4.on(preloader_B9mJP_HW_E.CANCEL_LOADRD_LEN, (_) => {
      this.bwEventEmit(i, _.load_type, _.len, null, s, _);
    }), this._mp4.MP4Loader.on(preloader_B9mJP_HW_se, (_) => {
      var D;
      if ((_ == null ? void 0 : _.len) > 0) {
        const N = ((D = _ == null ? void 0 : _.priOptions) == null ? void 0 : D.type) || preloader_B9mJP_HW_S.CDN, M = preloader_B9mJP_HW_ce(_.len, _.time);
        this.bwEventEmit(i, N, _.len, M, s, _);
      }
    }), this._mp4.init({});
  }
  bwEventEmit(e, t, i, s, r, o) {
    const h = preloader_B9mJP_HW_j.get(r) || { bw: 0, pbw: 0 };
    (!t || t === preloader_B9mJP_HW_S.CDN) && (h.bw = h.bw + i, this.emit(preloader_B9mJP_HW_K.PRF_DATA_SIZE, { vid: e, task_type: 2, cdn_size: i, cdn_speed: s, ...o })), preloader_B9mJP_HW_j.set(r, h), this._updateRealTimeSpeed({ speed: s, type: t || preloader_B9mJP_HW_S.CDN });
  }
  /**
   * 使用chunkSize的方式加载缓存数据
   * @param { IPreload } preload
   * @returns
   */
  async loadByChunkSize(e) {
    var v;
    const { vid: t, cacheKey: i, definition: s, orgDefinition: r, duration: o, bitrate: h, codecType: c, vtype: f, size: g } = e, { options: d } = this;
    let u = preloader_B9mJP_HW_A(e.url) === "Array" ? e.url[0].src : e.url;
    if (!u) {
      this._endLoadChunk();
      return;
    }
    u = preloader_B9mJP_HW_Z(u, { __vid: t });
    const m = g || preloader_B9mJP_HW_re(h, o), p = (v = e == null ? void 0 : e.pktOffsetMap) == null ? void 0 : v.find(
      (T) => (T == null ? void 0 : T.time) === ((d == null ? void 0 : d.firstLoadTimePos) || preloader_B9mJP_HW_Se)
    ), L = p == null ? void 0 : p.offset, R = preloader_B9mJP_HW_Be(o, preloader_B9mJP_HW_Lt, m);
    this.log(
      LogCacheLevel.LOG,
      `${t} loadByChunkSize`,
      e.cacheKey,
      e.definition,
      L || R
    );
    const y = this.getInitCacheData(preloader_B9mJP_HW_x.SIZE, {
      vid: t,
      definition: s,
      orgDefinition: r,
      cacheKey: i,
      codecType: c,
      vtype: f,
      fileSize: g,
      bitrate: h || 0
    }), O = this.getRequestOption({
      ...e,
      url: u
    });
    this.MP4Loader = new MP4Loader({
      // segmentDuration: options.segmentDuration,
      url: u,
      vid: `${t}-${h}`,
      retry: d.retryCount || 2,
      retryDelay: d.retryDelay || 1e3,
      timeout: d.timeout || 3e3,
      ...O,
      // reqOptions: _reqOptions,
      // openLog: checkOpenLog()
      loaderType: d.loaderType,
      retryCheckFunc: preloader_B9mJP_HW_ge,
      openLog: preloader_B9mJP_HW_Ge(),
      fixEditListOffset: d.fixEditListOffset
    }), this.MP4Loader.on(preloader_B9mJP_HW_se, (T) => {
      var I;
      if ((T == null ? void 0 : T.len) > 0) {
        const _ = ((I = T == null ? void 0 : T.priOptions) == null ? void 0 : I.type) || preloader_B9mJP_HW_S.CDN, D = preloader_B9mJP_HW_ce(T.len, T.time);
        this.bwEventEmit(t, _, T.len, D, i);
      }
    });
    try {
      let T = new Uint8Array(0), I = 0, _ = null, D = null;
      const N = async (M, k, W, Ct, He) => {
        var Le;
        if (y.fileSize || (y.fileSize = Number(preloader_B9mJP_HW_fe(He.headers))), M && W.range && W.range[0] === I && (T = lib(Uint8Array, T, new Uint8Array(M)), I += M.byteLength), W.meta) {
          await this.MP4Loader.cancel();
          const Ke = ((Le = M == null ? void 0 : M.priOptions) == null ? void 0 : Le.type) || preloader_B9mJP_HW_S.CDN;
          this.bwEventEmit(t, Ke, T.byteLength, null, i);
          const Q = W.meta, B = Q.videoSegments, q = Q.audioSegments;
          D = { ...Q.meta, ext: { videoTrak: B, audioTrak: q } }, y.meta = D, _ = preloader_B9mJP_HW_Ee(0, B, q), y.buffer = T.slice(_[0]), y.byteLength = y.buffer.byteLength;
          const J = preloader_B9mJP_HW_Ee(1, B, q);
          let ee = [];
          J[0] < J[1] && _[1] > J[0] && (ee = [J[0], _[1]]);
          const Re = (B == null ? void 0 : B.length) > 0 ? B : q, { startTime: Te } = Re[0], { endTime: ye } = Re[0], te = {
            startTime: Te,
            endTime: ye,
            range: [..._],
            repeatRange: ee,
            duration: ye - Te,
            downloaded: !1,
            isLoading: !1
          };
          te.timeRangeIdx = [0, 1], y.adaptTimeRange = [te], this.log(
            LogCacheLevel.LOG,
            `${t} loadMetaProcess ret`,
            i,
            T.byteLength,
            JSON.stringify(_),
            y.buffer.byteLength,
            JSON.stringify(ee)
          ), this.setPreLoadData(i, y);
          const Pe = [I, _[1]];
          this.log(
            LogCacheLevel.LOG,
            `${i} loadMetaProcess end, loadOneChunk start`,
            k,
            JSON.stringify(Pe),
            I,
            T.byteLength
          ), this._loadOneChunk(y, Pe, u, te.duration);
        }
      };
      await this.MP4Loader.loadMetaProcess(this.MP4Loader.cache, [0, L || R], N);
    } catch (T) {
      console.error(`[Preloader] ${i} loadByChunkSize error`, T), this._endLoadChunk();
    }
  }
  async _loadOneChunk(e, t, i, s) {
    if ((t == null ? void 0 : t.length) > 0 && t[0] >= t[1]) {
      this._endLoadChunk(), this.emit(preloader_B9mJP_HW_K.PRELOAD_ENDED, e);
      return;
    }
    const r = i, { vid: o, cacheKey: h, buffer: c } = e;
    try {
      const f = await this.MP4Loader.loadData(t, this.MP4Loader.cache, {
        index: 0,
        url: r,
        priOptions: {}
      });
      this.log(LogCacheLevel.LOG, `${o} _loadOneChunk`, JSON.stringify(t), h);
      const { response: g, data: d } = f;
      if (d) {
        if (this._endLoadChunk(), g && g.headers) {
          const u = preloader_B9mJP_HW_re(g.headers);
          u && (e.fileSize = u);
        }
        e.buffer = preloader_B9mJP_HW_Fe(c, d), e.byteLength = e.buffer.byteLength, e.preloadTime += s, this.log(
          LogCacheLevel.LOG,
          `${o} _loadOneChunk ret`,
          h,
          e.buffer.byteLength,
          d == null ? void 0 : d.byteLength
        ), e.from = 4, this.setPreLoadData(h, e);
      } else
        this._endLoadChunk();
    } catch (f) {
      this.log(LogCacheLevel.ERROR, `[Preloader] ${o} loadByChunkSize error`, f == null ? void 0 : f.message), this._endLoadChunk();
    }
  }
  _endLoadChunk() {
    this.log(
      LogCacheLevel.LOG,
      `_endLoadChunk loadingCount:${this.loadingCount}`,
      this._pendingPromise ? this._pendingPromise.state : null
    ), this._pendingPromise && (this._pendingPromise.resolve(), this._pendingPromise = null), this.loadingCount > 0 && this.loadingCount--, this.MP4Loader && (this.MP4Loader.cancel(), this.MP4Loader.destroy(), this.MP4Loader = null);
  }
  getAdaptRanges(e, t) {
    const { timeRange: i } = e;
    for (let r = 0; r < i.length && i[r].startTime <= t; r++)
      e.updateAdaptTimeRange(r, 1), e.getFragRange(r);
    return this._mp4.adaptTimeRange;
  }
  /**
   * 开始按照gop加载数据
   * @param { IPreCacheData } preCacheInfo
   * @param { IPreload } preload
   * @param { Promise } promise
   */
  async startLoadByFragments(e, t) {
    const { preloadTime: i, vid: s } = t;
    this.log(LogCacheLevel.LOG, `[Preloader] ${s} startLoadByFragments`, t);
    const r = this.getAdaptRanges(this._mp4, i), o = (c) => {
      this.log(LogCacheLevel.ERROR, `[Preloader] ${s} _failedCallback error`, c == null ? void 0 : c.message), this.emit("error", c), this._endLoadFragments();
    }, h = async (c) => {
      var D;
      if (!this._mp4)
        return;
      const { buffer: f, context: g, state: d, initSeg: u } = c, { fragIndex: m, range: p, timeRange: L } = g, { _repeatInfo: R, adaptTimeRange: y } = this._mp4, O = y[m], v = O == null ? void 0 : O.range, T = O == null ? void 0 : O.duration;
      !e.initSeg && u && (e.initSeg = u, e.adaptTimeRange = y);
      const I = this._mp4._lastDemuxSampleIdxRange;
      e.repeatData = ((D = R.data) == null ? void 0 : D.slice(0, R.curDataPos)) || [];
      const _ = this.updatePreCacheData(
        e,
        f,
        p,
        d,
        m,
        L,
        v,
        I,
        T
      );
      this.log(LogCacheLevel.LOG, `[Preloader] ${e.cacheKey} _successCallback`, m, d, _, e), e.from = 3, _ && (await this.setPreLoadData(e.cacheKey, e), m >= r.length - 1 ? (this.log(LogCacheLevel.LOG, `[Preloader] ${e.cacheKey} mp4.load end`, m), this.emit(preloader_B9mJP_HW_K.PRELOAD_ENDED, e), this._endLoadFragments()) : (this.log(LogCacheLevel.LOG, `[Preloader] ${e.cacheKey} mp4.load start`, m + 1), await this._mp4.loadAllFragmentData(m + 1, h, o)));
    };
    await this._mp4.loadAllFragmentData(0, h, o);
  }
  /**
   * 结束当前预加载
   */
  _endLoadFragments() {
    this.log(
      LogCacheLevel.LOG,
      `[Preloader] _endLoadFragments loadingCount:${this.loadingCount},${this.playerId}`,
      this._pendingPromise ? this._pendingPromise.state : null
    ), this._pendingPromise && (this._pendingPromise.resolve(), this._pendingPromise = null), this.loadingCount > 0 && this.loadingCount--, this._mp4 && (this._mp4.cancelLoading(), this._mp4.destroy(), this._mp4 = null);
  }
  getFragment(e, t, i, s, r, o = {}) {
    const h = new preloader_B9mJP_HW_H();
    return this.getData(e, t, o, !1).then((c) => {
      s.createFragment(new Uint8Array(c.res), t[0] - s.mdatStart, i, {
        range: t,
        context: c.context
      }).then((f) => {
        h.resolve(f);
      });
    }), h;
  }
  getPreloadUrl({ url: e, range: t, definition: i, vid: s }) {
    return [
      {
        url: e,
        range: t,
        extData: {
          cacheKey: preloader_B9mJP_HW_F.generateUniqueKey({
            vid: s,
            start: t[0],
            end: t[1],
            definition: i
          }),
          // 存储分片的唯一标识
          vid: s,
          // 视频vid，或者视频唯一标志
          format: "mp4"
        }
      }
    ];
  }
  getRangeList(e) {
    const { allCachedKeys: t } = this, i = {
      timeRange: [],
      contentRange: []
    };
    for (const s in t)
      if (t.hasOwnProperty(s) && s.indexOf(e) > -1) {
        const r = s.split("#");
        r[2].indexOf("pretime") === 0 ? i.timeRange.push([0, parseFloat(r[2].slice(7))]) : i.contentRange.push([parseInt(r[2]), parseInt(r[3])]);
      }
    return i;
  }
  hasItemSameVid(e) {
    if (!e)
      return null;
    const t = e.split("#"), i = Object.keys(this.allCachedKeys);
    for (let s = 0; s < i.length; s++) {
      const r = i[s];
      if (r === e)
        return r;
      const o = r.split("#");
      if (o.length >= 4 && t.length >= 4 && o[0] === t[0]) {
        if (o[2].indexOf("pretime") === 0 && t[2].indexOf("pretime") === 0)
          return r;
        {
          const h = [parseInt(o[2]), parseInt(o[3])], c = [parseInt(t[2]), parseInt(t[3])];
          if (c[0] >= h[0] && c[1] > c[0] && c[1] <= h[1])
            return r;
        }
      }
    }
    return null;
  }
  removeOthers(e = []) {
    const { allCachedKeys: t } = this;
    for (const i in t)
      if (t.hasOwnProperty(i) && i.split("#").length >= 1) {
        const s = i.split("#")[0];
        e.every((r) => r.split("#").length >= 1 ? r.split("#")[0] !== s : !1) && (this.log(LogCacheLevel.LOG, `remove cache:${i}`), this.cacheInst.removeItem(i));
      }
  }
  removeAll() {
    const { allCachedKeys: e } = this;
    for (const t in e)
      e.hasOwnProperty(t) && (this.log(LogCacheLevel.DEBUG, `remove cache:${t}`), this.cacheInst.removeItem(t));
  }
  removeAllPreloadTask() {
    this.preloadManager._preloadDataList = [], this.playingVids = [];
  }
  getItemSameVid(e, t) {
    const i = this.hasItemSameVid(e);
    return this.log(LogCacheLevel.DEBUG, `getItemSameVid: key:${e} checkResult:${i}`), i ? this.cacheInst.getItem(i, t).then((s) => ({ value: s, key: i })) : Promise.resolve({});
  }
  setItem(e, t) {
    return this.cacheInst.setItem(e, t);
  }
  removeItem(e, t) {
    return this.cacheInst.removeItem(e, t);
  }
  get allCachedKeys() {
    return this.cacheInst._allCachedKeys || {};
  }
  get allCachedTimeKeys() {
    return this.cacheInst._allCachedTimeKeys || {};
  }
  get cacheInst() {
    return this.preloadManager._cacheInst;
  }
  get preloadQueueList() {
    return this.preloadManager._preloadDataList || [];
  }
  /**
   * @description 根据视频vid移除当前预加载队列中的数据
   * @param { any } vid 视频id
   * @param { any } [pid] 播放实例id
   */
  cancelPreloadByVid(e, t) {
    if (!e)
      return;
    const { _preloadDataList: i } = this.preloadManager, s = [];
    for (let h = 0; h < i.length; h++) {
      const { data: c } = i[h];
      c.vid !== e ? s.push(i[h]) : this.log(LogCacheLevel.LOG, "cancelPreloadByVid", e);
    }
    this.preloadManager._preloadDataList = s;
    const r = this.currentPreloadInst, o = r && r.options ? r.options : {};
    this.log(LogCacheLevel.LOG, "cancelPreloadByVid", e, t, e === o.vid, o), o.vid === e && this.cancelLoading(), this.addPlayingItem(t, e);
  }
  /**
   * @description 添加当前实例播放的视频vid
   * @param {*} vid 
   */
  addPlayingVid(e) {
    if (!e)
      return;
    const { _preloadDataList: t } = this.preloadManager, i = preloader_B9mJP_HW_Mt(t, e);
    this.preloadManager._preloadDataList = i;
    const s = this.currentPreloadInst, r = s && s.options ? s.options : {};
    this.log(LogCacheLevel.LOG, "cancelPreloadByVid", e, e === r.vid, r), r.vid === e && this.cancelLoading(), preloader_B9mJP_HW_he(this.playingVids1, e) || this.playingVids1.push(e);
  }
  /**
   * 
   * @param {string | number } vid 
   */
  removePlayingVid(e) {
    const t = preloader_B9mJP_HW_Ve(this.playingVids1, e);
    t >= 0 && this.playingVids1.splice(t, 1);
  }
  /**
   * 中断当前播放器实例正在加载中的数据
   */
  cancelLoading() {
    this.log(LogCacheLevel.LOG, "cancelLoading"), this._endLoadFragments(), this._endLoadChunk();
  }
  /**
   * @description 清除当前队列中和某个实例相关的所有预加载数据
   * @param {number || string} pid
   */
  clearTaskItem(e) {
    const { preloadManager: t } = this;
    if (t._currentPreloadInst) {
      const { _toLoadList: r } = t._currentPreloadInst, o = [];
      r.map((h) => (h._playerId !== e && o.push(h), h)), t._currentPreloadInst._toLoadList = o;
    }
    const i = [], s = [];
    this.log(LogCacheLevel.LOG, "clearTaskItem before", e, t._preloadDataList.length), t._preloadDataList.map((r) => (r._playerId !== e ? i.push(r) : s.push(r.data.vid), r)), this.log(LogCacheLevel.LOG, "clearTaskItem", e, s.join(","), t._preloadDataList.length), t._preloadDataList = i;
  }
  clearTask() {
    const { preloadManager: e } = this;
    e._preloadDataList = [];
  }
  /**
   * @description 单个添加预加载队列数据
   * @param { IPreloadStruct } preloadItem
   * @param {string | number } [curVid] // 当前播放器实例播放视频的vid
   * @param {string | number} [playerId]
   * @returns
   */
  addPreloader(e) {
    if (!e.data)
      return;
    const { _preloadDataList: t } = this.preloadManager, { vid: i } = e.data, s = preloader_B9mJP_HW_we(t || [], i), r = preloader_B9mJP_HW_he(this.playingVids1, i);
    if (this.log(LogCacheLevel.LOG, "[Preloader] addPreloader checkIfVidInList", i, s), s || r)
      return;
    const o = preloader_B9mJP_HW_de({}, e);
    o.vtype || (o.vtype = dist_index_esm_ye.MP4), this.addDashPreloader(o);
  }
  /**
   * @description 添加预加载任务到队列中
   * @param { IPreloadStruct[] } preloadList // 预加载数据队列
   * @param {string | number} [curVid] // 当前播放器实例播放视频的vid
   * @param {string | number} [playerId]
   * @return { IPreloadStruct[] }
   */
  addPreloaderList(e = []) {
    const t = [], { _preloadDataList: i } = this.preloadManager;
    for (let s = 0; s < e.length; s++) {
      const { vid: r, vtype: o } = e[s].data, h = preloader_B9mJP_HW_we(i || [], r), c = preloader_B9mJP_HW_he(this.playingVids1, r);
      if (this.log(
        LogCacheLevel.LOG,
        "[Preloader] addPreloaderList checkIfVidInList",
        r,
        h,
        c
      ), h || c)
        continue;
      const f = preloader_B9mJP_HW_de({}, e[s]);
      o || (f.data.vtype = dist_index_esm_ye.MP4), t.push(f);
    }
    return this.log(LogCacheLevel.LOG, `[Preloader] addPreloaderList length is ${t.length}`), this.addDashPreloaderList(t), t;
  }
  /**
   * 设置用户选择的清晰度值
   * @param {string | number | null } definition
   */
  setUserSelectDefinition(e) {
    this.preloadManager && (this.preloadManager.userDefinition = e);
  }
  /**
   * 获取用户选择的清晰度值
   * @return {string | number | null } definition
   */
  getUserSelectDefinition() {
    return this.preloadManager.userDefinition || null;
  }
  cancel(e) {
    this.clearTaskItem(e), this.delPlayingItem(e, null);
  }
  destroy(e) {
    this.cancelLoading(), this.clearTaskItem(e), this.delPlayingItem(e, null);
  }
  /**
   *
   * @param { string } event
   * @param { (data?: any) => any } callback
   * @returns
   */
  on(e, t, ...i) {
    super.on(e, t, ...i);
  }
  /**
   *
   * @param { string } event
   * @param { (data?: any) => any } callback
   * @returns
   */
  off(e, t, ...i) {
    super.off(e, t, ...i);
  }
}


// EXTERNAL MODULE: ../../node_modules/.pnpm/@byted+xgplayer-encrypt-secretkey@3.0.4/node_modules/@byted/xgplayer-encrypt-secretkey/dist/index.min.js
var index_min = __webpack_require__(307098);
// EXTERNAL MODULE: ../../node_modules/.pnpm/crypto-es@1.2.7/node_modules/crypto-es/lib/core.js
var core = __webpack_require__(755828);
// EXTERNAL MODULE: ../../node_modules/.pnpm/crypto-es@1.2.7/node_modules/crypto-es/lib/cipher-core.js + 3 modules
var cipher_core = __webpack_require__(474540);
// EXTERNAL MODULE: ../../node_modules/.pnpm/crypto-es@1.2.7/node_modules/crypto-es/lib/aes.js
var aes = __webpack_require__(826832);
// EXTERNAL MODULE: ../../node_modules/.pnpm/crypto-es@1.2.7/node_modules/crypto-es/lib/mode-ctr.js
var mode_ctr = __webpack_require__(895910);
// EXTERNAL MODULE: ../../node_modules/.pnpm/crypto-es@1.2.7/node_modules/crypto-es/lib/pad-nopadding.js
var pad_nopadding = __webpack_require__(508891);
;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-xg-transmuxer@3.0.28/node_modules/@byted/ttplayer-xg-transmuxer/es/mp4/crypto/crypto.js







var Crypto = {
  decryptWordArray: function decryptWordArray(raw, key, iv) {
    var realKey = core/* .Hex.parse */._h.parse(key);
    var realIV = core/* .Hex.parse */._h.parse(formatIV(iv));
    var message = core/* .WordArray.create */.id.create(new Uint8Array(raw));
    var decryptWord = aes/* .AES.decrypt */.c.decrypt(cipher_core/* .CipherParams.create */.UV.create({
      ciphertext: message
    }), realKey, {
      iv: realIV,
      mode: mode_ctr/* .CTR */.c,
      padding: pad_nopadding/* .NoPadding */.V
    });
    return Crypto.wordArrayToUint8Array(decryptWord);
  },
  wordArrayToUint8Array: function wordArrayToUint8Array(wordArray) {
    var l = wordArray.sigBytes;
    var words = wordArray.words;
    var result = new Uint8Array(l);
    var i = 0;
    var j = 0;
    while (true) {
      if (i === l) {
        break;
      }
      var w = words[j++];
      result[i++] = (w & 4278190080) >>> 24;
      if (i === l) {
        break;
      }
      result[i++] = (w & 16711680) >>> 16;
      if (i === l) {
        break;
      }
      result[i++] = (w & 65280) >>> 8;
      if (i === l) {
        break;
      }
      result[i++] = w & 255;
    }
    return result;
  },
  decoderAESCTRData: function decoderAESCTRData(videoTrack, audioTrack, customDescryptHandler) {
    if (videoTrack.videoSenc) {
      var key = videoTrack.kidValue;
      var senc = videoTrack.videoSenc;
      videoTrack.samples.forEach(function(item, index) {
        var sencBox = senc[index];
        var encodeWord = item.data;
        var encodeBuffers = [];
        var decodeBuffers = [];
        var iv = sencBox.InitializationVector;
        if (sencBox.subsamples && sencBox.subsamples.length) {
          sencBox.subsamples.forEach(function(value) {
            var len2 = value.BytesOfClearData + value.BytesOfProtectedData;
            var sampleData = encodeWord.slice(0, len2);
            encodeBuffers.push(sampleData.slice(0, value.BytesOfClearData));
            decodeBuffers.push(sampleData.slice(value.BytesOfClearData));
            encodeWord = encodeWord.slice(len2);
          });
        } else {
          var len = item.size;
          encodeBuffers.push(encodeWord.slice(0, 0));
          decodeBuffers.push(encodeWord.slice(0, len));
          encodeWord = encodeWord.slice(len);
        }
        var tempBuffer = new buffer_Buffer();
        tempBuffer.write.apply(tempBuffer, decodeBuffers);
        var decrypted = customDescryptHandler ? customDescryptHandler(tempBuffer.buffer, key, iv) : Crypto.decryptWordArray(tempBuffer.buffer, key, iv);
        var buffer = new buffer_Buffer();
        encodeBuffers.forEach(function(clearDataBuf, i) {
          var protectedDataLen = decodeBuffers[i].length;
          var decodeProtectedData = decrypted.slice(0, protectedDataLen);
          buffer.write(clearDataBuf);
          buffer.write(decodeProtectedData);
          decrypted = decrypted.slice(protectedDataLen);
        });
        videoTrack.samples[index].data = buffer.buffer;
      });
    }
    if (audioTrack.audioSenc) {
      var _key = audioTrack.kidValue;
      var _senc = audioTrack.audioSenc;
      audioTrack.samples.forEach(function(item, index) {
        var sencBox = _senc[index];
        var dec = customDescryptHandler ? customDescryptHandler(item.data, _key, sencBox.InitializationVector) : Crypto.decryptWordArray(item.data, _key, sencBox.InitializationVector);
        audioTrack.samples[index].data = dec;
      });
    }
  }
};


;// CONCATENATED MODULE: ../../node_modules/.pnpm/@byted+ttplayer-encrypt-mp4@0.2.18_@byted+ttplayer-xg@3.0.28/node_modules/@byted/ttplayer-encrypt-mp4/dist/index.esm.js
var index_esm_vt = Object.defineProperty;
var index_esm_Tt = (s, n, e) => n in s ? index_esm_vt(s, n, { enumerable: !0, configurable: !0, writable: !0, value: e }) : s[n] = e;
var ttplayer_encrypt_mp4_dist_index_esm_E = (s, n, e) => index_esm_Tt(s, typeof n != "symbol" ? n + "" : n, e);









function index_esm_e(s, n) {
  (n == null || n > s.length) && (n = s.length);
  for (var e = 0, t = Array(n); e < n; e++)
    t[e] = s[e];
  return t;
}
function index_esm_ei(s) {
  if (Array.isArray(s))
    return index_esm_e(s);
}
function ttplayer_encrypt_mp4_dist_index_esm_ye(s, n) {
  if (!(s instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function dist_index_esm_Ke(s, n) {
  for (var e = 0; e < n.length; e++) {
    var t = n[e];
    t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(s, index_esm_ut(t.key), t);
  }
}
function index_esm_ve(s, n, e) {
  return n && dist_index_esm_Ke(s.prototype, n), e && dist_index_esm_Ke(s, e), Object.defineProperty(s, "prototype", {
    writable: !1
  }), s;
}
function index_esm_ti(s, n, e) {
  return (n = index_esm_ut(n)) in s ? Object.defineProperty(s, n, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : s[n] = e, s;
}
function index_esm_ii(s) {
  if (typeof Symbol < "u" && s[Symbol.iterator] != null || s["@@iterator"] != null)
    return Array.from(s);
}
function index_esm_ri() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function index_esm_ze(s, n) {
  var e = Object.keys(s);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(s);
    n && (t = t.filter(function(i) {
      return Object.getOwnPropertyDescriptor(s, i).enumerable;
    })), e.push.apply(e, t);
  }
  return e;
}
function index_esm_qe(s) {
  for (var n = 1; n < arguments.length; n++) {
    var e = arguments[n] != null ? arguments[n] : {};
    n % 2 ? index_esm_ze(Object(e), !0).forEach(function(t) {
      index_esm_ti(s, t, e[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(s, Object.getOwnPropertyDescriptors(e)) : index_esm_ze(Object(e)).forEach(function(t) {
      Object.defineProperty(s, t, Object.getOwnPropertyDescriptor(e, t));
    });
  }
  return s;
}
function index_esm_ct(s) {
  return index_esm_ei(s) || index_esm_ii(s) || index_esm_ni(s) || index_esm_ri();
}
function index_esm_si(s, n) {
  if (typeof s != "object" || !s)
    return s;
  var e = s[Symbol.toPrimitive];
  if (e !== void 0) {
    var t = e.call(s, n);
    if (typeof t != "object")
      return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(s);
}
function index_esm_ut(s) {
  var n = index_esm_si(s, "string");
  return typeof n == "symbol" ? n : n + "";
}
function ttplayer_encrypt_mp4_dist_index_esm_j(s) {
  "@babel/helpers - typeof";
  return ttplayer_encrypt_mp4_dist_index_esm_j = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, ttplayer_encrypt_mp4_dist_index_esm_j(s);
}
function index_esm_ni(s, n) {
  if (s) {
    if (typeof s == "string")
      return index_esm_e(s, n);
    var e = {}.toString.call(s).slice(8, -1);
    return e === "Object" && s.constructor && (e = s.constructor.name), e === "Map" || e === "Set" ? Array.from(s) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? index_esm_e(s, n) : void 0;
  }
}
var index_esm_ai = typeof window < "u" && window.location && window.location.href.indexOf("xgplayerdebugger=1") > -1, dist_index_esm_le = {
  info: "color: #525252; background-color: #90ee90;",
  error: "color: #525252; background-color: red;",
  warn: "color: #525252; background-color: yellow; "
}, dist_index_esm_ce = "%c[xgplayer]", dist_index_esm_Te = {
  config: {
    debug: index_esm_ai ? 3 : 0
  },
  logInfo: function(n) {
    for (var e, t = arguments.length, i = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
      i[r - 1] = arguments[r];
    this.config.debug >= 3 && (e = console).log.apply(e, [dist_index_esm_ce, dist_index_esm_le.info, n].concat(i));
  },
  logWarn: function(n) {
    for (var e, t = arguments.length, i = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
      i[r - 1] = arguments[r];
    this.config.debug >= 1 && (e = console).warn.apply(e, [dist_index_esm_ce, dist_index_esm_le.warn, n].concat(i));
  },
  logError: function(n) {
    var e;
    if (!(this.config.debug < 1)) {
      for (var t = this.config.debug >= 2 ? "trace" : "error", i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++)
        r[a - 1] = arguments[a];
      (e = console)[t].apply(e, [dist_index_esm_ce, dist_index_esm_le.error, n].concat(r));
    }
  }
}, index_esm_oi = /* @__PURE__ */ function() {
  function s(n) {
    ttplayer_encrypt_mp4_dist_index_esm_ye(this, s), this.bufferedList = n;
  }
  return index_esm_ve(s, [{
    key: "start",
    value: function(e) {
      return this.bufferedList[e].start;
    }
  }, {
    key: "end",
    value: function(e) {
      return this.bufferedList[e].end;
    }
  }, {
    key: "length",
    get: function() {
      return this.bufferedList.length;
    }
  }]);
}(), index_esm_d = {};
index_esm_d.createDom = function() {
  var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "div", n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", e = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, t = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "", i = document.createElement(s);
  return i.className = t, i.innerHTML = n, Object.keys(e).forEach(function(r) {
    var a = r, o = e[r];
    s === "video" || s === "audio" || s === "live-video" ? o && i.setAttribute(a, o) : i.setAttribute(a, o);
  }), i;
};
index_esm_d.createDomFromHtml = function(s) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, e = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "";
  try {
    var t = document.createElement("div");
    t.innerHTML = s;
    var i = t.children;
    return t = null, i.length > 0 ? (i = i[0], e && index_esm_d.addClass(i, e), n && Object.keys(n).forEach(function(r) {
      i.setAttribute(r, n[r]);
    }), i) : null;
  } catch (r) {
    return dist_index_esm_Te.logError("util.createDomFromHtml", r), null;
  }
};
index_esm_d.hasClass = function(s, n) {
  if (!s || !n)
    return !1;
  try {
    return Array.prototype.some.call(s.classList, function(t) {
      return t === n;
    });
  } catch {
    var e = s.className && ttplayer_encrypt_mp4_dist_index_esm_j(s.className) === "object" ? s.getAttribute("class") : s.className;
    return e && !!e.match(new RegExp("(\\s|^)" + n + "(\\s|$)"));
  }
};
index_esm_d.addClass = function(s, n) {
  if (!(!s || !n))
    try {
      n.replace(/(^\s+|\s+$)/g, "").split(/\s+/g).forEach(function(e) {
        e && s.classList.add(e);
      });
    } catch {
      index_esm_d.hasClass(s, n) || (s.className && ttplayer_encrypt_mp4_dist_index_esm_j(s.className) === "object" ? s.setAttribute("class", s.getAttribute("class") + " " + n) : s.className += " " + n);
    }
};
index_esm_d.removeClass = function(s, n) {
  if (!(!s || !n))
    try {
      n.replace(/(^\s+|\s+$)/g, "").split(/\s+/g).forEach(function(e) {
        e && s.classList.remove(e);
      });
    } catch {
      index_esm_d.hasClass(s, n) && n.split(/\s+/g).forEach(function(t) {
        var i = new RegExp("(\\s|^)" + t + "(\\s|$)");
        s.className && ttplayer_encrypt_mp4_dist_index_esm_j(s.className) === "object" ? s.setAttribute("class", s.getAttribute("class").replace(i, " ")) : s.className = s.className.replace(i, " ");
      });
    }
};
index_esm_d.toggleClass = function(s, n) {
  s && n.split(/\s+/g).forEach(function(e) {
    index_esm_d.hasClass(s, e) ? index_esm_d.removeClass(s, e) : index_esm_d.addClass(s, e);
  });
};
index_esm_d.classNames = function() {
  for (var s = arguments, n = [], e = function(r) {
    index_esm_d.typeOf(s[r]) === "String" ? n.push(s[r]) : index_esm_d.typeOf(s[r]) === "Object" && Object.keys(s[r]).map(function(a) {
      s[r][a] && n.push(a);
    });
  }, t = 0; t < arguments.length; t++)
    e(t);
  return n.join(" ");
};
index_esm_d.findDom = function() {
  var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document, n = arguments.length > 1 ? arguments[1] : void 0, e;
  try {
    e = s.querySelector(n);
  } catch (t) {
    dist_index_esm_Te.logError("util.findDom", t), n.indexOf("#") === 0 && (e = s.getElementById(n.slice(1)));
  }
  return e;
};
index_esm_d.getCss = function(s, n) {
  return s.currentStyle ? s.currentStyle[n] : document.defaultView.getComputedStyle(s, !1)[n];
};
index_esm_d.padStart = function(s, n, e) {
  for (var t = String(e), i = n >> 0, r = Math.ceil(i / t.length), a = [], o = String(s); r--; )
    a.push(t);
  return a.join("").substring(0, i - o.length) + o;
};
index_esm_d.format = function(s) {
  if (window.isNaN(s))
    return "";
  s = Math.round(s);
  var n = index_esm_d.padStart(Math.floor(s / 3600), 2, 0), e = index_esm_d.padStart(Math.floor((s - n * 3600) / 60), 2, 0), t = index_esm_d.padStart(Math.floor(s - n * 3600 - e * 60), 2, 0);
  return (n === "00" ? [e, t] : [n, e, t]).join(":");
};
index_esm_d.event = function(s) {
  if (s.touches) {
    var n = s.touches[0] || s.changedTouches[0];
    s.clientX = n.clientX || 0, s.clientY = n.clientY || 0, s.offsetX = n.pageX - n.target.offsetLeft, s.offsetY = n.pageY - n.target.offsetTop;
  }
  s._target = s.target || s.srcElement;
};
index_esm_d.typeOf = function(s) {
  return Object.prototype.toString.call(s).match(/([^\s.*]+)(?=]$)/g)[0];
};
index_esm_d.deepCopy = function(s, n) {
  if (index_esm_d.typeOf(n) === "Object" && index_esm_d.typeOf(s) === "Object")
    return Object.keys(n).forEach(function(e) {
      index_esm_d.typeOf(n[e]) === "Object" && !(n[e] instanceof Node) ? s[e] === void 0 || s[e] === void 0 ? s[e] = n[e] : index_esm_d.deepCopy(s[e], n[e]) : index_esm_d.typeOf(n[e]) === "Array" ? s[e] = index_esm_d.typeOf(s[e]) === "Array" ? s[e].concat(n[e]) : n[e] : s[e] = n[e];
    }), s;
};
index_esm_d.deepMerge = function(s, n) {
  return Object.keys(n).map(function(e) {
    if (index_esm_d.typeOf(n[e]) === "Array" && index_esm_d.typeOf(s[e]) === "Array") {
      if (index_esm_d.typeOf(s[e]) === "Array") {
        var t;
        (t = s[e]).push.apply(t, index_esm_ct(n[e]));
      }
    } else index_esm_d.typeOf(s[e]) === index_esm_d.typeOf(n[e]) && s[e] !== null && index_esm_d.typeOf(s[e]) === "Object" && !(n[e] instanceof window.Node) ? index_esm_d.deepMerge(s[e], n[e]) : n[e] !== null && (s[e] = n[e]);
  }), s;
};
index_esm_d.getBgImage = function(s) {
  var n = (s.currentStyle || window.getComputedStyle(s, null)).backgroundImage;
  if (!n || n === "none")
    return "";
  var e = document.createElement("a");
  return e.href = n.replace(/url\("|"\)/g, ""), e.href;
};
index_esm_d.copyDom = function(s) {
  if (s && s.nodeType === 1) {
    var n = document.createElement(s.tagName);
    return Array.prototype.forEach.call(s.attributes, function(e) {
      n.setAttribute(e.name, e.value);
    }), s.innerHTML && (n.innerHTML = s.innerHTML), n;
  } else
    return "";
};
index_esm_d.setInterval = function(s, n, e, t) {
  s._interval[n] || (s._interval[n] = window.setInterval(e.bind(s), t));
};
index_esm_d.clearInterval = function(s, n) {
  clearInterval(s._interval[n]), s._interval[n] = null;
};
index_esm_d.setTimeout = function(s, n, e) {
  s._timers || (s._timers = []);
  var t = setTimeout(function() {
    n(), index_esm_d.clearTimeout(s, t);
  }, e);
  return s._timers.push(t), t;
};
index_esm_d.clearTimeout = function(s, n) {
  var e = s._timers;
  if (index_esm_d.typeOf(e) === "Array") {
    for (var t = 0; t < e.length; t++)
      if (e[t] === n) {
        e.splice(t, 1), clearTimeout(n);
        break;
      }
  } else
    clearTimeout(n);
};
index_esm_d.clearAllTimers = function(s) {
  var n = s._timers;
  index_esm_d.typeOf(n) === "Array" && (n.map(function(e) {
    clearTimeout(e);
  }), s._timerIds = []);
};
index_esm_d.createImgBtn = function(s, n, e, t) {
  var i = index_esm_d.createDom("xg-".concat(s), "", {}, "xgplayer-".concat(s, "-img"));
  if (i.style.backgroundImage = 'url("'.concat(n, '")'), e && t) {
    var r, a, o;
    ["px", "rem", "em", "pt", "dp", "vw", "vh", "vm", "%"].every(function(h) {
      return e.indexOf(h) > -1 && t.indexOf(h) > -1 ? (r = parseFloat(e.slice(0, e.indexOf(h)).trim()), a = parseFloat(t.slice(0, t.indexOf(h)).trim()), o = h, !1) : !0;
    }), i.style.width = "".concat(r).concat(o), i.style.height = "".concat(a).concat(o), i.style.backgroundSize = "".concat(r).concat(o, " ").concat(a).concat(o), s === "start" ? i.style.margin = "-".concat(a / 2).concat(o, " auto auto -").concat(r / 2).concat(o) : i.style.margin = "auto 5px auto 5px";
  }
  return i;
};
index_esm_d.Hex2RGBA = function(s, n) {
  var e = [];
  if (/^\#[0-9A-F]{3}$/i.test(s)) {
    var t = "#";
    s.replace(/[0-9A-F]/ig, function(i) {
      t += i + i;
    }), s = t;
  }
  return /^#[0-9A-F]{6}$/i.test(s) ? (s.replace(/[0-9A-F]{2}/ig, function(i) {
    e.push(parseInt(i, 16));
  }), "rgba(".concat(e.join(","), ", ").concat(n, ")")) : "rgba(255, 255, 255, 0.1)";
};
index_esm_d.getFullScreenEl = function() {
  return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
};
index_esm_d.checkIsFunction = function(s) {
  return s && typeof s == "function";
};
index_esm_d.checkIsObject = function(s) {
  return s !== null && ttplayer_encrypt_mp4_dist_index_esm_j(s) === "object";
};
index_esm_d.hide = function(s) {
  s.style.display = "none";
};
index_esm_d.show = function(s, n) {
  s.style.display = n || "block";
};
index_esm_d.isUndefined = function(s) {
  if (typeof s > "u" || s === null)
    return !0;
};
index_esm_d.isNotNull = function(s) {
  return s != null;
};
index_esm_d.setStyleFromCsstext = function(s, n) {
  if (n)
    if (index_esm_d.typeOf(n) === "String") {
      var e = n.replace(/\s+/g, "").split(";");
      e.map(function(t) {
        if (t) {
          var i = t.split(":");
          i.length > 1 && (s.style[i[0]] = i[1]);
        }
      });
    } else
      Object.keys(n).map(function(t) {
        s.style[t] = n[t];
      });
};
function index_esm_hi(s, n) {
  for (var e = 0, t = n.length; e < t; e++)
    if (s.indexOf(n[e]) > -1)
      return !0;
  return !1;
}
index_esm_d.filterStyleFromText = function(s) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ["width", "height", "top", "left", "bottom", "right", "position", "z-index", "padding", "margin", "transform"], e = s.style.cssText;
  if (!e)
    return {};
  var t = e.replace(/\s+/g, "").split(";"), i = {}, r = {};
  return t.map(function(a) {
    if (a) {
      var o = a.split(":");
      o.length > 1 && (index_esm_hi(o[0], n) ? i[o[0]] = o[1] : r[o[0]] = o[1]);
    }
  }), s.setAttribute("style", ""), Object.keys(r).map(function(a) {
    s.style[a] = r[a];
  }), i;
};
index_esm_d.getStyleFromCsstext = function(s) {
  var n = s.style.cssText;
  if (!n)
    return {};
  var e = n.replace(/\s+/g, "").split(";"), t = {};
  return e.map(function(i) {
    if (i) {
      var r = i.split(":");
      r.length > 1 && (t[r[0]] = r[1]);
    }
  }), t;
};
index_esm_d.preloadImg = function(s) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : function() {
  }, e = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function() {
  };
  if (s) {
    var t = new window.Image();
    t.onload = function(i) {
      t = null, n && n(i);
    }, t.onerror = function(i) {
      t = null, e && e(i);
    }, t.src = s;
  }
};
index_esm_d.stopPropagation = function(s) {
  s && s.stopPropagation();
};
index_esm_d.scrollTop = function() {
  return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
};
index_esm_d.scrollLeft = function() {
  return window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft || 0;
};
index_esm_d.checkTouchSupport = function() {
  return "ontouchstart" in window;
};
index_esm_d.getBuffered2 = function(s) {
  for (var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0.5, e = [], t = 0; t < s.length; t++)
    e.push({
      start: s.start(t) < 0.5 ? 0 : s.start(t),
      end: s.end(t)
    });
  e.sort(function(h, c) {
    var u = h.start - c.start;
    return u || c.end - h.end;
  });
  var i = [];
  if (n)
    for (var r = 0; r < e.length; r++) {
      var a = i.length;
      if (a) {
        var o = i[a - 1].end;
        e[r].start - o < n ? e[r].end > o && (i[a - 1].end = e[r].end) : i.push(e[r]);
      } else
        i.push(e[r]);
    }
  else
    i = e;
  return new index_esm_oi(i);
};
index_esm_d.getEventPos = function(s) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  return s.touches && s.touches.length > 0 && (s = s.touches[0]), {
    x: s.x / n,
    y: s.y / n,
    clientX: s.clientX / n,
    clientY: s.clientY / n,
    offsetX: s.offsetX / n,
    offsetY: s.offsetY / n,
    pageX: s.pageX / n,
    pageY: s.pageY / n
  };
};
index_esm_d.requestAnimationFrame = function(s) {
  var n = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame;
  if (n)
    return n(s);
};
index_esm_d.getHostFromUrl = function(s) {
  if (index_esm_d.typeOf(s) !== "String")
    return "";
  var n = s.split("/"), e = "";
  return n.length > 3 && n[2] && (e = n[2]), e;
};
index_esm_d.cancelAnimationFrame = function(s) {
  var n = window.cancelAnimationFrame || window.mozCancelAnimationFrame || window.cancelRequestAnimationFrame;
  n && n(s);
};
index_esm_d.isMSE = function(s) {
  return s.media && (s = s.media), !s || !(s instanceof HTMLMediaElement) ? !1 : /^blob/.test(s.currentSrc) || /^blob/.test(s.src);
};
index_esm_d.isBlob = function(s) {
  return typeof s == "string" && /^blob/.test(s);
};
index_esm_d.generateSessionId = function() {
  var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, n = (/* @__PURE__ */ new Date()).getTime();
  try {
    s = parseInt(s);
  } catch {
    s = 0;
  }
  n += s, window.performance && typeof window.performance.now == "function" && (n += parseInt(window.performance.now()));
  var e = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(t) {
    var i = (n + Math.random() * 16) % 16 | 0;
    return n = Math.floor(n / 16), (t === "x" ? i : i & 3 | 8).toString(16);
  });
  return e;
};
index_esm_d.createEvent = function(s) {
  var n;
  return typeof window.Event == "function" ? n = new Event(s) : (n = document.createEvent("Event"), n.initEvent(s, !0, !0)), n;
};
index_esm_d.adjustTimeByDuration = function(s, n, e) {
  return !n || !s ? s : s > n || e && s < n ? n : s;
};
index_esm_d.createPositionBar = function(s, n) {
  var e = index_esm_d.createDom("xg-bar", "", {
    "data-index": -1
  }, s);
  return n.appendChild(e), e;
};
index_esm_d.getTransformStyle = function() {
  var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0
  }, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", e = {
    scale: "".concat(s.scale || 1),
    translate: "".concat(s.x || 0, "%, ").concat(s.y || 0, "%"),
    rotate: "".concat(s.rotate || 0, "deg")
  }, t = Object.keys(e);
  return t.forEach(function(i) {
    var r = new RegExp("".concat(i, "\\([^\\(]+\\)"), "g"), a = "".concat(i, "(").concat(e[i], ")");
    r.test(n) ? (r.lastIndex = -1, n = n.replace(r, a)) : n += "".concat(a, " ");
  }), n;
};
index_esm_d.convertDeg = function(s) {
  return Math.abs(s) <= 1 ? s * 360 : s % 360;
};
index_esm_d.getCurrentTimeByOffset = function(s, n) {
  var e = -1;
  if (!n || n.length < 0)
    return s;
  for (var t = 0; t < n.length; t++)
    if (s <= n[t].duration) {
      e = t;
      break;
    }
  if (e !== -1) {
    var i = n[e].start;
    return e - 1 < 0 ? i + s : i + (s - n[e - 1].duration);
  }
  return s;
};
index_esm_d.getIndexByTime = function(s, n) {
  var e = n.length, t = -1;
  if (e < 1)
    return t;
  if (s <= n[0].end || e < 2)
    t = 0;
  else if (s > n[e - 1].end)
    t = e - 1;
  else
    for (var i = 1; i < e; i++)
      if (s > n[i - 1].end && s <= n[i].end) {
        t = i;
        break;
      }
  return t;
};
index_esm_d.getOffsetCurrentTime = function(s, n) {
  var e = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : -1, t = -1;
  if (e >= 0 && e < n.length ? t = e : t = index_esm_d.getIndexByTime(s, n), t < 0)
    return -1;
  var i = n.length, r = n[t], a = r.start, o = r.end, h = r.cTime, c = r.offset;
  return s < a ? h : s >= a && s <= o ? s - c : s > o && t >= i - 1 ? o - c : -1;
};
var index_esm_Ye = {
  android: /(Android)\s([\d.]+)/,
  ios: /(Version)\/([\d.]+)/
}, index_esm_li = ["avc1.42E01E, mp4a.40.2", "avc1.58A01E, mp4a.40.2", "avc1.4D401E, mp4a.40.2", "avc1.64001E, mp4a.40.2", "avc1.42E01E", "mp4v.20.8", "mp4v.20.8, mp4a.40.2", "mp4v.20.240, mp4a.40.2"], ttplayer_encrypt_mp4_dist_index_esm_W = {
  get device() {
    var s = ttplayer_encrypt_mp4_dist_index_esm_W.os;
    return s.isPc ? "pc" : "mobile";
  },
  get browser() {
    if (typeof navigator > "u")
      return "";
    var s = navigator.userAgent.toLowerCase(), n = {
      ie: /rv:([\d.]+)\) like gecko/,
      firefox: /firefox\/([\d.]+)/,
      chrome: /chrome\/([\d.]+)/,
      opera: /opera.([\d.]+)/,
      safari: /version\/([\d.]+).*safari/
    };
    return [].concat(Object.keys(n).filter(function(e) {
      return n[e].test(s);
    }))[0];
  },
  get os() {
    if (typeof navigator > "u")
      return {};
    var s = navigator.userAgent, n = /(?:Windows Phone)/.test(s), e = /(?:SymbianOS)/.test(s) || n, t = /(?:Android)/.test(s), i = /(?:Firefox)/.test(s), r = /(?:iPad|PlayBook)/.test(s) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1, a = r || t && !/(?:Mobile)/.test(s) || i && /(?:Tablet)/.test(s), o = /(?:iPhone)/.test(s) && !a, h = !o && !t && !e && !a;
    return {
      isTablet: a,
      isPhone: o,
      isIpad: r,
      isIos: o || r,
      isAndroid: t,
      isPc: h,
      isSymbian: e,
      isWindowsPhone: n,
      isFireFox: i
    };
  },
  get osVersion() {
    if (typeof navigator > "u")
      return 0;
    var s = navigator.userAgent, n = "";
    /(?:iPhone)|(?:iPad|PlayBook)/.test(s) ? n = index_esm_Ye.ios : n = index_esm_Ye.android;
    var e = n ? n.exec(s) : [];
    if (e && e.length >= 3) {
      var t = e[2].split(".");
      return t.length > 0 ? parseInt(t[0]) : 0;
    }
    return 0;
  },
  get isWeixin() {
    if (typeof navigator > "u")
      return !1;
    var s = /(micromessenger)\/([\d.]+)/, n = s.exec(navigator.userAgent.toLocaleLowerCase());
    return !!n;
  },
  isSupportMP4: function() {
    var n = {
      isSupport: !1,
      mime: ""
    };
    if (typeof document > "u")
      return n;
    if (this.supportResult)
      return this.supportResult;
    var e = document.createElement("video");
    return typeof e.canPlayType == "function" && index_esm_li.map(function(t) {
      e.canPlayType('video/mp4; codecs="'.concat(t, '"')) === "probably" && (n.isSupport = !0, n.mime += "||".concat(t));
    }), this.supportResult = n, e = null, n;
  },
  isMSESupport: function() {
    var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 'video/mp4; codecs="avc1.42E01E,mp4a.40.2"';
    if (typeof MediaSource > "u" || !MediaSource)
      return !1;
    try {
      return MediaSource.isTypeSupported(n);
    } catch (e) {
      return this._logger.error(n, e), !1;
    }
  },
  isHevcSupported: function() {
    return typeof MediaSource > "u" || !MediaSource.isTypeSupported ? !1 : MediaSource.isTypeSupported('video/mp4;codecs="hev1.1.6.L120.90"') || MediaSource.isTypeSupported('video/mp4;codecs="hev1.2.4.L120.90"') || MediaSource.isTypeSupported('video/mp4;codecs="hev1.3.E.L120.90"') || MediaSource.isTypeSupported('video/mp4;codecs="hev1.4.10.L120.90"');
  },
  probeConfigSupported: function(n) {
    var e = {
      supported: !1,
      smooth: !1,
      powerEfficient: !1
    };
    if (!n || typeof navigator > "u")
      return Promise.resolve(e);
    if (navigator.mediaCapabilities && navigator.mediaCapabilities.decodingInfo)
      return navigator.mediaCapabilities.decodingInfo(n);
    var t = n.video || {}, i = n.audio || {};
    try {
      var r = MediaSource.isTypeSupported(t.contentType), a = MediaSource.isTypeSupported(i.contentType);
      return Promise.resolve({
        supported: r && a,
        smooth: !1,
        powerEfficient: !1
      });
    } catch {
      return Promise.resolve(e);
    }
  }
}, index_esm_We = "3.0.28", index_esm_Je = {
  1: 5101,
  2: 5102,
  3: 5103,
  4: 5104,
  5: 5105,
  6: 5106
}, ttplayer_encrypt_mp4_dist_index_esm_M = /* @__PURE__ */ index_esm_ve(
  function s(n) {
    var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
      errorType: "",
      errorCode: 0,
      errorMessage: "",
      originError: "",
      ext: {},
      mediaError: null
    };
    ttplayer_encrypt_mp4_dist_index_esm_ye(this, s);
    var t = n && n.i18n ? n.i18n.ERROR_TYPES : null;
    if (n.media) {
      var i = e.mediaError ? e.mediaError : n.media.error || {}, r = n.duration, a = n.currentTime, o = n.ended, h = n.src, c = n.currentSrc, u = n.media, m = u.readyState, _ = u.networkState, f = e.errorCode || i.code;
      index_esm_Je[f] && (f = index_esm_Je[f]);
      var g = {
        playerVersion: index_esm_We,
        currentTime: a,
        duration: r,
        ended: o,
        readyState: m,
        networkState: _,
        src: h || c,
        errorType: e.errorType,
        errorCode: f,
        message: e.errorMessage || i.message,
        mediaError: i,
        originError: e.originError ? e.originError.stack : "",
        host: index_esm_d.getHostFromUrl(h || c)
      };
      return e.ext && Object.keys(e.ext).map(function(v) {
        g[v] = e.ext[v];
      }), g;
    } else if (arguments.length > 1) {
      for (var y = {
        playerVersion: index_esm_We,
        domain: document.domain
      }, T = ["errorType", "currentTime", "duration", "networkState", "readyState", "src", "currentSrc", "ended", "errd", "errorCode", "mediaError"], b = 0; b < arguments.length; b++)
        y[T[b]] = arguments[b];
      return y.ex = t ? (t[arguments[0]] || {}).msg : "", y;
    }
  }
), index_esm_ci = "play", index_esm_ui = "ended", index_esm_fi = "pause", index_esm_di = "timeupdate", index_esm_mi = "waiting", pi = "canplay", index_esm_Xe = "loadeddata", index_esm_Qe = "loadstart", index_esm_Ze = "definition_change", dist_index_esm_ue = "after_definition_change";
function ttplayer_encrypt_mp4_dist_index_esm_te(s, n, e) {
  for (var t = arguments.length, i = new Array(t > 3 ? t - 3 : 0), r = 3; r < t; r++)
    i[r - 3] = arguments[r];
  var a = n.call.apply(n, [s].concat(i));
  !e || typeof e != "function" || (a && a.then ? a.then(function() {
    for (var o = arguments.length, h = new Array(o), c = 0; c < o; c++)
      h[c] = arguments[c];
    e.call.apply(e, [s].concat(h));
  }) : e.call.apply(e, [s].concat(i)));
}
function index_esm_et(s, n) {
  var e = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    pre: null,
    next: null
  };
  return this.__hooks || (this.__hooks = {}), !this.__hooks[s] && (this.__hooks[s] = null), (function() {
    var t = arguments, i = this;
    if (e.pre)
      try {
        var r;
        (r = e.pre).call.apply(r, [this].concat(Array.prototype.slice.call(arguments)));
      } catch (h) {
        throw h.message = "[pluginName: ".concat(this.pluginName, ":").concat(s, ":pre error] >> ").concat(h.message), h;
      }
    if (this.__hooks && this.__hooks[s])
      try {
        var a, o = (a = this.__hooks[s]).call.apply(a, [this, this].concat(Array.prototype.slice.call(arguments)));
        o ? o.then ? o.then(function(h) {
          h !== !1 && ttplayer_encrypt_mp4_dist_index_esm_te.apply(void 0, [i, n, e.next].concat(index_esm_ct(t)));
        }).catch(function(h) {
          throw h;
        }) : ttplayer_encrypt_mp4_dist_index_esm_te.apply(void 0, [this, n, e.next].concat(Array.prototype.slice.call(arguments))) : o === void 0 && ttplayer_encrypt_mp4_dist_index_esm_te.apply(void 0, [this, n, e.next].concat(Array.prototype.slice.call(arguments)));
      } catch (h) {
        throw h.message = "[pluginName: ".concat(this.pluginName, ":").concat(s, "] >> ").concat(h.message), h;
      }
    else
      ttplayer_encrypt_mp4_dist_index_esm_te.apply(void 0, [this, n, e.next].concat(Array.prototype.slice.call(arguments)));
  }).bind(this);
}
function index_esm_tt(s, n) {
  var e = this.__hooks;
  if (e)
    return e.hasOwnProperty(s) ? (e && (e[s] = n), !0) : (console.warn("has no supported hook which name [".concat(s, "]")), !1);
}
function index_esm_it(s, n) {
  var e = this.__hooks;
  e && delete e[s];
}
function index_esm_gi(s) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  s.__hooks = {}, n && n.map(function(e) {
    s.__hooks[e] = null;
  }), Object.defineProperty(s, "hooks", {
    get: function() {
      return s.__hooks && Object.keys(s.__hooks).map(function(t) {
        if (s.__hooks[t])
          return t;
      });
    }
  });
}
function index_esm_i(s) {
  s.__hooks = null;
}
function index_esm_fe(s, n) {
  dist_index_esm_Te.logError("[".concat(s, "] event or callback cant be undefined or null when call ").concat(n));
}
var index_esm_rt = /* @__PURE__ */ function() {
  function s(n) {
    ttplayer_encrypt_mp4_dist_index_esm_ye(this, s), index_esm_d.checkIsFunction(this.beforeCreate) && this.beforeCreate(n), index_esm_gi(this), this.__args = n, this.__events = {}, this.__onceEvents = {}, this.config = n.config || {}, this.player = null, this.playerConfig = {}, this.pluginName = "", this.__init(n);
  }
  return index_esm_ve(s, [{
    key: "beforeCreate",
    value: function(e) {
    }
  }, {
    key: "afterCreate",
    value: function() {
    }
  }, {
    key: "beforePlayerInit",
    value: function() {
    }
  }, {
    key: "onPluginsReady",
    value: function() {
    }
  }, {
    key: "afterPlayerInit",
    value: function() {
    }
  }, {
    key: "destroy",
    value: function() {
    }
  }, {
    key: "__init",
    value: function(e) {
      this.player = e.player, this.playerConfig = e.player && e.player.config, this.pluginName = e.pluginName ? e.pluginName.toLowerCase() : this.constructor.pluginName.toLowerCase(), this.logger = e.player && e.player.logger;
    }
  }, {
    key: "updateLang",
    value: function(e) {
      e || (e = this.lang);
    }
  }, {
    key: "lang",
    get: function() {
      return this.player.lang;
    }
  }, {
    key: "i18n",
    get: function() {
      return this.player.i18n;
    }
  }, {
    key: "i18nKeys",
    get: function() {
      return this.player.i18nKeys;
    }
  }, {
    key: "domEventType",
    get: function() {
      var e = index_esm_d.checkTouchSupport() ? "touch" : "mouse";
      return this.playerConfig && (this.playerConfig.domEventType === "touch" || this.playerConfig.domEventType === "mouse") && (e = this.playerConfig.domEventType), e;
    }
  }, {
    key: "on",
    value: function(e, t) {
      var i = this;
      if (!e || !t || !this.player) {
        index_esm_fe(this.pluginName, "plugin.on(event, callback)");
        return;
      }
      typeof e == "string" ? (this.__events[e] = t, this.player.on(e, t)) : Array.isArray(e) && e.forEach(function(r) {
        i.__events[r] = t, i.player.on(r, t);
      });
    }
  }, {
    key: "once",
    value: function(e, t) {
      var i = this;
      if (!e || !t || !this.player) {
        index_esm_fe(this.pluginName, "plugin.once(event, callback)");
        return;
      }
      typeof e == "string" ? (this.__onceEvents[e] = t, this.player.once(e, t)) : Array.isArray(e) && e.forEach(function(r) {
        i.__onceEvents[r] = t, i.player.once(e, t);
      });
    }
  }, {
    key: "off",
    value: function(e, t) {
      var i = this;
      if (!e || !t || !this.player) {
        index_esm_fe(this.pluginName, "plugin.off(event, callback)");
        return;
      }
      typeof e == "string" ? (delete this.__events[e], this.player.off(e, t)) : Array.isArray(e) && e.forEach(function(r) {
        delete i.__events[e], i.player.off(r, t);
      });
    }
  }, {
    key: "offAll",
    value: function() {
      var e = this;
      ["__events", "__onceEvents"].forEach(function(t) {
        Object.keys(e[t]).forEach(function(i) {
          e[t][i] && e.off(i, e[t][i]), i && delete e[t][i];
        });
      }), this.__events = {}, this.__onceEvents = {};
    }
  }, {
    key: "emit",
    value: function(e) {
      var t;
      if (this.player) {
        for (var i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++)
          r[a - 1] = arguments[a];
        (t = this.player).emit.apply(t, [e].concat(r));
      }
    }
  }, {
    key: "emitUserAction",
    value: function(e, t) {
      var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      if (this.player) {
        var r = index_esm_qe(index_esm_qe({}, i), {}, {
          pluginName: this.pluginName
        });
        this.player.emitUserAction(e, t, r);
      }
    }
  }, {
    key: "hook",
    value: function(e, t) {
      return index_esm_et.call.apply(index_esm_et, [this].concat(Array.prototype.slice.call(arguments)));
    }
  }, {
    key: "useHooks",
    value: function(e, t) {
      for (var i = arguments.length, r = new Array(i > 2 ? i - 2 : 0), a = 2; a < i; a++)
        r[a - 2] = arguments[a];
      return index_esm_tt.call.apply(index_esm_tt, [this].concat(Array.prototype.slice.call(arguments)));
    }
  }, {
    key: "removeHooks",
    value: function(e, t) {
      for (var i = arguments.length, r = new Array(i > 2 ? i - 2 : 0), a = 2; a < i; a++)
        r[a - 2] = arguments[a];
      return index_esm_it.call.apply(index_esm_it, [this].concat(Array.prototype.slice.call(arguments)));
    }
  }, {
    key: "registerPlugin",
    value: function(e) {
      var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "";
      if (this.player)
        return i && (t.pluginName = i), this.player.registerPlugin({
          plugin: e,
          options: t
        });
    }
  }, {
    key: "getPlugin",
    value: function(e) {
      return this.player ? this.player.getPlugin(e) : null;
    }
  }, {
    key: "__destroy",
    value: function() {
      var e = this, t = this.player, i = this.pluginName;
      this.offAll(), index_esm_d.clearAllTimers(this), index_esm_d.checkIsFunction(this.destroy) && this.destroy(), ["player", "playerConfig", "pluginName", "logger", "__args", "__hooks"].map(function(r) {
        e[r] = null;
      }), t.unRegisterPlugin(i), index_esm_i(this);
    }
  }], [{
    key: "defineGetterOrSetter",
    value: function(e, t) {
      for (var i in t)
        Object.prototype.hasOwnProperty.call(t, i) && Object.defineProperty(e, i, t[i]);
    }
  }, {
    key: "defaultConfig",
    get: function() {
      return {};
    }
  }, {
    key: "pluginName",
    get: function() {
      return "pluginName";
    }
  }]);
}();
function yi() {
  return {
    onlyInit: !1,
    // onlyInit 只执行初始化逻辑，不会自动播放，不会加载数据
    useWaterLevel: !1,
    // 是否启用水位
    maxBufferLength: 10,
    minBufferLength: 5,
    tickInSeconds: 0.2,
    getLicenseUrl: "",
    xhrSetup: {},
    chunkSize: 209715,
    // preloadSize: 0, // 预加载的大小
    // useEME: false, // 加密视频是否使用eme解密
    retryCount: 1,
    // 网络请求重试次数
    retryDelay: 1e3,
    // 网络请求重试间隔时长
    timeout: 3e3,
    // 网络请求超时时间
    needPreloadCheck: !1,
    // 是否在未命中预加载的时候，直接降级到src播放
    needAutoBitrate: !0,
    // 是否开启起播选档
    keyValue: null,
    drm: null,
    switchBitRateWay: !1,
    // true用切换src的方式切换码率，false是走无缝切换，给剪影特殊加的
    enableWorker: !1,
    bufferThreshold: 10,
    removeBufferLen: 60,
    // 播过的mse数据超过此值就remove
    focusUserDefinition: !1,
    // 是否强制使用用户设置的码率
    resumePlayWaterLevel: 2,
    // 卡顿后恢复播放的最小buffer限制
    waitJampBufferMaxCnt: 3,
    // onwaiting时候，调整currentTime的次数上线
    waitingInBufferTimeOut: 5e3,
    // waitingInBuffer 超过多久调整currentTime
    waitingTimeOut: 1e4,
    // 检测卡顿超时时间
    // isDegrade: true, // 下载请求403,404,timeout,是否降级
    notDegradeErrorList: [],
    // ['timeout', 403, 404], // notDegradeErrorList里面的这些错误码不降级
    h265Degrade: !1,
    // h265解码跟不上，是否降级到h264播放
    forceVideoPlay: !1,
    // h264播放，是否强制走video标签播放
    segmentMinDuration: 3,
    // segment的最小时长
    supportHevc: void 0,
    // 是否支持H265硬解
    H264Config: null,
    // h265降级到264时候，用于传加密h264的配置
    reqOptions: {},
    // 固定请求头配置
    rangeMaxDuration: 15,
    // 每次请求下载的固定时长
    // 动态获取请求头
    getRequestOptionsCallback: null,
    closeDowngrade: !1,
    // 出错不走降级, 慎用，需要自己处理降级流程
    loaderType: "fetch",
    // loader的方式
    reUseMSE: !1,
    urlExpireDisableErrorEvent: !1,
    // 如果是url403，是否禁掉触发error,默认不禁
    logCacheConfig: { logCacheLevel: LogCacheLevel.LOG, logMaxSize: 200 * 1024 },
    noPreloadAddBufferLen: 0,
    // 在没有命中预加载的情况下，走MSE需要增加的buffer大小
    enableFPSStuckHandle: !1,
    // 是否针对检测到卡帧后做响应的处理
    loadRangeType: preloader_B9mJP_HW_xe.GOP,
    // 默认是gop, 也可选择size。
    timerInWorker: !1
    // 主timer是否放在worker中
  };
}
const vi = 1e3;
class Ti {
  constructor(n) {
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "onTick", (n) => {
      this && (this.cancelPending && this.cancelPending(), this.alive && (this.onTick_ && this.onTick_(), n && n()));
    });
    this.onTick_ = n, this.timeoutId = null, this.alive = !0;
  }
  tickAfter(n, e = null) {
    return this.cancelPending ? this.cancelPending() : this.cancelPending = () => {
      clearTimeout(this.timeoutId), this.timeoutId = null;
    }, this.alive = !0, this.timeoutId = setTimeout(this.onTick, n * vi, e), this;
  }
  tickEvery(n) {
    this.tickAfter(n, () => {
      this.tickEvery(n);
    });
  }
  stop() {
    this.alive = !1, this.cancelPending && (this.cancelPending(), this.cancelPending = null);
  }
}
class Ei extends eventemitter3/* .EventEmitter */.b {
  constructor(n) {
    super(), this.masterTimer = void 0, this.onVisibleChange = () => {
      const e = this.masterTimer || this.workerTimer;
      this.stop(), e && this.start();
    }, this.options = n, document.addEventListener("visibilitychange", this.onVisibleChange);
  }
  start() {
    const { frequency: n } = this.options, e = () => {
      try {
        (this.masterTimer || this.workerTimer) && this.emit(Kt);
      } catch {
      }
    };
    this.stop(), this.masterTimer = new Ti(e), this.masterTimer.tickEvery(n);
  }
  stop() {
    this.workerTimer && (this.workerTimer = void 0), this.masterTimer && (this.masterTimer.stop(), this.masterTimer = void 0);
  }
  destroy() {
    this.removeAllListeners(), document.removeEventListener("visibilitychange", this.onVisibleChange), this.stop();
  }
}
function Si() {
  return {
    newplayer: preloader_B9mJP_HW_U(),
    initmse_sbopen: -1,
    mseopen: -1,
    metaload: -1,
    metaready_initsegend: -1,
    startload_stmux: -1,
    firstmux: -1,
    apcnt: 0,
    aplen: 0,
    data_ap: -1,
    loaded_data: -1,
    loadst_loadeddata: -1,
    new_loadeddata: -1,
    bitrate: -1,
    hitpreload: -1,
    first_gop_req_cnt: -1
    // 第一个gop是否发起了请求
  };
}
function Li(s, n, e = {
  supportHevc: !1,
  loadstart: 0,
  firstmux: -1,
  stats: {}
}) {
  var t;
  if (n === Wt.H264 || e.supportHevc)
    return s.new_loadeddata < 0 && (s.loadst_loadeddata = preloader_B9mJP_HW_U() - e.loadstart, s.new_loadeddata = preloader_B9mJP_HW_U() - s.newplayer), s;
  if (n === Wt.H265) {
    const { stats: i, firstmux: r } = e, { metaload: a, startMuxTime: o } = s, h = {};
    for (let u = 0; u < ((t = i == null ? void 0 : i.bootStats) == null ? void 0 : t.length); u++)
      h[i.bootStats[u].action] = i.bootStats[u].dot;
    const c = {
      ...i,
      metaload: a,
      startload_stmux: o,
      firstmux: r,
      ...h
    };
    return delete c.bootStats, c;
  }
}
const dist_index_esm_de = "DESTROYED", dist_index_esm_H = "xglog_cache", dist_index_esm_st = "degrade", bi = "hitCache", index_esm_nt = "fps_stuck";
let index_esm_at = null, dist_index_esm_ie = null, dist_index_esm_me = null, dist_index_esm_pe = null, dist_index_esm_ge = null, dist_index_esm_z = 0, dist_index_esm_F = null;
const Ri = null, index_esm_ot = null;
class ttplayer_encrypt_mp4_dist_index_esm_G extends index_esm_rt {
  constructor(e) {
    var t, i;
    super(e);
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onChangeConfig", (e) => {
      if (e) {
        const t = e.nextBufferLength === this.config.minBufferLength;
        if (this.setConfig(e), e.nextBufferLength && !t)
          try {
            this._onTimeUpdate();
          } catch {
          }
      }
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "fpsStuckHandle", (e) => {
      const { player: t, mse: i } = this;
      if (this.fpsStuckTime || (this.fpsStuckTime = e.currentTime, this.log(LogCacheLevel.LOG, "fpsStuckHandle, currentTime,", e.currentTime)), this.fpsStuckTime > 0) {
        const r = t.bufferedPoint;
        i.clearOpQueues(MSE.VIDEO), this.log(
          LogCacheLevel.LOG,
          "fpsStuckHandle, remove,",
          r.start,
          "-",
          r.end,
          ",seekTime,",
          this.fpsStuckTime
        ), i == null || i.remove(MSE.VIDEO, r.start, r.end).then(() => {
          t.currentTime = this.fpsStuckTime, this.fpsStuckTime = null;
        });
      }
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_retryHook", () => {
      const { player: e, playerConfig: t } = this, { paused: i } = e;
      this.softDecode ? e.vtype = "MP4_MSE_SOFT" : e.vtype = "MP4_MSE", this._defInited = !1;
      const r = e.currentTime || 0;
      this.log(LogCacheLevel.LOG, "retryHook ", t.vid, this.codecType, r);
      const a = () => {
        r && (e.currentTime = r, this.log(LogCacheLevel.LOG, "retryHook update currentTime", t.vid, this.codecType, r)), i ? e.pause() : e.play(), this._removeMetaDataEvent();
      };
      return this._addMetaDataEvent(a), this.destroyMSE(), this._reset(), this.playerStartInit(t.url), !1;
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_playHook", (e, ...t) => {
      this._usePaused = !1, this._canceLoading = !1, this.log(LogCacheLevel.LOG, "playHook"), this._startProgress();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_pauseHook", (e, ...t) => {
      var i, r;
      this._usePaused = !0, this.log(LogCacheLevel.LOG, "pauseHook", t[0], (i = this.player) == null ? void 0 : i.currentTime), t.indexOf((r = Ht) == null ? void 0 : r.BUFFER_CONTROLS) < 0 && (clearTimeout(this.checkResumePlayTimer), this.checkResumePlayTimer = null, this.log(LogCacheLevel.LOG, "pause hook clear buffer_control state")), this._loadStuckCheck();
    });
    // 智能档切换清晰度
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "abrSwitchURL", async (e) => {
      const { playerConfig: t } = this, i = t.definition.list;
      let r = 0;
      for (let o = 0; o < i.length; o++)
        if (e.definition === i[o].definition) {
          r = o;
          break;
        }
      const a = this.player.curDefinition;
      this.changeDefinition(i[r], a, !0);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "timerHandle", () => {
      this._requestTimer && this._onTimeUpdate();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "changeDefineCanPlay", (e, t, i, r) => {
      const { player: a } = this;
      if (a.ended) {
        a.currentTime = 0;
        return;
      }
      const { _changeDefState: o } = this;
      a.currentTime = o ? o.currentTime : e, (o ? o.paused : t) ? a.pause() : a.play(), this._changeDefState = null, a.emit(dist_index_esm_ue, { from: i, to: r });
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "changeDefinition", (e, t, i) => {
      var T, b;
      const { player: r, playerConfig: a, mp4: o, config: h } = this;
      if (t || (t = r.curDefinition), this._MSEError = !1, this._isReceiveEndedEvent = !1, this.useVideoLoad) {
        e.url === "__auto__" && (e.url = a.definition.list[0].url), dist_index_esm_me.call(this.player, e, t);
        return;
      }
      const { definitionList: c } = r, u = c.filter((v) => v.definition === e.definition);
      u.length > 0 && (e = u[0]);
      const m = this._handlerUrl(e.url);
      if (!m)
        return;
      if (h._mainURL = m.main, h._backupURL = m.backup, e._mainURL = h._mainURL, e._backupURL = h._backupURL, h.switchBitRateWay && !i) {
        this.oldChangeDefinition(e, t);
        return;
      }
      const _ = e.definition === "自动" || e.definition === "auto";
      if (i)
        this.log(LogCacheLevel.LOG, "[switchBitrate:ABR], ready to switch bitRate, ", e.bitrate, e.definition);
      else {
        let v = !1;
        if (_)
          this._abrService && this._abrService.enable(), v = !0;
        else {
          this._abrService && this._abrService.disable();
          const S = (T = a.definition) == null ? void 0 : T.list;
          if (S && (!e.bitrate || !e.uri || !e.size || !e.duration)) {
            for (let p = 0; p < S.length; p++)
              if (e.definition === S[p].definition) {
                e.bitrate = S[p].bitrate, e.uri = S[p].uri || t.uri, e.size = S[p].size || preloader_B9mJP_HW_re(e.bitrate, a.duration), e.duration = S[p].duration || this.playerConfig.duration;
                break;
              }
          }
        }
        (b = this.adaptRange) == null || b.updateBitrate(e.bitrate), r.emit(index_esm_Ze, { from: t, to: e }), setTimeout(() => {
          this._abrService && this._abrService.updateAutoDefiDesc(r.curDefinition.definition, !_);
        }), v && (e = r.curDefinition), this.log(LogCacheLevel.LOG, "[switchBitrate:CBS],switch bitRate, ", e.bitrate, e.definition);
      }
      if (r.curDefinition = e, this.mp4.clearPCDNNodeList(), this.checkPCDN(), !o)
        return;
      ["keyValue", "kid", "secretKey", "drm", "getLicenseUrl", "drmKeyToken", "sessionId"].forEach((v) => {
        h[v] = e[v];
      });
      let g = null;
      si(this.config) ? (this._initSecret(), g = this._secretkey.getLicenseSecret()) : (g = new preloader_B9mJP_HW_H(), g.resolve()), g.then(async (v) => {
        var N;
        v != null && v.secretKey && (!h.keyValue && (h.secretKey = v.secretKey), h.decryptKey = v.decryptKey), a.url = e.url;
        let S = 0, p = !1;
        if (!this._abrService || !this._abrService.isCurrentInAbr())
          S = r.currentTime, p = !0;
        else {
          const $ = r.getBufferedRange(r.buffered2);
          S = $[1], S < r.currentTime && (S = r.currentTime, this.log(LogCacheLevel.LOG, "abr,bufferRange is invalid, adjust", $, ",timeStart,", S));
        }
        const L = o.getFragmentIdx(S);
        let C = this.getAdaptTimeRangeIdx(L);
        C < 0 && (C = this._curLoadSegmentIdx), this.log(
          LogCacheLevel.LOG,
          `switchBitrate point: ${C}`,
          `startTime: ${o.adaptTimeRange[C].startTime}`,
          `currentTime: ${r.currentTime}, timeStart: ${S}`
        ), p && r.emit("definitionSwitchTime", o.adaptTimeRange[C].startTime + 1);
        const x = Math.max(o.adaptTimeRange[C].startTime, r.currentTime);
        this._definitionChangePointInfo = { changeStartTime: x, changeInfo: { from: t, to: e } }, this.changeState("changeDefinition", {
          abr: i,
          fragIndex: C,
          startTime: o.adaptTimeRange[C].startTime,
          currentTime: r.currentTime
        }), o && (o.updateChangeBitRateTime(S), this.canDownload = !1, await o.cancelLoading(), o.metaLoading && (o.metaLoading = !1)), this._removeBuffeEndTime = o.adaptTimeRange[C].startTime, this._isChangeDefinition = !0;
        const P = r.getBufferedRange(r.buffered), B = (N = this._abrService) == null ? void 0 : N.isCurrentInAbr();
        P[1] > 0 && P[1] - r.currentTime > 5 && (!this._abrService || !B) && (this.mse.clearOpQueues(MSE.VIDEO), this.removeBuffer(MSE.VIDEO, r.currentTime + 5, P[1])), this.log(LogCacheLevel.LOG, "switchBitrate: resetFragmentLoadState,", C), o.resetFragmentLoadState(C), this._curLoadSegmentIdx = C, await this.mp4.changeBitRate(e), this._setCurrentDefinition(e.bitrate), this._emitDefinitionChangeDetailEvent(S), this.canDownload = !0, this._onTimeUpdate();
        const A = { width: e.width || e.vwidth, height: e.height || e.vheight };
        r.emit("RESOLUTION_UPDATE", A);
      }).catch((v) => {
        this.log(LogCacheLevel.ERROR, "switchBitrate: GET_LICENSE_ERROR,", v == null ? void 0 : v.message);
        const S = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: preloader_B9mJP_HW_De.DRM,
          errorCode: preloader_B9mJP_HW_V.drm,
          errorMessage: (v == null ? void 0 : v.message) || "GET_LICENSE_ERROR",
          vid: a.vid
        });
        v.errorType = "GET_LICENSE_ERROR", this.emit("GET_LICENSE_ERROR", S), this.changeState("LICENSE_ERROR", { d: e.definition });
      });
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onVideoError", (e) => {
      var i, r, a, o;
      const { player: t } = this;
      this.changeState("video_error", {
        code: e.code || ((r = (i = t == null ? void 0 : t.video) == null ? void 0 : i.error) == null ? void 0 : r.code),
        message: e.message || ((o = (a = t == null ? void 0 : t.video) == null ? void 0 : a.error) == null ? void 0 : o.message),
        videoType: this.useVideoLoad
      });
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "removeBuffer", (e, t, i, r) => {
      var o;
      const a = this.getBufferDur();
      (o = this.mse) == null || o.remove(e, t, i).then(() => {
        const h = this.getBufferDur(), c = a - h;
        c > 0 && (this.emit("removeBuffer", { removeDur: c }), this.log(LogCacheLevel.LOG, "removeBuffer dur,", c)), r && r();
      });
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onPause", () => {
      this._loadStuckCheck();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onPlaying", () => {
      var r, a, o;
      this.changeState("playing", {
        curtime: this.player.currentTime,
        buffer: JSON.stringify((a = (r = this.player) == null ? void 0 : r.buffered2) == null ? void 0 : a.bufferedList)
      }), this._waitAdjustTimeCnt > 0 && this._waitInBufferTimer && (this._waitAdjustTimeCnt -= 1, this.changeState("waitInBuffer_resume"), this.log(LogCacheLevel.WARN, "[waitInBuffer resume play], waitAdjustTimeCnt,", this._waitAdjustTimeCnt)), clearTimeout(this._waitInBufferTimer), this._waitInBufferTimer = null;
      const { mp4: e, player: t } = this, { resumePlayWaterLevel: i } = this.config;
      if (!e) {
        this.checkResumePlayTimer > 0 && (clearTimeout(this.checkResumePlayTimer), this.checkResumePlayTimer = null, t.isBufferControlPaused && (t.isBufferControlPaused = !1), t.paused && t.play());
        return;
      }
      if (!(e && e.meta && e.meta.duration - t.currentTime <= i) && (this.waitLevelStartTime < 0 && (this.waitLevelStartTime = t.currentTime), this.playFlag || (this.playFlag = !0), i > 0 && t.currentTime - this.waitLevelStartTime >= (/* inlined export .U */2))) {
        const h = t.getBufferedRange(t.buffered2);
        h[1] > 0 && h[1] - t.currentTime < i ? (t.paused || (this.emit(Gt, { type: Ft.WAITING }), t.pause((o = Ht) == null ? void 0 : o.BUFFER_CONTROLS), this.log(
          LogCacheLevel.LOG,
          "[!!!!!buffer not rich, pause],currentTime, ",
          t.currentTime,
          ", bufferEnd,",
          h[1]
        )), clearTimeout(this.checkResumePlayTimer), this.checkResumePlayTimer = setTimeout(this._onPlaying, i / 2 * 1e3)) : t.isBufferControlPaused && t.paused && (this.log(
          LogCacheLevel.LOG,
          "[!!!!!buffer rich, play],, currentTime, ",
          t.currentTime,
          ", bufferEnd,",
          h[1]
        ), clearTimeout(this.checkResumePlayTimer), this.checkResumePlayTimer = null, t.isBufferControlPaused = !1, this.emit(Gt, { type: Ft.PLAYING }), t.play());
      }
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_lowDecoder", () => {
      const e = ti(this.player);
      this.log(
        LogCacheLevel.WARN,
        `H265 lowdecode: ${this.playerConfig.vid} `,
        e,
        ", h265Degrade, ",
        this.config.h265Degrade
      ), this.config.h265Degrade && this._onDegrade();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onError", (e) => {
      this._onDegrade(e);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onDegrade", (e) => {
      var c;
      const { player: t, playerConfig: i, config: r } = this;
      ei(t, "lowdecode", this._onDegrade), ei(t, "error", this._onError), (c = this.mp4) == null || c.destroy();
      const { currentTime: a } = t;
      if (this.log(LogCacheLevel.WARN, "[h265 degrade], vid,", i.vid, ",currtime,", a), this.emit(dist_index_esm_st, {
        errc: e == null ? void 0 : e.errorCode,
        err_msg: (e == null ? void 0 : e.errorMessage) || (e == null ? void 0 : e.message),
        codec_type: this.codecType,
        media_type: i.mediaType
      }), r != null && r.H264Config) {
        const { H264Config: u } = r;
        ["drm", "getLicenseUrl", "kid", "keyValue", "secretKey", "isEncrypt", "useEME"].forEach((_) => {
          r[_] = u[_] || null;
        });
      }
      const o = {
        mp4encryptplayer: r,
        mediaType: "video",
        codecType: Wt.H264
      }, h = (i == null ? void 0 : i.H264DefinitionList) || [];
      if (h.length > 0) {
        i.definition.list = h, i.url = h[0].url, i.defaultBitrate = h[0].bitrate, i.defaultDefinition = h[0].definition, this.isH265DegradeH264 = !0, t.playNext(o);
        const u = () => {
          t.currentTime = a, this.isH265DegradeH264 = !1, this.log(LogCacheLevel.LOG, "H265DegradeH264 update currentTime", a), this._removeMetaDataEvent();
        };
        this._addMetaDataEvent(u);
      } else
        t.pause(), this._reset(), this.checkReUseMSE(!1), this.log(LogCacheLevel.ERROR, "H265 error,degrade h264 but no h264 url"), this.emit("error", e);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onMp4MetaReady", (e) => {
      var r, a;
      if (!this.mp4)
        return;
      preloader_B9mJP_HW_ae && console.log(">>>>_onMp4MetaReady", preloader_B9mJP_HW_U());
      const t = this.firstFrameTime;
      t.metaload = this.mp4.firstFrameTime.metaload, t.bitrate = this.player.curDefinition.bitrate;
      const i = this._checkMetaInfo(e);
      if (this.emit(preloader_B9mJP_HW_E.META_READY, {
        ...e,
        error: i,
        timeRange: ((r = this.mp4) == null ? void 0 : r.timeRange) || []
      }), i) {
        this._errorHandler(i);
        return;
      }
      try {
        this._initEME(this.mp4, e), this.softDecode ? (this.log(LogCacheLevel.LOG, "initH265MseProxy"), this._initH265MseProxy()) : this.player.video instanceof HTMLVideoElement && (this.log(LogCacheLevel.LOG, "initMse"), this._initMse(e)), (a = this._initPromise) == null || a.resolve();
      } catch (o) {
        this._errorHandler(
          new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
            errorType: preloader_B9mJP_HW_De.MEDIA,
            // errorTypeCode: ERROR_TYPES.eme,
            errorCode: preloader_B9mJP_HW_V.eme_hijack,
            errorMessage: (o == null ? void 0 : o.message) || "eme or mse catch err",
            vid: this.playerConfig.vid
          })
        );
        return;
      }
      if (this.mp4 && this.mp4.timeRange) {
        const o = [];
        this.mp4.timeRange.every((h) => (o.push({ startTime: h.startTime, endTime: h.endTime }), !0)), this.emit("KEYFRAMETIME", o);
      }
      this._loadData();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onMp4Error", async (e, t) => {
      const { vid: i } = this.playerConfig;
      console.error("[Index] _onMp4Error", i, e), this.changeState("MP4_ERROR", {
        state: t,
        errmsg: (e == null ? void 0 : e.errorMessage) || (e == null ? void 0 : e.message),
        errorType: e == null ? void 0 : e.errorType,
        code: e == null ? void 0 : e.errorCode,
        httpCode: e == null ? void 0 : e.httpCode
      }), this._errorHandler(e);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onMp4Progress", (e) => {
      this.emit("progress_event", e);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onMp4DataCallBack", () => {
      this._isMseInit && this._onTimeUpdate();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_updateDrmConfig", (e) => {
      const { config: t, mp4: i } = this;
      i.updateSecretKey(t.useEME, t.secretKey, t.decryptKey, t.keyValue), this._secretkey && e.kid && this._secretkey.updateKid(e.kid);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_updateMSE", (e) => {
      const { player: t } = this;
      t.video instanceof HTMLVideoElement && (this.log(LogCacheLevel.LOG, "updateMse", e.videoCodec), this._initMse(e));
    });
    /**
     * 使用video原生loader的时候检测预加载
     */
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onVideoTimeUpdate", () => {
      var r, a;
      const { mse: e, player: t } = this;
      this.waitLevelStartTime < 0 && (this.waitLevelStartTime = t.currentTime), this.checkReStartTimer(), this._isEnded(), t.isSeeking && (t.isSeeking = !1), !this.useVideoLoad && e && this._removeBuffeEndTime > 0 && t.currentTime > this._removeBuffeEndTime + 1 && (this.log(LogCacheLevel.LOG, "remove old bitrate buffer", this._removeBuffeEndTime), this.removeBuffer(MSE.VIDEO, 0, this._removeBuffeEndTime - 1), this._removeBuffeEndTime = 0);
      const i = this._definitionChangePointInfo;
      if (i && t.currentTime > i.changeStartTime) {
        t.emit(dist_index_esm_ue, i.changeInfo);
        const o = i.changeInfo || {};
        this.log(
          LogCacheLevel.LOG,
          dist_index_esm_ue,
          ", currentTime,",
          t.currentTime,
          ",from ",
          (r = o == null ? void 0 : o.from) == null ? void 0 : r.definition,
          " to ",
          (a = o == null ? void 0 : o.to) == null ? void 0 : a.definition
        ), this._definitionChangePointInfo = null;
      }
      !this.useVideoLoad && this._requestTimer === null && !this._offineLine && !this._canceLoading && this._startProgress();
    });
    /**
     * buffer信息重置
     * @param { number } time
     */
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onBufferedReset", () => {
      this.mp4 && this.mp4.videoTrak && this.mp4.resetFragmentLoadState(0);
    });
    /**
     * 网络环境恢复处理
     */
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onOnlineHandler", () => {
      this._offineLine = !1;
      const { playerConfig: e, player: t } = this, { currentTime: i, paused: r } = t;
      if (this.log(LogCacheLevel.LOG, "online useVideoLoad:", this.useVideoLoad, this._hasStartProgressBack), this.useVideoLoad) {
        const a = () => {
          i && (t.currentTime = i), this.log(
            LogCacheLevel.LOG,
            "onOnlineHandler update currentTime",
            e.vid,
            this.codecType,
            this._currentTime
          ), r ? t.pause() : t.play(), this._removeMetaDataEvent();
        };
        this._addMetaDataEvent(a), this._setPlayerSrc(e.url);
      } else
        this._hasStartProgressBack && this._startProgress(), this._hasStartProgressBack = !1;
    });
    /**
     * 断网处理
     */
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onOfflineHandler", () => {
      this._offineLine = !0, this.log(LogCacheLevel.LOG, "offline, ", this._hasStartProgress), this._hasStartProgress && (this._stopProgress(), this._hasStartProgressBack = !0);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_loadDataSuccess", (e) => {
      var i, r, a;
      if (this.isDestroy || !this.mse && !this.mseProxy)
        return;
      const t = this.firstFrameTime;
      if (t.startload_stmux < 0) {
        const { startMuxTime: o, firstmux: h } = this.mp4.firstFrameTime;
        t.startload_stmux = o, t.firstmux = h;
      }
      t.loadst_loadeddata < 0 && (t.loaddata = preloader_B9mJP_HW_U() - this.loadstart);
      try {
        e.initSeg && (this._appendInitSeg(e.initSeg), (!e.buffer || e.buffer.byteLength < 1) && this._onTimeUpdate());
        const { buffer: o, state: h, context: c, videoTrack: u, audioTrack: m } = e;
        this.debugInfo.loadIndx = c ? c.fragIndex : -1;
        const _ = (a = (r = (i = this.mp4) == null ? void 0 : i.adaptTimeRange[c.fragIndex]) == null ? void 0 : r.timeRangeIdx) == null ? void 0 : a[1];
        if (this.mse && h && (!o || o.byteLength <= 0) && _ >= this.mp4.timeRange.length) {
          const { buffered: f } = this.player;
          f && (f == null ? void 0 : f.length) > 0 && (this.bufferEndTime = f.end(f.length - 1)), this._isEnded(), this.log(
            LogCacheLevel.LOG,
            "loaded ended !!!==>>>",
            JSON.stringify(c.range),
            ", fragIndex,",
            c.fragIndex,
            ", bufferEndTime,",
            this.bufferEndTime,
            ",meta_duration,",
            this.mp4.meta.duration
          );
        }
        if (o && this.mse) {
          if (o && o.byteLength > 0) {
            this._appendBuffer(MSE.VIDEO, o, c, h);
            const f = this.getDataBitRate(c.fragIndex);
            this.player.emit("addVideoBufferEnd", {
              start: Math.floor(c.startPts),
              end: c.endPts,
              bandwidth: f.bitrate
            });
          }
        } else this.mseProxy && (u && u.samples.length > 0 || m && m.samples.length > 0) && (this.log(
          LogCacheLevel.LOG,
          "[livevideo] append,index,",
          c.fragIndex,
          ",range,",
          JSON.stringify(e.context.range),
          ", timeRange,",
          c.timeRange
        ), this.mseProxy.appendBuffer(u, m));
      } catch (o) {
        this.changeState("APPEND_DATA_ERROR", { errMsg: o == null ? void 0 : o.message });
        const h = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: preloader_B9mJP_HW_De.MEDIA,
          // errorTypeCode: ERROR_TYPES.runtime,
          errorCode: preloader_B9mJP_HW_V.mseAppend,
          vid: this.playerConfig.vid,
          errorMessage: o.message,
          mediaError: { code: preloader_B9mJP_HW_V.mseAppend, message: o.message }
        });
        this._errorHandler(h);
      }
      e != null && e.state && this._onTimeUpdate();
    });
    // 恢复播放_resumePlay置为true
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onResumePlaying", () => {
      this._resumePlay = !0;
    });
    // 执行一次Seek操作
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_seekOnce", (e) => {
      const { player: t } = this;
      t && (t.currentTime = e + 0.1 * Math.pow(2, this._currentSeekTimes || 0), this._currentSeekTimes++, this.log(LogCacheLevel.LOG, `当前第${this._currentSeekTimes}次Seek，currentTime=${t == null ? void 0 : t.currentTime}`));
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onWaiting", () => {
      var c, u, m;
      this.checkReStartTimer(), this._isEnded();
      const e = (u = (c = this.player) == null ? void 0 : c.buffered2) == null ? void 0 : u.bufferedList;
      this.changeState("waiting", {
        curtime: this.player.currentTime,
        buffer: JSON.stringify(e)
      });
      const { player: t, config: i, playerConfig: r, mp4: a } = this;
      clearTimeout(this._waitInBufferTimer), this._waitInBufferTimer = null;
      const o = t.currentTime;
      this.log(LogCacheLevel.LOG, ",[onWaiting],curTime, ", o, ",buffer,", JSON.stringify(e), ",dur,", (m = a == null ? void 0 : a.meta) == null ? void 0 : m.duration);
      const h = t.bufferedPoint;
      h.end > 0 && h.end - o >= 2 ? this._waitAdjustTimeCnt < i.waitJampBufferMaxCnt ? this._waitInBufferTimer = setTimeout(() => {
        this._waitAdjustTimeCnt++, this.changeState("waitInBuffer_seek", { waitAdjustTimeCnt: this._waitAdjustTimeCnt, curTime: o }), t.currentTime = t.currentTime + 0.5;
      }, i.waitingInBufferTimeOut) : this._errorHandler(
        new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: preloader_B9mJP_HW_De.RUNTIME,
          // errorTypeCode: ERROR_TYPES.runtime,
          errorCode: preloader_B9mJP_HW_V.waitTimeout,
          errorMessage: "onWaitTimeout_in_buffer",
          vid: r.vid
        })
      ) : this._loadStuckCheck();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onEnded", () => {
      this.log(LogCacheLevel.LOG, "[player.onEnded], stopProgress"), this._stopProgress();
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_errorHandler", (e) => {
      const { player: t, playerConfig: i, preLoadData: r } = this;
      if (!t || this.useVideoLoad)
        return;
      if (e.errorCode === preloader_B9mJP_HW_V["403"] && this._emitExpireEvent(e) && this.config.urlExpireDisableErrorEvent) {
        this.log(
          LogCacheLevel.LOG,
          "_errorHandler urlExpireDisableErrorEvent",
          this.config.urlExpireDisableErrorEvent,
          ",errorCode,",
          e.errorCode
        ), this._stopProgress(), this.emit(dist_index_esm_H);
        return;
      }
      if (typeof e != "object") {
        const h = {};
        h.err = e, e = h;
      }
      e.ext || (e.ext = {});
      const a = t.paused;
      if (e.ext.vid = i.vid, e.ext.preloadHit = this.hitpreload ? 1 : 0, e.ext.preloadCached = r ? r.duration : 0, e.ext.timerStep = Math.max(...this.timerStepList), e.ext.codectype = this.codecType, e.errorMessage = e.message, e = new ttplayer_encrypt_mp4_dist_index_esm_M(t, e), this.log(
        LogCacheLevel.ERROR,
        "_errorHandle",
        `preState is ${a}`,
        e == null ? void 0 : e.errorCode,
        (e == null ? void 0 : e.message) || (e == null ? void 0 : e.errorMessage)
      ), !e.url && (e.url = t.src), e.errd && typeof e.errd == "object" && this.mp4 && (e.errd.url = this.mp4.url, e.url = this.mp4.url), this.player.emit("playCatch", this.player.vtype, e), this.emit("DATA_REPORT", e), this.mp4 && this.mp4.cancelLoading(), this._abrService && this._abrService.disable(), this.canDownload = !1, this.mp4 && this.mp4.bufferCache && this.mp4.bufferCache.clear(), this.checkIsDegraded(e))
        this.player.vtype = "MP4_2", this._initPromise && this.removeAndRejectInitPromise(e), this._startDegradedPlayback(e, a);
      else {
        this.log(
          LogCacheLevel.ERROR,
          "final error !!!!, ",
          i.vid,
          e == null ? void 0 : e.errorCode,
          (e == null ? void 0 : e.errorMessage) || (e == null ? void 0 : e.message)
        ), this.player.pause(), this._reset();
        const { currentTime: h } = t;
        this.destroyMSE(), t.currentTime = h, this.emit("error", e);
      }
      this.emit(dist_index_esm_H);
    });
    ttplayer_encrypt_mp4_dist_index_esm_E(this, "_onSeeking", async () => {
      var h, c, u;
      if (this._isReceiveEndedEvent = !1, this.useVideoLoad)
        return;
      const { player: e, mp4: t } = this;
      this.waitLevelStartTime = e.currentTime;
      const i = e.currentTime;
      if (this.changeState("seeking", { curTime: i }), this.log(
        LogCacheLevel.LOG,
        "[seeking], curTime,",
        i,
        ",buffer,",
        JSON.stringify(e.buffered2.bufferedList)
      ), !t || !t.meta)
        return;
      this._startProgress(), this.endofstream = !1, t.bufferUsedPos = 0, t.metaLoading = !1, this._definitionChangePointInfo && (this._definitionChangePointInfo.changeStartTime = i, this.log("[seeking update definitionChangePointInfo.changeStartTime]", i)), t.changeBitRateTime > 0 && (t.updateChangeBitRateTime(i), this.log("[seeking update changeBitRateTime]", i));
      const r = e.bufferedPoint;
      let a = !1, o = 0;
      if (r.end > 0) {
        if (a = !0, t.meta.duration - r.end < 0.5) {
          this.log("[seeking in buffered range], buffer end,", r.end, ", duration,", (h = t == null ? void 0 : t.meta) == null ? void 0 : h.duration);
          return;
        }
        const m = t.getFragmentIdx(r.end);
        o = this.getAdaptTimeRangeIdx(m), t.seekTime = r.end, o < 0 && (o = this._curLoadSegmentIdx), this.log(
          LogCacheLevel.LOG,
          "[seeking in buffered range], seekTime ",
          i,
          ",bufferRange,",
          r.start,
          "-",
          r.end,
          ", fragIndex,",
          o
        );
      }
      if (!a) {
        t.seekTime = i;
        const m = t.getFragmentIdx(i);
        o = this.getAdaptTimeRangeIdx(m), this.log(LogCacheLevel.LOG, "[seekTime out buffer range], srcFragIndex,", m, ", fragIndex,", o), o < 0 && (o = this._curLoadSegmentIdx), this.log(
          LogCacheLevel.LOG,
          "[seekTime out buffer range], curTime,",
          i,
          ", srcFragIndex,",
          m,
          ", adaptIdx,",
          o
        );
        const { mse: _ } = this;
        if (_ && (_ != null && _.isFull())) {
          const f = e.buffered2.bufferedList, g = f[f.length - 1];
          this._checkRemoveSourceBuffer([g.start, g.end], e.currentTime, !0, !0);
        }
      }
      if (this._curLoadSegmentIdx === o && ((c = t.adaptTimeRange[o]) != null && c.isLoading)) {
        this.log(LogCacheLevel.LOG, "[seeking in buffered range], seek fragIndex is current load segmentIdx", o);
        return;
      }
      t.canDownload = !1, await t.cancelLoading(), t.resetFragmentLoadState(o), this.log(
        LogCacheLevel.LOG,
        "[seekTime resetFragmentLoadState],adaptIdx,",
        o,
        "mp4.seekTime",
        t.seekTime,
        JSON.stringify(t.adaptTimeRange)
      ), (u = this.mse) == null || u.clearOpQueues(MSE.VIDEO), this._curLoadSegmentIdx = o, this.canDownload = !0, this._onTimeUpdate(), this._isEnded();
    });
    this.initLog((i = (t = this.player.playerId) == null ? void 0 : t.toString()) == null ? void 0 : i.slice(-4)), this._pendingPromises = [], this._allInitPromise = new preloader_B9mJP_HW_H(), this._isInit = !1, this._isEventInit = !1, this.playerId = this.player.playerId, this.preloader = null, this.log(LogCacheLevel.LOG, "playerId", this.playerId, this.playerConfig.vid), this._useVideoLoad = !1, this.mse = null, this.mp4 = null, this.eme = null, this._isMseInit = !1, this._corePromise = null, this._initPromise = null, this._hasStartProgress = !1, this._hasStartProgressBack = !1, this._curLoadSegmentIdx = 0, this._abrService = null, this._checkRemoveBufferLastTime = preloader_B9mJP_HW_U(), this.playFlag = !1, this.config.resumePlayWaterLevel = Math.min(this.config.minBufferLength, this.config.resumePlayWaterLevel), this.checkResumePlayTimer = null, this._MSEError = !1, this.loadstart = -1, this._loadStartEventTime = -1, this._waitAdjustTimeCnt = 0, this._waitInBufferTimer = null, this.codecType = this.playerConfig.codecType ? this.playerConfig.codecType.toLowerCase() : Wt.H264, this.playerConfig.vtype && (this._vtype = this.playerConfig.vtype.toUpperCase()), this.isActive = !0, this.firstFrameTime = Si(), this.debugInfo = {}, this.states = [], this.removeVideoList = [], this._lastCheckTime = preloader_B9mJP_HW_U(), this._lastCheckLagTime = preloader_B9mJP_HW_U(), this._changeDefState = null, this._defInited = !1, this._removeBuffeEndTime = 0, this._isChangeDefinition = !1, this._lastTimeupdateTime2 = 0, this.waitLevelStartTime = -1, this.preLoadData = null, this.forPreloadTimeCache = null, this._usePaused = !1, this.endofstream = !1, this.bufferEndTime = -1, this.hitpreload = !1, this.isH265DegradeH264 = !1, this.loadstartTimer = null, this.loadeddataTimer = null, this.canplayTimer = null, this.adaptRangeRes = [], this._isReceiveEndedEvent = !1, this._checkEndedTimer = null, this._definitionChangePointInfo = null, dist_index_esm_ge && (this.player.preloader = dist_index_esm_ge), this._lastTimeupdateTime2 = 0, this.waitLevelStartTime = -1, this.timerStepList = [], ni(), this._isH265SoftDecoder = !1, this._beforeLoadStartCostTime = 0, this._requestTimer = null;
  }
  static get pluginName() {
    return "Mp4EncryptPlayer";
  }
  static get defaultConfig() {
    return yi();
  }
  /**
   * @description 挂载预加载模块
   * @param {any} preloader
   */
  static registerPreloader(e) {
    dist_index_esm_ge = e;
  }
  static set ENCRYPT_SECRET(e) {
    dist_index_esm_F = e;
  }
  /**
   * @type { number } 预测网速
   */
  static get speed() {
    return dist_index_esm_z;
  }
  /**
   * @type { number } 实时网速
   */
  static get realTimeSpeed() {
    return dist_index_esm_z;
  }
  static get version() {
    return (/* inlined export .v */"0.2.18");
  }
  setConfig(e) {
    this.config = Object.assign(this.config, e);
  }
  initLog(e) {
    const { logCacheLevel: t, logMaxSize: i } = this.config.logCacheConfig;
    this.logger = new Logger(ttplayer_encrypt_mp4_dist_index_esm_G.pluginName + e, { logCacheLevel: t, logMaxSize: i }), preloader_B9mJP_HW_ae && Logger.enable();
  }
  playerlogger(e) {
    e ? Logger.enable() : Logger.disable();
  }
  afterCreate() {
    const { playerConfig: e, config: t, player: i } = this;
    t.width = e.width || 0, t.height = e.height || 0, e.vid = e.vid || t.vid, MSE.isSupported('video/mp4; codecs="avc1.64001f, mp4a.40.5"') && !preloader_B9mJP_HW_e() && (t.supportHevc === void 0 && ttplayer_encrypt_mp4_dist_index_esm_W != null && ttplayer_encrypt_mp4_dist_index_esm_W.isHevcSupported && ttplayer_encrypt_mp4_dist_index_esm_W.isHevcSupported() && this.player.video instanceof HTMLVideoElement && (t.supportHevc = !0), t.supportVvcc = mi(), this.softDecode ? i.vtype = "MP4_MSE_SOFT" : i.vtype = "MP4_MSE", (!gi() || this.softDecode) && (t.useEME = !1), t.useEME = t.useEME !== !1, this.checkConfig(), t.onlyInit && (e.autoplay = !1, e.videoInit = !1, this._hasStartProgress = !1, this._hasStartProgressBack = !1), e.useWaterLevel && (!e.userGestureEventMiddleware && (e.userGestureEventMiddleware = Yt), !e.videoEventMiddleware && i.setEventsMiddleware(Xt)), this._proxyPlayer(), i.useHooks("play", this._playHook), i.useHooks("pause", this._pauseHook), i.useHooks("retry", this._retryHook), Qt(i, Bt.BUFFERED_RESET, this._onBufferedReset), this._bindNetworkStateChange(), this.on(index_esm_di, this._onVideoTimeUpdate), this.on(index_esm_Xe, () => {
      var a;
      this.changeState("LOADED_DATA"), this.deleteVideo(), this.mp4 && this.mp4.updateLoadedDataDone(), this._firstFrameTime(), this._onTimeUpdate(), this.firstFrameTime.loaded_data = this._loadStartEventTime > 0 ? preloader_B9mJP_HW_U() - this._loadStartEventTime : -1, (a = this.config) != null && a.enableFPSStuckHandle && this.on(index_esm_nt, this.fpsStuckHandle);
    }), this.on(index_esm_Qe, () => {
      this.changeState("LOAD_START"), this._loadStartEventTime = preloader_B9mJP_HW_U(), this._beforeLoadStartCostTime = (/* @__PURE__ */ new Date()).getTime() - this._tm, this.codecType === Wt.H265 && !this.config.supportHevc && (this._isMseInit = !0, this._onTimeUpdate());
    }), this.on(index_esm_ui, () => {
      this.log(LogCacheLevel.LOG, "mp4plugin receive player video ended event"), this._onEnded();
    }), this.on(index_esm_fi, () => {
      this._usePaused = !0;
    }), this.on(index_esm_ci, () => {
      this._usePaused = !1;
    }), this.on("xglog", (a) => {
      if (a.eventType === "firstFrame") {
        const o = this.preLoadData && this.preLoadData.definition ? this.preLoadData.definition : -1, { player: h, firstFrameTime: c } = this;
        preloader_B9mJP_HW_ae && console.log(
          `[xgplayer-encrypt-mp4]>>>>firstFrame ${this.playerConfig.vid}, ${a.fvt}, codecType: ${this.codecType}`,
          `hitPreload: ${this.hitpreload}, video: ${this._useVideoLoad}, preloadBitrate: ${o}`,
          ` metaLoad: ${c.metaload}, mseOpen: ${c.mseopen}`,
          `curDefinition: ${h.curDefinition.definition},appendInit: ${c.metaready_initsegend}`
        );
      }
    }), i.mp4MseFlag = !0);
  }
  _startBufferCheck() {
    const { player: e } = this;
    if (!e.video)
      return;
    const t = [];
    if (e.video.buffered) {
      for (let i = 0, r = e.video.buffered.length; i < r; i++)
        t.push([e.video.buffered.start(i), e.video.buffered.end(i)]);
      t.toString() !== this.lastBuffer && (this.lastBuffer = t.toString(), this._onBufferReachThreshold());
    }
  }
  _onBufferReachThreshold() {
    const { player: e, config: t } = this;
    if (e.video) {
      const i = e.video.buffered, { currentTime: r } = e.video;
      let a = 0, o = 0;
      for (let h = 0; h < i.length && (a = i.start(h), o = i.end(h), !(a <= r && r <= o)); h++)
        ;
      o - r >= t.bufferThreshold && !this._hasTriggerBufferThreshold && (this._hasTriggerBufferThreshold = !0, e.emit("BUFFER_THRESHOLD", o - r));
    }
  }
  _startUrlExpiredCheck() {
    const { definition: e } = this.playerConfig;
    e && e.list && e.list.length > 0 && (this.urlExpireTimestamp = e.list[0].url_expire || 0, this._handleUrlExpire());
  }
  async cancelLoading() {
    this.mp4 && (this._canceLoading = !0, this.log(LogCacheLevel.LOG, "player cancelLoading", this.playerConfig.vid), this._stopProgress(), this.cancelPreloadTask(), await this.mp4.cancelLoading());
  }
  checkConfig() {
    const { playerConfig: e, config: t } = this;
    let i = e.defaultDefinition, r = e.defaultBitrate;
    if (!i) {
      const { definition: a } = this.playerConfig;
      i = a && a.defaultDefinition ? a.defaultDefinition : t.definition;
    }
    !r && t.bitrate && (r = t.bitrate), e.defaultDefinition = i, e.defaultBitrate = r;
  }
  _addMetaDataEvent(e) {
    const { player: t } = this;
    this.__mHandler = e, Qt(t, "loadedmetadata", this.__mHandler);
  }
  _removeMetaDataEvent() {
    if (!this.__mHandler)
      return;
    const { player: e } = this;
    ei(e, "loadedmetadata", this.__mHandler), this.__mHandler = null;
  }
  beforePlayerInit() {
    const { player: e } = this, t = this;
    this._isInit || (index_esm_rt.defineGetterOrSetter(e, {
      __url: {
        get: () => t.mse ? t.mse.url : e.config.url,
        configurable: !0
      },
      // KB/s
      downloadSpeed: {
        get: () => dist_index_esm_z / 8,
        configurable: !0
      },
      playerVersion: {
        get: () => (/* inlined export .v */"0.2.18"),
        configurable: !0
      },
      menuCodeType: {
        get: () => t.mp4 && t.mp4.meta ? t.mp4.meta.videoCodec : t.codecType === Wt.H264 ? "avc" : "hevc",
        configurable: !0
      },
      playerType: {
        get: () => "MP4",
        configurable: !0
      },
      supportMenus: {
        get: () => ({
          speed: e == null ? void 0 : e.mp4MseFlag,
          cdn: e == null ? void 0 : e.mp4MseFlag,
          resolution: e == null ? void 0 : e.mp4MseFlag
        }),
        configurable: !0
      },
      /**
       * @deprecated 该属性功能不再用于preload预加载了，准备废弃
       */
      preloadActive: {
        get: () => this.isActive,
        set: (i) => {
          this.isActive = i, this.isActive && this._startProgress();
        },
        configurable: !0
      },
      performance: {
        get: () => this.firstFrameTime,
        configurable: !0
      },
      domain: {
        get: () => t.domain,
        configurable: !0
      },
      loadURL: {
        get: () => t.loadURL,
        configurable: !0
      },
      abrInstance: {
        get: () => t.abrInstance,
        configurable: !0
      },
      pcdnReq: {
        get: () => {
        },
        configurable: !0
      },
      retryInfo: {
        get: () => preloader_B9mJP_HW_Me,
        configurable: !0
      },
      softDecoder: {
        get: () => this._isH265SoftDecoder,
        configurable: !0
      },
      logCache: {
        get: () => {
          if (t.logger)
            return t.log(LogCacheLevel.LOG, `,version:${(/* inlined export .v */"0.2.18")},timerStepList,`, JSON.stringify(this.timerStepList)), t.logger.getLogCache();
        },
        configurable: !0
      },
      pcdnVVStat: {
        get: () => {
          var a;
          const { mp4: i, pcdn: r } = t;
          return i ? {
            ...i.pcdnVVStat,
            trace_id: (a = i.pcdnTraceInfo) == null ? void 0 : a.trace_id,
            cancelCnt: (i == null ? void 0 : i.pSCCancelCnt) || 0,
            is_try_open: r ? 1 : 0
          } : null;
        },
        configurable: !0
      },
      beforeLoadStartCostTime: {
        get: () => this.useVideoLoad ? 0 : this._beforeLoadStartCostTime,
        configurable: !0
      },
      bandwidth: {
        get: () => {
          const { mp4: i, playerConfig: r } = t, a = r == null ? void 0 : r.vid;
          return ri(i, a);
        },
        configurable: !0
      },
      ext: {
        get: () => t ? ai(this) : {},
        configurable: !0
      },
      currentDefitionFromPlayer: {
        get: () => t.abrInstance && t.abrInstance.isCurrentInAbr ? e._currentDefitionFromPlayer : e.curDefinition,
        configurable: !0
      }
    }), this._isInit = !0);
  }
  destroy() {
    var t, i;
    const { player: e } = this;
    e.preloader && e.preloader.cancel(this.playerId), e.removeHooks("play", this._playHook), e.removeHooks("pause", this._pauseHook), e.removeHooks("retry", this._retryHook), (t = this._requestTimer) == null || t.destroy(), this._requestTimer = null, this._reset(), this.checkReUseMSE(!1), this._secretkey && dist_index_esm_F.destroySecretKey(this._secretkey, this._errorHandler), this.player.playNext = index_esm_at, this.player._startInit = dist_index_esm_ie, this.player.changeDefinition = dist_index_esm_me, this.player.switchURL = dist_index_esm_pe, this._unbindNetworkStateChange(), this._unbindEvents(), ei(e, Bt.BUFFERED_RESET, this._onBufferedReset), this._bufferCheckTimer && clearInterval(this._bufferCheckTimer), this._removeBufferTimer && (clearTimeout(this._removeBufferTimer), this._removeBufferTimer = null), (i = this.logger) != null && i.reset && this.logger.reset(), this._removeMetaDataEvent(), this.timerStepList = [];
  }
  /**
   * 代理播放器的相关API
   * platNext、_startInit
   */
  _proxyPlayer() {
    typeof this.player.playNext == "function" && (index_esm_at = this.player.playNext), this.player.playNext = (...e) => {
      this.playNext(...e);
    }, dist_index_esm_ie = this.player._startInit, dist_index_esm_pe = this.player.switchURL, dist_index_esm_me = this.player.changeDefinition, this.player._startInit = this.playerStartInit.bind(this), this.player.switchURL = this.switchURL.bind(this), this.player.changeDefinition = this.changeDefinition.bind(this);
  }
  /**
   * 获取初始码率
   */
  getInitBitrate() {
    const { player: e, config: t, playerConfig: i } = this;
    let r = null;
    const { definitionList: a } = e;
    if (a && a.length > 0) {
      const { preloader: o } = e;
      o && a.forEach((c) => {
        const u = o.generateUniqueKey({
          vid: i.vid,
          definition: c.definition || -1,
          vtype: i.vtype,
          codecType: i.codecType
        });
        c.cacheKey = u, u && !r && o && o.hasItemSameVid(u) && (r = c, r.type = "preload");
      });
      const { userSelectDefinition: h } = i;
      r && h && t.focusUserDefinition && i.userSelectDefinition !== r.definition && (r = null), !r && this.bitRateAdapter && (this.bitRateAdapter.speed = preloader_B9mJP_HW_me.speed, r = this.getDefinitonFromAdapter(a, h), r && (r.type = "bitRateAdapter"));
    }
    if (!r || !r.url) {
      const { url: o, definition: h, defaultDefinition: c } = i, u = (h == null ? void 0 : h.defaultDefinition) || c;
      if (preloader_B9mJP_HW_A(o) === "Array" && o.length > 0 || preloader_B9mJP_HW_A(o) === "String" && o) {
        const m = this._getDefinitionItem(u), _ = i.defaultBitrate || i.bitrate || (m == null ? void 0 : m.bitrate);
        r = {
          url: o,
          definition: (m == null ? void 0 : m.definition) || u || -1,
          duration: (m == null ? void 0 : m.duration) || i.duration || this.config.duration || 0,
          bitrate: _,
          uri: i.uri || (m == null ? void 0 : m.uri),
          file_id: m == null ? void 0 : m.file_id,
          size: (m == null ? void 0 : m.size) || i.size,
          type: "default"
        };
      } else
        r = a[a.length - 1];
    }
    return r && (i.url = r.url, r.networkSpeed = preloader_B9mJP_HW_me.speed), e.curDefinition = r, r;
  }
  _setPlayerSrc(e) {
    const { player: t } = this;
    this._removeVideoSource(), preloader_B9mJP_HW_A(e) === "Array" ? (t.video.removeAttribute("src"), !t._detachSourceEvents && e.forEach((i) => {
      t.video.appendChild(
        Jt("source", "", {
          src: `${i.src}`,
          type: `${i.type || ""}`
        })
      );
    }), t._attachSourceEvents(t.video, e), t.play()) : (t.video.src = e, t.play()), t.mp4MseFlag = !1, t.emit("playertypechange");
  }
  _removeVideoSource(e) {
    const { player: t } = this;
    e = e || t.video;
    const { children: i } = e;
    if (i.length > 0)
      for (t._detachSourceEvents(e); i.length > 0; )
        e.removeChild(i[0]);
  }
  _getDefinitionItem(e) {
    const { definition: t } = this.playerConfig;
    if (!t || !t.list)
      return null;
    for (let i = 0; i < t.list.length; i++) {
      const r = t.list[i];
      if (r.definition === e)
        return r;
    }
    return null;
  }
  async _initAbrService() {
  }
  _initSecret() {
    dist_index_esm_F && (this._secretkey ? this._secretkey.updateConfig(this.config) : this._secretkey = dist_index_esm_F.createSecretKey(this.config, this._errorHandler));
  }
  _initMp4Kernel() {
    const { playerConfig: e, config: t } = this, i = new preloader_B9mJP_HW_H();
    try {
      const r = this.player.curDefinition;
      this.log(LogCacheLevel.LOG, `[_initMp4Kernel] ${e.vid} curDefinition`, r == null ? void 0 : r.definition);
      const a = this._handlerUrl(e.url);
      if (!a)
        return this.log(LogCacheLevel.LOG, "emptyUrl"), i.reject(new Error("emptyUrl")), i;
      if (t._mainURL = a.main, t._backupURL = a.backup, t.forceVideoPlay && (this.codecType === Wt.H264 || t.supportHevc))
        return this.useVideoLoad = !0, this.log(LogCacheLevel.LOG, "forceVideoPlay"), i.reject(new Error("forceVideoPlay")), i;
      const o = [];
      this._secretkey && o.push(this._secretkey.getLicenseSecret()), o.push(this._checkPreloader()), Promise.all(o).then((h) => {
        if (this.isDestroy) {
          i.reject(new Error("destroy"));
          return;
        }
        let c = null;
        if (h && h.length > 0 && (h.length > 1 && (!t.keyValue && (t.secretKey = h[0].secretKey), t.decryptKey = h[0].decryptKey), c = h[h.length - 1].data, this.firstFrameTime && (this.firstFrameTime.hitpreload = c ? 1 : 0)), !c && t.needPreloadCheck && (this.codecType !== Wt.H265 || t.supportHevc))
          this.useVideoLoad = !0, this.log(LogCacheLevel.LOG, "no_preload"), i.reject(new Error("no_preload"));
        else if (this._vtype && this._vtype === "MP3")
          this.useVideoLoad = !0, this.log(LogCacheLevel.LOG, "vtype_not_MP4"), i.reject(new Error("vtype_not_MP4"));
        else {
          const u = t._mainURL;
          this.player.rawSrc = u, this._initMp4(u, c, { fileSize: r ? r.size : 0 }), this.updateLoadInfo(c == null ? void 0 : c.cacheKey), this.checkPCDN(), this.initAdaptRange(), this._initAbrService();
        }
      }).catch((h) => {
        this.log(LogCacheLevel.ERROR, "getLicense or checkPreloader reject", h == null ? void 0 : h.message);
        const c = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: preloader_B9mJP_HW_De.DRM,
          errorCode: preloader_B9mJP_HW_V.drm,
          errorMessage: (h == null ? void 0 : h.message) || "getLicense or checkPreloader reject",
          vid: e.vid
        });
        this.emit("GET_LICENSE_ERROR", c), this.changeState("LICENSE_ERROR", { d: r ? r.definition : 0 }), i.reject(c);
      });
    } catch (r) {
      i.reject(r);
    }
    return i;
  }
  updateLoadInfo(e) {
    !e || !this.mp4 || (this.mp4.loadInfo = $t.get(e), $t["delete"](e));
  }
  initAdaptRange() {
    const { config: e, player: t, playerConfig: i } = this, { bitrate: r, duration: a } = t.curDefinition;
    if (e != null && e.adaptRange) {
      let o = null;
      (e == null ? void 0 : e.loadRangeType) === preloader_B9mJP_HW_xe.SIZE ? o = Xe : o = qe, this.adaptRange = new o(t, r, a || i.duration, e.adaptRange);
    }
  }
  checkPCDN() {
    const { config: e, player: t, playerConfig: i } = this;
    t.curDefinition;
    {
      this.pcdn = null;
      return;
    }
  }
  isOpenPCDN(e) {
  }
  /**
   * @description pcdn请求成功回调
   * @param {*} pcdnRet
   * @param {*} methodName
   * @returns 
   */
  _pcdnReqSuccess(e, t) {
    const { playerConfig: i, player: r, mp4: a } = this;
    if (!a || !e)
      return;
    const o = Ri.getPCDNReqId(r.curDefinition, i.vid);
    if (e.req_id && o !== e.req_id) {
      this.log(LogCacheLevel.LOG, `,${t} is not match curDefinition reqId', reqId, ', pcdnRet.req_id`, e.req_id);
      return;
    }
    const h = e.nodes || [];
    this.log(LogCacheLevel.LOG, `${i.vid} get peer end,pcdn node update,`, h.length), a.updateNode(h), a.pcdnTraceInfo = { uri: e.vid, fid: e.fid, trace_id: e.trace_id }, a.pcdnVVStat && (a.pcdnVVStat.try_req_node += 1, a.pcdnVVStat.req_node_succ += 1, a.pcdnVVStat.has_ret_node += h.length > 0 ? 1 : 0);
  }
  /**
   * @description pcdn请求傻失败回调
   * @param {*} e
   */
  _pcdnReqFail(e, t) {
    const { mp4: i } = this;
    i != null && i.pcdnVVStat && (i.pcdnVVStat.try_req_node += 1), this.checkURLExpired(e, t);
  }
  initTimer() {
    if (!this._requestTimer) {
      const { timerInWorker: e, tickInSeconds: t } = this.config;
      this._requestTimer = new Ei({ frequency: t, timerInWorker: e }), this._requestTimer.on(Kt, this.timerHandle);
    }
  }
  /**
   *
   * @param { string ||  Array<{ src: string,  [propName: string]: any; // 扩展定义}> } url
   * @returns
   */
  playerStartInit(e) {
    var _;
    if (this.log(LogCacheLevel.LOG, "playerStartInit", this.player.hasStart, this.playerId, e), this.isDestroy)
      return;
    const { playerConfig: t, player: i } = this;
    if (this._usePaused = !1, this.isActive && (i == null ? void 0 : i.currentTime) !== 0 && !this.config.frameFreeze && (this.log(
      LogCacheLevel.LOG,
      "[playerStartInit] reset current  = 0 ,buffer,",
      JSON.stringify((_ = i == null ? void 0 : i.buffered2) == null ? void 0 : _.bufferedList)
    ), this.player.currentTime = 0), this._isH265SoftDecoder = this.softDecode, this.config.reUseMSE && this.mse && preloader_B9mJP_HW_A(e) === "String" && /^blob/.test(e) && e !== this.mse.url && (e = t.url, this.destroyMSE()), !e || e === "__auto__" || e === "anytext") {
      const { definition: f } = t, g = Zt(f);
      g && (t.url = g.url, f.defaultDefinition = g.definition, i.curDefinition = g);
    }
    const r = this._defInited ? null : this.getInitBitrate();
    if (t.nullUrlStart && !r && !t.url)
      return;
    this.initTimer(), si(this.config) ? this._initSecret() : this._secretkey = null, this._defInited = !0, this.log(
      LogCacheLevel.LOG,
      `[playerStartInit] ${t.vid} curDefinition`,
      r || this.player.curDefinition
    );
    const { config: o } = this, { preloader: h } = this.player;
    h && h.addPlayingVid(t.vid);
    const c = !this.softDecode;
    if (o.needPreloadCheck && c && !this._secretkey) {
      let f = !1, g;
      const { curDefinition: y } = this.player;
      if (h && y && (g = y.cacheKey ? y.cacheKey : h.generateUniqueKey({
        vid: t.vid,
        definition: y.definition || -1,
        vtype: t.vtype,
        codecType: t.codecType
      }), f = h.hasItemSameVid(g)), !f) {
        this.useVideoLoad = !0, this.player.vtype = "MP4_0", this.log(LogCacheLevel.LOG, `[playerStartInit] ${t.vid} no_preload`, !!h, g);
        const T = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: "runtime",
          errorTypeCode: preloader_B9mJP_HW_De.runtime,
          errorCode: preloader_B9mJP_HW_V.other,
          vid: this.playerConfig.vid,
          errorMessage: "no preload"
        });
        this.player.emit("playCatch", this.player.vtype, T);
      }
    }
    if (this.useVideoLoad) {
      if (e = this.playerConfig.url, o.closeDowngrade)
        return;
      this._sTime = preloader_B9mJP_HW_U(), dist_index_esm_ie.call(this.player, e), this._startProgress();
      return;
    }
    if (this.isDestroy)
      return;
    if (this.player.mp4MseFlag = !0, this.bufferEndTime = -1, this._tm = (/* @__PURE__ */ new Date()).getTime(), this._initPromise && this._initPromise.state === "pending") {
      const f = this._handlerUrl(t.url);
      if (f && f.main === o._mainURL)
        return;
    }
    this._reset();
    const { vid: u } = this.playerConfig;
    this.changeState("PLAYER_START_INIT");
    const m = this._initMp4Kernel();
    this._initPromise = m, this._addPendingPromise(this._initPromise), m.then(() => {
      this.isDestroy || (this.mse && (e = this.mse.url), this.changeState("PLAY_INIT_OK"), this._bindEvents(), this._startProgress());
    }).catch((f) => {
      let g = !1;
      if (this._initPromise && (g = this._initPromise.id !== m.id || this._initPromise.isBreak), this.isDestroy || g || f === dist_index_esm_de)
        return;
      if (this.log(
        LogCacheLevel.LOG,
        `_initMp4Kernel.catch: ${u} isDestroy:${this.isDestroy},
          errorCode:${(f == null ? void 0 : f.errorCode) || preloader_B9mJP_HW_V.other},errMsg:${(f == null ? void 0 : f.errorMessage) || (f == null ? void 0 : f.message)}`
      ), (f == null ? void 0 : f.errorCode) === preloader_B9mJP_HW_V["403"] && this._emitExpireEvent(f) && o.urlExpireDisableErrorEvent) {
        this._initPromise = null, this.log(
          LogCacheLevel.LOG,
          "initMp4Kernel urlExpireDisableErrorEvent",
          o.urlExpireDisableErrorEvent,
          ",errorCode,",
          f.errorCode
        ), this._stopProgress(), this.emit(dist_index_esm_H);
        return;
      }
      let y = f;
      y.errorCode || (y = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
        errorType: preloader_B9mJP_HW_De.RUNTIME,
        // 'runtime',
        // errorTypeCode: e?.errorTypeCode || ERROR_TYPES.runtime,
        errorCode: (f == null ? void 0 : f.errorCode) || preloader_B9mJP_HW_V.other,
        vid: this.playerConfig.vid,
        errorMessage: (f == null ? void 0 : f.errorMessage) || (f == null ? void 0 : f.message),
        mediaError: {
          code: (f == null ? void 0 : f.httpCode) || preloader_B9mJP_HW_V.other,
          message: (f == null ? void 0 : f.errorMessage) || (f == null ? void 0 : f.message),
          errorType: f == null ? void 0 : f.errorType
        }
      }), y.url = e), this.changeState("PLAY_INIT_CATCH", { c: y.errorCode, m: (f == null ? void 0 : f.errorMessage) || (f == null ? void 0 : f.message), t: f == null ? void 0 : f.errorType }), this.useVideoLoad = !0, this.player.vtype = "MP4_1", this.player.emit("playCatch", this.player.vtype, y);
      const T = this.checkIsDegraded(y);
      if (this.log(
        LogCacheLevel.WARN,
        "PLAY_INIT_CATCH final error !!!!, ",
        u,
        y == null ? void 0 : y.errorCode,
        y == null ? void 0 : y.errorMessage,
        ",degrade:",
        T
      ), this.emit(dist_index_esm_H), !T) {
        this.player.pause(), this._reset(), this.emit("error", y), this._initPromise = null;
        return;
      }
    }).finally(() => {
      var T;
      if (!this._initPromise)
        return;
      const { isBreak: f, id: g } = this._initPromise;
      if (g !== m.id)
        return;
      this._removePendingPromise(this._initPromise), this._initPromise = null, this._usePaused && (this.playerConfig.autoplay = !1), this.softDecode && preloader_B9mJP_HW_A(e) === "Array" && (e = e[0].src), preloader_B9mJP_HW_A(e) === "String" && !/^blob/.test(e) && !this.config.frameFreeze && this.destroyMSE();
      const y = ((T = this.player) == null ? void 0 : T.currentSrc) === e;
      this.changeState("PLAY_INIT_FINALLY", { isDestroy: this.isDestroy, isBreak: f, reUseSrc: y }), !this.isDestroy && !f && dist_index_esm_ie.call(this.player, e), this.reUseMSEEmitEvents(y), this._abrService && this._abrService.isCurrentInAbr() && (this._abrService.enable(), this._abrService.execute());
    });
  }
  /**
   * 销毁MSE对象 // 在重用MSE的时候，如果降级到video原生播放，单实例复用时，需要重新绑定url.所以降级到video原生的需要删除mse对象
   */
  async destroyMSE() {
    var e;
    await ((e = this.mse) == null ? void 0 : e.unbindMedia()), this.mse && this.log(LogCacheLevel.LOG, "destroyMSE ", this.playerConfig.vid), this.mse = null;
  }
  reUseMSEEmitEvents(e) {
    var t;
    e && /^blob/.test((t = this.player) == null ? void 0 : t.currentSrc) && (clearTimeout(this.loadstartTimer), clearTimeout(this.loadeddataTimer), clearTimeout(this.canplayTimer), this.loadstartTimer = setTimeout(() => {
      clearTimeout(this.loadstartTimer), this.loadstartTimer = null, this.emit(index_esm_Qe), this.log(LogCacheLevel.LOG, "reUseMSE add emit loadstart event");
    }, 10), this.loadeddataTimer = setTimeout(() => {
      clearTimeout(this.loadeddataTimer), this.loadeddataTimer = null, this.emit(index_esm_Xe), this.log(LogCacheLevel.LOG, "reUseMSE add emit loadeddataevent");
    }, 50), this.canplayTimer = setTimeout(() => {
      clearTimeout(this.canplayTimer), this.canplayTimer = null, this.emit(pi), this.log(LogCacheLevel.LOG, "reUseMSE add emit canplayevent");
    }, 90));
  }
  /**
   * 播放下一个
   * @param { any } newConfig 播放器
   */
  playNext(e) {
    const { player: t } = this;
    this._defInited = !1, this._hasTriggerBufferThreshold = !1, t.resetState(), t._currentTime = 0, t._duration = 0, t.isPlaying = !1, this.preloader && this.preloader.clearTask(), this._useVideoLoad = !1, this._MSEError = !1;
    const i = this.softDecode;
    t.pause(), this._reset(), e.vtype && (this._vtype = e.vtype.toUpperCase()), t.setConfig(e), this.config.frameFreeze || this.checkReUseMSE(this.config.reUseMSE, !0), this.softDecode ? t.vtype = "MP4_MSE_SOFT" : t.vtype = "MP4_MSE";
    const { codecType: r, mediaType: a } = this.playerConfig;
    if (this.codecType = r ? r.toLowerCase() : Wt.H264, i !== this.softDecode && this.h265_h264_switch(a || "video"), this.checkConfig(), this.log(LogCacheLevel.LOG, "[Index] playNext", e.vtype, e.vid), t.start(), this.config.reUseMSE && !this.isH265DegradeH264) {
      const o = () => {
        this.log(LogCacheLevel.LOG, "[Index] playNext metadata update currentTime = 0"), t.currentTime !== 0 && (t.currentTime = 0), this._removeMetaDataEvent();
      };
      this._addMetaDataEvent(o);
    }
    this.emit("playnext");
  }
  h265_h264_switch(e) {
    this.log(LogCacheLevel.LOG, "[Index],h265_switch_h264", e);
    const { player: t } = this, { mediaConfig: i } = t, r = Jt(e, "", i, `xgplayer-${e}-img`);
    this.removeVideoList.push(t.video);
    const { muted: a, volume: o } = t.video;
    r.muted = a, r.volume = o, t.video = r, t.attachVideoEvents(t.video);
  }
  /**
   * 播放下一个
   * @param { any } newConfig 播放器
   */
  next(e) {
    this.playNext(e);
  }
  oldChangeDefinition(e, t) {
    const { config: i, player: r, playerConfig: a } = this;
    r.emit(index_esm_Ze, { from: t, to: e }), r.emit(index_esm_mi);
    const o = r.definitionList, h = o.filter((g) => g.definition === e.definition || g.definition === Number(e.definition)), c = o.filter(
      (g) => g.definition === t.definition || g.definition === Number(t.definition)
    );
    if (c.length > 0 && (c[0].selected = !1), h.length > 0)
      e = h[0], e.selected = !0;
    else
      return;
    r.curDefinition = e, this.log(LogCacheLevel.LOG, "[oldChangeDefinition],currentTime,", r.currentTime, ",from,", t, ",to,", e);
    const { currentTime: u, paused: m } = r;
    this._changeDefState || (this._changeDefState = { currentTime: u, paused: m }), i.definition = e.definition, ["keyValue", "kid", "secretKey", "drm", "getLicenseUrl", "drmKeyToken", "sessionId"].forEach((g) => {
      i[g] = e[g];
    }), a.url = e.url, a.userSelectDefinition = e.definition, a.defaultDefinition = e.definition, i.focusUserDefinition = !0, r.currentTime = 0, r.pause(), this._reset(), this.checkReUseMSE(), this._isMseInit = !1, this.eme = null;
    const f = this._handlerUrl(e.url);
    i._mainURL = f.main, i._backupURL = f.backup, this._changeDefineCanPlay && r.off("canplay", this._changeDefineCanPlay), this._changeDefineCanPlay = () => {
      this.changeDefineCanPlay(u, m, t, e), this._changeDefineCanPlay = null;
    }, r.once("canplay", this._changeDefineCanPlay), this.player.video.load(), this.playerStartInit(a.url);
  }
  /**
   * 上报清晰度切换时，下一个档位的信息和下一个档位开始时间，用于日志侧统计播放的带宽数据
   */
  _emitDefinitionChangeDetailEvent(e) {
    const { bitrate: t, definition: i, file_id: r, width: a, vwidth: o, height: h, vheight: c } = this._currDefinition;
    this.player.emit("definitionChangeDetail", {
      start: e,
      bitrate: t,
      definition: i,
      mediaType: "video",
      url: this.config._mainURL,
      fileid: r
    });
    const u = { width: a || o, height: h || c };
    this.player.emit("RESOLUTION_UPDATE", u);
  }
  _setCurrentDefinition(e) {
    const { config: t } = this.player;
    if (t.definition && t.definition.list) {
      const i = t.definition.list.filter((r) => r.bitrate === e);
      this._currDefinition = i && i[0];
    }
    this._currDefinition || (this._currDefinition = {
      bitrate: e
    }), e && (this._currDefinition.bitrate = e);
  }
  /**
   * 切换播放源，用于同一个视频的不同播放源切换
   * @param { string ||  Array<{ src: string,  [propName: string]: any; // 扩展定义}> } url
   */
  switchURL(e) {
    if (this.useVideoLoad) {
      dist_index_esm_pe.call(this.player, e);
      return;
    }
    const { player: t, playerConfig: i, config: r } = this;
    i.definition.list = [e], i.url = e.url, i.defaultBitrate = e.bitrate, i.defaultDefinition = e.definition, ["keyValue", "kid", "secretKey", "drm", "getLicenseUrl", "drmKeyToken", "sessionId"].forEach((h) => {
      r[h] = e[h];
    });
    const o = () => {
      t.currentTime = 0, this._removeMetaDataEvent();
    };
    this._addMetaDataEvent(o), this.playNext(r);
  }
  /**
   * 处理
   * @param { string ||  Array<{ src: string,  [propName: string]: any; // 扩展定义}> } url
   * @returns
   */
  _handlerUrl(e) {
    const { playerConfig: t } = this;
    if (!e)
      return null;
    let i;
    const r = [];
    if (preloader_B9mJP_HW_A(e) === "String")
      i = e, t.backupURL && r.push(t.backupURL);
    else if (preloader_B9mJP_HW_A(e) === "Array" && e.length > 0 && (i = e[0].src, e.length > 1))
      for (let h = 1; h < e.length; h++)
        r.push(preloader_B9mJP_HW_Z(e[h].src, { __vid: t.vid }));
    return !i && r.length === 0 ? !1 : {
      main: preloader_B9mJP_HW_Z(i, { __vid: t.vid }),
      backup: r
    };
  }
  _firstFrameTime() {
    const { firstFrameTime: e, player: t, config: i, loadstart: r } = this, a = {
      supportHevc: i.supportHevc,
      firstmux: this.mp4 ? this.mp4.firstFrameTime.firstmux : -1,
      stats: ti(t),
      loadstart: r
    };
    this.firstFrameTime = Li(e, this.codecType, a);
  }
  /**
   * mp4逻辑初始化之后的辅助事件绑定
   */
  _bindEvents() {
    this.log(LogCacheLevel.LOG, "bindEvents,", this._isEventInit);
    const { config: e, player: t } = this;
    this._isEventInit || (this.on("seeking", this._onSeeking), this.on("waiting", this._onWaiting), this.on("error", this._onVideoError), this.on("playing", this._onPlaying), this.on("pause", this._onPause), this.on("detectGap", () => {
      e.gapDegrade && e.useEME && (e.useEME = !1, this._replay());
    }), this.on(index_esm_Ke.CHANGE_FLYING_PLUGIN_CONFIG, this._onChangeConfig), t.setEventsMiddleware({
      error: (i, r) => {
        var h;
        const a = i == null ? void 0 : i.error, o = { errorCode: a == null ? void 0 : a.code, errorMessage: a == null ? void 0 : a.message, videoType: this.useVideoLoad };
        if (this.changeState("video_error.Middleware", o), this.codecType === Wt.H265 && (a == null ? void 0 : a.message.indexOf("video decoder initialization failed")) >= 0 && this.emit("DECODER_FAILED", { codecType: this.config.codecType, vid: this.playerConfig.vid }), this.log(
          LogCacheLevel.ERROR,
          "error middleware",
          JSON.stringify(o),
          ", isDegrade,",
          !this._MSEError && !this.useVideoLoad,
          t.currentTime
        ), !this._MSEError && !this.useVideoLoad) {
          t.vtype = "MP4_2", this._MSEError = !0, (h = this.mp4) == null || h.cancelLoading(), this._startDegradedPlayback(o, t.paused), this.emit(dist_index_esm_H);
          return;
        }
        this.emit(dist_index_esm_H), this.useVideoLoad && r(i.eventName, i == null ? void 0 : i.error);
      }
    })), this._isEventInit = !0;
  }
  getBufferDur() {
    var i;
    if (!((i = this.player) != null && i.buffered))
      return 0;
    const { buffered: e } = this.player;
    let t = 0;
    for (let r = 0, a = e.length; r < a; r++)
      t += e.end(r) - e.start(r);
    return t;
  }
  deleteVideo() {
    var e;
    if (((e = this.removeVideoList) == null ? void 0 : e.length) > 0) {
      for (let t = 0; t < this.removeVideoList.length; t++) {
        const i = this.removeVideoList[t], r = i.parentNode;
        r && r.removeChild(i), this.log(LogCacheLevel.WARN, "[_removeVideoSource]");
      }
      this.removeVideoList = [];
    }
  }
  /**
   * mp4逻辑初始化之后的辅助事件绑定
   */
  _unbindEvents() {
    var e;
    this.log(LogCacheLevel.LOG, "unbindEvents,", this._isEventInit), this.off("seeking", this._onSeeking), this.off("waiting", this._onWaiting), this.off("ended", this._onEnded), this.off("error", this._onError), this.off("playing", this._onPlaying), this.off("pause", this._onPause), this.off(index_esm_Ke.CHANGE_FLYING_PLUGIN_CONFIG, this._onChangeConfig), this._isEventInit = !1, (e = this.config) != null && e.enableFPSStuckHandle && this.off(index_esm_nt, this.fpsStuckHandle);
  }
  /**
   * 初始化阶段性能耗时记录
   *
   * @param { string } state
   */
  changeState(e, t = {}) {
    this._pTime || (this._pTime = preloader_B9mJP_HW_U());
    const i = preloader_B9mJP_HW_U() - this._pTime, r = preloader_B9mJP_HW_U() - this._sTime;
    this.log(LogCacheLevel.LOG, `>>>changeState[${e}]`, i, r, JSON.stringify(t)), this.states.push({
      state: e,
      t1: i,
      t2: r,
      data: t
    }), this._pTime = preloader_B9mJP_HW_U();
  }
  get softDecode() {
    var e, t;
    return ((t = (e = this.player) == null ? void 0 : e.config) == null ? void 0 : t.mediaType) === "xg-video";
  }
  _initH265MseProxy() {
    const { player: e } = this;
    e.video instanceof HTMLVideoElement && this.h265_h264_switch(this.playerConfig.mediaType);
    const t = e.video;
    this.softDecode && t.setPlayMode && t.setPlayMode("VOD"), this.mseProxy = t, this.softDecode && (e.forceDegradeToVideo = () => {
    }, Qt(e, "lowdecode", this._lowDecoder), Qt(e, "error", this._onError));
  }
  notSupportError(e) {
    return this.log(LogCacheLevel.LOG, e, preloader_B9mJP_HW_Ut), new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
      errorType: preloader_B9mJP_HW_De.MEDIA,
      errorCode: preloader_B9mJP_HW_V.mse,
      errorMessage: `${e} ${preloader_B9mJP_HW_Ut}`,
      vid: this.playerConfig.vid
    });
  }
  removeAndRejectInitPromise(e) {
    this._initPromise && (this._removePendingPromise(this._initPromise), this._initPromise.reject(e));
  }
  /**
   * 初始化对象并开始加载数据逻辑
   * @param { string } url
   * @param { any } preloadTimeCache
   * @returns
   */
  _initMp4(e, t = {}, i = {}) {
    var f, g, y, T, b, v, S;
    const { config: r, player: a, playerConfig: o } = this;
    this.mp4 && (this.mp4.destroy(), this.mp4 = null), this.changeState("MP4_NEW", {});
    let h = 0;
    (f = r == null ? void 0 : r.pcdnConfig) != null && f.openPCDN && (h = ((g = r == null ? void 0 : r.pcdnConfig) == null ? void 0 : g.switchPCDNMaxCnt) || 2), (y = r == null ? void 0 : r.pcdnConfig) != null && y.adaptPCDNConfig && (h = 0), this._setCurrentDefinition(a.curDefinition.bitrate);
    let c = preloader_B9mJP_HW_ct;
    (r == null ? void 0 : r.loadRangeType) === preloader_B9mJP_HW_xe.SIZE && index_esm_ot && (0);
    const u = (b = (T = a.curDefinition) == null ? void 0 : T.pktOffsetMap) == null ? void 0 : b.find(
      (p) => (p == null ? void 0 : p.time) === ((r == null ? void 0 : r.firstLoadTimePos) || (/* inlined export .K */5))
    ), m = u == null ? void 0 : u.offset, _ = ci(this.config, { url: e });
    this.mp4 = new c(
      e,
      a.curDefinition.bitrate,
      {
        segmentDuration: r.segmentMinDuration,
        enableWorker: r.enableWorker,
        codecType: this.codecType,
        chunkSize: r.chunkSize,
        firstLoadSize: m,
        duration: o.duration || 0,
        fileSize: i.fileSize || 0,
        playerId: this.playerId,
        vid: o.vid,
        useUrlRange: r.useUrlRange,
        retryCount: r.retryCount,
        retryDelay: r.retryDelay,
        timeout: r.timeout,
        onProcessMinLen: r.onProcessMinLen,
        supportHevc: r.supportHevc,
        afterLoadeddataCallBackLen: r.afterLoadeddataCallBackLen,
        firstLoadBuffer: r.firstLoadBuffer,
        logger: this.logger,
        switchPCDNMaxCnt: h,
        reqOptions: _,
        fixEditListOffset: r.fixEditListOffset
      },
      this.config._backupURL,
      this.firstFrameTime,
      ""
    ), this.mp4.once(preloader_B9mJP_HW_E.META_READY, this._onMp4MetaReady), this.mp4.on(preloader_B9mJP_HW_E.ERROR, this._onMp4Error), this.mp4.on(preloader_B9mJP_HW_E.UPDATEEME, this._updateDrmConfig), this.mp4.on(preloader_B9mJP_HW_E.INITMSE, this._updateMSE), this.mp4.on(preloader_B9mJP_HW_E.TASK_PROGRESS, this._onMp4Progress), this.mp4.on(preloader_B9mJP_HW_E.MOOV_REQ_PROGRESS, this._onMp4DataCallBack), this.mp4.on(preloader_B9mJP_HW_E.LOAD_ERROR, (p) => {
      this.player && this.player.emit("source_error", p);
    }), this.mp4.on(preloader_B9mJP_HW_E.LOAD_LEN_NOT_MATCH_ERROR, (p) => {
      var x, P;
      const { player: L, config: C } = this;
      this.emit(dist_index_esm_H), this.log(
        LogCacheLevel.LOG,
        "not match remove buffer start,buffer,",
        JSON.stringify((x = L == null ? void 0 : L.buffered2) == null ? void 0 : x.bufferedList),
        ", removeRange,",
        JSON.stringify(p)
      ), (P = this.mse) == null || P.remove(MSE.VIDEO, p[0] + 0.1, p[1] - 0.1).then(() => {
        var A;
        this.log(LogCacheLevel.LOG, "not match remove buffer end,", JSON.stringify((A = L == null ? void 0 : L.buffered2) == null ? void 0 : A.bufferedList));
        const { currentTime: B } = L;
        (C == null ? void 0 : C.loadRangeType) === preloader_B9mJP_HW_xe.SIZE && (L.currentTime = B, this.log(LogCacheLevel.LOG, "not match remove buffer end, fix currentTime", L.currentTime));
      }).catch(() => {
      });
    }), this.mp4.on(preloader_B9mJP_HW_E.REMOVE_PCDN_NODE, (p) => {
      this.pcdn && p && this.pcdn.removePCDNNode(p.vid, p.bitrate, p.url);
    }), this.mp4.on(preloader_B9mJP_HW_E.CHANGE_URL, (p) => {
      this.player && (this.player.rawSrc = p, this.player.emit("initialUrl", { url: p }), this.player.emit("changeHost", preloader_B9mJP_HW_X(p)));
    }), this.mp4.on(preloader_B9mJP_HW_E.UPDATE_LOAD_IDX, async (p) => {
      var L;
      await ((L = this.mp4) == null ? void 0 : L.cancelLoading()), this._curLoadSegmentIdx = p, this.log(LogCacheLevel.LOG, "[update curLoadSegmentIdx]", p);
    }), this.mp4.on(preloader_B9mJP_HW_E.CANCEL_LOADRD_LEN, (p) => {
      var B, A, N;
      if (!this.player)
        return;
      const { vid: L } = o, C = {
        vid: L,
        taskType: 1,
        changeCnt: (B = this.mp4) == null ? void 0 : B.getCurSwitchPCDNCnt(),
        traceId: (N = (A = this.mp4) == null ? void 0 : A.pcdnTraceInfo) == null ? void 0 : N.trace_id
      }, x = oi(p, this._currDefinition, C);
      this.player.emit("prf_data_size", x);
      const P = (p == null ? void 0 : p.load_type) || preloader_B9mJP_HW_S.CDN;
      this.mp4 && this.mp4.updateLoadInfo(P, p.len), qt && console.log("prf_data_size emit, vid,", L, ",loadType,", P, ", task_type, 1", ",len,", p.len);
    }), this.mp4.MP4Loader.on(preloader_B9mJP_HW_se, (p) => {
      var x, P, B, A, N, $, Ee, Se, Le, be;
      dist_index_esm_z = p.speed, di(this.debugInfo, p.speed);
      const L = ((x = p == null ? void 0 : p.priOptions) == null ? void 0 : x.type) || preloader_B9mJP_HW_S.CDN;
      this.emit(preloader_B9mJP_HW_se, { speed: p.speed, type: L, ...p });
      const C = ((P = this.playerConfig) == null ? void 0 : P.vid) || (p == null ? void 0 : p.vid);
      if ((p == null ? void 0 : p.len) > 0) {
        if (!this.player)
          return;
        const Re = ((B = p == null ? void 0 : p.priOptions) == null ? void 0 : B.type) || preloader_B9mJP_HW_S.CDN, De = ((A = this.adaptRangeRes) == null ? void 0 : A.length) > 0 ? this.adaptRangeRes.shift() : {}, ft = (N = this.mp4) == null ? void 0 : N.getCurSwitchPCDNCnt(), { bitrate: dt, definition: mt, file_id: pt } = this._currDefinition, Ce = {
          vid: C,
          task_type: 1,
          change_cnt: ft,
          bitrate: dt,
          definition: mt,
          fileid: pt
        }, gt = hi(De), Pe = li(Re, p), Oe = {
          ...Ce,
          ...gt,
          ...Pe
        }, { idx: Ie } = De;
        this.player.emit("prf_data_size", Oe), qt && console.log("prf_data_size emit,", Ie, JSON.stringify(Oe));
        const Me = p.index ? (Se = (Ee = ($ = this.mp4) == null ? void 0 : $.adaptTimeRange[p.index]) == null ? void 0 : Ee.timeRangeIdx) == null ? void 0 : Se[1] : null;
        if (Me && Me >= this.mp4.timeRange.length - 1)
          for (; ((Le = this.adaptRangeRes) == null ? void 0 : Le.length) > 0; ) {
            const _t = this.adaptRangeRes.shift(), yt = (be = this.mp4) == null ? void 0 : be.getCurSwitchPCDNCnt(), re = {
              ...Ce,
              ...Pe,
              ...hi(_t)
            };
            re.change_cnt = yt, this.player.emit("prf_data_size", re), qt && console.log("prf_data_size emit,", Ie, JSON.stringify(re));
          }
        this.mp4 && this.mp4.updateLoadInfo(Re, p.len);
      }
    }), (v = r == null ? void 0 : r.pcdnConfig) != null && v.adaptPCDNConfig && ((S = this.mp4) == null || S.setSwitchPCDNCallBack(() => {
      const { pcdn: p } = this;
      if (!p)
        return -1;
      const L = p.getPCDNChangeCnt() || -1;
      return this.log(LogCacheLevel.LOG, "[updateSwitchPCDNMaxCnt]", L), L;
    })), this.changeState("MP4_INIT", {}), this.emit("loadstart_mse"), t || (t = {}), this.mp4.init(t), this._emitDefinitionChangeDetailEvent(0);
  }
  /**
   * 检查是否有预加载数据
   */
  _checkPreloader() {
    const { playerConfig: e } = this, t = new preloader_B9mJP_HW_H(), i = { method: "checkPreloader", success: 0, type: "error", cacheKey: "" };
    this.changeState("CHECK_PRELOAD");
    const { curDefinition: r, preloader: a } = this.player;
    if (!a)
      return this.changeState("PRELOAD_ERROR", { t: 2 }), i.success = 0, i.error = new Error("no_preloader"), t.resolve(i), t;
    const o = r.cacheKey ? r.cacheKey : a.generateUniqueKey({
      vid: e.vid,
      definition: r.definition || -1,
      vtype: e.vtype,
      codecType: e.codecType
    });
    return i.cacheKey = o, o ? a.getPreLoadData(o).then((h) => {
      if (h) {
        const { bitrate: c, orgDefinition: u } = h;
        if (c && r.bitrate && c !== r.bitrate) {
          this.preLoadData = null, i.success = 0, i.error = new Error(`bitrate_not_match_cut_${r.bitrate}_cache_${c}`), this.changeState("PRELOAD_ERROR", { bitrate: c, ck: o }), t.resolve(i), this.log(
            LogCacheLevel.LOG,
            `>>>check Preloader bitrate_not_match cacheKey${o}
                curDefinition:${r.bitrate}  cache:${c}`
          );
          return;
        }
        r.orgDefinition = u, preloader_B9mJP_HW_ae && console.log(">>>>check Preloader result", o, h), this.preLoadData = h, this.emit("PRELOAD_INFO", this.preLoadData), this.emit(bi, h), i.success = 1, i.data = h, preloader_B9mJP_HW_tt.set(o, !0), this.changeState("PRELOAD_OK", { l: this.preLoadData.byteLength, ck: o }), h.mediaSegList && h.mediaSegList.length > 0 || h.buffer && h.buffer.byteLength > 0 ? this.hitpreload = !0 : this.hitpreload = !1, t.resolve(i);
      } else
        this.preLoadData = null, this.changeState("PRELOAD_ERROR", { t: 0 }), i.success = 0, i.error = new Error("none_preload"), t.resolve(i);
    }) : (this.changeState("PRELOAD_ERROR", { t: 2 }), i.success = 0, i.error = new Error("none_preload"), t.resolve(i)), t;
  }
  /**
   * 初始化EME
   * @param { any } mp4
   * @param { any } meta
   */
  _initEME(e, t) {
    var h, c;
    const i = si(this.config), { useEME: r } = this.config;
    if (i && r && !dist_index_esm_F.checkEMEValid()) {
      this.log(LogCacheLevel.ERROR, "checkEMEInValid"), this._errorHandler(
        new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: preloader_B9mJP_HW_De.MEDIA,
          // errorTypeCode: ERROR_TYPES.eme,
          errorCode: preloader_B9mJP_HW_V.eme_hijack,
          errorMessage: "checkEMEInValid",
          vid: this.playerConfig.vid
        })
      );
      return;
    }
    const { player: a, config: o } = this;
    this._updateDrmConfig(t), this.log(LogCacheLevel.LOG, "useEME: ", o.useEME), (h = this._secretkey) == null || h.setOptions('video/mp4; codecs="avc1.64001E"', 'audio/mp4; codecs="mp4a.40.2"'), (c = this._secretkey) == null || c.setupEME(a.video);
  }
  /**
   * 初始化MSE信息
   * @param {*} mp4
   * @param {*} meta
   * @param {*} promise
   * @param {*} preloadTimeCache
   */
  async _initMse(e, t = !1) {
    var c;
    const { useEME: i } = this.config;
    if (si(this.config) && i && !dist_index_esm_F.checkMSEValid()) {
      this.log(LogCacheLevel.ERROR, "checkMSEInValid "), this._errorHandler(
        new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
          errorType: preloader_B9mJP_HW_De.MEDIA,
          // errorTypeCode: ERROR_TYPES.mse,
          errorCode: preloader_B9mJP_HW_V.mse_hijack,
          errorMessage: "checkMSEInValid",
          vid: this.playerConfig.vid
        })
      );
      return;
    }
    if ((c = this.player) == null || c.emit("codecsupdate", e.videoCodec), this.config.frameFreeze) {
      if (this.log(LogCacheLevel.LOG, "release freezed frame"), this.mse) {
        const u = this.mse;
        this.mse = null, await u.unbindMedia();
      }
      this.player && this.player.src && (this.player.removeAttribute("src"), this.player.load());
    } else
      this.updateMSEDuration();
    const a = ii(this.mp4, e), o = { [MSE.VIDEO]: { mimeType: "video/mp4", codec: a } };
    let h;
    this.mse ? (this.log(LogCacheLevel.LOG, "MSE exit"), h = new preloader_B9mJP_HW_H(), h.resolve()) : (this.log(LogCacheLevel.LOG, "new MSE"), this.mse = new MSE(), h = this.mse.bindMedia(this.player.video)), h.then((u) => {
      var f;
      this.changeState("MSE_OPEN");
      const { firstFrameTime: m } = this;
      m.initmse_sbopen = u == null ? void 0 : u.costtime, this._loadStartEventTime > 0 && (m.mseopen = preloader_B9mJP_HW_U() - this._loadStartEventTime);
      const _ = Object.keys(o);
      try {
        for (let g = 0; g < _.length; g++) {
          const y = _[g];
          (f = this.mse) == null || f.createOrChangeSource(y, o[y].codec).then(() => {
            this.changeState("MSE_OPEN_DONE"), this._isMseInit = !0, this._onTimeUpdate();
          }).catch(async (T) => {
            var b;
            this.config.reUseMSE = !1, this.log(LogCacheLevel.WARN, "MSE createOrChangeSource catch err: ", T == null ? void 0 : T.message), await ((b = this.mse) == null ? void 0 : b.unbindMedia()), this.mse = null, this._isMseInit = !1, t ? this.MSEErrorHandle(T) : this._initMse(this.mp4.meta, !0);
          });
        }
      } catch (g) {
        this.MSEErrorHandle(g);
      }
    }).catch((u) => this.MSEErrorHandle(u)), this.changeState("MSE_INIT");
  }
  MSEErrorHandle(e) {
    const t = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
      errorType: preloader_B9mJP_HW_De.mse,
      // errorTypeCode: ERROR_TYPES.runtime,
      errorCode: preloader_B9mJP_HW_V.mse,
      vid: this.playerConfig.vid,
      errorMessage: e.message,
      mediaError: { code: preloader_B9mJP_HW_V.mse, message: e.message }
    });
    this.log(LogCacheLevel.ERROR, "initMse error: ", e == null ? void 0 : e.message), this._errorHandler(t);
  }
  _appendInitSeg(e) {
    !this.mse || this._MSEError || (this.changeState("MSE_INITSEG"), this.mse.append(MSE.VIDEO, e, {
      vid: this.playerConfig.vid,
      range: null,
      dataLen: e.byteLength,
      isinit: !0
    }).then((t) => {
      this.firstFrameTime.metaready_initsegend = t == null ? void 0 : t.costtime, this.changeState("MSE_INITSEG_OK", { costtime: t == null ? void 0 : t.costtime });
    }), this.config.useEME && this._secretkey && this._secretkey.encryptHandle());
  }
  /**
   * 校验当前meta信息是否合法且支持
   * @param { any } meta
   * @returns
   */
  _checkMetaInfo(e) {
    if (!e)
      return new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
        errorType: preloader_B9mJP_HW_De.DEMUX,
        errorCode: preloader_B9mJP_HW_V.metaError,
        errorMessage: "meta is null",
        vid: this.playerConfig.vid
      });
    const t = this.mp4.checkCodecH265(), i = this.mp4.checkCodecH266();
    return this.changeState("MP4_META_READY", { isH265: t, isH266: i }), t && (this.codecType !== Wt.H265 && (this.codecType = Wt.H265, this.log(LogCacheLevel.LOG, "codecType fix ", this.codecType)), !this.softDecode && !this.config.supportHevc) ? this.notSupportError(this.codecType) : i && (this.codecType !== Wt.H266 && (this.codecType = Wt.H266, this.log(LogCacheLevel.LOG, "codecType fix ", this.codecType)), !this.config.supportVvcc) ? this.notSupportError(this.codecType) : null;
  }
  _stopProgress() {
    this.log(LogCacheLevel.LOG, "stopProgress", this._hasStartProgress), this._hasStartProgress = !1, this._requestTimer && this._requestTimer.stop(), this._bufferBreakTimer && (clearTimeout(this._bufferBreakTimer), this._bufferBreakTimer = null, this._bufferBreakFlag = void 0), this._seekResumTimer && (clearTimeout(this._seekResumTimer), this._seekResumTimer = null);
  }
  checkReStartTimer() {
    const e = preloader_B9mJP_HW_U() - this._lastTimeupdateTime2;
    e > 2 * this.config.tickInSeconds * 1e3 && !this._offineLine && (this.log(LogCacheLevel.LOG, "checkReStartTimer reStart timer", e, preloader_B9mJP_HW_U()), this._stopProgress(), this._startProgress(), this._lastTimeupdateTime2 = preloader_B9mJP_HW_U());
  }
  /**
   * 绑定网络相关事件
   */
  _bindNetworkStateChange() {
    window.addEventListener("online", this._onOnlineHandler), window.addEventListener("offline", this._onOfflineHandler);
  }
  /**
   * 解除网络相关事件监控
   */
  _unbindNetworkStateChange() {
    window.removeEventListener("online", this._onOnlineHandler), window.removeEventListener("offline", this._onOfflineHandler);
  }
  _onSuperStart(e) {
    const { player: t } = this;
    preloader_B9mJP_HW_C(`_onSuperStart:${e}`, this.mse), t.video.src = e, this.once("canplay", () => {
      t.play(), this.on("waiting", this._onWaiting);
    });
  }
  _appendBuffer(e, t, i = {}, r) {
    const { mse: a, playerConfig: o, player: h } = this, { vid: c } = o;
    if (this.log(LogCacheLevel.LOG, "appendStart", c, i.fragIndex, JSON.stringify(i.range)), this._MSEError) {
      this.log(LogCacheLevel.ERROR, "_MSEError, not append return");
      return;
    }
    a.append(e, t, {
      vid: c,
      fragIndex: i.fragIndex,
      range: i.range,
      dataLen: t.byteLength,
      state: r
    }).then((u) => {
      var g, y, T, b, v, S, p;
      const m = h.getBufferedRange();
      this.log(
        LogCacheLevel.LOG,
        "appendEnd ",
        (g = u == null ? void 0 : u.context) == null ? void 0 : g.fragIndex,
        JSON.stringify((y = u == null ? void 0 : u.context) == null ? void 0 : y.range),
        (T = u == null ? void 0 : u.context) == null ? void 0 : T.dataLen,
        ", costTime,",
        u == null ? void 0 : u.costtime,
        ", opt,",
        u == null ? void 0 : u.name,
        ",buffer,",
        JSON.stringify(m),
        h.currentTime
      ), this.checkBufferArriveEndTime();
      const _ = this.firstFrameTime;
      if (_.loadst_loadeddata < 0) {
        _.apcnt++;
        const L = ((b = u == null ? void 0 : u.context) == null ? void 0 : b.dataLen) || 0, C = (u == null ? void 0 : u.costtime) || 0;
        _.aplen += L, _.data_ap += C;
        let x = !1;
        for (let P = this.states.length - 1; P >= 0; P--)
          if (this.states[P].state === "APPEND_DATA_OK") {
            this.states[P].data.cnt += 1, this.states[P].data.costime += C, this.states[P].data.dataLen += L, x = !0;
            break;
          }
        x || this.changeState("APPEND_DATA_OK", { costime: C, dataLen: L, cnt: 1 });
      }
      const f = (p = (S = (v = this.mp4) == null ? void 0 : v.adaptTimeRange[i.fragIndex]) == null ? void 0 : S.timeRangeIdx) == null ? void 0 : p[1];
      if (this.mse && r && f >= this.mp4.timeRange.length) {
        const { buffered: L } = this.player;
        L && (L == null ? void 0 : L.length) > 0 && (this.bufferEndTime = L.end(L.length - 1)), this._isEnded(), this.log(
          LogCacheLevel.LOG,
          "loaded ended !!!==>>>",
          JSON.stringify(i.range),
          ", fragIndex,",
          i.fragIndex,
          ", bufferEndTime,",
          this.bufferEndTime,
          ",meta_duration,",
          this.mp4.meta.duration
        );
      }
    }).catch((u) => {
      const { player: m, mse: _ } = this;
      if (this._MSEError || !m)
        return;
      const f = m.media || m.video;
      if (u && (_ != null && _.isFull())) {
        this.log(LogCacheLevel.WARN, "[MSE is full]");
        const g = m.getBufferedRange(m.buffered2);
        this._checkRemoveSourceBuffer(g, m.currentTime, !0);
      } else {
        const g = `${f != null && f.error ? [f.error.code, f.error.message].join("-") : "MEDIA_EMPTY"}`, T = `${`${(u == null ? void 0 : u.errorCode) || ""}-${(u == null ? void 0 : u.errorMessage) || (u == null ? void 0 : u.message) || "MSE_EMPTY"}`}|${g}`;
        this._MSEError = !0, this.changeState("_MSEError", { fragIndex: i == null ? void 0 : i.fragIndex, range: i == null ? void 0 : i.range }), this.log(LogCacheLevel.LOG, "MSE append error", i == null ? void 0 : i.fragIndex, i == null ? void 0 : i.range);
        const b = new ttplayer_encrypt_mp4_dist_index_esm_M(m, {
          errorType: preloader_B9mJP_HW_De.MEDIA,
          errorCode: preloader_B9mJP_HW_V.mseAppend,
          vid: c,
          errorMessage: T,
          mediaError: { code: preloader_B9mJP_HW_V.mseAppend, message: T }
        });
        this._errorHandler(b);
      }
    });
  }
  async _loadData() {
    if (!(!this.mp4 || !this._isMseInit)) {
      this.loadstart < 0 && (this.loadstart = preloader_B9mJP_HW_U());
      try {
        await this.mp4.load(this._curLoadSegmentIdx, this._loadDataSuccess);
      } catch (e) {
        this.log(LogCacheLevel.ERROR, "[Index] _loadData error", this.playerConfig.vid, e == null ? void 0 : e.message);
      }
    }
  }
  getDataBitRate(e) {
    const { mp4: t, playerConfig: i } = this, { definition: r } = i;
    if (!t || !r || r.list)
      return 0;
    const a = t.getDataBitRate(e), { list: o } = r;
    let h = 0;
    for (let c = 0; o && c < o.length; c++)
      if (o[c].bitrate === a) {
        h = o[c];
        break;
      }
    return h;
  }
  /**
   * 卡顿超时检查启用
   * 卡顿超过一定时间则至直接降级处理
   */
  _loadStuckCheck() {
    var i;
    const { config: e, player: t } = this;
    if (!e.disableBufferBreakCheck) {
      const r = t.isUserActive;
      if (t.currentTime - (this._lastCurrentTime || 0) > 0.1 || !r && t.paused || r && this.playFlag && t.paused)
        (this._bufferBreakFlag === 1 || this._bufferBreakFlag === 2) && (this.log(LogCacheLevel.LOG, "视频没有卡死,重置卡死标记,curtime,", t.currentTime), this._bufferBreakFlag = 0, clearTimeout(this._bufferBreakTimer), this._bufferBreakFlag = null);
      else if (!this._bufferBreakFlag) {
        this._bufferBreakFlag = 1;
        const a = JSON.stringify((i = t == null ? void 0 : t.buffered2) == null ? void 0 : i.bufferedList);
        this.log(LogCacheLevel.LOG, `卡死计时开始! ${e.waitingTimeOut}ms后确认卡死,`, t.currentTime, a), this._bufferBreakTimer = setTimeout(() => {
          if (!(this.isDestroy || e.disableInactiveWaitingCheck && (!r || t != null && t.paused))) {
            if (this._bufferBreakFlag === 1) {
              const o = t.currentTime, h = t.bufferedPoint;
              if (h.end > 0 && h.end - o >= 2) {
                this.retrySeekResum(o);
                return;
              }
            }
            this._bufferBreakFlag = 2, this.waitTimeoutDegrade();
          }
        }, e.waitingTimeOut);
      }
      this._lastCurrentTime = t.currentTime;
    }
  }
  waitTimeoutDegrade() {
    var r, a, o;
    const { player: e } = this;
    this.changeState("wait_timeout"), this.log(
      LogCacheLevel.LOG,
      "确认卡死!!!,curtime,",
      e.currentTime,
      JSON.stringify((r = e == null ? void 0 : e.buffered2) == null ? void 0 : r.bufferedList),
      ",duration,",
      (o = (a = this.mp4) == null ? void 0 : a.meta) == null ? void 0 : o.duration
    ), this.emit("waittimeout");
    const t = document.hidden || document.visibilityState === "hidden", i = new ttplayer_encrypt_mp4_dist_index_esm_M(this.player, {
      errorType: preloader_B9mJP_HW_De.RUNTIME,
      // errorTypeCode: ERROR_TYPES.runtime,
      errorCode: t ? preloader_B9mJP_HW_V.waitTimeoutWithHidden : preloader_B9mJP_HW_V.waitTimeout,
      errorMessage: "wait_timeout",
      vid: this.playerConfig.vid
    });
    this._errorHandler(i);
  }
  async retrySeekResum(e) {
    const { player: t, config: i } = this;
    if (this.changeState("retrySeek"), this.log(LogCacheLevel.LOG, "卡死但有超过2s的buffer,seek下!!!"), clearTimeout(this._seekResumTimer), this._resumePlay = !1, i.waitingRetrySeekTimes > 0 && i.waitingRetryDuration) {
      const r = Math.min(i.waitingRetrySeekTimes, 3);
      this._currentSeekTimes = 0, this.off("playing", this._onResumePlaying), this.once("playing", this._onResumePlaying);
      const a = () => {
        if (!t || this._resumePlay || t.paused) {
          this.log(
            LogCacheLevel.LOG,
            `当前播放实例已恢复或处于暂停状态，退出重试 player=${!!t},_resumePlay=${this._resumePlay},paused=${t == null ? void 0 : t.paused}`
          );
          return;
        }
        if (this._currentSeekTimes < r) {
          this._seekOnce(e), this._seekResumTimer = setTimeout(a, i.waitingRetryDuration);
          return;
        }
        this.waitTimeoutDegrade(), this._seekResumTimer = null;
      };
      this._seekOnce(e), this._seekResumTimer = setTimeout(a, i.waitingRetryDuration);
      return;
    }
    t.currentTime = e + 1, this.once("playing", () => {
      this._resumePlay = !0;
    }), this._seekResumTimer = setTimeout(() => {
      this._resumePlay || this.waitTimeoutDegrade(), this._seekResumTimer = null;
    }, Math.ceil(i.waitingTimeOut / 2));
  }
  // 如果item所在的区间有buffer，则不进行重复下载
  _isInBuffer(e, t = 0) {
    let i = !1;
    const { buffered: r } = this.player.video;
    for (let a = 0; a < r.length; a++) {
      const o = r.start(a) - t, h = r.end(a) + t;
      if (o <= e.startTime && e.endTime <= h) {
        i = !0;
        break;
      }
    }
    return i;
  }
  // hack 线上反馈存在buffer 缺少分片场景，未排除出问题，针对场景先处理  [0-5] [10-15] [20-25] ,当前播放2.5 需要补齐
  _doubleCheckBuffer(e) {
    const { player: t } = this;
    if (!(e.startTime > t.currentTime) || !t.video || !t.video.buffered)
      return !0;
    const { buffered: r } = t.video;
    return r.length === 1 ? !0 : this._isInBuffer(e, 0.2);
  }
  checkURLExpired(e, t) {
    var a, o, h, c;
    const i = preloader_B9mJP_HW_jt(this.config._mainURL);
    i === 1 && this.pcdn && (this.pcdn = null);
    const r = ((a = e == null ? void 0 : e.response) == null ? void 0 : a.url) || ((o = this.config.pcdnConfig) == null ? void 0 : o.trackerUrl);
    (c = this.player) == null || c.emit("source_error", {
      host: preloader_B9mJP_HW_X(r),
      src: r,
      errorCode: (h = e == null ? void 0 : e.response) == null ? void 0 : h.status,
      message: `${e == null ? void 0 : e.message}-${i}${t}`
    });
  }
  pushTimerStep() {
    var e;
    ((e = this.timerStepList) == null ? void 0 : e.length) > (/* inlined export .a2 */10) && this.timerStepList.shift(), this._lastTimeupdateTime2 > 0 && this.timerStepList.push(preloader_B9mJP_HW_U() - this._lastTimeupdateTime2);
  }
  _onTimeUpdate() {
    this.pushTimerStep(), this._lastTimeupdateTime2 = preloader_B9mJP_HW_U();
    const { mse: e, mp4: t, player: i, config: r } = this;
    if (!i || this.useVideoLoad || !t)
      return;
    this.checkBufferArriveEndTime();
    const a = i.getBufferedRange();
    preloader_B9mJP_HW_U() - this._lastCheckTime > 1e3 && (this._lastCheckTime = preloader_B9mJP_HW_U(), this._loadStuckCheck(), this._startUrlExpiredCheck(), this._checkRemoveSourceBuffer(a, i.currentTime));
    const { timeRange: o } = t;
    if (!(!o || o.length < 1) && (e || this.mseProxy) && this.canDownload) {
      let h = r.maxBufferLength, c = !1;
      (this.playFlag && i.paused || !this.isActive) && (c = !0);
      const { nextBufferLength: u, minBufferLength: m, adaptRange: _, noPreloadAddBufferLen: f } = r, g = _ == null ? void 0 : _.targetCacheControl;
      c ? h = i.isInstNext && u >= 0 ? u : m : g && (h = this.adaptRange.getAdaptCacheBuffer()), !this.preLoadData && g && (h += f);
      const y = i.currentTime + h;
      a[1] - y < 0 && (this.isOpenPCDN(a[1]), (r == null ? void 0 : r.loadRangeType) === preloader_B9mJP_HW_xe.SIZE ? this.sizeRangeCheckLoad(c, h, a[1] - i.currentTime) : this.gopRangeCheckLoad(c, y, h)), this.playFlag && !this._hasTriggerBufferThreshold && this._startBufferCheck();
    }
  }
  sizeRangeCheckLoad(e, t, i) {
    var c, u, m;
    const { player: r, mp4: a } = this, { adaptTimeRange: o } = a, h = o.length;
    if (!h || ((c = o[h - 1]) == null ? void 0 : c.range[1]) < (a.size - 1 || r.curDefinition.size - 1) || !o[h - 1].downloaded) {
      const _ = o.findIndex((f) => !f.isLoading);
      if (!(o != null && o.length) || _ >= 0 || o[h - 1].downloaded) {
        const { adaptRangeRes: f, loadDuration: g } = this.calculateAdaptRange(e, t), y = (u = this.adaptRange) == null ? void 0 : u.getAdaptRangeSize(g);
        y > 0 && (f.loadSize = y), f.loadDuration = g, _ < 0 ? this._curLoadSegmentIdx = a.updateAdaptTimeRange(null, g, y) : this._curLoadSegmentIdx = _;
        let T = this._curLoadSegmentIdx;
        o[T].downloaded || (T = Math.max(T - 1, 0));
        const b = o[T];
        if (i > 0 && (b == null ? void 0 : b.endTime) - r.currentTime >= t)
          return;
        const v = o[this._curLoadSegmentIdx];
        if ((this._curLoadSegmentIdx >= 0 ? this._isInBuffer(v) : !1) && !this._isChangeDefinition && this._curLoadSegmentIdx >= 0 && v.endTime - v.startTime > 1) {
          const p = o[this._curLoadSegmentIdx];
          p.downloaded = !0, p.isLoading = !0, this.log(
            LogCacheLevel.LOG,
            `onTimeUpdate, ${this._curLoadSegmentIdx} download segment, has buffer`,
            v.startTime,
            v.endTime,
            r.currentTime
          ), a.seekTime = v.endTime;
          return;
        }
        f.idx = this._curLoadSegmentIdx, (!this.adaptRangeRes.length || ((m = this.adaptRangeRes[f.length - 1]) == null ? void 0 : m.idx) !== this._curLoadSegmentIdx) && (this.adaptRangeRes.push(f), this.log(LogCacheLevel.LOG, "adaptRangeRes>>>>", f)), this.log(
          LogCacheLevel.LOG,
          "[onTimeUpdate],load index==>>>, ",
          this._curLoadSegmentIdx,
          JSON.stringify(o[this._curLoadSegmentIdx])
        ), this._loadData();
      }
    }
  }
  gopRangeCheckLoad(e, t, i) {
    const { timeRange: r, adaptTimeRange: a } = this.mp4, { player: o } = this;
    r.every((h, c) => {
      var f, g, y, T;
      if (h.adaptTimeRangeIdx !== void 0 && h.adaptTimeRangeIdx >= 0 && a && a[h.adaptTimeRangeIdx].downloaded)
        return !0;
      const u = this.mp4.getAdaptIdxBySrcIdx(c, !0), m = u >= 0 ? a[u] : null, _ = u >= 0 ? this._isInBuffer(m) : !1;
      if (!this._isChangeDefinition && u >= 0 && m.endTime - m.startTime > 1 && _)
        return a[u].downloaded = !0, a[u].isLoading = !0, this.log(
          LogCacheLevel.LOG,
          `onTimeUpdate, ${u} download segment, has buffer`,
          m.startTime,
          m.endTime,
          o.currentTime
        ), !0;
      if (h.startTime - o.currentTime < t) {
        if (u < a.length && ((f = a[u]) != null && f.isLoading))
          return !1;
        const { adaptRangeRes: b, loadDuration: v } = this.calculateAdaptRange(e, i);
        this._curLoadSegmentIdx = this.mp4.updateAdaptTimeRange(c, v), b.idx = this._curLoadSegmentIdx, (y = (g = this.config) == null ? void 0 : g.adaptRange) != null && y.rangeControl && (b.loadDuration = this.mp4.adaptTimeRange[this._curLoadSegmentIdx].duration), (!this.adaptRangeRes.length || ((T = this.adaptRangeRes[this.adaptRangeRes.length - 1]) == null ? void 0 : T.idx) !== this._curLoadSegmentIdx) && (this.adaptRangeRes.push(b), this.log(LogCacheLevel.LOG, "adaptRangeRes>>>>", b));
        const S = a[this._curLoadSegmentIdx];
        if (this._isInBuffer(S))
          return S.downloaded = !0, S.isLoading = !0, this.log(
            LogCacheLevel.LOG,
            `onTimeUpdate_, ${this._curLoadSegmentIdx} download segment, has buffer`,
            S.startTime,
            S.endTime,
            o.currentTime
          ), !0;
        this.log(
          LogCacheLevel.LOG,
          "[onTimeUpdate],load index==>>>, ",
          this._curLoadSegmentIdx,
          JSON.stringify(this.mp4.adaptTimeRange[this._curLoadSegmentIdx])
        ), this._loadData();
      }
    });
  }
  checkBufferArriveEndTime() {
    const { player: e, mse: t, mp4: i } = this;
    if (!e || !t || !i)
      return;
    const r = e.getBufferedRange(), a = i.getMediaEndTime();
    a > 0 && r[1] >= a && !t.isEnded && (this.log(
      LogCacheLevel.LOG,
      "checkBufferArriveEndTime endOfStream, enfTime",
      a,
      ", bufferRange,",
      JSON.stringify(r),
      ",currentTime,",
      e.currentTime
    ), t.endOfStream());
  }
  calculateAdaptRange(e, t) {
    var o, h;
    let i;
    const r = { forceSetMin: e };
    (o = this.pcdn) != null && o.isOpenAdaptPCDN && (r.PCDNInBuffer = this.pcdn.curPCDNInBuffer, r.PCDNOutBuffer = this.pcdn.curPCDNOutBuffer);
    const a = (h = this.config) == null ? void 0 : h.adaptRange;
    return !this.playFlag || e ? i = this.config.minBufferLength : a != null && a.rangeControl ? (i = this.adaptRange.getAdaptLoadDuration(), r.loadTarDuration = i) : i = this.config.rangeMaxDuration, a != null && a.targetCacheControl && (r.cachedBufferDur = t), !this.playFlag && (a != null && a.rangeControl) && (r.loadTarDuration = i), { adaptRangeRes: r, loadDuration: i };
  }
  checkReUseMSE(e, t) {
    var r;
    const { mse: i } = this;
    if (i)
      if (e || this.config.reUseMSE) {
        i.clearOpQueues(MSE.VIDEO, t), i.abort(MSE.VIDEO);
        const a = (r = this.player) == null ? void 0 : r.buffered;
        if ((a == null ? void 0 : a.length) > 0) {
          const o = a.end(a.length - 1);
          this.log(LogCacheLevel.LOG, "reUseMSE remove buffer, 0-", o), this._canUpdateDuration = !1, this.removeBuffer(MSE.VIDEO, 0, o, () => {
            var h, c;
            this._canUpdateDuration = !0, (c = (h = this.mp4) == null ? void 0 : h.meta) != null && c.duration && this.updateMSEDuration();
          });
        }
      } else
        i.unbindMedia(), this.mse = null, this._unloadVideo();
  }
  updateMSEDuration() {
    var r;
    const { mse: e, mp4: t } = this, i = (r = t == null ? void 0 : t.meta) == null ? void 0 : r.duration;
    this._canUpdateDuration && i && i !== e.duration && (this.log(LogCacheLevel.LOG, "updateMSEDuration ", i, ",oldDuration,", e.duration), e.updateDuration(i), this._canUpdateDuration = null);
  }
  /**
   * 重置当前插件的状态
   */
  _reset() {
    this._definitionChangePointInfo = null, this._isReceiveEndedEvent = !1, this.adaptRangeRes = [], this.states = [], this.hitpreload = !1, this._sTime = preloader_B9mJP_HW_U(), this._isChangeDefinition = !1, this._removeBuffeEndTime = 0, this._usePaused = !1, this.useVideoLoad = !1, this._isMseInit = !1, this.endofstream = !1, this._curLoadSegmentIdx = 0, this.emitExpireTimestamp = null, this.preLoadData = null, this.forPreloadTimeCache = null, this.playFlag = !1, this.waitLevelStartTime = -1, this._waitAdjustTimeCnt = 0, this._initPromise && this._initPromise.state === "pending" && this._initPromise.reject(dist_index_esm_de), clearTimeout(this.checkResumePlayTimer), this.checkResumePlayTimer = null, this._stopProgress(), this.mp4 && (this.mp4.destroy(), this.mp4 = null), this.mseProxy && (ei(this.player, "lowdecode", this._onDegrade), ei(this.player, this._onError)), this.config.frameFreeze || this._unloadVideo(), this._cancelPendingPromises(), this._abrService && (this._abrService.destroy(), this._abrService = null);
    const e = this.firstFrameTime;
    Object.keys(e).forEach((t) => {
      t === "apcnt" || t === "aplen" ? e[t] = 0 : t === "newplayer" ? e[t] = preloader_B9mJP_HW_U() : e[t] = -1;
    }), clearTimeout(this._waitInBufferTimer), this._waitInBufferTimer = null, this.canDownload = !0, this.loadstart = -1, this._loadStartEventTime = -1, this.startLoadData = -1;
  }
  removeErrorUrls(e, t, i) {
    return e.errorCode === preloader_B9mJP_HW_V["403"] && this._emitExpireEvent(e), i;
  }
  checkIsDegraded(e) {
    const { notDegradeErrorList: t } = this.config;
    return !((t == null ? void 0 : t.length) > 0 && (e.errorCode === preloader_B9mJP_HW_V.timeout && t.indexOf("timeout") >= 0 || e.errorCode === preloader_B9mJP_HW_V["403"] && (t.indexOf(403) >= 0 || t.indexOf("403") >= 0) || e.errorCode === preloader_B9mJP_HW_V["404"] && (t.indexOf(404) >= 0 || t.indexOf("404") >= 0)));
  }
  /**
   * 降级用video标签播放
   */
  _startDegradedPlayback(e, t) {
    this.canDownload = !1;
    const { player: i, playerConfig: r, config: a } = this;
    this.endofstream = !1, this._currentTime = i.currentTime || 0, this.player.pause(), this._reset(), this._replay = null;
    const { H264DefinitionList: o } = r;
    if (this.codecType === Wt.H265 && this.softDecode)
      this.log(LogCacheLevel.LOG, "h265 softDecode err,degrade use 264 play", r.vid), this._onDegrade(e);
    else if (this.codecType === Wt.H264 || a.supportHevc || a.supportVvcc || (o == null ? void 0 : o.length) > 0) {
      const { drm: h, kid: c, drmKeyToken: u, keyValue: m, secretKey: _ } = a;
      if (!h && !c && !u && !m && !_) {
        this.log(LogCacheLevel.LOG, this.codecType, "MSE degrade video,", r.vid, i.currentTime), this.emit(dist_index_esm_st, {
          errc: e == null ? void 0 : e.errorCode,
          err_msg: (e == null ? void 0 : e.errorMessage) || (e == null ? void 0 : e.message),
          codec_type: this.codecType,
          media_type: r.mediaType
        }), this.useVideoLoad = !0, this.destroyMSE();
        const f = () => {
          this._currentTime && (i.currentTime = this._currentTime), this.log(
            LogCacheLevel.LOG,
            "DegradedPlayback update currentTime",
            r.vid,
            this.codecType,
            this._currentTime
          ), t ? this.player.pause() : this.player.play(), this._removeMetaDataEvent();
        };
        this._addMetaDataEvent(f);
        let g = r.url;
        if ((o == null ? void 0 : o.length) > 0) {
          const y = o.length, T = this.player.curDefinition.definition;
          let b = T && o.find((v) => v.definition === T);
          b || (r.H264DefinitionList.sort((v, S) => v.bitrate - S.bitrate), b = r.H264DefinitionList[Math.floor(y / 2)]), b && (g = b.url, this.playerConfig.codecType = Wt.H264, this.codecType = Wt.H264);
        }
        this._setPlayerSrc(g);
      } else
        h && Object.keys(h).map((f) => {
          h && (e[f] = h[f]);
        }), this.log(LogCacheLevel.ERROR, "final error !!!!, ", r.vid, e == null ? void 0 : e.errorCode, e == null ? void 0 : e.errorMessage), this.emit("error", e);
    } else
      this.log(LogCacheLevel.ERROR, "degrade player failed"), this.emit("error", e);
  }
  getAdaptTimeRangeIdx(e) {
    var a, o;
    const { config: t, adaptRange: i } = this;
    let r = t.segmentMinDuration;
    return i && ((a = t == null ? void 0 : t.adaptRange) != null && a.rangeControl) && (r = i.getAdaptLoadDuration()), (o = this.mp4) == null ? void 0 : o.updateAdaptTimeRange(e, r);
  }
  _startProgress() {
    this.initTimer(), this._requestTimer.start(), this._hasStartProgress = !0;
  }
  // 销毁移除当前video的src
  _unloadVideo() {
    this.log(LogCacheLevel.LOG, "unloadVideo");
    const { player: e } = this;
    try {
      e.video && e.video.src && !/^blob/.test(e.currentSrc) && !/^blob/.test(e.video.src) && (this.log(LogCacheLevel.LOG, "unloadVideo src"), e.video.removeAttribute("src"), e.video.load());
    } catch (t) {
      this.log(LogCacheLevel.ERROR, "unloadVideo error", t == null ? void 0 : t.message);
    }
  }
  _addPendingPromise(e) {
    this._pendingPromises.push(e);
  }
  _removePendingPromise(e) {
    this.log(LogCacheLevel.LOG, "removePendingPromise", e == null ? void 0 : e.id);
    const t = this._pendingPromises.indexOf(e);
    t > -1 && this._pendingPromises.splice(t, 1);
  }
  _cancelPendingPromises() {
    this._pendingPromises.length > 0 && this._pendingPromises.forEach((e) => {
      e.reject(dist_index_esm_de);
    }), this._pendingPromises = [];
  }
  _onMediaExpired() {
    this.log(LogCacheLevel.LOG, "MediaExpired stopProgress"), this._stopProgress(), this.emit(Bt.MEDIA_EXPIRED);
  }
  /**
   * 检查是否播放完成
   * @returns {Boolean}
   */
  _isEnded() {
    var h, c;
    const { player: e, mp4: t } = this, i = e.bufferedPoint, r = i ? i.end : 0, a = e.currentTime;
    a > 1 && r > a && (r - a >= 2 || e.duration - a < 1) && e.video.readyState === 2 ? preloader_B9mJP_HW_U() - this._lastCheckLagTime >= 3e3 && (this.log(
      LogCacheLevel.LOG,
      "[has buffer but waiting,seek 0.2 adjust],curTime,",
      a,
      ", bufferend,",
      r,
      ", duration,",
      (h = t == null ? void 0 : t.meta) == null ? void 0 : h.duration
    ), e.currentTime = a + 0.2, this._lastCheckLagTime = preloader_B9mJP_HW_U()) : this._lastCheckLagTime = preloader_B9mJP_HW_U();
    const { seeking: o } = e.video;
    return !this.endofstream && this.bufferEndTime > 0 && this.mse && !o && this.bufferEndTime - a < 0.5 && (this.log(
      LogCacheLevel.LOG,
      "[isEnded endOfStream],curTime,",
      e.currentTime,
      ", bufferend,",
      r,
      ", duration,",
      (c = t == null ? void 0 : t.meta) == null ? void 0 : c.duration
    ), this.endofstream = !0, this.mse.endOfStream().then(() => {
    })), t && t.meta && !o && t.meta.duration - a < 0.5 ? (this._stopProgress(), this.log(
      LogCacheLevel.LOG,
      "[isEnded],stopProgress and endOfStream,curTime, ",
      e.currentTime,
      ", bufferend,",
      r,
      ", duration,",
      t.meta.duration
    ), this.mse && this.mse.endOfStream().then(() => {
    }), !0) : !1;
  }
  emitVideoEvent(e) {
    if (this._checkEndedTimer)
      return;
    const { player: t, mp4: i } = this;
    this._checkEndedTimer = setTimeout(() => {
      this._checkEndedTimer = null, !this._isReceiveEndedEvent && i.meta.duration - t.currentTime < 0.5 && (this.log(
        LogCacheLevel.LOG,
        "[ do emit video ended event],curTime,",
        t.currentTime,
        ", bufferend,",
        e,
        ", duration,",
        i.meta.duration
      ), this.emit("ended"));
    }, 2e3);
  }
  /**
   *清除当前的解密key
   */
  _clearMediaKeys() {
    const { player: e } = this;
    e.video && typeof e.video.setMediaKeys == "function" && e.video.setMediaKeys(null).catch(() => {
    });
  }
  /**
   *清除sourcebuffer中播放过的数据
   */
  _checkRemoveSourceBuffer(e, t, i, r) {
    const { mse: a, mp4: o, player: h } = this;
    if (!(!a || !o || !h) && (i && (clearTimeout(this._removeBufferTimer), this._removeBufferTimer = null), e || (e = h.getBufferedRange(h.buffered2)), t || (t = h.currentTime), !(!i && preloader_B9mJP_HW_U() - this._checkRemoveBufferLastTime <= this.config.removeBufferLen || this.endofstream) && (this._checkRemoveBufferLastTime = preloader_B9mJP_HW_U(), e && e[0] >= 0 && (t - e[0] > this.config.removeBufferLen || a.isFull())))) {
      const c = r ? e[1] : t - (a.isFull() ? 0 : 15), u = o.getFragmentIdx(c);
      if (u > 0 && (r || o.timeRange[u].startTime < t)) {
        const m = Math.floor(Math.min(o.timeRange[u].startTime, e[1])), _ = Math.max(o.timeRange[0].endTime + 1, e[0]);
        _ < m ? (this.log(LogCacheLevel.LOG, "[checkremoveSourceBuffer], remove range==>>>", _, m, t), this.removeBuffer(MSE.VIDEO, _, m)) : a.isFull() && !this._removeBufferTimer && (this._removeBufferTimer = setTimeout(() => {
          this._checkRemoveSourceBuffer(null, null, !0);
        }, 10 * 1e3));
      }
    }
  }
  /**
   * 外部接受到过期事件后调用
   * @params Object
   * {vid, kid, url}
   */
  onMediaUpdate(e) {
    const { vid: t, kid: i, url: r } = e, { player: a, config: o, playerConfig: h } = this;
    if (t === h.vid && i === o.kid && r) {
      this.playerConfig.url = r;
      const c = this._handlerUrl(r);
      o._mainURL = c.main, o._backupURL = c.backup;
      const u = o._mainURL;
      return a.rawSrc = r, this.useVideoLoad ? a.src = r : this.mp4 && this.mp4.updateUrl(u), !0;
    }
    return !1;
  }
  enableAutoBuffer(e) {
    if (e) {
      if (!this._allInitPromise) {
        this.log(LogCacheLevel.LOG, "player destroyed!!");
        return;
      }
      this._allInitPromise.then(() => {
        this.log(LogCacheLevel.LOG, "enableAutoBuffer true"), this._startProgress();
      });
    } else
      this._stopProgress(), this.log(LogCacheLevel.LOG, "enableAutoBuffer false");
  }
  get bitRateAdapter() {
    if (!this.player || !this.player.plugins)
      return null;
    if (this.config.needAutoBitrate) {
      const { bitrateselector: e } = this.player.plugins;
      return e;
    }
    return null;
  }
  /**
   * 从当前的起播选档选择器中获取起播码率
   * @param {*} list
   * @param {*} userDefinition
   * @returns
   */
  getDefinitonFromAdapter(e, t) {
    if (!this.bitRateAdapter)
      return null;
    const i = this.bitRateAdapter;
    return i.getSuitableBitrate ? i.getSuitableBitrate(e, t) : i.bitRateAdapter ? i.bitRateAdapter.select(e) : null;
  }
  /**
   * 添加预加载数据
   * @param { any } options
   */
  addPreloader(e = {}) {
    e.playerId = this.playerId;
    const { preloader: t } = this.player;
    t ? t.addPreloader(e, this.playerConfig.vid, this.playerId) : this.log(LogCacheLevel.LOG, "preloader has destroyed");
  }
  /**
   * 批量添加预加载数据
   * @param {Array<any>} preloadList
   */
  addPreloaderList(e = []) {
    const { preloader: t } = this.player;
    t ? t.addPreloaderList(e, this.playerConfig.vid, this.playerId) : this.log(LogCacheLevel.LOG, "preloader has destroyed");
  }
  log(e, t, ...i) {
    const { vid: r } = this.playerConfig || {}, a = r ? `[Index]${r} ${t}` : `[Index] ${t}`;
    preloader_B9mJP_HW_C(this.logger, e, a, ...i);
  }
  _emitInitFail(e) {
    this.log(LogCacheLevel.ERROR, "initFail, reason:", e), this.emit(Bt.INIT_FAIL, e);
  }
  /**
   * @description  当前是否是video原生降级播放
   * @type boolean
   */
  set useVideoLoad(e) {
    this._useVideoLoad = e;
  }
  /**
   * @description  当前是否是video原生降级播放
   * @type boolean
   */
  get useVideoLoad() {
    return this._useVideoLoad;
  }
  /**
   * @description
   * @return Promise
   */
  get ready() {
    return this._allInitPromise;
  }
  /**
   * @description 预测网速
   * @type { number }
   */
  get speed() {
    return parseInt(preloader_B9mJP_HW_me.speed, 10);
  }
  get version() {
    return (/* inlined export .v */"0.2.18");
  }
  /**
   * @description 当前mse操作队列中的个数
   * @type { number } 实时网速
   */
  get realTimeSpeed() {
    return dist_index_esm_z;
  }
  /**
   * @description 当前mse操作队列中的个数
   * @type { number }
   */
  get opQueueLen() {
    const e = this.mse && this.mse._queue ? this.mse._queue[MSE.VIDEO] : [];
    return e ? e.length : 0;
  }
  /**
   * @description 当前正在加载的分片range
   * @type { Array<number> } 数据格式为[timeStart,timeEnd, rangeStart, rangeEnd]
   */
  get loadSegmentTimeRange() {
    if (!this.mp4)
      return [0, 0, 0, 0];
    const e = this.mp4.adaptTimeRange;
    if (e && e.length > 0 && this._curLoadSegmentIdx >= 0 && this._curLoadSegmentIdx < e.length) {
      const t = e[this._curLoadSegmentIdx];
      if (t.isLoading) {
        const i = t.range;
        return [Number(t.startTime), Number(t.endTime), ...i];
      }
    }
    return [0, 0, 0, 0];
  }
  /**
   * 当前播放器的预加载状态
   * @returns { number } 预加载状态，0没有 1队列中 2当前正在预加载
   */
  get preloadState() {
    return this.player.preloader && this.player.preloader.loadingCount;
  }
  /**
   * 当前视频moov数据长度
   * @returns { number }
   */
  get moovSize() {
    return 0;
  }
  get isDestroy() {
    return !this.player;
  }
  /**
   * 中断当前实例相关的预加载数据
   */
  cancelPreloadTask() {
    this.preloader && this.preloader.cancelLoading(this.player.playerId);
  }
  removeAllPreloadData() {
    this.preloader && this.preloader.removeAll();
  }
  removeAllPreloadTask() {
    this.preloader && this.preloader.removeAllPreloadTask();
  }
  get domain() {
    return preloader_B9mJP_HW_X(this.loadURL);
  }
  get loadURL() {
    const { player: e } = this;
    let t = e.currentSrc;
    return /^blob/.test(e.currentSrc) && (t = this.mp4.currentLoadUseUrl()), t;
  }
  get abrInstance() {
    return this._abrService ? this._abrService.abrInstance : null;
  }
  _handleUrlExpire() {
    const { config: e, player: t } = this, { paused: i } = t;
    (/* @__PURE__ */ new Date()).getTime() / 1e3 >= this.urlExpireTimestamp && this.urlExpireTimestamp > 0 && !i && e.getServerTime && (t.serverTimeDiffPromise = t.serverTimeDiffPromise || e.getServerTime().catch(() => 0), t.serverTimeDiffPromise.then((r) => {
      if (r && (t.serverTimeDiff = (/* @__PURE__ */ new Date()).getTime() / 1e3 - r), (/* @__PURE__ */ new Date()).getTime() / 1e3 >= this.urlExpireTimestamp + t.serverTimeDiff) {
        this.urlExpireTimestamp = (/* @__PURE__ */ new Date()).getTime() / 1e3 + 24 * 60 * 60;
        const a = new preloader_B9mJP_HW_st("network", preloader_B9mJP_HW_V["403"]);
        this._emitExpireEvent(a);
      }
    }));
  }
  _emitExpireEvent(e) {
    const { player: t } = this, i = (/* @__PURE__ */ new Date()).getTime() / 1e3;
    if (this.emitExpireTimestamp) {
      if (i - this.emitExpireTimestamp > 300)
        return this.emitExpireTimestamp = i, t.emit("MEDIA_EXPIRED", e), !0;
    } else
      return this.emitExpireTimestamp = i, t.emit("MEDIA_EXPIRED", e), !0;
    return !1;
  }
  reportBugPostPlayerLog() {
    this.emit(dist_index_esm_H);
  }
}
ttplayer_encrypt_mp4_dist_index_esm_G.isSupported = ui;
ttplayer_encrypt_mp4_dist_index_esm_G.isEMESupported = gi;
ttplayer_encrypt_mp4_dist_index_esm_G.isSupportedWithXgmse = fi;
ttplayer_encrypt_mp4_dist_index_esm_G.isMediaSourceSupported = preloader_B9mJP_HW_ft;
ttplayer_encrypt_mp4_dist_index_esm_G.isWebAssemblySupported = preloader_B9mJP_HW_ze;
ttplayer_encrypt_mp4_dist_index_esm_G.CUSTOM_EVENTS = Bt;
class wi {
  static init() {
    MP4Demuxer.Crypto = Crypto;
  }
  static createSecretKey(n, e) {
    const t = new index_min.XGSecretKey(n);
    return t.on(index_min.EVENT_EME.ERROR, e), t;
  }
  static destroySecretKey(n, e) {
    n.off(index_min.EVENT_EME.ERROR, e), n.destroy();
  }
  static updateUnionInfo(...n) {
    index_min.XGSecretKey && index_min.XGSecretKey.updateUnionInfo(...n);
  }
  static checkEMEValid() {
    return (0,index_min.checkEMEValid)();
  }
  static checkMSEValid() {
    return (0,index_min.checkMSEValid)();
  }
}



},

}]);