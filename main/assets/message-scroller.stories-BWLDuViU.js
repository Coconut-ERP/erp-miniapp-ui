import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-kAvd67qV.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{t as u,yn as d}from"./lucide-react-CL9LHT-7.js";import{r as f,t as p}from"./button-BAlMaQ4r.js";import{i as m,n as h,r as g,t as _}from"./chunk-HBS6WEDP-3kkGalIx.js";import{a as v,n as y,t as b}from"./bubble-BMPk5Edt.js";import{r as x,s as S,t as C}from"./message-CBDndmAV.js";function ee({content:e,scrollEdgeThreshold:t,spacer:n,viewport:r}){if(!r||!e)return Ae;let i=ue({content:e,spacer:n,viewport:r});return{start:r.scrollTop>t,end:i-r.scrollTop-r.clientHeight>t}}function w({content:e,scrollMargin:t,scrollPreviousItemPeek:n,spacer:r,viewport:i,visibleMessageIds:a}){if(!e||!i)return je;let o=i.getBoundingClientRect(),s=o.top+t+n,c=typeof IntersectionObserver>`u`,l=[],u=null;for(let t of T(e,r)){let e=t.dataset.messageId;if(!e)continue;let n=t.dataset.scrollAnchor===`true`,r=n||c?t.getBoundingClientRect():null;(c&&r?r.bottom>s&&r.top<o.bottom:a.has(e))&&l.push(e),n&&r&&r.top<=s+Oe&&(u=e)}return l.length===0&&u===null?je:{currentAnchorId:u,visibleMessageIds:l}}function T(e,t){return Array.from(e.children).filter(e=>e instanceof HTMLElement&&e!==t)}function te(e,t){for(let n=t;n<e.length;n++){let t=e[n];if(t?.dataset.scrollAnchor===`true`)return t}return null}function ne(e,t){for(let n of e)if(n.dataset.scrollAnchor===`true`&&!t.has(n))return n;return null}function re(e,t){let n=0;for(let r=t;r<e.length;r++)if(e[r]?.dataset.scrollAnchor===`true`&&(n+=1,n>1))return!0;return!1}function ie(e){for(let t=e.length-1;t>=0;t--){let n=e[t];if(n?.dataset.scrollAnchor===`true`)return n}return null}function ae({content:e,spacer:t,viewport:n}){let r=n.getBoundingClientRect();for(let n of T(e,t)){if(!n.dataset.messageId)continue;let e=n.getBoundingClientRect();if(e.bottom>r.top&&e.top<r.bottom)return n}return null}function oe({align:e,element:t,scrollMargin:n,spacer:r,viewport:i}){let a=se(t,i),o=t.getBoundingClientRect().height,s=E(r);if(e===`center`){let e=Math.max(0,i.clientHeight-s.start-s.end);return a-s.start-(e-o)/2-n}if(e===`end`)return a-i.clientHeight+o+s.end+n;if(e===`nearest`){let e=a+o,t=i.scrollTop+s.start,r=i.scrollTop+i.clientHeight-s.end;return a>=t&&e<=r?i.scrollTop:a<t?a-s.start-n:e-i.clientHeight+s.end+n}return a-s.start-n}function se(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();return n.top-r.top+t.scrollTop}function ce(e,t){return e.getBoundingClientRect().top-t.getBoundingClientRect().top}function le({content:e,scrollTop:t,spacer:n,viewport:r}){let i=ue({content:e,spacer:n,viewport:r});return t+r.clientHeight-i}function ue({content:e,spacer:t,viewport:n}){let r=T(e,t),i=fe(e),a=n.getBoundingClientRect(),o=n.scrollTop,s=i.start+i.end;for(let e of r){let t=e.getBoundingClientRect();s=Math.max(s,t.bottom-a.top+o+i.end)}return s}function de(e){return Math.max(0,e.scrollHeight-e.clientHeight)}function fe(e){let t=window.getComputedStyle(e);return{end:D(t.paddingBlockEnd||t.paddingBottom),start:D(t.paddingBlockStart||t.paddingTop)}}function E(e){let t=e?.parentElement;return t?fe(t):{end:0,start:0}}function pe(e){if(!e)return 0;let t=window.getComputedStyle(e);return D(t.rowGap===`normal`?t.gap:t.rowGap)}function D(e){if(!e)return 0;let t=Number.parseFloat(e);return Number.isFinite(t)?t:0}function O(e,t){let n=e,r=new Set;return{getSnapshot:()=>n,hasListeners:()=>r.size>0,setSnapshot:e=>{t(n,e)||(n=e,r.forEach(e=>e()))},subscribe:(e,t,n)=>{let i=r.size===0;return r.add(e),i&&t?.(),()=>{r.delete(e),r.size===0&&n?.()}}}}function k(e,t){return O(e,t)}function A(){return O(je,M)}function j(e,t){return e.start===t.start&&e.end===t.end}function M(e,t){return e.currentAnchorId!==t.currentAnchorId||e.visibleMessageIds.length!==t.visibleMessageIds.length?!1:e.visibleMessageIds.every((e,n)=>e===t.visibleMessageIds[n])}function me({autoScroll:e,defaultScrollPosition:t,scrollEdgeThreshold:n,scrollMargin:r,scrollPreviousItemPeek:i}){let a=R.useRef(e),o=R.useRef(!1),s=R.useRef(null),c=R.useRef(!1),l=R.useRef(n),u=R.useRef(0),d=R.useRef(null),f=R.useRef(0),p=R.useRef(e?`following-bottom`:`free-scrolling`),m=R.useRef(new Map),h=R.useRef(null),g=R.useRef(null),_=R.useRef(null),v=R.useRef(i),y=R.useRef(!0),b=R.useRef(null),x=R.useRef(r),S=R.useRef(null),C=R.useRef(0),ee=R.useRef(0),w=R.useRef(null),T=R.useRef(null),te=R.useRef(null),ne=R.useRef(null),re=R.useRef(null),ie=R.useRef(null),ae=R.useRef(null),oe=R.useRef(null),se=R.useRef(null),ce=R.useRef(new Set),le=R.useRef(new WeakSet);return te.current===null&&(te.current=k(t===`end`||t===`last-anchor`,(e,t)=>e===t)),ne.current===null&&(ne.current=k(Ae,j)),se.current===null&&(se.current=A()),a.current=e,l.current=n,x.current=r,v.current=i,{autoScrollRef:a,autoscrollingRef:o,autoscrollingTimeoutRef:re,streamingTurnRef:_,contentRef:s,defaultScrollPositionAppliedRef:c,firstItemRef:d,itemCountRef:u,lastScrollTopRef:f,messageElementsRef:m,modeRef:p,pendingScrollFrameRef:S,pendingScrollToMessageRef:h,prependRestoreRef:g,preserveScrollOnPrependRef:y,pendingDefaultScrollStore:te.current,rootRef:b,scrollEdgeThresholdRef:l,scrollMarginRef:x,scrollPreviousItemPeekRef:v,spacerGapRef:C,spacerHeightRef:ee,spacerRef:w,stateFrameRef:T,stateStore:ne.current,viewportRef:ie,visibilityFrameRef:ae,visibilityObserverRef:oe,visibilityStore:se.current,visibleMessageIdsRef:ce,handledScrollAnchorsRef:le}}function he(e){e.pendingDefaultScrollStore.setSnapshot(!1)}function ge(e){e.defaultScrollPositionAppliedRef.current=!0,he(e)}function _e({refs:e,commitScrollState:t,scheduleStateCommit:n,scheduleVisibilitySync:r}){let{streamingTurnRef:i,autoScrollRef:a,autoscrollingRef:o,autoscrollingTimeoutRef:s,contentRef:c,itemCountRef:l,messageElementsRef:u,modeRef:d,pendingScrollToMessageRef:f,prependRestoreRef:p,scrollMarginRef:m,scrollPreviousItemPeekRef:h,spacerGapRef:g,spacerHeightRef:_,spacerRef:v,viewportRef:y}=e,b=R.useCallback(e=>{s.current!==null&&(window.clearTimeout(s.current),s.current=null),o.current!==e&&(o.current=e,t()),e&&(s.current=window.setTimeout(()=>{s.current=null,o.current=!1,t()},ke))},[t]),x=R.useCallback(e=>{let t=v.current;if(!t)return;let n=Math.max(0,Math.ceil(e));_.current!==n&&(_.current=n,t.hidden=n===0,t.style.height=`${n}px`,t.style.marginTop=n>0?`${-g.current}px`:``)},[]),S=R.useCallback((e,{behavior:r=`auto`,autoscrolling:i=!1}={})=>{let a=y.current;if(!a)return;let o=Math.max(0,e);Math.abs(a.scrollTop-o)<=Oe?(a.scrollTop=o,t()):(i&&b(!0),a.scrollTo({top:o,behavior:r}),n())},[t,n,b]),C=R.useCallback(({behavior:e=`auto`}={})=>y.current?(x(0),i.current=null,d.current=`free-scrolling`,S(0,{behavior:e}),r(),!0):!1,[r,S,x]),ee=R.useCallback(({behavior:e=`auto`}={})=>{let t=y.current;return t?(x(0),i.current=null,d.current=a.current?`following-bottom`:`free-scrolling`,S(de(t),{autoscrolling:!0,behavior:e}),r(),!0):!1},[r,S,x]),w=R.useCallback((e,{align:t=`start`,behavior:n=`auto`,scrollMargin:a=m.current}={},{keepPreviousPeek:o=!1}={})=>{let s=c.current,l=y.current;if(!s||!l||!s.contains(e))return!1;let u=oe({align:t,element:e,scrollMargin:o?a+h.current:a,spacer:v.current,viewport:l}),f=le({content:s,scrollTop:u,spacer:v.current,viewport:l});return x(f),p.current={element:e,viewportTop:ce(e,l)},d.current=o?`anchored-to-message`:`settling-jump`,i.current=o?e:null,S(u,{behavior:n}),r(),!0},[r,S,x]),T=R.useCallback(()=>{let e=i.current;return!e||!e.isConnected||d.current!==`anchored-to-message`?!1:w(e,{align:`start`},{keepPreviousPeek:!0})},[w]),te=R.useCallback((t,n)=>{let r=u.current.get(t);return r?(ge(e),w(r,n)?(f.current=null,!0):(f.current={messageId:t,options:n},!0)):l.current===0&&(f.current={messageId:t,options:n},ge(e),!0)},[w]);return{flushPendingScrollToMessage:R.useCallback(()=>{let t=f.current;if(!t)return!1;let n=u.current.get(t.messageId);return!n||!w(n,t.options)?!1:(f.current=null,ge(e),!0)},[w]),reanchorToAnchoredMessage:T,scrollToElement:w,scrollToEnd:ee,scrollToMessage:te,scrollToStart:C}}function ve(e,t){return R.useCallback(n=>{e.current=n,n&&t()},[e,t])}function ye({autoScroll:e=!1,defaultScrollPosition:t=`end`,scrollEdgeThreshold:n=Te,scrollPreviousItemPeek:r=Ee,scrollMargin:i=De}){let a=me({autoScroll:e,defaultScrollPosition:t,scrollEdgeThreshold:n,scrollMargin:i,scrollPreviousItemPeek:r}),{streamingTurnRef:o,autoScrollRef:s,autoscrollingRef:c,autoscrollingTimeoutRef:l,contentRef:u,defaultScrollPositionAppliedRef:d,firstItemRef:f,itemCountRef:p,lastScrollTopRef:m,messageElementsRef:h,modeRef:g,pendingScrollFrameRef:_,pendingScrollToMessageRef:v,prependRestoreRef:y,preserveScrollOnPrependRef:b,pendingDefaultScrollStore:x,rootRef:S,scrollEdgeThresholdRef:C,scrollMarginRef:oe,scrollPreviousItemPeekRef:le,spacerGapRef:de,spacerHeightRef:fe,spacerRef:E,stateFrameRef:D,stateStore:O,viewportRef:k,visibilityFrameRef:A,visibilityObserverRef:j,visibilityStore:M,visibleMessageIdsRef:ye,handledScrollAnchorsRef:be}=a,N=R.useRef(t);N.current!==t&&(N.current=t,d.current=!1);let xe=R.useCallback(e=>{let t=S.current,n=k.current,r=[e.start&&`start`,e.end&&`end`].filter(Boolean).join(` `),i=c.current;for(let e of[t,n])e&&(r?e.setAttribute(`data-scrollable`,r):e.removeAttribute(`data-scrollable`),e.toggleAttribute(`data-autoscrolling`,i))},[]),Se=R.useCallback(e=>{let t=k.current?.scrollTop??0,n=t<m.current-Oe;m.current=t,s.current&&!e.end&&g.current!==`settling-jump`&&g.current!==`anchored-to-message`?g.current=`following-bottom`:g.current===`following-bottom`&&e.end&&n&&!c.current&&(g.current=`free-scrolling`)},[]),P=R.useCallback(()=>{let e=ee({content:u.current,scrollEdgeThreshold:C.current,spacer:E.current,viewport:k.current});Se(e);let t=g.current===`following-bottom`?{...e,end:!1}:e;xe(t),O.setSnapshot(t)},[Se,O,xe]),F=R.useCallback(()=>{D.current===null&&(D.current=window.requestAnimationFrame(()=>{D.current=null,P()}))},[P]),I=R.useCallback(()=>{M.hasListeners()&&A.current===null&&(A.current=window.requestAnimationFrame(()=>{A.current=null,M.hasListeners()&&M.setSnapshot(w({content:u.current,scrollMargin:oe.current,scrollPreviousItemPeek:le.current,spacer:E.current,viewport:k.current,visibleMessageIds:ye.current}))}))},[M]),{flushPendingScrollToMessage:Ce,reanchorToAnchoredMessage:we,scrollToElement:L,scrollToEnd:z,scrollToMessage:ke,scrollToStart:B}=_e({refs:a,commitScrollState:P,scheduleStateCommit:F,scheduleVisibilitySync:I}),Ae=R.useCallback(()=>{let e=y.current,t=k.current;if(!e||!t||!e.element.isConnected)return!1;let n=ce(e.element,t)-e.viewportTop;return Math.abs(n)<=Oe?!1:(t.scrollTop+=n,e.viewportTop=ce(e.element,t),F(),I(),!0)},[F,I]),V=R.useCallback(()=>{let e=u.current,t=k.current;if(!e||!t){y.current=null;return}let n=ae({content:e,spacer:E.current,viewport:t});y.current=n?{element:n,viewportTop:ce(n,t)}:null},[]),Me=R.useCallback(()=>{_.current===null&&(_.current=window.requestAnimationFrame(()=>{_.current=null,Ce()&&V()}))},[V,Ce]),H=R.useCallback(()=>{if(!t||d.current||p.current===0)return!1;let e=!1;if(t===`last-anchor`){let t=u.current,n=k.current,r=t&&n?ie(T(t,E.current)):null;if(!t||!n||!r)e=z({behavior:`auto`});else{let i=se(r,n);e=ue({content:t,spacer:E.current,viewport:n})-i<=n.clientHeight?z({behavior:`auto`}):L(r,{align:`start`},{keepPreviousPeek:!0})}}else e=t===`end`?z({behavior:`auto`}):B({behavior:`auto`});return e?(ge(a),!0):!1},[t,L,z,B]),Ne=R.useCallback(()=>{let e=u.current;if(!e)return;let t=T(e,E.current),n=p.current,r=f.current;p.current=t.length,f.current=t[0]??null,(()=>{if(Ce())return;if(n===0){if(H()||t.length>0&&s.current&&z({behavior:`auto`}))return;P(),I();return}let e=r?t.indexOf(r):-1;if(b.current&&e>0)Ae();else{if(t.length>n){let e=te(t,n);if(e){if(s.current&&g.current===`following-bottom`&&re(t,n)){z({behavior:`auto`});return}L(e,{align:`start`},{keepPreviousPeek:!0}),be.current.add(e);return}}if(t.length===n){let e=ne(t,be.current);if(e){L(e,{align:`start`},{keepPreviousPeek:!0}),be.current.add(e);return}}g.current===`following-bottom`&&s.current?z({behavior:`auto`}):(P(),I())}})(),V()},[H,V,P,Ce,Ae,I,L,z]),U=R.useCallback(()=>{if(g.current===`following-bottom`&&s.current){z({behavior:`auto`});return}let e=fe.current;we()?s.current&&e>0&&fe.current===0&&z({behavior:`auto`}):(F(),I())},[we,F,I,z]),W=R.useCallback(()=>{let e=k.current;if(e&&M.hasListeners()){if(typeof IntersectionObserver>`u`){I();return}j.current||=new IntersectionObserver(e=>{for(let t of e){let e=t.target.dataset.messageId;e&&(t.isIntersecting?ye.current.add(e):ye.current.delete(e))}I()},{root:e,rootMargin:`${-(oe.current+le.current)}px 0px 0px 0px`,threshold:[0,.01,.5,1]}),h.current.forEach(e=>{j.current?.observe(e)}),I()}},[I,M]),G=R.useCallback(()=>{A.current!==null&&(window.cancelAnimationFrame(A.current),A.current=null),j.current?.disconnect(),j.current=null,ye.current.clear(),M.setSnapshot(je)},[M]),Pe=R.useCallback((e,t,n)=>{t?(h.current.set(e,t),j.current?.observe(t),I(),v.current?.messageId===e&&Me()):n&&h.current.get(e)===n&&(h.current.delete(e),ye.current.delete(e),j.current?.unobserve(n),I())},[Me,I]),K=R.useCallback(()=>{(g.current===`following-bottom`||g.current===`anchored-to-message`||g.current===`settling-jump`)&&(o.current=null,g.current=`free-scrolling`)},[]),q=R.useCallback(()=>xe(O.getSnapshot()),[O,xe]),J=ve(S,q),Fe=ve(k,q),Ie=R.useCallback(e=>{u.current=e},[]),Y=R.useCallback(e=>{E.current=e,de.current=pe(e?.parentElement??null)},[]),Le=R.useCallback(()=>{P(),I(),V()},[V,P,I]),Re=R.useMemo(()=>({handleContentChange:Ne,handleResize:U,observeVisibility:W,pendingDefaultScrollStore:x,preserveScrollOnPrependRef:b,scrollToEnd:z,scrollToMessage:ke,scrollToStart:B,setContentElement:Ie,setRootElement:J,setSpacerElement:Y,setViewportElement:Fe,stateStore:O,syncAfterScroll:Le,unobserveVisibility:G,userScrollIntent:K,viewportRef:k,visibilityStore:M}),[Ne,U,W,x,z,ke,B,Ie,J,Y,Fe,O,Le,G,K,M]);return R.useLayoutEffect(()=>{H()||p.current===0&&he(a)},[H]),R.useEffect(()=>()=>{D.current!==null&&(window.cancelAnimationFrame(D.current),D.current=null),A.current!==null&&(window.cancelAnimationFrame(A.current),A.current=null),l.current!==null&&(window.clearTimeout(l.current),l.current=null),_.current!==null&&(window.cancelAnimationFrame(_.current),_.current=null),j.current?.disconnect(),j.current=null},[]),R.useLayoutEffect(()=>{e&&g.current===`following-bottom`&&p.current>0?z({behavior:`auto`}):P()},[e,P,z]),{context:Re,registerMessage:Pe}}function be(e){let t=R.useRef(e);return t.current=e,t}function N(){let e=R.useContext(V);if(!e)throw Error(`useMessageScroller must be used within a MessageScroller.`);return e}function xe(){let e=R.useContext(Me);if(!e)throw Error(`MessageScrollerItem must be used within a MessageScroller.`);return e}function Se({autoScroll:e=!1,children:t,defaultScrollPosition:n=`end`,scrollEdgeThreshold:r,scrollPreviousItemPeek:i,scrollMargin:a}){let{context:o,registerMessage:s}=ye({autoScroll:e,defaultScrollPosition:n,scrollEdgeThreshold:r,scrollPreviousItemPeek:i,scrollMargin:a});return(0,z.jsx)(V.Provider,{value:o,children:(0,z.jsx)(Me.Provider,{value:s,children:t})})}function P(){let{pendingDefaultScrollStore:e}=N();return R.useSyncExternalStore(e.subscribe,e.getSnapshot,e.getSnapshot)}function F({children:e,...t}){let{setRootElement:n}=N(),r=P();return(0,z.jsx)(`div`,{ref:n,...t,...r?{"data-pending-scroll":``}:null,children:e})}function I({"aria-label":e,children:t,onKeyDown:n,onScroll:r,onTouchMove:i,onWheel:a,preserveScrollOnPrepend:o=!0,ref:s,role:c,tabIndex:l,...u}){let{handleResize:d,preserveScrollOnPrependRef:f,setViewportElement:p,syncAfterScroll:m,userScrollIntent:h,viewportRef:_}=N(),v=P();f.current=o;let y=R.useCallback(e=>{p(e),g(s)?.(e)},[s,p]);function b(e){m(),r?.(e)}function x(e){h(),a?.(e)}function S(e){h(),i?.(e)}function C(e){B.has(e.key)&&h(),n?.(e)}return R.useEffect(()=>{let e=_.current;if(!e||typeof ResizeObserver>`u`)return;let t=0,n=new ResizeObserver(()=>{window.cancelAnimationFrame(t),t=window.requestAnimationFrame(d)});return n.observe(e),()=>{window.cancelAnimationFrame(t),n.disconnect()}},[d,_]),(0,z.jsx)(`div`,{ref:y,role:c??`region`,"aria-label":e??`Messages`,tabIndex:l??0,onKeyDown:C,onScroll:b,onTouchMove:S,onWheel:x,...u,...v?{"data-pending-scroll":``}:null,children:t})}function Ce({"aria-relevant":e,children:t,ref:n,role:r,spacerClassName:i,...a}){let{handleContentChange:o,handleResize:s,setContentElement:c,setSpacerElement:l}=N(),u=R.useRef(null),d=R.useCallback(e=>{u.current=e,c(e),g(n)?.(e)},[n,c]);return R.useLayoutEffect(()=>{let e=u.current;if(!e||(o(),typeof MutationObserver>`u`))return;let t=new MutationObserver(()=>{o()});return t.observe(e,{childList:!0}),()=>t.disconnect()},[o]),R.useEffect(()=>{let e=u.current;if(!e||typeof ResizeObserver>`u`)return;let t=0,n=new ResizeObserver(()=>{window.cancelAnimationFrame(t),t=window.requestAnimationFrame(s)});return n.observe(e),()=>{window.cancelAnimationFrame(t),n.disconnect()}},[s]),(0,z.jsxs)(`div`,{ref:d,role:r??`log`,"aria-relevant":e??`additions`,...a,children:[t,(0,z.jsx)(`div`,{ref:l,"aria-hidden":`true`,"data-message-scroller-spacer":``,hidden:!0,className:i})]})}function we({messageId:e,ref:t,scrollAnchor:n=!1,...r}){let i=xe(),a=R.useRef(null),o=R.useCallback(n=>{let r=a.current;a.current=n,e&&i(e,n,r),g(t)?.(n)},[e,t,i]);return(0,z.jsx)(`div`,{ref:o,"data-message-id":e,"data-scroll-anchor":n?`true`:`false`,...r})}function L({behavior:e=`smooth`,children:t,direction:n=`end`,onClick:r,render:i,tabIndex:a,type:o=`button`,...s}){let{scrollToEnd:c,scrollToStart:l,stateStore:u}=N(),d=be(r),f=R.useCallback(e=>u.subscribe(e),[u]),p=R.useCallback(()=>{let e=u.getSnapshot();return n===`start`?e.start:e.end},[n,u]),m=R.useSyncExternalStore(f,p,p),g=R.useCallback(t=>{m&&(d.current?.(t),t.defaultPrevented||(t.currentTarget.blur(),n===`start`?l({behavior:e}):c({behavior:e})))},[e,n,m,d,c,l]);return _({defaultTagName:`button`,props:h({type:o,inert:!m,tabIndex:m?a:-1,children:t??(0,z.jsxs)(`span`,{children:[`Scroll to `,n]}),onClick:g},s),render:i,state:{active:m,direction:n},stateAttributesMapping:{active:e=>({"data-active":e?`true`:`false`})}})}var R,z,Te,Ee,De,Oe,ke,B,Ae,je,V,Me,H;function Ne(){return(Ne=t((()=>{m(),R=e(s(),1),z=r(),Te=8,Ee=64,De=0,Oe=.5,ke=180,B=new Set([`ArrowDown`,`ArrowUp`,`End`,`Home`,`PageDown`,`PageUp`,` `]),Ae={start:!1,end:!1},je={currentAnchorId:null,visibleMessageIds:[]},V=R.createContext(null),Me=R.createContext(null),H={Provider:Se,Root:F,Viewport:I,Content:Ce,Item:we,Button:L}})))()}function U(e){return(0,J.jsx)(H.Provider,{...e})}function W({className:e,...t}){return(0,J.jsx)(H.Root,{"data-slot":`message-scroller`,className:l(`group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden`,e),...t})}function G({className:e,...t}){return(0,J.jsx)(H.Viewport,{"data-slot":`message-scroller-viewport`,className:l(`size-full min-h-0 min-w-0 scroll-fade-b scrollbar-thin scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-thumb-transparent data-autoscrolling:scrollbar-track-transparent data-pending-scroll:invisible`,e),...t})}function Pe({className:e,...t}){return(0,J.jsx)(H.Content,{"data-slot":`message-scroller-content`,className:l(`flex h-max min-h-full flex-col gap-8`,e),...t})}function K({className:e,scrollAnchor:t=!1,...n}){return(0,J.jsx)(H.Item,{"data-slot":`message-scroller-item`,scrollAnchor:t,className:l(`min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]`,e),...n})}function q({direction:e=`end`,className:t,children:n,render:r,variant:i=`secondary`,size:a=`icon-sm`,...o}){return(0,J.jsx)(H.Button,{"data-slot":`message-scroller-button`,"data-direction":e,"data-variant":i,"data-size":a,direction:e,className:l(`absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-[translate,scale,opacity] duration-200 hover:bg-muted hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180`,t),render:r??(0,J.jsx)(p,{variant:i,size:a}),...o,children:n??(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(d,{}),(0,J.jsx)(`span`,{className:`sr-only`,children:e===`end`?`Scroll to end`:`Scroll to start`})]})})}var J;function Fe(){return(Fe=t((()=>{s(),Ne(),c(),f(),u(),J=r()})))()}var Ie,Y,Le,Re,ze,X,Z,Q,$,Be;function Ve(){return(Ve=t((()=>{n(),a(),Ie=s(),v(),f(),S(),Fe(),Y=r(),i(),{expect:Le,waitFor:Re}=__STORYBOOK_MODULE_TEST__,ze=o.meta({title:`UI/Message Scroller`,component:W,subcomponents:{MessageScrollerProvider:U,MessageScrollerViewport:G,MessageScrollerContent:Pe,MessageScrollerItem:K,MessageScrollerButton:q},parameters:{docs:{description:{component:'Message Scroller is the scrolling area of a chat. `MessageScrollerProvider` holds the scroll state\n(`defaultScrollPosition`, `autoScroll`); inside it `MessageScroller` > `MessageScrollerViewport` (a\nfocusable region named "Messages") > `MessageScrollerContent` (a `log`) > one `MessageScrollerItem`\nper [Message](?path=/docs/ui-message--docs). `MessageScrollerButton` appears when there is more to\nsee and jumps to the end (or start). The `useMessageScroller` hook scrolls from code. For any other\nscrolling panel use [Scroll Area](?path=/docs/ui-scroll-area--docs).\n\nProps: those of `MessageScroller.Root` from `@shadcn/react`, plus `className`.\n\n@summary the scrolling area of a chat, opened at the latest message'}}}}),X=ze.story({name:`Default`,render:e=>(0,Y.jsx)(U,{children:(0,Y.jsxs)(W,{...e,className:`h-80 w-96 rounded-lg border`,children:[(0,Y.jsx)(G,{className:`p-4`,children:(0,Y.jsx)(Pe,{children:[{id:`m1`,align:`end`,text:`Can you help me plan a weekend in Lisbon?`},{id:`m2`,align:`start`,text:`Of course. Are you more into food, history or beaches?`},{id:`m3`,align:`end`,text:`Food, mostly. And a bit of history.`},{id:`m4`,align:`start`,text:`Start Saturday at Time Out Market, then walk up to Alfama.`},{id:`m5`,align:`start`,text:`Castelo de São Jorge is at the top, with the best view.`},{id:`m6`,align:`end`,text:`And Sunday?`},{id:`m7`,align:`start`,text:`Take the 15E tram to Belém for pastéis and the monastery.`},{id:`m8`,align:`end`,text:`Perfect, thanks!`}].map(e=>(0,Y.jsx)(K,{messageId:e.id,children:(0,Y.jsx)(C,{align:e.align,children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{variant:e.align===`end`?`default`:`muted`,children:(0,Y.jsx)(y,{children:e.text})})})})},e.id))})}),(0,Y.jsx)(q,{})]})})}),Z=ze.story({name:`Start at Top`,render:e=>(0,Y.jsx)(U,{defaultScrollPosition:`start`,children:(0,Y.jsxs)(W,{...e,className:`h-64 w-96 rounded-lg border`,children:[(0,Y.jsx)(G,{className:`p-4`,children:(0,Y.jsx)(Pe,{children:[`Kickoff: the team agreed to ship the beta on May 2.`,`Design shared the final onboarding screens.`,`Backend flagged a risk with the billing migration.`,`QA asked for two extra days of regression testing.`,`Product moved the launch to May 6.`,`Marketing will update the announcement post.`,`Next sync is Thursday at 10:00.`].map((e,t)=>(0,Y.jsx)(K,{children:(0,Y.jsx)(C,{children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{variant:`muted`,children:(0,Y.jsx)(y,{children:e})})})})},t))})}),(0,Y.jsx)(q,{})]})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`region`,{name:`Messages`}),r=e.getByRole(`button`,{name:`Scroll to end`,hidden:!0});await Re(()=>Le(r).toHaveAttribute(`data-active`,`true`)),await t.click(r),await Re(()=>Le(n.scrollTop).toBeGreaterThan(0))}}),Q=ze.story({name:`Auto Scroll`,render:function(e){let[t,n]=(0,Ie.useState)([`Hi! How can I help?`,`Ask me anything about your account.`]);return(0,Y.jsx)(U,{autoScroll:!0,children:(0,Y.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,Y.jsxs)(W,{...e,className:`h-64 rounded-lg border`,children:[(0,Y.jsx)(G,{className:`p-4`,children:(0,Y.jsx)(Pe,{children:t.map((e,t)=>(0,Y.jsx)(K,{children:(0,Y.jsx)(C,{children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{variant:`muted`,children:(0,Y.jsx)(y,{children:e})})})})},t))})}),(0,Y.jsx)(q,{})]}),(0,Y.jsx)(p,{variant:`outline`,onClick:()=>n(e=>[...e,`Update ${e.length-1}: your order has shipped.`]),children:`Receive message`})]})})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Receive message`})),await Le(await e.findByText(`Update 1: your order has shipped.`)).toBeInTheDocument()}}),$=ze.story({name:`Last Anchor`,render:e=>(0,Y.jsx)(U,{defaultScrollPosition:`last-anchor`,children:(0,Y.jsxs)(W,{...e,className:`h-64 w-96 rounded-lg border`,children:[(0,Y.jsx)(G,{className:`p-4`,children:(0,Y.jsxs)(Pe,{children:[(0,Y.jsx)(K,{children:(0,Y.jsx)(C,{align:`end`,children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{children:(0,Y.jsx)(y,{children:`What does our refund policy say?`})})})})}),(0,Y.jsx)(K,{children:(0,Y.jsx)(C,{children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{variant:`muted`,children:(0,Y.jsx)(y,{children:`Customers can ask for a full refund within 30 days of purchase.`})})})})}),(0,Y.jsx)(K,{scrollAnchor:!0,children:(0,Y.jsx)(C,{align:`end`,children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{children:(0,Y.jsx)(y,{children:`And for annual plans?`})})})})}),(0,Y.jsx)(K,{children:(0,Y.jsx)(C,{children:(0,Y.jsx)(x,{children:(0,Y.jsx)(b,{variant:`ghost`,children:(0,Y.jsx)(y,{children:`Annual plans are refunded pro rata for the unused months. The request has to come from an account owner, and the refund goes back to the original payment method within 5–10 business days. Discounts from the first year are not refunded. If the plan was bought through a reseller, the reseller handles the refund under their own terms, which may differ from ours.`})})})})})]})}),(0,Y.jsx)(q,{})]})})}),Be=[`Default`,`StartAtTop`,`AutoScroll`,`LastAnchor`],X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <MessageScrollerProvider>
      <MessageScroller {...args} className="h-80 w-96 rounded-lg border">
        <MessageScrollerViewport className="p-4">
          <MessageScrollerContent>
            {[
              {
                id: "m1",
                align: "end",
                text: "Can you help me plan a weekend in Lisbon?",
              },
              {
                id: "m2",
                align: "start",
                text: "Of course. Are you more into food, history or beaches?",
              },
              {
                id: "m3",
                align: "end",
                text: "Food, mostly. And a bit of history.",
              },
              {
                id: "m4",
                align: "start",
                text: "Start Saturday at Time Out Market, then walk up to Alfama.",
              },
              {
                id: "m5",
                align: "start",
                text: "Castelo de São Jorge is at the top, with the best view.",
              },
              { id: "m6", align: "end", text: "And Sunday?" },
              {
                id: "m7",
                align: "start",
                text: "Take the 15E tram to Belém for pastéis and the monastery.",
              },
              { id: "m8", align: "end", text: "Perfect, thanks!" },
            ].map((message) => (
              <MessageScrollerItem key={message.id} messageId={message.id}>
                <Message align={message.align as "start" | "end"}>
                  <MessageContent>
                    <Bubble
                      variant={message.align === "end" ? "default" : "muted"}
                    >
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
})`,...X.input.parameters?.docs?.source},description:{story:`A conversation longer than its box. It opens at the latest message; scrolling up shows a button to
jump back to the end.

@summary for a chat that opens at the latest message`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Start at Top",
  render: (args) => (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller {...args} className="h-64 w-96 rounded-lg border">
        <MessageScrollerViewport className="p-4">
          <MessageScrollerContent>
            {[
              "Kickoff: the team agreed to ship the beta on May 2.",
              "Design shared the final onboarding screens.",
              "Backend flagged a risk with the billing migration.",
              "QA asked for two extra days of regression testing.",
              "Product moved the launch to May 6.",
              "Marketing will update the announcement post.",
              "Next sync is Thursday at 10:00.",
            ].map((text, index) => (
              <MessageScrollerItem key={index}>
                <Message>
                  <MessageContent>
                    <Bubble variant="muted">
                      <BubbleContent>{text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Messages" })
    const button = canvas.getByRole("button", {
      name: "Scroll to end",
      hidden: true,
    })
    await waitFor(() => expect(button).toHaveAttribute("data-active", "true"))
    await userEvent.click(button)
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0))
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`A history the user reads from the top, such as a shared transcript. It opens at the start and the
button jumps to the end.

@summary for a history users read from the start, such as a shared transcript`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Auto Scroll",
  render: function AutoScrollRender(args) {
    const [messages, setMessages] = useState([
      "Hi! How can I help?",
      "Ask me anything about your account.",
    ])

    return (
      <MessageScrollerProvider autoScroll>
        <div className="flex w-96 flex-col gap-2">
          <MessageScroller {...args} className="h-64 rounded-lg border">
            <MessageScrollerViewport className="p-4">
              <MessageScrollerContent>
                {messages.map((text, index) => (
                  <MessageScrollerItem key={index}>
                    <Message>
                      <MessageContent>
                        <Bubble variant="muted">
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
          <Button
            variant="outline"
            onClick={() =>
              setMessages((current) => [
                ...current,
                \`Update \${current.length - 1}: your order has shipped.\`,
              ])
            }
          >
            Receive message
          </Button>
        </div>
      </MessageScrollerProvider>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Receive message" })
    )
    await expect(
      await canvas.findByText("Update 1: your order has shipped.")
    ).toBeInTheDocument()
  },
})`,...Q.input.parameters?.docs?.source},description:{story:`While the assistant streams or new messages arrive, \`autoScroll\` keeps the view pinned to the end,
unless the user has scrolled up to read.

@summary while the assistant streams or new messages arrive`,...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Last Anchor",
  render: (args) => (
    <MessageScrollerProvider defaultScrollPosition="last-anchor">
      <MessageScroller {...args} className="h-64 w-96 rounded-lg border">
        <MessageScrollerViewport className="p-4">
          <MessageScrollerContent>
            <MessageScrollerItem>
              <Message align="end">
                <MessageContent>
                  <Bubble>
                    <BubbleContent>
                      What does our refund policy say?
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem>
              <Message>
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>
                      Customers can ask for a full refund within 30 days of
                      purchase.
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem scrollAnchor>
              <Message align="end">
                <MessageContent>
                  <Bubble>
                    <BubbleContent>And for annual plans?</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem>
              <Message>
                <MessageContent>
                  <Bubble variant="ghost">
                    <BubbleContent>
                      Annual plans are refunded pro rata for the unused months.
                      The request has to come from an account owner, and the
                      refund goes back to the original payment method within
                      5–10 business days. Discounts from the first year are not
                      refunded. If the plan was bought through a reseller, the
                      reseller handles the refund under their own terms, which
                      may differ from ours.
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
})`,...$.input.parameters?.docs?.source},description:{story:`Open at the user's last question instead of the very end, so a long answer is read from its start.
Mark the question's item with \`scrollAnchor\` and use \`defaultScrollPosition="last-anchor"\`.

@summary so a long answer is read from its start, not its end`,...$.input.parameters?.docs?.description}}}})))()}Ve();export{Q as AutoScroll,X as Default,$ as LastAnchor,Z as StartAtTop,Be as __namedExportsOrder,ze as default};