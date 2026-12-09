import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-jjVPm5WF.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{at as u,t as d}from"./lucide-react-DNzH74PT.js";import{d as f,i as p,o as m,r as h,t as g}from"./field-iw7Gyxbg.js";function ee(e){return[setTimeout(e,0),setTimeout(e,10),setTimeout(e,50)]}function te(e){let t=b.useRef();return b.useEffect(()=>{t.current=e}),t.current}function _(e){let t=e.getBoundingClientRect().right,n=e;for(;n;){if(getComputedStyle(n).overflowX!==`visible`)return n.getBoundingClientRect().left+n.clientLeft+n.clientWidth-t;n=n.parentElement}return document.documentElement.clientWidth-t}function ne({containerRef:e,inputRef:t,pushPasswordManagerStrategy:n,isFocused:r}){let[i,a]=x.useState(!1),[o,s]=x.useState(!1),[c,l]=x.useState(!1),u=x.useMemo(()=>n!==`none`&&(n===`increase-width`||n===`experimental-no-flickering`)&&i&&o,[i,o,n]),d=x.useCallback(()=>{let r=e.current,i=t.current;if(!r||!i||c||n===`none`)return;let o=r,u=o.getBoundingClientRect().left+o.offsetWidth,d=o.getBoundingClientRect().top+o.offsetHeight/2,f=u-j,p=d;document.querySelectorAll(P).length===0&&document.elementFromPoint(f,p)===r||(s(_(r)>=M),a(!0),l(!0))},[e,t,c,n]);return x.useEffect(()=>{let t=e.current;if(!t||n===`none`)return;function r(){s(_(t)>=M)}r();let i=setInterval(r,1e3);return()=>{clearInterval(i)}},[e,n]),x.useEffect(()=>{let e=r||document.activeElement===t.current;if(n===`none`||!e)return;let i=setTimeout(d,0),a=setTimeout(d,2e3),o=setTimeout(d,5e3),s=setTimeout(()=>{l(!0)},6e3);return()=>{clearTimeout(i),clearTimeout(a),clearTimeout(o),clearTimeout(s)}},[t,r,n,d]),{hasPWMBadge:i,willPushPWMBadge:u,PWM_BADGE_SPACE_WIDTH:N}}function v(e,t){try{e.insertRule(t)}catch{console.warn(`input-otp could not insert CSS rule:`,t)}}var y,b,x,S,C,w,T,E,D,O,k,A,re,j,M,N,P,F,I,L,R;function z(){return(z=t((()=>{y=e(s(),1),b=e(s(),1),x=e(s(),1),S=Object.defineProperty,C=Object.defineProperties,w=Object.getOwnPropertyDescriptors,T=Object.getOwnPropertySymbols,E=Object.prototype.hasOwnProperty,D=Object.prototype.propertyIsEnumerable,O=(e,t,n)=>t in e?S(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,k=(e,t)=>{for(var n in t||={})E.call(t,n)&&O(e,n,t[n]);if(T)for(var n of T(t))D.call(t,n)&&O(e,n,t[n]);return e},A=(e,t)=>C(e,w(t)),re=(e,t)=>{var n={};for(var r in e)E.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&T)for(var r of T(e))t.indexOf(r)<0&&D.call(e,r)&&(n[r]=e[r]);return n},j=18,M=40,N=`${M}px`,P=`[data-lastpass-icon-root],com-1password-button,[data-dashlanecreated],[style$="2147483647 !important;"]`,F=y.createContext({}),I=y.forwardRef((e,t)=>{var n=e,{value:r,onChange:i,maxLength:a,textAlign:o=`left`,pattern:s,placeholder:c,inputMode:l=`numeric`,onComplete:u,pushPasswordManagerStrategy:d=`increase-width`,pasteTransformer:f,containerClassName:p,noScriptCSSFallback:m=L,nonce:h,render:g,children:_}=n,b=re(n,[`value`,`onChange`,`maxLength`,`textAlign`,`pattern`,`placeholder`,`inputMode`,`onComplete`,`pushPasswordManagerStrategy`,`pasteTransformer`,`containerClassName`,`noScriptCSSFallback`,`nonce`,`render`,`children`]),x;let[S,C]=y.useState(typeof b.defaultValue==`string`?b.defaultValue:``),w=r??S,T=te(w),E=y.useCallback(e=>{i?.(e),C(e)},[i]),D=y.useMemo(()=>s?typeof s==`string`?new RegExp(s):s:null,[s]),O=y.useRef(null),j=y.useRef(null),M=y.useRef({value:w,onChange:E,isIOS:typeof window<`u`&&((x=window==null?void 0:window.CSS)?.supports)?.call(x,`-webkit-touch-callout`,`none`)}),N=y.useRef({prev:[O.current?.selectionStart,O.current?.selectionEnd,O.current?.selectionDirection]});y.useImperativeHandle(t,()=>O.current,[]),y.useEffect(()=>{let e=O.current,t=j.current;if(!e||!t)return;M.current.value!==e.value&&M.current.onChange(e.value),N.current.prev=[e.selectionStart,e.selectionEnd,e.selectionDirection];function n(){if(document.activeElement!==e){V(null),U(null);return}let t=e.selectionStart,n=e.selectionEnd,r=e.selectionDirection,i=e.maxLength,a=e.value,o=N.current.prev,s=-1,c=-1,l;if(a.length!==0&&t!==null&&n!==null){let r=t===n,u=t===a.length&&a.length<i;if(r&&!u){let e=t;if(e===0)s=0,c=1,l=`forward`;else if(e===i)s=e-1,c=e,l=`backward`;else if(i>1&&a.length>1){let t=0;if(o[0]!==null&&o[1]!==null){l=e<o[1]?`backward`:`forward`;let n=o[0]===o[1]&&o[0]<i;l===`backward`&&!n&&(t=-1)}s=t+e,c=t+e+1}}s!==-1&&c!==-1&&s!==c&&e.setSelectionRange(s,c,l)}let u=s===-1?t:s,d=c===-1?n:c,f=l??r;V(u),U(d),N.current.prev=[u,d,f]}if(document.addEventListener(`selectionchange`,n,{capture:!0}),n(),document.activeElement===e&&z(!0),!document.getElementById(`input-otp-style`)){let e=document.createElement(`style`);if(e.id=`input-otp-style`,h&&e.setAttribute(`nonce`,h),document.head.appendChild(e),e.sheet){let t=`background: transparent !important; color: transparent !important; border-color: transparent !important; opacity: 0 !important; box-shadow: none !important; -webkit-box-shadow: none !important; -webkit-text-fill-color: transparent !important;`;v(e.sheet,`[data-input-otp]::selection { background: transparent !important; color: transparent !important; }`),v(e.sheet,`[data-input-otp]:autofill { ${t} }`),v(e.sheet,`[data-input-otp]:-webkit-autofill { ${t} }`),v(e.sheet,`@supports (-webkit-touch-callout: none) { [data-input-otp] { letter-spacing: -.6em !important; font-weight: 100 !important; font-stretch: ultra-condensed; font-optical-sizing: none !important; left: -1px !important; right: 1px !important; } }`),v(e.sheet,`[data-input-otp] + * { pointer-events: all !important; }`)}}let r=()=>{t&&t.style.setProperty(`--root-height`,`${e.clientHeight}px`)};r();let i=typeof ResizeObserver>`u`?null:new ResizeObserver(r);return i?.observe(e),()=>{document.removeEventListener(`selectionchange`,n,{capture:!0}),i?.disconnect()}},[]);let[P,I]=y.useState(!1),[R,z]=y.useState(!1),[B,V]=y.useState(null),[H,U]=y.useState(null);y.useEffect(()=>{let e=ee(()=>{var e;(e=O.current)==null||e.dispatchEvent(new Event(`input`));let t=O.current?.selectionStart,n=O.current?.selectionEnd,r=O.current?.selectionDirection;t!==null&&n!==null&&(V(t),U(n),N.current.prev=[t,n,r])});return()=>{e.forEach(e=>clearTimeout(e))}},[w,R]),y.useEffect(()=>{T!==void 0&&w!==T&&T.length<a&&w.length===a&&u?.(w)},[a,u,T,w]);let W=ne({containerRef:j,inputRef:O,pushPasswordManagerStrategy:d,isFocused:R}),G=y.useCallback(e=>{let t=e.currentTarget.value.slice(0,a);t.length>0&&D&&!D.test(t)?e.preventDefault():(typeof T==`string`&&t.length<T.length&&document.dispatchEvent(new Event(`selectionchange`)),E(t))},[a,E,T,D]),K=y.useCallback(()=>{var e;if(O.current){let t=Math.min(O.current.value.length,a-1),n=O.current.value.length;(e=O.current)==null||e.setSelectionRange(t,n),V(t),U(n)}z(!0)},[a]),q=y.useCallback(e=>{let t=O.current;if(!f&&(!M.current.isIOS||!e.clipboardData||!t))return;let n=e.clipboardData.getData(`text/plain`),r=f?f(n):n;e.preventDefault();let i=O.current?.selectionStart,o=O.current?.selectionEnd,s=(i===o?w.slice(0,i)+r+w.slice(i):w.slice(0,i)+r+w.slice(o)).slice(0,a);if(s.length>0&&D&&!D.test(s))return;t.value=s,E(s);let c=Math.min(s.length,a-1),l=s.length;t.setSelectionRange(c,l),V(c),U(l)},[a,E,f,D,w]),J=y.useMemo(()=>({position:`relative`,cursor:b.disabled?`default`:`text`,userSelect:`none`,WebkitUserSelect:`none`,pointerEvents:`none`}),[b.disabled]),Y=y.useMemo(()=>({position:`absolute`,inset:0,width:W.willPushPWMBadge?`calc(100% + ${W.PWM_BADGE_SPACE_WIDTH})`:`100%`,clipPath:W.willPushPWMBadge?`inset(0 ${W.PWM_BADGE_SPACE_WIDTH} 0 0)`:void 0,height:`100%`,display:`flex`,textAlign:o,opacity:`1`,color:`transparent`,pointerEvents:`all`,background:`transparent`,caretColor:`transparent`,border:`0 solid transparent`,outline:`0 solid transparent`,boxShadow:`none`,lineHeight:`1`,letterSpacing:`-.5em`,fontSize:`var(--root-height, 16px)`,fontFamily:`monospace`,fontVariantNumeric:`tabular-nums`}),[W.PWM_BADGE_SPACE_WIDTH,W.willPushPWMBadge,o]),X=y.useMemo(()=>y.createElement(`input`,A(k({autoComplete:b.autoComplete||`one-time-code`},b),{"data-input-otp":!0,"data-input-otp-placeholder-shown":w.length===0||void 0,"data-input-otp-mss":B,"data-input-otp-mse":H,inputMode:l,pattern:D?.source,"aria-placeholder":c,style:Y,maxLength:a,value:w,ref:O,spellCheck:b.spellCheck??!1,onPaste:e=>{var t;q(e),(t=b.onPaste)==null||t.call(b,e)},onChange:G,onMouseOver:e=>{var t;I(!0),(t=b.onMouseOver)==null||t.call(b,e)},onMouseLeave:e=>{var t;I(!1),(t=b.onMouseLeave)==null||t.call(b,e)},onFocus:e=>{var t;K(),(t=b.onFocus)==null||t.call(b,e)},onBlur:e=>{var t;z(!1),(t=b.onBlur)==null||t.call(b,e)}})),[G,K,q,l,Y,a,H,B,c,b,D?.source,w]),Z=y.useMemo(()=>({slots:Array.from({length:a}).map((e,t)=>{let n=R&&B!==null&&H!==null&&(B===H&&t===B||t>=B&&t<H),r=w[t]===void 0?null:w[t];return{char:r,placeholderChar:w[0]===void 0?c?.[t]??null:null,isActive:n,hasFakeCaret:n&&r===null}}),isFocused:R,isHovering:!b.disabled&&P}),[R,P,a,H,B,c,b.disabled,w]),Q=y.useMemo(()=>g?g(Z):y.createElement(F.Provider,{value:Z},_),[_,Z,g]);return y.createElement(y.Fragment,null,m!==null&&y.createElement(`noscript`,null,y.createElement(`style`,null,m)),y.createElement(`div`,{ref:j,"data-input-otp-container":!0,translate:`no`,style:J,className:p},Q,y.createElement(`div`,{style:{position:`absolute`,inset:0,pointerEvents:`none`}},X)))}),I.displayName=`Input`,L=`
[data-input-otp] {
  --nojs-bg: white !important;
  --nojs-fg: black !important;

  background-color: var(--nojs-bg) !important;
  color: var(--nojs-fg) !important;
  caret-color: var(--nojs-fg) !important;
  letter-spacing: .25em !important;
  text-align: center !important;
  border: 1px solid var(--nojs-fg) !important;
  border-radius: 4px !important;
  width: 100% !important;
}
@media (prefers-color-scheme: dark) {
  [data-input-otp] {
    --nojs-bg: black !important;
    --nojs-fg: white !important;
  }
}`,R=`^\\d+$`})))()}function B({className:e,containerClassName:t,...n}){return(0,G.jsx)(I,{"data-slot":`input-otp`,containerClassName:l(`cn-input-otp flex items-center has-disabled:opacity-50`,t),spellCheck:!1,className:l(`disabled:cursor-not-allowed`,e),...n})}function V({className:e,...t}){return(0,G.jsx)(`div`,{"data-slot":`input-otp-group`,className:l(`flex items-center rounded-md has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40`,e),...t})}function H({index:e,className:t,...n}){let{char:r,hasFakeCaret:i,isActive:a}=W.useContext(F)?.slots[e]??{};return(0,G.jsxs)(`div`,{"data-slot":`input-otp-slot`,"data-active":a,className:l(`relative flex size-9 items-center justify-center border-y border-r border-input text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40`,t),...n,children:[r,i&&(0,G.jsx)(`div`,{className:`pointer-events-none absolute inset-0 flex items-center justify-center`,children:(0,G.jsx)(`div`,{className:`h-4 w-px animate-caret-blink bg-foreground duration-1000`})})]})}function U({...e}){return(0,G.jsx)(`div`,{"data-slot":`input-otp-separator`,className:`flex items-center [&_svg:not([class*='size-'])]:size-4`,role:`separator`,...e,children:(0,G.jsx)(u,{})})}var W,G;function K(){return(K=t((()=>{W=e(s(),1),c(),z(),d(),G=r()})))()}var q,J,Y,X,Z,Q,$,ie;function ae(){return(ae=t((()=>{n(),a(),z(),f(),K(),q=r(),i(),{expect:J}=__STORYBOOK_MODULE_TEST__,Y=o.meta({title:`UI/Input OTP`,component:B,subcomponents:{InputOTPGroup:V,InputOTPSlot:H,InputOTPSeparator:U},parameters:{docs:{description:{component:'Input OTP enters a short one-time code (2FA, email verification) as a row of boxes. It is one\nreal `<input>` behind the slots, so paste and autofill (`autoComplete="one-time-code"`) work.\nSet `maxLength` to the number of `InputOTPSlot`s and label it with `FieldLabel`\n(see [Field](?path=/docs/ui-field--docs)). For any other text use\n[Input](?path=/docs/ui-input--docs).\n\n@summary a row of boxes for entering a one-time code'}}}}),X=Y.story({name:`Default`,render:()=>(0,q.jsxs)(g,{className:`w-fit`,children:[(0,q.jsx)(m,{htmlFor:`input-otp-default-code`,children:`Verification code`}),(0,q.jsxs)(B,{id:`input-otp-default-code`,maxLength:6,children:[(0,q.jsxs)(V,{children:[(0,q.jsx)(H,{index:0}),(0,q.jsx)(H,{index:1}),(0,q.jsx)(H,{index:2})]}),(0,q.jsx)(U,{}),(0,q.jsxs)(V,{children:[(0,q.jsx)(H,{index:3}),(0,q.jsx)(H,{index:4}),(0,q.jsx)(H,{index:5})]})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`Verification code`);await t.click(n),await t.keyboard(`123456`),await J(n).toHaveValue(`123456`)}}),Z=Y.story({name:`Digits Only`,render:()=>(0,q.jsxs)(g,{className:`w-fit`,children:[(0,q.jsx)(m,{htmlFor:`input-otp-digits-code`,children:`SMS code`}),(0,q.jsx)(B,{id:`input-otp-digits-code`,maxLength:4,pattern:R,inputMode:`numeric`,autoComplete:`one-time-code`,"aria-describedby":`input-otp-digits-code-help`,children:(0,q.jsxs)(V,{children:[(0,q.jsx)(H,{index:0}),(0,q.jsx)(H,{index:1}),(0,q.jsx)(H,{index:2}),(0,q.jsx)(H,{index:3})]})}),(0,q.jsx)(h,{id:`input-otp-digits-code-help`,children:`We sent a 4-digit code to your phone.`})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`SMS code`);await t.click(n),await t.keyboard(`1a2b`),await J(n).toHaveValue(`12`)}}),Q=Y.story({name:`Invalid`,render:()=>(0,q.jsxs)(g,{className:`w-fit`,"data-invalid":!0,children:[(0,q.jsx)(m,{htmlFor:`input-otp-invalid-code`,children:`Verification code`}),(0,q.jsx)(B,{id:`input-otp-invalid-code`,maxLength:4,defaultValue:`1234`,"aria-invalid":!0,"aria-describedby":`input-otp-invalid-code-error`,children:(0,q.jsxs)(V,{children:[(0,q.jsx)(H,{index:0,"aria-invalid":!0}),(0,q.jsx)(H,{index:1,"aria-invalid":!0}),(0,q.jsx)(H,{index:2,"aria-invalid":!0}),(0,q.jsx)(H,{index:3,"aria-invalid":!0})]})}),(0,q.jsx)(p,{id:`input-otp-invalid-code-error`,children:`This code is wrong or has expired.`})]}),play:async({canvas:e})=>{await J(e.getByLabelText(`Verification code`)).toHaveAttribute(`aria-invalid`,`true`),await J(e.getByRole(`alert`)).toHaveTextContent(`This code is wrong or has expired.`)}}),$=Y.story({name:`Disabled`,render:()=>(0,q.jsxs)(g,{className:`w-fit`,"data-disabled":!0,children:[(0,q.jsx)(m,{htmlFor:`input-otp-disabled-code`,children:`Verification code`}),(0,q.jsx)(B,{id:`input-otp-disabled-code`,maxLength:4,defaultValue:`1234`,disabled:!0,children:(0,q.jsxs)(V,{children:[(0,q.jsx)(H,{index:0}),(0,q.jsx)(H,{index:1}),(0,q.jsx)(H,{index:2}),(0,q.jsx)(H,{index:3})]})})]}),play:async({canvas:e})=>{await J(e.getByLabelText(`Verification code`)).toBeDisabled()}}),ie=[`Default`,`DigitsOnly`,`Invalid`,`Disabled`],X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <Field className="w-fit">
      <FieldLabel htmlFor="input-otp-default-code">
        Verification code
      </FieldLabel>
      <InputOTP id="input-otp-default-code" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Verification code")
    await userEvent.click(input)
    await userEvent.keyboard("123456")
    await expect(input).toHaveValue("123456")
  },
})`,...X.input.parameters?.docs?.source},description:{story:`A 6-digit code split into two groups of three, the common 2FA layout. \`onComplete\` fires when
the last box is filled, for example to submit automatically.

@summary for a 6-digit sign-in or 2FA code`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Digits Only",
  render: () => (
    <Field className="w-fit">
      <FieldLabel htmlFor="input-otp-digits-code">SMS code</FieldLabel>
      <InputOTP
        id="input-otp-digits-code"
        maxLength={4}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-describedby="input-otp-digits-code-help"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id="input-otp-digits-code-help">
        We sent a 4-digit code to your phone.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("SMS code")
    await userEvent.click(input)
    await userEvent.keyboard("1a2b")
    await expect(input).toHaveValue("12")
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`\`pattern={REGEXP_ONLY_DIGITS}\` rejects letters, for numeric codes sent by SMS.

@summary for numeric codes sent by SMS`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-fit" data-invalid>
      <FieldLabel htmlFor="input-otp-invalid-code">
        Verification code
      </FieldLabel>
      <InputOTP
        id="input-otp-invalid-code"
        maxLength={4}
        defaultValue="1234"
        aria-invalid
        aria-describedby="input-otp-invalid-code-error"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid />
          <InputOTPSlot index={1} aria-invalid />
          <InputOTPSlot index={2} aria-invalid />
          <InputOTPSlot index={3} aria-invalid />
        </InputOTPGroup>
      </InputOTP>
      <FieldError id="input-otp-invalid-code-error">
        This code is wrong or has expired.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Verification code")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "This code is wrong or has expired."
    )
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"A wrong code: set `aria-invalid` on every slot to outline the group, and explain in a\n`FieldError`.\n\n@summary when the code was wrong and users must enter it again",...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-fit" data-disabled>
      <FieldLabel htmlFor="input-otp-disabled-code">
        Verification code
      </FieldLabel>
      <InputOTP
        id="input-otp-disabled-code"
        maxLength={4}
        defaultValue="1234"
        disabled
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Verification code")).toBeDisabled()
  },
})`,...$.input.parameters?.docs?.source},description:{story:`While the code is being checked, disable the field so it cannot be changed.

@summary while the code is being checked`,...$.input.parameters?.docs?.description}}}})))()}ae();export{X as Default,Z as DigitsOnly,$ as Disabled,Q as Invalid,ie as __namedExportsOrder,Y as default};