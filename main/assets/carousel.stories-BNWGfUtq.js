import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-kAvd67qV.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{rn as u,t as d,tn as f}from"./lucide-react-CL9LHT-7.js";import{r as p,t as m}from"./button-BAlMaQ4r.js";import{c as h,r as g,t as _}from"./card-DEmC66Zi.js";function v(e){return Object.prototype.toString.call(e)===`[object Object]`}function y(e){return v(e)||Array.isArray(e)}function b(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}function x(e,t){let n=Object.keys(e),r=Object.keys(t);return n.length!==r.length||JSON.stringify(Object.keys(e.breakpoints||{}))!==JSON.stringify(Object.keys(t.breakpoints||{}))?!1:n.every(n=>{let r=e[n],i=t[n];return typeof r==`function`?`${r}`==`${i}`:!y(r)||!y(i)?r===i:x(r,i)})}function S(e){return e.concat().sort((e,t)=>e.name>t.name?1:-1).map(e=>e.options)}function C(e,t){if(e.length!==t.length)return!1;let n=S(e),r=S(t);return n.every((e,t)=>x(e,r[t]))}function w(e){return typeof e==`number`}function T(e){return typeof e==`string`}function E(e){return typeof e==`boolean`}function D(e){return Object.prototype.toString.call(e)===`[object Object]`}function O(e){return Math.abs(e)}function ee(e){return Math.sign(e)}function k(e,t){return O(e-t)}function te(e,t){return e===0||t===0||O(e)<=O(t)?0:O(k(O(e),O(t))/e)}function ne(e){return Math.round(e*100)/100}function A(e){return P(e).map(Number)}function j(e){return e[M(e)]}function M(e){return Math.max(0,e.length-1)}function N(e,t){return t===M(e)}function re(e,t=0){return Array.from(Array(e),(e,n)=>t+n)}function P(e){return Object.keys(e)}function F(e,t){return[e,t].reduce((e,t)=>(P(t).forEach(n=>{let r=e[n],i=t[n];e[n]=D(r)&&D(i)?F(r,i):i}),e),{})}function ie(e,t){return t.MouseEvent!==void 0&&e instanceof t.MouseEvent}function I(e,t){let n={start:r,center:i,end:a};function r(){return 0}function i(e){return a(e)/2}function a(e){return t-e}function o(r,i){return T(e)?n[e](r):e(t,r,i)}return{measure:o}}function ae(){let e=[];function t(t,n,i,a={passive:!0}){let o;if(`addEventListener`in t)t.addEventListener(n,i,a),o=()=>t.removeEventListener(n,i,a);else{let e=t;e.addListener(i),o=()=>e.removeListener(i)}return e.push(o),r}function n(){e=e.filter(e=>e())}let r={add:t,clear:n};return r}function oe(e,t,n,r){let i=ae(),a=1e3/60,o=null,s=0,c=0;function l(){i.add(e,`visibilitychange`,()=>{e.hidden&&m()})}function u(){p(),i.clear()}function d(e){if(!c)return;o||(o=e,n(),n());let i=e-o;for(o=e,s+=i;s>=a;)n(),s-=a;r(s/a),c&&=t.requestAnimationFrame(d)}function f(){c||=t.requestAnimationFrame(d)}function p(){t.cancelAnimationFrame(c),o=null,s=0,c=0}function m(){o=null,s=0}return{init:l,destroy:u,start:f,stop:p,update:n,render:r}}function se(e,t){let n=t===`rtl`,r=e===`y`,i=r?`y`:`x`,a=r?`x`:`y`,o=!r&&n?-1:1,s=u(),c=d();function l(e){let{height:t,width:n}=e;return r?t:n}function u(){return r?`top`:n?`right`:`left`}function d(){return r?`bottom`:n?`left`:`right`}function f(e){return e*o}return{scroll:i,cross:a,startEdge:s,endEdge:c,measureSize:l,direction:f}}function L(e=0,t=0){let n=O(e-t);function r(t){return t<e}function i(e){return e>t}function a(e){return r(e)||i(e)}function o(n){return a(n)?r(n)?e:t:n}function s(e){return n?e-n*Math.ceil((e-t)/n):e}return{length:n,max:t,min:e,constrain:o,reachedAny:a,reachedMax:i,reachedMin:r,removeOffset:s}}function ce(e,t,n){let{constrain:r}=L(0,e),i=e+1,a=o(t);function o(e){return n?O((i+e)%i):r(e)}function s(){return a}function c(e){return a=o(e),d}function l(e){return u().set(s()+e)}function u(){return ce(e,s(),n)}let d={get:s,set:c,add:l,clone:u};return d}function le(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v){let{cross:y,direction:b}=e,x=[`INPUT`,`SELECT`,`TEXTAREA`],S={passive:!1},C=ae(),w=ae(),T=L(50,225).constrain(p.measure(20)),D={mouse:300,touch:400},ne={mouse:500,touch:600},A=m?43:25,j=!1,M=0,N=0,re=!1,P=!1,F=!1,I=!1;function oe(e){if(!v)return;function n(t){(E(v)||v(e,t))&&de(t)}let r=t;C.add(r,`dragstart`,e=>e.preventDefault(),S).add(r,`touchmove`,()=>void 0,S).add(r,`touchend`,()=>void 0).add(r,`touchstart`,n).add(r,`mousedown`,n).add(r,`touchcancel`,z).add(r,`contextmenu`,z).add(r,`click`,pe,!0)}function se(){C.clear(),w.clear()}function ce(){let e=I?n:t;w.add(e,`touchmove`,fe,S).add(e,`touchend`,z).add(e,`mousemove`,fe,S).add(e,`mouseup`,z)}function le(e){let t=e.nodeName||``;return x.includes(t)}function R(){return(m?ne:D)[I?`mouse`:`touch`]}function ue(e,t){let n=d.add(ee(e)*-1),r=u.byDistance(e,!m).distance;return m||O(e)<T?r:g&&t?r*.5:u.byIndex(n.get(),0).distance}function de(e){let t=ie(e,r);I=t,F=m&&t&&!e.buttons&&j,j=k(i.get(),o.get())>=2,t&&e.button!==0||le(e.target)||(re=!0,a.pointerDown(e),l.useFriction(0).useDuration(0),i.set(o),ce(),M=a.readPoint(e),N=a.readPoint(e,y),f.emit(`pointerDown`))}function fe(e){if(!ie(e,r)&&e.touches.length>=2)return z(e);let t=a.readPoint(e),n=a.readPoint(e,y),o=k(t,M),c=k(n,N);if(!P&&!I&&(!e.cancelable||(P=o>c,!P)))return z(e);let u=a.pointerMove(e);o>h&&(F=!0),l.useFriction(.3).useDuration(.75),s.start(),i.add(b(u)),e.preventDefault()}function z(e){let t=u.byDistance(0,!1).index!==d.get(),n=a.pointerUp(e)*R(),r=ue(b(n),t),i=te(n,r),o=A-10*i,s=_+i/50;P=!1,re=!1,w.clear(),l.useDuration(o).useFriction(s),c.distance(r,!m),I=!1,f.emit(`pointerUp`)}function pe(e){F&&=(e.stopPropagation(),e.preventDefault(),!1)}function me(){return re}return{init:oe,destroy:se,pointerDown:me}}function R(e,t){let n,r;function i(e){return e.timeStamp}function a(n,r){let i=`client${(r||e.scroll)===`x`?`X`:`Y`}`;return(ie(n,t)?n:n.touches[0])[i]}function o(e){return n=e,r=e,a(e)}function s(e){let t=a(e)-a(r),o=i(e)-i(n)>170;return r=e,o&&(n=e),t}function c(e){if(!n||!r)return 0;let t=a(r)-a(n),o=i(e)-i(n),s=i(e)-i(r)>170,c=t/o;return o&&!s&&O(c)>.1?c:0}return{pointerDown:o,pointerMove:s,pointerUp:c,readPoint:a}}function ue(){function e(e){let{offsetTop:t,offsetLeft:n,offsetWidth:r,offsetHeight:i}=e;return{top:t,right:n+r,bottom:t+i,left:n,width:r,height:i}}return{measure:e}}function de(e){function t(t){return t/100*e}return{measure:t}}function fe(e,t,n,r,i,a,o){let s=[e].concat(r),c,l,u=[],d=!1;function f(e){return i.measureSize(o.measure(e))}function p(i){if(!a)return;l=f(e),u=r.map(f);function o(n){for(let a of n){if(d)return;let n=a.target===e,o=r.indexOf(a.target),s=n?l:u[o];if(O(f(n?e:r[o])-s)>=.5){i.reInit(),t.emit(`resize`);break}}}c=new ResizeObserver(e=>{(E(a)||a(i,e))&&o(e)}),n.requestAnimationFrame(()=>{s.forEach(e=>c.observe(e))})}function m(){d=!0,c&&c.disconnect()}return{init:p,destroy:m}}function z(e,t,n,r,i,a){let o=0,s=0,c=i,l=a,u=e.get(),d=0;function f(){let t=r.get()-e.get(),i=!c,a=0;return i?(o=0,n.set(r),e.set(r),a=t):(n.set(e),o+=t/c,o*=l,u+=o,e.add(o),a=u-d),s=ee(a),d=u,x}function p(){return O(r.get()-t.get())<.001}function m(){return c}function h(){return s}function g(){return o}function _(){return y(i)}function v(){return b(a)}function y(e){return c=e,x}function b(e){return l=e,x}let x={direction:h,duration:m,velocity:g,seek:f,settled:p,useBaseFriction:v,useBaseDuration:_,useFriction:b,useDuration:y};return x}function pe(e,t,n,r,i){let a=i.measure(10),o=i.measure(50),s=L(.1,.99),c=!1;function l(){return!(c||!e.reachedAny(n.get())||!e.reachedAny(t.get()))}function u(i){if(!l())return;let c=O(e[e.reachedMin(t.get())?`min`:`max`]-t.get()),u=n.get()-t.get(),d=s.constrain(c/o);n.subtract(u*d),!i&&O(u)<a&&(n.set(e.constrain(n.get())),r.useDuration(25).useBaseFriction())}function d(e){c=!e}return{shouldConstrain:l,constrain:u,toggleActive:d}}function me(e,t,n,r,i){let a=L(-t+e,0),o=d(),s=u(),c=f();function l(e,t){return k(e,t)<=1}function u(){let e=o[0],t=j(o);return L(o.lastIndexOf(e),o.indexOf(t)+1)}function d(){return n.map((e,t)=>{let{min:r,max:i}=a,o=a.constrain(e),s=!t,c=N(n,t);return s?i:c||l(r,o)?r:l(i,o)?i:o}).map(e=>parseFloat(e.toFixed(3)))}function f(){if(t<=e+i)return[a.max];if(r===`keepSnaps`)return o;let{min:n,max:c}=s;return o.slice(n,c)}return{snapsContained:c,scrollContainLimit:s}}function he(e,t,n){let r=t[0];return{limit:L(n?r-e:j(t),r)}}function ge(e,t,n,r){let i=.1,{reachedMin:a,reachedMax:o}=L(t.min+i,t.max+i);function s(e){return e===1?o(n.get()):e===-1&&a(n.get())}function c(t){if(!s(t))return;let n=t*-1*e;r.forEach(e=>e.add(n))}return{loop:c}}function _e(e){let{max:t,length:n}=e;function r(e){let r=e-t;return n?r/-n:0}return{get:r}}function ve(e,t,n,r,i){let{startEdge:a,endEdge:o}=e,{groupSlides:s}=i,c=d().map(t.measure),l=f(),u=p();function d(){return s(r).map(e=>j(e)[o]-e[0][a]).map(O)}function f(){return r.map(e=>n[a]-e[a]).map(e=>-O(e))}function p(){return s(l).map(e=>e[0]).map((e,t)=>e+c[t])}return{snaps:l,snapsAligned:u}}function ye(e,t,n,r,i,a){let{groupSlides:o}=i,{min:s,max:c}=r,l=u();function u(){let r=o(a),i=!e||t===`keepSnaps`;return n.length===1?[a]:i?r:r.slice(s,c).map((e,t,n)=>{let r=!t,i=N(n,t);return r?re(j(n[0])+1):i?re(M(a)-j(n)[0]+1,j(n)[0]):e})}return{slideRegistry:l}}function be(e,t,n,r,i){let{reachedAny:a,removeOffset:o,constrain:s}=r;function c(e){return e.concat().sort((e,t)=>O(e)-O(t))[0]}function l(n){let r=e?o(n):s(n),{index:i}=t.map((e,t)=>({diff:u(e-r,0),index:t})).sort((e,t)=>O(e.diff)-O(t.diff))[0];return{index:i,distance:r}}function u(t,r){let i=[t,t+n,t-n];if(!e)return t;if(!r)return c(i);let a=i.filter(e=>ee(e)===r);return a.length?c(a):j(i)-n}function d(e,n){return{index:e,distance:u(t[e]-i.get(),n)}}function f(n,r){let o=i.get()+n,{index:s,distance:c}=l(o),d=!e&&a(o);return!r||d?{index:s,distance:n}:{index:s,distance:n+u(t[s]-c,0)}}return{byDistance:f,byIndex:d,shortcut:u}}function xe(e,t,n,r,i,a,o){function s(i){let s=i.distance,c=i.index!==t.get();a.add(s),s&&(r.duration()?e.start():(e.update(),e.render(1),e.update())),c&&(n.set(t.get()),t.set(i.index),o.emit(`select`))}function c(e,t){s(i.byDistance(e,t))}function l(e,n){let r=t.clone().set(e);s(i.byIndex(r.get(),n))}return{distance:c,index:l}}function Se(e,t,n,r,i,a,o,s){let c={passive:!0,capture:!0},l=0;function u(u){if(!s)return;function f(t){if(new Date().getTime()-l>10)return;o.emit(`slideFocusStart`),e.scrollLeft=0;let a=n.findIndex(e=>e.includes(t));w(a)&&(i.useDuration(0),r.index(a,0),o.emit(`slideFocus`))}a.add(document,`keydown`,d,!1),t.forEach((e,t)=>{a.add(e,`focus`,e=>{(E(s)||s(u,e))&&f(t)},c)})}function d(e){e.code===`Tab`&&(l=new Date().getTime())}return{init:u}}function Ce(e){let t=e;function n(){return t}function r(e){t=o(e)}function i(e){t+=o(e)}function a(e){t-=o(e)}function o(e){return w(e)?e:e.get()}return{get:n,set:r,add:i,subtract:a}}function we(e,t){let n=e.scroll===`x`?o:s,r=t.style,i=null,a=!1;function o(e){return`translate3d(${e}px,0px,0px)`}function s(e){return`translate3d(0px,${e}px,0px)`}function c(t){if(a)return;let o=ne(e.direction(t));o!==i&&(r.transform=n(o),i=o)}function l(e){a=!e}function u(){a||(r.transform=``,t.getAttribute(`style`)||t.removeAttribute(`style`))}return{clear:u,to:c,toggleActive:l}}function Te(e,t,n,r,i,a,o,s,c){let l=.5,u=A(i),d=A(i).reverse(),f=_().concat(v());function p(e,t){return e.reduce((e,t)=>e-i[t],t)}function m(e,t){return e.reduce((e,n)=>p(e,t)>0?e.concat([n]):e,[])}function h(e){return a.map((n,i)=>({start:n-r[i]+l+e,end:n+t-l+e}))}function g(t,r,i){let a=h(r);return t.map(t=>{let r=i?0:-n,o=i?n:0,l=i?`end`:`start`,u=a[t][l];return{index:t,loopPoint:u,slideLocation:Ce(-1),translate:we(e,c[t]),target:()=>s.get()>u?r:o}})}function _(){let e=o[0];return g(m(d,e),n,!1)}function v(){let e=t-o[0]-1;return g(m(u,e),-n,!0)}function y(){return f.every(({index:e})=>p(u.filter(t=>t!==e),t)<=.1)}function b(){f.forEach(e=>{let{target:t,translate:n,slideLocation:r}=e,i=t();i!==r.get()&&(n.to(i),r.set(i))})}function x(){f.forEach(e=>e.translate.clear())}return{canLoop:y,clear:x,loop:b,loopPoints:f}}function Ee(e,t,n){let r,i=!1;function a(a){if(!n)return;function o(e){for(let n of e)if(n.type===`childList`){a.reInit(),t.emit(`slidesChanged`);break}}r=new MutationObserver(e=>{i||(E(n)||n(a,e))&&o(e)}),r.observe(e,{childList:!0})}function o(){r&&r.disconnect(),i=!0}return{init:a,destroy:o}}function De(e,t,n,r){let i={},a=null,o=null,s,c=!1;function l(){s=new IntersectionObserver(e=>{c||(e.forEach(e=>{let n=t.indexOf(e.target);i[n]=e}),a=null,o=null,n.emit(`slidesInView`))},{root:e.parentElement,threshold:r}),t.forEach(e=>s.observe(e))}function u(){s&&s.disconnect(),c=!0}function d(e){return P(i).reduce((t,n)=>{let r=parseInt(n),{isIntersecting:a}=i[r];return(e&&a||!e&&!a)&&t.push(r),t},[])}function f(e=!0){if(e&&a)return a;if(!e&&o)return o;let t=d(e);return e&&(a=t),e||(o=t),t}return{init:l,destroy:u,get:f}}function Oe(e,t,n,r,i,a){let{measureSize:o,startEdge:s,endEdge:c}=e,l=n[0]&&i,u=m(),d=h(),f=n.map(o),p=g();function m(){if(!l)return 0;let e=n[0];return O(t[s]-e[s])}function h(){if(!l)return 0;let e=a.getComputedStyle(j(r));return parseFloat(e.getPropertyValue(`margin-${c}`))}function g(){return n.map((e,t,n)=>{let r=!t,i=N(n,t);return r?f[t]+u:i?f[t]+d:n[t+1][s]-e[s]}).map(O)}return{slideSizes:f,slideSizesWithGaps:p,startGap:u,endGap:d}}function ke(e,t,n,r,i,a,o,s,c){let{startEdge:l,endEdge:u,direction:d}=e,f=w(n);function p(e,t){return A(e).filter(e=>e%t===0).map(n=>e.slice(n,n+t))}function m(e){return e.length?A(e).reduce((n,f,p)=>{let m=j(n)||0,h=m===0,g=f===M(e),_=i[l]-a[m][l],v=i[l]-a[f][u],y=!r&&h?d(o):0,b=O(v-(!r&&g?d(s):0)-(_+y));return p&&b>t+c&&n.push(f),g&&n.push(e.length),n},[]).map((t,n,r)=>{let i=Math.max(r[n-1]||0);return e.slice(i,t)}):[]}function h(e){return f?p(e,n):m(e)}return{groupSlides:h}}function Ae(e,t,n,r,i,a,o){let{align:s,axis:c,direction:l,startIndex:u,loop:d,duration:f,dragFree:p,dragThreshold:m,inViewThreshold:h,slidesToScroll:g,skipSnaps:_,containScroll:v,watchResize:y,watchSlides:b,watchDrag:x,watchFocus:S}=a,C=ue(),w=C.measure(t),T=n.map(C.measure),E=se(c,l),D=E.measureSize(w),O=de(D),ee=I(s,D),k=!d&&!!v,{slideSizes:te,slideSizesWithGaps:ne,startGap:N,endGap:re}=Oe(E,w,T,n,d||!!v,i),P=ke(E,D,g,d,w,T,N,re,2),{snaps:F,snapsAligned:ie}=ve(E,ee,w,T,P),L=-j(F)+j(ne),{snapsContained:Ae,scrollContainLimit:je}=me(D,L,ie,v,2),B=k?Ae:ie,{limit:Me}=he(L,B,d),V=ce(M(B),u,d),Ne=V.clone(),Pe=A(n),Fe=({dragHandler:e,scrollBody:t,scrollBounds:n,options:{loop:r}})=>{r||n.constrain(e.pointerDown()),t.seek()},H=({scrollBody:e,translate:t,location:n,offsetLocation:r,previousLocation:i,scrollLooper:a,slideLooper:o,dragHandler:s,animation:c,eventHandler:l,scrollBounds:u,options:{loop:d}},f)=>{let p=e.settled(),m=!u.shouldConstrain(),h=d?p:p&&m,g=h&&!s.pointerDown();g&&c.stop();let _=n.get()*f+i.get()*(1-f);r.set(_),d&&(a.loop(e.direction()),o.loop()),t.to(r.get()),g&&l.emit(`settle`),h||l.emit(`scroll`)},Ie=oe(r,i,()=>Fe($),e=>H($,e)),Le=.68,U=B[V.get()],W=Ce(U),G=Ce(U),K=Ce(U),q=Ce(U),J=z(W,K,G,q,f,Le),Y=be(d,B,L,Me,q),Re=xe(Ie,V,Ne,J,Y,q,o),ze=_e(Me),Be=ae(),X=De(t,n,o,h),{slideRegistry:Z}=ye(k,v,B,je,P,Pe),Q=Se(e,n,Z,Re,J,Be,o,S),$={ownerDocument:r,ownerWindow:i,eventHandler:o,containerRect:w,slideRects:T,animation:Ie,axis:E,dragHandler:le(E,e,r,i,q,R(E,i),W,Ie,Re,J,Y,V,o,O,p,m,_,Le,x),eventStore:Be,percentOfView:O,index:V,indexPrevious:Ne,limit:Me,location:W,offsetLocation:K,previousLocation:G,options:a,resizeHandler:fe(t,o,i,n,E,y,C),scrollBody:J,scrollBounds:pe(Me,K,q,J,O),scrollLooper:ge(L,Me,K,[W,K,G,q]),scrollProgress:ze,scrollSnapList:B.map(ze.get),scrollSnaps:B,scrollTarget:Y,scrollTo:Re,slideLooper:Te(E,D,L,te,ne,F,B,K,n),slideFocus:Q,slidesHandler:Ee(t,o,b),slidesInView:X,slideIndexes:Pe,slideRegistry:Z,slidesToScroll:P,target:q,translate:we(E,t)};return $}function je(){let e={},t;function n(e){t=e}function r(t){return e[t]||[]}function i(e){return r(e).forEach(n=>n(t,e)),c}function a(t,n){return e[t]=r(t).concat([n]),c}function o(t,n){return e[t]=r(t).filter(e=>e!==n),c}function s(){e={}}let c={init:n,emit:i,off:o,on:a,clear:s};return c}function B(e){function t(e,t){return F(e,t||{})}function n(n){let r=n.breakpoints||{};return t(n,P(r).filter(t=>e.matchMedia(t).matches).map(e=>r[e]).reduce((e,n)=>t(e,n),{}))}function r(t){return t.map(e=>P(e.breakpoints||{})).reduce((e,t)=>e.concat(t),[]).map(e.matchMedia)}return{mergeOptions:t,optionsAtMedia:n,optionsMediaQueries:r}}function Me(e){let t=[];function n(n,r){return t=r.filter(({options:t})=>e.optionsAtMedia(t).active!==!1),t.forEach(t=>t.init(n,e)),r.reduce((e,t)=>Object.assign(e,{[t.name]:t}),{})}function r(){t=t.filter(e=>e.destroy())}return{init:n,destroy:r}}function V(e,t,n){let r=e.ownerDocument,i=r.defaultView,a=B(i),o=Me(a),s=ae(),c=je(),{mergeOptions:l,optionsAtMedia:u,optionsMediaQueries:d}=a,{on:f,off:p,emit:m}=c,h=O,g=!1,_,v=l(Ne,V.globalOptions),y=l(v),b=[],x,S,C;function w(){let{container:t,slides:n}=y;S=(T(t)?e.querySelector(t):t)||e.children[0];let r=T(n)?S.querySelectorAll(n):n;C=[].slice.call(r||S.children)}function E(t){let n=Ae(e,S,C,r,i,t,c);return t.loop&&!n.slideLooper.canLoop()?E(Object.assign({},t,{loop:!1})):n}function D(e,t){g||(v=l(v,e),y=u(v),b=t||b,w(),_=E(y),d([v,...b.map(({options:e})=>e)]).forEach(e=>s.add(e,`change`,O)),y.active&&(_.translate.to(_.location.get()),_.animation.init(),_.slidesInView.init(),_.slideFocus.init(R),_.eventHandler.init(R),_.resizeHandler.init(R),_.slidesHandler.init(R),_.options.loop&&_.slideLooper.loop(),S.offsetParent&&C.length&&_.dragHandler.init(R),x=o.init(R,b)))}function O(e,t){let n=P();ee(),D(l({startIndex:n},e),t),c.emit(`reInit`)}function ee(){_.dragHandler.destroy(),_.eventStore.clear(),_.translate.clear(),_.slideLooper.clear(),_.resizeHandler.destroy(),_.slidesHandler.destroy(),_.slidesInView.destroy(),_.animation.destroy(),o.destroy(),s.clear()}function k(){g||(g=!0,s.clear(),ee(),c.emit(`destroy`),c.clear())}function te(e,t,n){y.active&&!g&&(_.scrollBody.useBaseFriction().useDuration(t===!0?0:y.duration),_.scrollTo.index(e,n||0))}function ne(e){te(_.index.add(1).get(),e,-1)}function A(e){te(_.index.add(-1).get(),e,1)}function j(){return _.index.add(1).get()!==P()}function M(){return _.index.add(-1).get()!==P()}function N(){return _.scrollSnapList}function re(){return _.scrollProgress.get(_.offsetLocation.get())}function P(){return _.index.get()}function F(){return _.indexPrevious.get()}function ie(){return _.slidesInView.get()}function I(){return _.slidesInView.get(!1)}function oe(){return x}function se(){return _}function L(){return e}function ce(){return S}function le(){return C}let R={canScrollNext:j,canScrollPrev:M,containerNode:ce,internalEngine:se,destroy:k,off:p,on:f,emit:m,plugins:oe,previousScrollSnap:F,reInit:h,rootNode:L,scrollNext:ne,scrollPrev:A,scrollProgress:re,scrollSnapList:N,scrollTo:te,selectedScrollSnap:P,slideNodes:le,slidesInView:ie,slidesNotInView:I};return D(t,n),setTimeout(()=>c.emit(`init`),0),R}var Ne;function Pe(){return(Pe=t((()=>{Ne={align:`center`,axis:`x`,container:null,slides:null,containScroll:`trimSnaps`,direction:`ltr`,slidesToScroll:1,inViewThreshold:0,breakpoints:{},dragFree:!1,dragThreshold:10,loop:!1,skipSnaps:!1,duration:25,startIndex:0,active:!0,watchDrag:!0,watchResize:!0,watchSlides:!0,watchFocus:!0},V.globalOptions=void 0})))()}function Fe(e={},t=[]){let n=(0,H.useRef)(e),r=(0,H.useRef)(t),[i,a]=(0,H.useState)(),[o,s]=(0,H.useState)(),c=(0,H.useCallback)(()=>{i&&i.reInit(n.current,r.current)},[i]);return(0,H.useEffect)(()=>{x(n.current,e)||(n.current=e,c())},[e,c]),(0,H.useEffect)(()=>{C(r.current,t)||(r.current=t,c())},[t,c]),(0,H.useEffect)(()=>{if(b()&&o){V.globalOptions=Fe.globalOptions;let e=V(o,n.current,r.current);return a(e),()=>e.destroy()}a(void 0)},[o,a]),[s,i]}var H;function Ie(){return(Ie=t((()=>{H=s(),Pe(),Fe.globalOptions=void 0})))()}function Le(){let e=J.useContext(Re);if(!e)throw Error(`useCarousel must be used within a <Carousel />`);return e}function U({orientation:e=`horizontal`,opts:t,setApi:n,plugins:r,className:i,children:a,...o}){let[s,c]=Fe({...t,axis:e===`horizontal`?`x`:`y`},r),[u,d]=J.useState(!1),[f,p]=J.useState(!1),m=J.useCallback(e=>{e&&(d(e.canScrollPrev()),p(e.canScrollNext()))},[]),h=J.useCallback(()=>{c?.scrollPrev()},[c]),g=J.useCallback(()=>{c?.scrollNext()},[c]),_=J.useCallback(e=>{e.key===`ArrowLeft`?(e.preventDefault(),h()):e.key===`ArrowRight`&&(e.preventDefault(),g())},[h,g]);return J.useEffect(()=>{c&&n&&n(c)},[c,n]),J.useEffect(()=>{if(c)return m(c),c.on(`reInit`,m),c.on(`select`,m),()=>{c?.off(`select`,m)}},[c,m]),(0,Y.jsx)(Re.Provider,{value:{carouselRef:s,api:c,opts:t,orientation:e||(t?.axis===`y`?`vertical`:`horizontal`),scrollPrev:h,scrollNext:g,canScrollPrev:u,canScrollNext:f},children:(0,Y.jsx)(`div`,{onKeyDownCapture:_,className:l(`relative`,i),role:`region`,"aria-roledescription":`carousel`,"data-slot":`carousel`,...o,children:a})})}function W({className:e,...t}){let{carouselRef:n,orientation:r}=Le();return(0,Y.jsx)(`div`,{ref:n,className:`overflow-hidden`,"data-slot":`carousel-content`,children:(0,Y.jsx)(`div`,{className:l(`flex`,r===`horizontal`?`-ml-4`:`-mt-4 flex-col`,e),...t})})}function G({className:e,...t}){let{orientation:n}=Le();return(0,Y.jsx)(`div`,{role:`group`,"aria-roledescription":`slide`,"data-slot":`carousel-item`,className:l(`min-w-0 shrink-0 grow-0 basis-full`,n===`horizontal`?`pl-4`:`pt-4`,e),...t})}function K({className:e,variant:t=`outline`,size:n=`icon-sm`,...r}){let{orientation:i,scrollPrev:a,canScrollPrev:o}=Le();return(0,Y.jsxs)(m,{"data-slot":`carousel-previous`,variant:t,size:n,className:l(`absolute touch-manipulation rounded-full`,i===`horizontal`?`inset-y-0 -left-12 my-auto`:`-top-12 left-1/2 -translate-x-1/2 rotate-90`,e),disabled:!o,onClick:a,...r,children:[(0,Y.jsx)(u,{}),(0,Y.jsx)(`span`,{className:`sr-only`,children:`Previous slide`})]})}function q({className:e,variant:t=`outline`,size:n=`icon-sm`,...r}){let{orientation:i,scrollNext:a,canScrollNext:o}=Le();return(0,Y.jsxs)(m,{"data-slot":`carousel-next`,variant:t,size:n,className:l(`absolute touch-manipulation rounded-full`,i===`horizontal`?`inset-y-0 -right-12 my-auto`:`-bottom-12 left-1/2 -translate-x-1/2 rotate-90`,e),disabled:!o,onClick:a,...r,children:[(0,Y.jsx)(f,{}),(0,Y.jsx)(`span`,{className:`sr-only`,children:`Next slide`})]})}var J,Y,Re;function ze(){return(ze=t((()=>{J=e(s(),1),c(),Ie(),p(),d(),Y=r(),Re=J.createContext(null)})))()}var Be,X,Z,Q,$,Ve,He,Ue,We,Ge,Ke;function qe(){return(qe=t((()=>{n(),a(),Be=s(),h(),ze(),X=r(),i(),{expect:Z,waitFor:Q}=__STORYBOOK_MODULE_TEST__,$=o.meta({title:`UI/Carousel`,component:U,subcomponents:{CarouselContent:W,CarouselItem:G,CarouselPrevious:K,CarouselNext:q},parameters:{docs:{description:{component:"Carousel shows one or a few slides at a time from a longer set, with previous/next buttons, swipe\nand arrow keys (Embla under the hood). Use it for galleries or featured items where only a few fit.\nGive the carousel an `aria-label`, and leave room at the sides for the buttons. Pass Embla options\nin `opts` (such as `loop`), and read the API with `setApi`. For content the user must compare side\nby side, show a grid or [Table](?path=/docs/ui-table--docs) instead.\n\n@summary slides shown one or a few at a time with previous/next controls"}}}}),Ve=$.story({name:`Default`,render:e=>(0,X.jsxs)(U,{...e,"aria-label":`Featured products`,className:`mx-12 w-64`,children:[(0,X.jsxs)(W,{children:[(0,X.jsx)(G,{"aria-label":`Slide 1 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center text-4xl font-semibold`,children:`1`})})}),(0,X.jsx)(G,{"aria-label":`Slide 2 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center text-4xl font-semibold`,children:`2`})})}),(0,X.jsx)(G,{"aria-label":`Slide 3 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center text-4xl font-semibold`,children:`3`})})})]}),(0,X.jsx)(K,{}),(0,X.jsx)(q,{})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`region`,{name:`Featured products`}),r=e.getByRole(`group`,{name:`Slide 2 of 3`}),i=e.getByRole(`button`,{name:`Previous slide`});await Q(()=>Z(e.getByRole(`button`,{name:`Next slide`})).toBeEnabled()),await Z(i).toBeDisabled(),await t.click(e.getByRole(`button`,{name:`Next slide`})),await Q(()=>Z(i).toBeEnabled()),await Q(()=>Z(Math.abs(r.getBoundingClientRect().right-n.getBoundingClientRect().right)).toBeLessThan(2))}}),He=$.story({name:`Multiple per View`,render:e=>(0,X.jsxs)(U,{...e,"aria-label":`Team members`,opts:{align:`start`},className:`mx-12 w-96`,children:[(0,X.jsxs)(W,{children:[(0,X.jsx)(G,{className:`basis-1/3`,"aria-label":`Ada`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center font-semibold`,children:`Ada`})})}),(0,X.jsx)(G,{className:`basis-1/3`,"aria-label":`Grace`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center font-semibold`,children:`Grace`})})}),(0,X.jsx)(G,{className:`basis-1/3`,"aria-label":`Linus`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center font-semibold`,children:`Linus`})})}),(0,X.jsx)(G,{className:`basis-1/3`,"aria-label":`Margaret`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center font-semibold`,children:`Margaret`})})}),(0,X.jsx)(G,{className:`basis-1/3`,"aria-label":`Alan`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center font-semibold`,children:`Alan`})})})]}),(0,X.jsx)(K,{}),(0,X.jsx)(q,{})]})}),Ue=$.story({name:`Vertical`,render:e=>(0,X.jsxs)(U,{...e,"aria-label":`Announcements`,orientation:`vertical`,className:`my-12 w-64`,children:[(0,X.jsxs)(W,{className:`h-40`,children:[(0,X.jsx)(G,{"aria-label":`Announcement 1 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex h-28 items-center justify-center`,children:`New dashboard is live`})})}),(0,X.jsx)(G,{"aria-label":`Announcement 2 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex h-28 items-center justify-center`,children:`Dark mode is here`})})}),(0,X.jsx)(G,{"aria-label":`Announcement 3 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex h-28 items-center justify-center`,children:`API v2 released`})})})]}),(0,X.jsx)(K,{}),(0,X.jsx)(q,{})]})}),We=$.story({name:`Loop`,render:e=>(0,X.jsxs)(U,{...e,"aria-label":`Testimonials`,opts:{loop:!0},className:`mx-12 w-64`,children:[(0,X.jsxs)(W,{children:[(0,X.jsx)(G,{"aria-label":`Testimonial 1 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-video items-center justify-center`,children:`“Shipped in a day.”`})})}),(0,X.jsx)(G,{"aria-label":`Testimonial 2 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-video items-center justify-center`,children:`“Our team loves it.”`})})}),(0,X.jsx)(G,{"aria-label":`Testimonial 3 of 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-video items-center justify-center`,children:`“Best support ever.”`})})})]}),(0,X.jsx)(K,{}),(0,X.jsx)(q,{})]}),play:async({canvas:e})=>{await Q(()=>Z(e.getByRole(`button`,{name:`Previous slide`})).toBeEnabled())}}),Ge=$.story({name:`With Slide Counter`,render:function(e){let[t,n]=(0,Be.useState)(),[r,i]=(0,Be.useState)(1),[a,o]=(0,Be.useState)(0);return(0,Be.useEffect)(()=>{t&&(o(t.scrollSnapList().length),i(t.selectedScrollSnap()+1),t.on(`select`,()=>i(t.selectedScrollSnap()+1)))},[t]),(0,X.jsxs)(`div`,{className:`mx-12 w-64`,children:[(0,X.jsxs)(U,{...e,"aria-label":`Photos`,setApi:n,children:[(0,X.jsxs)(W,{children:[(0,X.jsx)(G,{"aria-label":`Photo 1`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center text-4xl font-semibold`,children:`1`})})}),(0,X.jsx)(G,{"aria-label":`Photo 2`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center text-4xl font-semibold`,children:`2`})})}),(0,X.jsx)(G,{"aria-label":`Photo 3`,children:(0,X.jsx)(_,{children:(0,X.jsx)(g,{className:`flex aspect-square items-center justify-center text-4xl font-semibold`,children:`3`})})})]}),(0,X.jsx)(K,{}),(0,X.jsx)(q,{})]}),(0,X.jsxs)(`p`,{className:`py-2 text-center text-sm text-muted-foreground`,"aria-live":`polite`,children:[`Slide `,r,` of `,a]})]})},play:async({canvas:e,userEvent:t})=>{await Q(()=>Z(e.getByText(`Slide 1 of 3`)).toBeInTheDocument()),await t.click(e.getByRole(`button`,{name:`Next slide`})),await Q(()=>Z(e.getByText(`Slide 2 of 3`)).toBeInTheDocument())}}),Ke=[`Default`,`MultiplePerView`,`Vertical`,`Loop`,`WithSlideCounter`],Ve.input.parameters={...Ve.input.parameters,docs:{...Ve.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Carousel {...args} aria-label="Featured products" className="mx-12 w-64">
      <CarouselContent>
        <CarouselItem aria-label="Slide 1 of 3">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
              1
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Slide 2 of 3">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
              2
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Slide 3 of 3">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
              3
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
  play: async ({ canvas, userEvent }) => {
    const region = canvas.getByRole("region", { name: "Featured products" })
    const second = canvas.getByRole("group", { name: "Slide 2 of 3" })
    const previous = canvas.getByRole("button", { name: "Previous slide" })
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Next slide" })).toBeEnabled()
    )
    await expect(previous).toBeDisabled()
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }))
    await waitFor(() => expect(previous).toBeEnabled())
    // Slide 2 has scrolled into the visible area of the carousel.
    await waitFor(() =>
      expect(
        Math.abs(
          second.getBoundingClientRect().right -
            region.getBoundingClientRect().right
        )
      ).toBeLessThan(2)
    )
  },
})`,...Ve.input.parameters?.docs?.source},description:{story:`One slide at a time with buttons on both sides; Previous is disabled on the first slide.

@summary to browse a few items one at a time, such as product photos`,...Ve.input.parameters?.docs?.description}}},He.input.parameters={...He.input.parameters,docs:{...He.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple per View",
  render: (args) => (
    <Carousel
      {...args}
      aria-label="Team members"
      opts={{ align: "start" }}
      className="mx-12 w-96"
    >
      <CarouselContent>
        <CarouselItem className="basis-1/3" aria-label="Ada">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Ada
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Grace">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Grace
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Linus">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Linus
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Margaret">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Margaret
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Alan">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Alan
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})`,...He.input.parameters?.docs?.source},description:{story:`Set a \`basis-*\` class on each item to show several slides per view, such as a product row.

@summary to browse a row of items, such as related products`,...He.input.parameters?.docs?.description}}},Ue.input.parameters={...Ue.input.parameters,docs:{...Ue.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Vertical",
  render: (args) => (
    <Carousel
      {...args}
      aria-label="Announcements"
      orientation="vertical"
      className="my-12 w-64"
    >
      <CarouselContent className="h-40">
        <CarouselItem aria-label="Announcement 1 of 3">
          <Card>
            <CardContent className="flex h-28 items-center justify-center">
              New dashboard is live
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Announcement 2 of 3">
          <Card>
            <CardContent className="flex h-28 items-center justify-center">
              Dark mode is here
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Announcement 3 of 3">
          <Card>
            <CardContent className="flex h-28 items-center justify-center">
              API v2 released
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})`,...Ue.input.parameters?.docs?.source},description:{story:`\`orientation="vertical"\` scrolls up and down; give the content a fixed height.

@summary when items scroll up and down in a fixed-height area`,...Ue.input.parameters?.docs?.description}}},We.input.parameters={...We.input.parameters,docs:{...We.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Loop",
  render: (args) => (
    <Carousel
      {...args}
      aria-label="Testimonials"
      opts={{ loop: true }}
      className="mx-12 w-64"
    >
      <CarouselContent>
        <CarouselItem aria-label="Testimonial 1 of 3">
          <Card>
            <CardContent className="flex aspect-video items-center justify-center">
              “Shipped in a day.”
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Testimonial 2 of 3">
          <Card>
            <CardContent className="flex aspect-video items-center justify-center">
              “Our team loves it.”
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Testimonial 3 of 3">
          <Card>
            <CardContent className="flex aspect-video items-center justify-center">
              “Best support ever.”
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Previous slide" })
      ).toBeEnabled()
    )
  },
})`,...We.input.parameters?.docs?.source},description:{story:`\`opts={{ loop: true }}\` wraps from the last slide to the first, so both buttons stay enabled.

@summary when the items have no natural start or end`,...We.input.parameters?.docs?.description}}},Ge.input.parameters={...Ge.input.parameters,docs:{...Ge.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Slide Counter",
  render: function WithSlideCounterRender(args) {
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(1)
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!api) return
      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap() + 1)
      api.on("select", () => setCurrent(api.selectedScrollSnap() + 1))
    }, [api])

    return (
      <div className="mx-12 w-64">
        <Carousel {...args} aria-label="Photos" setApi={setApi}>
          <CarouselContent>
            <CarouselItem aria-label="Photo 1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                  1
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem aria-label="Photo 2">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                  2
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem aria-label="Photo 3">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                  3
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <p
          className="py-2 text-center text-sm text-muted-foreground"
          aria-live="polite"
        >
          Slide {current} of {count}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByText("Slide 1 of 3")).toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }))
    await waitFor(() =>
      expect(canvas.getByText("Slide 2 of 3")).toBeInTheDocument()
    )
  },
})`,...Ge.input.parameters?.docs?.source},description:{story:`\`setApi\` hands you the Embla API, for example to show "Slide 2 of 5" or sync thumbnails.

@summary to show the current position, such as "Slide 2 of 5"`,...Ge.input.parameters?.docs?.description}}}})))()}qe();export{Ve as Default,We as Loop,He as MultiplePerView,Ue as Vertical,Ge as WithSlideCounter,Ke as __namedExportsOrder,$ as default};