import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,j as a,n as o,r as s,z as c}from"./iframe-DaeI-I_N.js";import{n as l,t as u}from"./dist-B1ljAZPu.js";import{n as d,t as f}from"./formatErrorMessage-7zIbBNLO.js";import{r as p,t as m}from"./useRenderElement-BYRCeprV.js";import{n as h,t as g}from"./useStableCallback-DrmQLSrO.js";import{n as _,t as v}from"./useBaseUiId-nu3tlOwd.js";import{N as y,O as b,d as x,j as S,u as C}from"./reason-parts-DKRPARVr.js";import{p as ee,u as w}from"./floating-ui.utils.dom-C4H73stC.js";import{n as T,t as E}from"./useButton-C8T6ESVG.js";import{n as D,t as O}from"./useTimeout-CjILPpid.js";import{n as te,t as ne}from"./useOpenChangeComplete-sJp_xcpR.js";import{r as k,t as A}from"./button-BCLSeW1Q.js";import{dt as re,lt as ie,st as j,ut as ae}from"./composite-DrexQtJl.js";import{M as oe,_ as M,a as se,f as ce,g as le,i as ue,j as de,n as fe,o as pe,r as me,s as he,t as ge}from"./ReactStore-DdKmM_BQ.js";import{a as _e,i as ve,n as ye,o as be,r as xe,t as Se}from"./safePolygon-BVi7xx0m.js";import{C as Ce,D as we,E as Te,O as Ee,T as De,_ as Oe,a as ke,c as Ae,d as N,f as je,g as Me,h as Ne,i as Pe,l as Fe,m as Ie,o as Le,p as Re,r as ze,u as Be,w as Ve}from"./FloatingRootStore-DNYOplx3.js";import{c as He,l as Ue,o as We,r as Ge,s as Ke,t as qe}from"./useOpenInteractionType-BEM1bNGr.js";import{n as Je,t as Ye}from"./useClick-CB_UxhDJ.js";import{n as Xe,r as Ze,t as Qe}from"./store-BgYVA8NO.js";import{n as $e,t as et}from"./usePopupHandleStore-vatPyXOm.js";import{d as tt,i as nt,n as rt,r as it,t as at,u as ot}from"./usePositioner-DGGd4VWz.js";import{n as st,t as ct}from"./ToolbarRootContext-B0BBZ1Wr.js";import{a as lt,d as ut}from"./composite-CL4tAYoP.js";import{n as dt,t as ft}from"./inertValue-B86Ns4KH.js";import{n as pt,t as mt}from"./useTriggerSwitchTransition-DdJ4qM30.js";import{n as ht,t as gt}from"./useAnchoredPopupScrollLock-DlBO1L40.js";import{n as _t,t as vt}from"./useTriggerFocusGuards-BQWoTdsb.js";import{d as yt,o as bt,t as xt}from"./field-De0DzjYF.js";import{n as St,t as Ct}from"./input-CHOCQEe1.js";function P(e){let t=wt.useContext(Tt);if(t===void 0&&!e)throw Error(f(47));return t}var wt,Tt;function F(){return(F=t((()=>{d(),wt=e(c(),1),Tt=wt.createContext(void 0)})))()}function Et(e,t,n,r=!1){let i={...Qe(t,n,r),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return i.open&&e?.mounted===void 0&&(i.mounted=!0),i}function Dt(e){return{popupRef:I.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:I.createRef(),beforeTriggerFocusGuardRef:I.createRef(),beforeContentFocusGuardRef:I.createRef(),stickIfOpenTimeout:new O,stickIfOpen:!0,triggerElements:e}}var I,Ot,kt,At;function jt(){return(jt=t((()=>{I=e(c(),1),Ot=e(a(),1),fe(),D(),x(),N(),Xe(),Pe(),M(),kt={...Ze,disabled:e=>e.disabled,instantType:e=>e.instantType===`trigger-change`&&!Ze.open(e)?void 0:e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,isPressOpenedByTrigger:(e,t)=>e.openChangeReason===`trigger-press`&&Ze.isOpenedByTrigger(e,t),isTouchPressOpen:(e,t)=>t&&e.openMethod===`touch`&&e.openChangeReason===`trigger-press`,hasTriggerFocusGuards:(e,t)=>Ze.isOpenedByTrigger(e,t)&&!e.focusManagerModal,modal:e=>e.modal,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},At=class extends ge{constructor(e,t,n){let r=new ze;super(Et(e,r,t,n),Dt(r),kt)}setOpen=(e,t)=>{let n=t.reason===b,r=t.reason===`trigger-press`&&t.event.detail===0,i=!e&&(t.reason===`escape-key`||t.reason==null),a=Ae(t),o=this.select(`activeTriggerId`);if(!e&&t.reason===`close-press`&&t.trigger==null&&o!=null&&(t.trigger=this.context.triggerElements.getById(o)??this.select(`activeTriggerElement`)??void 0),this.context.onOpenChange?.(e,t),t.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(e,t);let s=()=>{let n=Be(this.state,e,t.trigger,a());n.openChangeReason=t.reason,this.update(n)};n?(this.context.stickIfOpen=!0,this.context.stickIfOpenTimeout.start(500,()=>{this.context.stickIfOpen=!1}),Ot.flushSync(s)):s();let c;r?c=`click`:i?c=`dismiss`:t.reason===`focus-out`&&(c=`focus`),this.set(`instantType`,c)}}})))()}function Mt(e){return P(!0)?(0,R.jsx)(Ft,{props:e}):(0,R.jsx)(Te,{children:(0,R.jsx)(Ft,{props:e})})}function Nt(e,t){let n=Ne((e,n)=>new At(t,e,n));return L.useEffect(()=>n.context.stickIfOpenTimeout.disposeEffect(),[n]),n}function Pt({store:e,modal:t}){let n=e.useState(`floatingRootContext`),r=Ve(n,{outsidePressEvent:{mouse:t===`trap-focus`?`sloppy`:`intentional`,touch:`sloppy`}}),i=r.reference,a=r.floating;return Ie(e,{activeTriggerProps:i,inactiveTriggerProps:i,popupProps:a}),null}var L,R,Ft;function It(){return(It=t((()=>{L=e(c(),1),se(),Ce(),we(),F(),jt(),y(),x(),N(),R=r(),Ft=me(function({props:e}){let{children:t,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:a,modal:o=!1,handle:s,triggerId:c,defaultTriggerId:l=null}=e,u=Nt(s,{modal:o,open:r,openProp:n,activeTriggerId:l,triggerIdProp:c});u.useControlledProp(`openProp`,n),u.useControlledProp(`triggerIdProp`,c);let d=u.useState(`open`),f=u.useState(`mounted`),p=u.useState(`payload`);u.useContextCallback(`onOpenChange`,i),u.useContextCallback(`onOpenChangeComplete`,a),Me(u,d),je(u);let{forceUnmount:m}=Re(d,u,()=>{u.context.stickIfOpen=!0,u.set(`openChangeReason`,null)});u.useSyncedValues({modal:o}),L.useEffect(()=>{d||u.context.stickIfOpenTimeout.clear()},[u,d]),L.useImperativeHandle(e.actionsRef,()=>({unmount:m,close:()=>u.setOpen(!1,S(C))}),[m,u]);let h=d||f||s!=null;return(0,R.jsxs)(Tt.Provider,{value:u,children:[s&&(0,R.jsx)(Le,{handle:s,store:u}),h&&(0,R.jsx)(Pt,{store:u,modal:o}),typeof t==`function`?t({payload:p}):t]})})})))()}var z,B,Lt;function Rt(){return(Rt=t((()=>{d(),z=e(c(),1),g(),se(),F(),E(),j(),m(),M(),Se(),Ye(),xe(),v(),oe(),et(),N(),vt(),qe(),B=r(),Lt=ue(function(e,t){let{render:n,className:r,style:i,disabled:a=!1,nativeButton:o=!0,handle:s,payload:c,openOnHover:l=!1,delay:u=300,closeDelay:d=0,id:m,...g}=e,v=P(!0),y=$e(s)??v;if(!y)throw Error(f(74));let b=_(m),x=y.useState(`isTriggerActive`,b),S=y.useState(`floatingRootContext`),C=y.useState(`isOpenedByTrigger`,b),ee=y.useState(`triggerPopupId`,b),w=z.useRef(null),{registerTrigger:E,isMountedByThisTrigger:D}=Oe(b,w,y,{payload:c,disabled:a,openOnHover:l,closeDelay:d}),O=y.useState(`isPressOpenedByTrigger`,b),te=y.useState(`isTouchPressOpen`,l),ne=y.useState(`hasTriggerFocusGuards`,b),k=ve(S,{enabled:!a&&l&&!te,mouseOnly:!0,move:!1,handleClose:ye(),restMs:u,delay:{close:d},triggerElementRef:w,isActiveTrigger:x,isClosing:()=>y.select(`transitionStatus`)===`ending`}),A=h(()=>y.context.stickIfOpen),ie=Je(S,{stickIfOpen:A}),j=Ge(()=>y.select(`open`),e=>{y.set(`openMethod`,e)}),oe=y.useState(`triggerProps`,D),{getButtonProps:M,buttonRef:se}=T({disabled:a,native:o}),le={open(e){return O?ae.open(e):re.open(e)}},{handlePreFocusGuardFocus:ue,handleFocusTargetFocus:fe}=_t(y,w),pe=p(`button`,e,{state:{disabled:a,open:C},ref:[se,t,E,w],props:[ie.reference,k,oe,j,{[ce]:``,id:b,"aria-haspopup":`dialog`,"aria-expanded":C,"aria-controls":ee},g,M],stateAttributesMapping:le}),me=(0,B.jsx)(z.Fragment,{children:pe},b);return ne?(0,B.jsxs)(z.Fragment,{children:[(0,B.jsx)(de,{ref:y.context.beforeTriggerFocusGuardRef,onFocus:ue}),me,(0,B.jsx)(de,{ref:y.context.triggerFocusTargetRef,onFocus:fe})]}):me})})))()}function zt(){let e=Bt.useContext(Vt);if(e===void 0)throw Error(f(45));return e}var Bt,Vt;function Ht(){return(Ht=t((()=>{d(),Bt=e(c(),1),Vt=Bt.createContext(void 0)})))()}var Ut,Wt,Gt;function Kt(){return(Kt=t((()=>{Ut=e(c(),1),he(),F(),Ht(),Wt=r(),Gt=Ut.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e;return P().useState(`mounted`)||n?(0,Wt.jsx)(Vt.Provider,{value:n,children:(0,Wt.jsx)(pe,{ref:t,...r})}):null})})))()}function qt(){let e=Jt.useContext(Yt);if(!e)throw Error(f(46));return e}var Jt,Yt;function Xt(){return(Xt=t((()=>{d(),Jt=e(c(),1),Yt=Jt.createContext(void 0)})))()}var Zt,V,Qt;function $t(){return($t=t((()=>{Zt=e(c(),1),dt(),we(),F(),Xt(),it(),Ht(),Ke(),x(),M(),mt(),at(),gt(),V=r(),Qt=Zt.forwardRef(function(e,t){let{render:n,className:r,style:i,anchor:a,positionMethod:o,side:s,align:c,sideOffset:l,alignOffset:u,collisionBoundary:d=`clipping-ancestors`,collisionPadding:f,arrowPadding:p,sticky:m,disableAnchorTracking:h=!1,collisionAvoidance:g=le,..._}=e,v=P(),y=zt(),b=Ee(),x=v.useState(`floatingRootContext`),S=v.useState(`mounted`),C=v.useState(`open`),ee=v.useState(`openChangeReason`),w=v.useState(`activeTriggerElement`),T=v.useState(`modal`),E=v.useState(`openMethod`),D=v.useState(`positionerElement`),O=v.useState(`instantType`),te=v.useState(`transitionStatus`),ne=v.useState(`adaptiveOrigin`),k=nt({anchor:a,floatingRootContext:x,positionMethod:o,mounted:S,side:s,sideOffset:l,align:c,alignOffset:u,arrowPadding:p,collisionBoundary:d,collisionPadding:f,sticky:m,disableAnchorTracking:h,keepMounted:y,nodeId:b,collisionAvoidance:g,adaptiveOrigin:ne}),A=x.useState(`domReferenceElement`);pt({store:v,domReference:A,positionerElement:D,open:C});let re=T===!0&&ee!==`trigger-hover`;ht(C&&re,E===`touch`,D,w);let ie=v.useStateSetter(`positionerElement`),j={open:C,side:k.side,align:k.align,anchorHidden:k.anchorHidden,instant:O},ae=rt(e,j,{styles:k.positionerStyles,transitionStatus:te,props:_,refs:[t,ie],hidden:!S,inert:!C});return(0,V.jsxs)(Yt.Provider,{value:k,children:[S&&re&&(0,V.jsx)(We,{inert:ft(!C),cutout:w}),(0,V.jsx)(De,{id:b,children:ae})]})})})))()}function en(){let[e,t]=tn.useState(0),n=h(()=>(t(e=>e+1),()=>{t(e=>Math.max(0,e-1))}));return{context:tn.useMemo(()=>({register:n}),[n]),hasClosePart:e>0}}var tn,nn;function rn(){return(rn=t((()=>{tn=e(c(),1),g(),nn=tn.createContext(void 0)})))()}var an,on,sn;function cn(){return(cn=t((()=>{an=e(c(),1),w(),Ue(),_e(),F(),Xt(),j(),ne(),m(),x(),ut(),ct(),tt(),rn(),N(),on=r(),sn=an.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=P(),l=qt(),u=st(!0)!=null,{context:d,hasClosePart:f}=en(),m=c.useState(`open`),h=c.useState(`openMethod`),g=c.useState(`instantType`),_=c.useState(`transitionStatus`),v=c.useState(`popupProps`),y=c.useState(`titleElementId`),b=c.useState(`descriptionElementId`),x=c.useState(`modal`),S=c.useState(`mounted`),C=c.useState(`openChangeReason`),w=c.useState(`activeTriggerElement`),T=c.useState(`floatingRootContext`),E=T.useState(`floatingId`),D=c.useState(`disabled`),O=c.useState(`openOnHover`),ne=c.useState(`closeDelay`);te({open:m,ref:c.context.popupRef,onComplete(){m&&c.context.onOpenChangeComplete?.(!0)}}),be(T,{enabled:O&&!D,closeDelay:ne});let k=a===void 0?Fe(c.context.popupRef):a,A=x!==!1&&f;c.useSyncedValue(`focusManagerModal`,A);let re=c.useStateSetter(`popupElement`),j={open:m,side:l.side,align:l.align,instant:g,transitionStatus:_},ae=p(`div`,e,{state:j,ref:[t,c.context.popupRef,re],props:[v,{id:E,role:`dialog`,...ke,"aria-labelledby":y,"aria-describedby":b,onKeyDown(e){u&&lt.has(e.key)&&e.stopPropagation()}},ot(_),s],stateAttributesMapping:ie});return(0,on.jsx)(He,{context:T,openInteractionType:h,modal:A,disabled:!S||C===`trigger-hover`,initialFocus:k,returnFocus:o,restoreFocus:`popup`,getInsideElements:()=>[c.context.beforeTriggerFocusGuardRef.current],previousFocusableElement:ee(w)?w:void 0,nextFocusableElement:c.context.triggerFocusTargetRef,beforeContentFocusGuardRef:c.context.beforeContentFocusGuardRef,children:(0,on.jsx)(nn.Provider,{value:d,children:ae})})})})))()}var ln,un;function dn(){return(dn=t((()=>{ln=e(c(),1),F(),m(),v(),un=ln.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=P(),s=_(a.id);return o.useSyncedValueWithCleanup(`titleElementId`,s),p(`h2`,e,{ref:t,props:[{id:s},a]})})})))()}var fn,pn;function mn(){return(mn=t((()=>{fn=e(c(),1),F(),v(),m(),pn=fn.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=P(),s=_(a.id);return o.useSyncedValueWithCleanup(`descriptionElementId`,s),p(`p`,e,{ref:t,props:[{id:s},a]})})})))()}function H({...e}){return(0,G.jsx)(Mt,{"data-slot":`popover`,...e})}function U({...e}){return(0,G.jsx)(Lt,{"data-slot":`popover-trigger`,...e})}function W({className:e,align:t=`center`,alignOffset:n=0,side:r=`bottom`,sideOffset:i=4,...a}){return(0,G.jsx)(Gt,{children:(0,G.jsx)(Qt,{align:t,alignOffset:n,side:r,sideOffset:i,className:`isolate z-50`,children:(0,G.jsx)(sn,{"data-slot":`popover-content`,className:u(`z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-md bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`,e),...a})})})}function hn({className:e,...t}){return(0,G.jsx)(`div`,{"data-slot":`popover-header`,className:u(`flex flex-col gap-1 text-sm`,e),...t})}function gn({className:e,...t}){return(0,G.jsx)(un,{"data-slot":`popover-title`,className:u(`font-medium`,e),...t})}function _n({className:e,...t}){return(0,G.jsx)(pn,{"data-slot":`popover-description`,className:u(`text-muted-foreground`,e),...t})}var G;function vn(){return(vn=t((()=>{c(),It(),Rt(),Kt(),$t(),cn(),dn(),mn(),l(),G=r()})))()}var K,q,J,Y,X,Z,Q,$,yn;function bn(){return(bn=t((()=>{n(),o(),k(),yt(),St(),vn(),K=r(),i(),{expect:q,screen:J,waitFor:Y}=__STORYBOOK_MODULE_TEST__,X=s.meta({title:`UI/Popover`,component:H,subcomponents:{PopoverTrigger:U,PopoverContent:W,PopoverHeader:hn,PopoverTitle:gn,PopoverDescription:_n},parameters:{docs:{description:{component:`Popover shows interactive content in a floating panel anchored to its trigger: a small form, a
share box, extra options. It opens on click and closes on Escape or an outside click; the page stays
usable. For a hint on hover use [Tooltip](?path=/docs/ui-tooltip--docs); for a preview of a link use
[Hover Card](?path=/docs/ui-hover-card--docs); for a focused task that blocks the page use
[Dialog](?path=/docs/ui-dialog--docs).

@summary a floating panel of interactive content anchored to a trigger`}}}}),Z=X.story({name:`Default`,render:e=>(0,K.jsxs)(H,{...e,children:[(0,K.jsx)(U,{render:(0,K.jsx)(A,{variant:`outline`}),children:`Plan details`}),(0,K.jsx)(W,{children:(0,K.jsxs)(hn,{children:[(0,K.jsx)(gn,{children:`Pro plan`}),(0,K.jsx)(_n,{children:`10 seats, 100 GB storage, renews on 1 March.`})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Plan details`}));let n=await J.findByRole(`dialog`,{name:`Pro plan`});await Y(()=>q(n).toBeVisible()),await t.keyboard(`{Escape}`),await Y(()=>q(J.queryByRole(`dialog`)).not.toBeInTheDocument())}}),Q=X.story({name:`With Form`,render:e=>(0,K.jsxs)(H,{...e,children:[(0,K.jsx)(U,{render:(0,K.jsx)(A,{variant:`outline`}),children:`Set width`}),(0,K.jsxs)(W,{children:[(0,K.jsxs)(hn,{children:[(0,K.jsx)(gn,{children:`Dimensions`}),(0,K.jsx)(_n,{children:`Set the width of the layer.`})]}),(0,K.jsxs)(xt,{children:[(0,K.jsx)(bt,{htmlFor:`popover-form-width`,children:`Width`}),(0,K.jsx)(Ct,{id:`popover-form-width`,defaultValue:`100%`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Set width`}));let n=await J.findByLabelText(`Width`);await Y(()=>q(n).toBeVisible()),await t.click(e.getByRole(`button`,{name:`Set width`})),await Y(()=>q(J.queryByRole(`dialog`)).not.toBeInTheDocument())}}),$=X.story({name:`Sides`,render:e=>(0,K.jsxs)(`div`,{className:`flex gap-2 p-16`,children:[(0,K.jsxs)(H,{...e,children:[(0,K.jsx)(U,{render:(0,K.jsx)(A,{variant:`outline`}),children:`Top`}),(0,K.jsx)(W,{side:`top`,children:`Opens above the trigger.`})]}),(0,K.jsxs)(H,{...e,children:[(0,K.jsx)(U,{render:(0,K.jsx)(A,{variant:`outline`}),children:`Right`}),(0,K.jsx)(W,{side:`right`,children:`Opens to the right of the trigger.`})]}),(0,K.jsxs)(H,{...e,children:[(0,K.jsx)(U,{render:(0,K.jsx)(A,{variant:`outline`}),children:`Bottom`}),(0,K.jsx)(W,{side:`bottom`,children:`Opens below the trigger.`})]}),(0,K.jsxs)(H,{...e,children:[(0,K.jsx)(U,{render:(0,K.jsx)(A,{variant:`outline`}),children:`Left`}),(0,K.jsx)(W,{side:`left`,children:`Opens to the left of the trigger.`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Top`}));let n=await J.findByText(`Opens above the trigger.`);await Y(()=>q(n).toBeVisible()),await t.keyboard(`{Escape}`),await Y(()=>q(J.queryByText(`Opens above the trigger.`)).not.toBeInTheDocument())}}),yn=[`Default`,`WithForm`,`Sides`],Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Plan details
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Pro plan</PopoverTitle>
          <PopoverDescription>
            10 seats, 100 GB storage, renews on 1 March.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Plan details" }))
    const popover = await screen.findByRole("dialog", { name: "Pro plan" })
    await waitFor(() => expect(popover).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Extra information next to a control, with a title and description. Escape closes it.

@summary for extra information next to a control`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Form",
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Set width
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the width of the layer.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor="popover-form-width">Width</FieldLabel>
          <Input id="popover-form-width" defaultValue="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Set width" }))
    const width = await screen.findByLabelText("Width")
    await waitFor(() => expect(width).toBeVisible())
    await userEvent.click(canvas.getByRole("button", { name: "Set width" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...Q.input.parameters?.docs?.source},description:{story:`Edit one or two values in place without opening a modal. Label each input with \`FieldLabel\`.

@summary to edit one or two values in place without a modal`,...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sides",
  render: (args) => (
    <div className="flex gap-2 p-16">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Top
        </PopoverTrigger>
        <PopoverContent side="top">Opens above the trigger.</PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Right
        </PopoverTrigger>
        <PopoverContent side="right">
          Opens to the right of the trigger.
        </PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Bottom
        </PopoverTrigger>
        <PopoverContent side="bottom">Opens below the trigger.</PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Left
        </PopoverTrigger>
        <PopoverContent side="left">
          Opens to the left of the trigger.
        </PopoverContent>
      </Popover>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Top" }))
    const content = await screen.findByText("Opens above the trigger.")
    await waitFor(() => expect(content).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByText("Opens above the trigger.")
      ).not.toBeInTheDocument()
    )
  },
})`,...$.input.parameters?.docs?.source},description:{story:`\`side\` (bottom by default) places the popover where it does not cover what the user is working on.
It flips automatically when there is no room.

@summary when the default position would cover what users work on`,...$.input.parameters?.docs?.description}}}})))()}bn();export{Z as Default,$ as Sides,Q as WithForm,yn as __namedExportsOrder,X as default};