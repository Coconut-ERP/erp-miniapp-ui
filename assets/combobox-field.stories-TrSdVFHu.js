import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-O7Wkrg95.js";import{n as c,t as ee}from"./dist-B1ljAZPu.js";import{_n as te,t as ne}from"./lucide-react-BtHclhv1.js";import{r as re,t as l}from"./button-pc7gaolx.js";import{a as ie,c as ae,d as oe,l as se,m as ce,o as le,t as ue}from"./combobox-CF8Hs8U6.js";import{n as de,t as fe}from"./use-mobile-BytcnfgL.js";import{n as pe,t as me}from"./input-bMpDEWUG.js";import{c as he,d as ge,f as _e,m as u,n as d,o as ve,p as ye,s as be,t as xe}from"./form-field-BZCv2upf.js";import{a as f,d as p,o as Se,r as Ce,t as we}from"./field-CfTIn6Gx.js";import{i as Te,n as Ee,s as De,t as Oe}from"./input-group-DbJo0vzi.js";import{n as ke,t as Ae}from"./spinner-Dn2o7HSR.js";import{n as je,t as m}from"./use-field-value-yMgLvFBU.js";import{a as Me,i as Ne,n as h,o as Pe,r as Fe,s as g,t as _}from"./multi-select-D9el774o.js";import{n as v,t as Ie}from"./field-label-context-Do9XJ9gP.js";import{n as y,t as b}from"./date-picker-field-Dh3k-tKj.js";import{n as x,t as S}from"./responsive-dialog-Ds5HGAJU.js";function C({items:e,value:t,defaultValue:n=null,onValueChange:r,onInputValueChange:i,loading:a,placeholder:o,emptyText:s=`No results.`,disabled:c,name:ne,renderItem:re,sheetTitle:l,sheetHeight:ce,searchLabel:fe=`Search`,clearLabel:pe=`Clear`,closeLabel:me=`Close`,onBlur:he,ref:ge,"aria-describedby":_e,label:u,description:d,invalid:ve,className:ye,id:be}){let xe=w.useId(),f=be??xe,p=d?`${f}-description`:void 0,De=[p,_e].filter(Boolean).join(` `)||void 0,ke=w.useContext(Ie),m=u!==void 0||d!==void 0,h=Ne(e),Fe=new Map(e.map(e=>[e.value,e])),g=de(),[_,v]=w.useState(!1),[y,b]=je(t,n,null,r),x={id:f,ref:ge,onBlur:he,placeholder:o,disabled:c,"aria-invalid":ve||void 0,"aria-describedby":De},S=m?`w-full`:ye,C=(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(le,{children:a?(0,T.jsx)(Ae,{}):s}),(0,T.jsx)(oe,{children:e=>{let t=Fe.get(e);return(0,T.jsx)(se,{value:e,disabled:t.disabled,children:re?re(t):t.label},e)}})]}),E=(0,T.jsx)(ue,{inline:g,open:_,onOpenChange:e=>v(e),items:a?[]:e.map(e=>e.value),value:y,onValueChange:e=>b(e),onInputValueChange:i&&(e=>i(e)),filter:i?null:void 0,itemToStringLabel:h,disabled:c,name:ne,children:g?(0,T.jsx)(Me,{open:_,onOpenChange:v,fieldId:f,title:l??u??ke??o??fe,searchLabel:fe,clearLabel:pe,onClear:y===null||y===``?void 0:()=>{b(null),v(!1)},closeLabel:me,sheetHeight:ce,field:(0,T.jsxs)(Oe,{className:ee(`w-auto`,S),children:[(0,T.jsx)(Pe,{...x,open:_,value:y===null?``:h(y),className:`truncate pr-9!`,render:(0,T.jsx)(Te,{})}),(0,T.jsx)(Ee,{align:`inline-end`,className:`pointer-events-none absolute right-0`,children:(0,T.jsx)(te,{})})]}),children:C}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(ae,{...x,className:S}),(0,T.jsx)(ie,{children:C})]})},g?`sheet`:`popup`);return m?(0,T.jsxs)(we,{className:ye,"data-invalid":ve||void 0,"data-disabled":c||void 0,children:[u!==void 0&&(0,T.jsx)(Se,{htmlFor:f,children:u}),E,d!==void 0&&(0,T.jsx)(Ce,{id:p,children:d})]}):E}var w,T;function E(){return(E=t((()=>{w=e(s(),1),c(),ne(),ce(),p(),De(),ke(),fe(),g(),v(),m(),Fe(),T=r()})))()}function Le(){let e=u({resolver:_e(ze),defaultValues:{city:null}});return(0,O.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,O.jsxs)(f,{children:[(0,O.jsx)(xe,{control:e.control,name:`city`,label:`City`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,O.jsx)(C,{id:t,invalid:n,"aria-describedby":r,items:I,placeholder:`Search cities`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,O.jsx)(l,{type:`submit`,children:`Save`})]})})}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,Re,H,ze,U,W,G,K,q,J,Y,X,Z,Q,$,Be;function Ve(){return(Ve=t((()=>{n(),a(),ge(),D=s(),ye(),ve(),re(),p(),pe(),E(),d(),y(),h(),x(),O=r(),i(),{expect:k,fireEvent:A,fn:j,screen:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F=o.meta({title:`Composed/ComboboxField`,component:C,parameters:{docs:{description:{component:"ComboboxField renders a Combobox from an `items` list: the user types to filter, then picks one\nvalue. It shows an optional `label` and `description` laid out by Field and does not depend on\nreact-hook-form: pass `value`/`onValueChange`/`invalid`, or render it inside `FormField`. For a\nserver search pass `onInputValueChange` and `loading`, and give the results as `items`.\nUse when the list is long and the user knows the option by name; for custom layouts use\n[Combobox](?path=/docs/ui-combobox--docs).\n\n@summary a searchable single select built from an items list, with label and help text"}}}}),I=[{value:`london`,label:`London`},{value:`berlin`,label:`Berlin`},{value:`paris`,label:`Paris`},{value:`tokyo`,label:`Tokyo`},{value:`hanoi`,label:`Hanoi`}],L=F.story({name:`Default`,args:{items:I,label:`City`,description:`Where the office is.`,placeholder:`Search cities`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`City`});await t.type(n,`par`);let r=await M.findByRole(`option`,{name:`Paris`});await N(()=>k(r).toBeVisible()),await k(M.queryByRole(`option`,{name:`London`})).not.toBeInTheDocument(),await t.click(r),await N(()=>k(n).toHaveValue(`Paris`))}}),R=F.story({name:`Controlled`,args:{items:I,label:`City`,className:`w-64`,onValueChange:j()},render:function(e){let[t,n]=(0,D.useState)(`london`);return(0,O.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,O.jsx)(C,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,O.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`combobox`,{name:`City`});await k(r).toHaveValue(`London`),await t.clear(r),await t.type(r,`tok`);let i=await M.findByRole(`option`,{name:`Tokyo`});await N(()=>k(i).toBeVisible()),await t.click(i),await N(()=>k(e.getByText(`Selected: tokyo`)).toBeInTheDocument()),await k(n.onValueChange).toHaveBeenCalledWith(`tokyo`)}}),z=F.story({name:`Async Search`,args:{items:[]},render:function(){let e=[{value:`london`,label:`London`},{value:`berlin`,label:`Berlin`},{value:`paris`,label:`Paris`},{value:`tokyo`,label:`Tokyo`},{value:`hanoi`,label:`Hanoi`}],[t,n]=(0,D.useState)(e),[r,i]=(0,D.useState)(null),[a,o]=(0,D.useState)(!1),s=(0,D.useRef)(void 0);return(0,O.jsxs)(`div`,{className:`flex w-64 flex-col gap-2`,children:[(0,O.jsx)(C,{label:`City`,placeholder:`Search cities`,emptyText:`No city found.`,items:t,loading:a,onValueChange:i,onInputValueChange:t=>{o(!0),clearTimeout(s.current),s.current=setTimeout(()=>{n(e.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()))),o(!1)},300)}}),(0,O.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,r??`none`]})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`City`});await t.type(n,`ber`),await k(await M.findByRole(`status`,{name:`Loading`})).toBeInTheDocument();let r=await M.findByRole(`option`,{name:`Berlin`});await N(()=>k(M.queryByRole(`option`,{name:`London`})).not.toBeInTheDocument()),await t.click(r),await N(()=>k(n).toHaveValue(`Berlin`)),await k(e.getByText(`Selected: berlin`)).toBeInTheDocument(),await t.tripleClick(n),await t.keyboard(`tok`),await M.findByRole(`option`,{name:`Tokyo`}),await N(()=>k(M.queryByRole(`option`,{name:`Berlin`})).not.toBeInTheDocument()),await t.keyboard(`{Escape}`),await N(()=>k(n).toHaveValue(`Berlin`))}}),B=F.story({name:`Invalid`,args:{items:I,label:`City`,placeholder:`Search cities`,invalid:!0,className:`w-64`},play:async({canvas:e})=>{await k(e.getByRole(`combobox`,{name:`City`})).toHaveAttribute(`aria-invalid`,`true`)}}),V=F.story({name:`Disabled`,args:{items:I,label:`City`,defaultValue:`paris`,disabled:!0,className:`w-64`},play:async({canvas:e})=>{let t=e.getByRole(`combobox`,{name:`City`});await k(t).toBeDisabled(),await k(t).toHaveValue(`Paris`)}}),Re=[{value:`ada`,label:`Ada Lovelace`},{value:`alan`,label:`Alan Turing`},{value:`grace`,label:`Grace Hopper`,disabled:!0}],H=F.story({name:`Custom Item`,args:{items:Re,label:`Assignee`,placeholder:`Search people`,className:`w-64`,renderItem:e=>(0,O.jsxs)(`span`,{className:`flex flex-col`,children:[e.label,(0,O.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:{ada:`ada@example.com`,alan:`alan@example.com`,grace:`grace@example.com`}[e.value]})]})},play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`,{name:`Assignee`}),`a`);let n=await M.findByRole(`option`,{name:/Alan Turing/});await N(()=>k(n).toBeVisible()),await k(n).toHaveTextContent(`alan@example.com`),await k(M.getByRole(`option`,{name:/Grace Hopper/})).toHaveAttribute(`aria-disabled`,`true`)}}),ze=be({city:he().nullable().refine(e=>e!==null,`Choose a city.`)}),U=F.story({name:`In Form Field`,args:{items:I},render:()=>(0,O.jsx)(Le,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await k(await e.findByText(`Choose a city.`)).toBeInTheDocument();let n=e.getByRole(`combobox`,{name:`City`});await k(n).toHaveAttribute(`aria-invalid`,`true`),await N(()=>k(n).toHaveFocus()),await t.type(n,`han`);let r=await M.findByRole(`option`,{name:`Hanoi`});await N(()=>k(r).toBeVisible()),await t.click(r),await N(()=>k(e.queryByText(`Choose a city.`)).not.toBeInTheDocument())}}),W=F.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I,label:`City`,placeholder:`Search cities`,className:`w-64`,onBlur:j(),onValueChange:j()},play:async({canvas:e,userEvent:t,args:n})=>{let r=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(r).toHaveAttribute(`readonly`)),await t.pointer({keys:`[TouchA]`,target:r});let i=await M.findByRole(`dialog`,{name:`City`}),a=window.innerHeight*.85;await N(()=>{let e=i.getBoundingClientRect();k(e.width).toBe(window.innerWidth),k(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1),k(Math.abs(e.height-a)).toBeLessThan(1),k(i.contains(document.activeElement)).toBe(!0)});let o=M.getByRole(`combobox`,{name:`Search`});await k(o).not.toHaveFocus(),await k(n.onBlur).not.toHaveBeenCalled(),await t.type(o,`zzz`),await k(await M.findByText(`No results.`)).toBeVisible(),await k(Math.abs(i.getBoundingClientRect().height-a)).toBeLessThan(1),await t.clear(o),await t.type(o,`par`),await N(()=>k(M.getAllByRole(`option`)).toHaveLength(1));let s=M.getByRole(`option`,{name:`Paris`});await k(s.getBoundingClientRect().height).toBeGreaterThan(43.9),await t.click(s),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(r).toHaveValue(`Paris`),await k(r).toHaveFocus(),await k(n.onValueChange).toHaveBeenCalledTimes(1),await t.tab(),await k(n.onBlur).toHaveBeenCalledTimes(1)}}),G=F.story({name:`Keyboard On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I,label:`City`,defaultValue:`london`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(n).toHaveAttribute(`readonly`)),n.focus(),await t.keyboard(`{Enter}`);let r=await M.findByRole(`combobox`,{name:`Search`});await N(()=>k(r).toHaveFocus()),await t.keyboard(`tok`),await N(()=>k(M.getAllByRole(`option`)).toHaveLength(1)),await t.keyboard(`{Escape}`),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n).toHaveValue(`London`),await t.keyboard(`{Enter}`),await N(()=>k(M.getByRole(`combobox`,{name:`Search`})).toHaveFocus()),await t.keyboard(`tok{ArrowDown}{Enter}`),await N(()=>k(n).toHaveValue(`Tokyo`))}}),K=F.story({name:`Clear On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I,label:`City`,placeholder:`Any city`,defaultValue:`paris`,sheetHeight:`full`,className:`w-64`,onValueChange:j()},play:async({canvas:e,userEvent:t,args:n})=>{let r=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(r).toHaveAttribute(`readonly`)),await t.click(r);let i=await M.findByRole(`dialog`,{name:`City`});await N(()=>k(i.getBoundingClientRect().height).toBe(window.innerHeight)),await t.click(M.getByRole(`button`,{name:`Clear`})),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(r).toHaveValue(``),await k(n.onValueChange).toHaveBeenLastCalledWith(null),await t.click(r);let a=await M.findByRole(`button`,{name:`Close`});await k(a.getBoundingClientRect().width).toBeGreaterThan(20),await k(M.queryByRole(`button`,{name:`Clear`})).not.toBeInTheDocument(),await t.click(a),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument())}}),q=F.story({name:`Disabled On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I,label:`City`,defaultValue:`paris`,disabled:!0,className:`w-64`},play:async({canvas:e})=>{let t=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(t).toHaveAttribute(`readonly`)),await k(t).toBeDisabled(),await k(t).toHaveValue(`Paris`),A.click(t),A.keyDown(t,{key:`ArrowDown`}),await new Promise(e=>setTimeout(e,100)),await k(M.queryByRole(`dialog`)).not.toBeInTheDocument()}}),J=F.story({name:`Resize`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I,label:`City`,className:`w-64`,onValueChange:j()},play:async({canvas:e,userEvent:t,args:n})=>{let r=()=>e.getByRole(`combobox`,{name:`City`});await N(()=>k(r()).toHaveAttribute(`readonly`)),await t.click(r()),await t.click(await M.findByRole(`option`,{name:`Hanoi`})),await N(()=>k(r()).toHaveValue(`Hanoi`));let i=window.frameElement,{width:a,maxWidth:o}=i.style;try{i.style.width=`1000px`,i.style.maxWidth=`none`,await N(()=>k(r()).not.toHaveAttribute(`readonly`)),await k(r()).toHaveValue(`Hanoi`)}finally{i.style.width=a,i.style.maxWidth=o}await N(()=>k(r()).toHaveAttribute(`readonly`)),await k(r()).toHaveValue(`Hanoi`),await k(n.onValueChange).toHaveBeenCalledTimes(1)}}),Y=F.story({name:`Async Search On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:[]},render:z.input.render,play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(n).toHaveAttribute(`readonly`)),await t.click(n),await t.type(await M.findByRole(`combobox`,{name:`Search`}),`ber`),await k(await M.findByRole(`status`,{name:`Loading`})).toBeVisible(),await N(()=>k(M.getAllByRole(`option`)).toHaveLength(1)),await t.click(M.getByRole(`option`,{name:`Berlin`})),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument()),await t.click(n),await t.type(await M.findByRole(`combobox`,{name:`Search`}),`zzz`),await k(await M.findByText(`No city found.`)).toBeVisible(),await t.keyboard(`{Escape}`),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n).toHaveValue(`Berlin`)}}),X=F.story({name:`In Form Field On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I},render:()=>(0,O.jsx)(Le,{}),play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(n).toHaveAttribute(`readonly`)),await t.click(e.getByRole(`button`,{name:`Save`})),await k(await e.findByText(`Choose a city.`)).toBeInTheDocument(),await N(()=>k(n).toHaveFocus()),await k(n).toHaveAttribute(`aria-invalid`,`true`),await t.click(n),await M.findByRole(`dialog`,{name:`City`}),await t.click(await M.findByRole(`option`,{name:`Hanoi`})),await N(()=>k(e.queryByText(`Choose a city.`)).not.toBeInTheDocument()),await k(n).toHaveValue(`Hanoi`)}}),Z=F.story({name:`In Dialog On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I},render:()=>(0,O.jsx)(S,{title:`New office`,trigger:(0,O.jsx)(l,{children:`New office`}),children:(0,O.jsxs)(f,{children:[(0,O.jsxs)(we,{children:[(0,O.jsx)(Se,{htmlFor:`new-office-name`,children:`Name`}),(0,O.jsx)(me,{id:`new-office-name`})]}),(0,O.jsx)(C,{items:I,label:`City`,placeholder:`Pick a city`}),(0,O.jsx)(_,{items:I,label:`Also serves`}),(0,O.jsx)(b,{label:`Opens on`,defaultValue:`2026-01-15`})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`New office`}));let n=await M.findByRole(`dialog`,{name:`New office`}),r=P(n).getByLabelText(`Name`);await t.type(r,`North`);let i=P(n).getByRole(`combobox`,{name:`City`}),{width:a,height:o}=n.getBoundingClientRect();await t.click(i),await M.findByRole(`dialog`,{name:`City`}),await new Promise(e=>setTimeout(e,600));let s=document.querySelectorAll(`[data-slot=drawer-overlay]`);await k(s).toHaveLength(2),await k(s[1]).toBeVisible(),await k(n.compareDocumentPosition(s[1])&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),await k(n.getBoundingClientRect().width).toBeCloseTo(a,0),await k(n.getBoundingClientRect().height).toBeCloseTo(o,0),await k(n.querySelector(`[data-slot=drawer-content]`)).toHaveStyle({opacity:`1`}),await t.keyboard(`{Escape}`),await N(()=>k(M.queryByRole(`dialog`,{name:`City`})).not.toBeInTheDocument()),await k(n).toBeVisible(),await t.click(i),await t.click(await M.findByRole(`option`,{name:`Hanoi`})),await N(()=>k(i).toHaveValue(`Hanoi`)),await t.click(P(n).getByRole(`button`,{name:`Opens on`})),await t.click(await M.findByRole(`button`,{name:/January 20th/})),await N(()=>k(M.queryByRole(`dialog`,{name:`Opens on`})).not.toBeInTheDocument()),await k(n).toBeVisible(),await k(r).toHaveValue(`North`)}}),Q=F.story({name:`Focus After Outside Press`,tags:[`!autodocs`],globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:I,label:`City`,className:`w-64`,onBlur:j()},beforeEach(){let e=HTMLElement.prototype.focus;return HTMLElement.prototype.focus=function(){e.call(this)},()=>{HTMLElement.prototype.focus=e}},play:async({canvas:e,userEvent:t,args:n})=>{await N(()=>k(window.innerWidth).toBeLessThan(768));let r=await e.findByRole(`combobox`,{name:`City`});await N(()=>k(r).toHaveAttribute(`readonly`)),r.focus(),await t.keyboard(`{ArrowUp}`),await N(()=>k(M.getByRole(`combobox`,{name:`Search`})).toHaveFocus()),await k(n.onBlur).not.toHaveBeenCalled(),await t.click(document.elementFromPoint(5,5)),await N(()=>k(M.queryByRole(`dialog`)).not.toBeInTheDocument()),await N(()=>k(r).toHaveFocus()),await t.tab(),await k(n.onBlur).toHaveBeenCalledTimes(1)}}),$=F.story({name:`Controlled Reset`,args:{items:I,label:`City`,className:`w-64`},render:function(e){let[t,n]=(0,D.useState)(`paris`);return(0,O.jsxs)(`div`,{className:`grid gap-4`,children:[(0,O.jsx)(C,{...e,value:t}),(0,O.jsx)(l,{onClick:()=>n(void 0),children:`Reset`})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`City`});await t.click(n),await t.click(await M.findByRole(`option`,{name:`London`})),await k(n).toHaveValue(`Paris`),await t.click(e.getByRole(`button`,{name:`Reset`})),await N(()=>k(n).toHaveValue(``))}}),Be=[`Default`,`Controlled`,`AsyncSearch`,`Invalid`,`Disabled`,`CustomItem`,`InFormField`,`Mobile`,`KeyboardOnMobile`,`ClearOnMobile`,`DisabledOnMobile`,`Resize`,`AsyncSearchOnMobile`,`InFormFieldOnMobile`,`InDialogOnMobile`,`FocusAfterOutsidePress`,`ControlledReset`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: cities,
    label: "City",
    description: "Where the office is.",
    placeholder: "Search cities",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.type(input, "par")
    const option = await screen.findByRole("option", { name: "Paris" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "London" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Paris"))
  },
})`,...L.input.parameters?.docs?.source},description:{story:`A labelled combobox with help text; typing narrows the list.

@summary for one value from a long list`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [city, setCity] = useState<string | null>("london")
    return (
      <div className="flex flex-col gap-2">
        <ComboboxField
          {...args}
          value={city}
          onValueChange={(value) => {
            setCity(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {city}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toHaveValue("London")
    await userEvent.clear(input)
    await userEvent.type(input, "tok")
    const option = await screen.findByRole("option", { name: "Tokyo" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: tokyo")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("tokyo")
  },
})`,...R.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`, such as a filter in a toolbar.\n\n@summary when the parent owns the selected value",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Async Search",
  args: { items: [] },
  render: function AsyncSearchRender() {
    const cities = [
      { value: "london", label: "London" },
      { value: "berlin", label: "Berlin" },
      { value: "paris", label: "Paris" },
      { value: "tokyo", label: "Tokyo" },
      { value: "hanoi", label: "Hanoi" },
    ]
    const [results, setResults] = useState(cities)
    const [value, setValue] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    return (
      <div className="flex w-64 flex-col gap-2">
        <ComboboxField
          label="City"
          placeholder="Search cities"
          emptyText="No city found."
          items={results}
          loading={loading}
          onValueChange={setValue}
          onInputValueChange={(query) => {
            // stands in for a server search: filter after a delay
            setLoading(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => {
              setResults(
                cities.filter((city) =>
                  city.label.toLowerCase().includes(query.toLowerCase())
                )
              )
              setLoading(false)
            }, 300)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {value ?? "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.type(input, "ber")
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeInTheDocument()
    const option = await screen.findByRole("option", { name: "Berlin" })
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: "London" })
      ).not.toBeInTheDocument()
    )
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Berlin"))
    await expect(canvas.getByText("Selected: berlin")).toBeInTheDocument()
    // a new search whose results lack Berlin; closing restores the selected label
    await userEvent.tripleClick(input)
    await userEvent.keyboard("tok")
    await screen.findByRole("option", { name: "Tokyo" })
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: "Berlin" })
      ).not.toBeInTheDocument()
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(input).toHaveValue("Berlin"))
  },
})`,...z.input.parameters?.docs?.source},description:{story:"A search on the server: `onInputValueChange` starts it, `loading` shows a spinner, and the\nresults come back as new `items`. The picked city keeps its label when later results no longer\ncontain it.\n\n@summary when the options come from a server search",...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: {
    items: cities,
    label: "City",
    placeholder: "Search cities",
    invalid: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "City" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...B.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the label and input red.

@summary when a required choice was left empty`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: cities,
    label: "City",
    defaultValue: "paris",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toBeDisabled()
    await expect(input).toHaveValue("Paris")
  },
})`,...V.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Item",
  args: {
    items: people,
    label: "Assignee",
    placeholder: "Search people",
    className: "w-64",
    renderItem: (item) => {
      const emails: Record<string, string> = {
        ada: "ada@example.com",
        alan: "alan@example.com",
        grace: "grace@example.com",
      }
      return (
        <span className="flex flex-col">
          {item.label}
          <span className="text-xs text-muted-foreground">
            {emails[item.value]}
          </span>
        </span>
      )
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Assignee" }),
      "a"
    )
    const option = await screen.findByRole("option", { name: /Alan Turing/ })
    await waitFor(() => expect(option).toBeVisible())
    await expect(option).toHaveTextContent("alan@example.com")
    await expect(
      screen.getByRole("option", { name: /Grace Hopper/ })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...H.input.parameters?.docs?.source},description:{story:"`renderItem` customises each option, here with an email under the name; a `disabled` item stays\nvisible but cannot be picked.\n\n@summary when options need more than their label",...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: cities },
  render: () => <OfficeForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a city.")).toBeInTheDocument()
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, "han")
    const option = await screen.findByRole("option", { name: "Hanoi" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a city.")).not.toBeInTheDocument()
    )
  },
})`,...U.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`\nand `ref` through; RHF and zod own the value and the error.\n\n@summary inside a react-hook-form form via FormField",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    placeholder: "Search cities",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.pointer({ keys: "[TouchA]", target: input })
    const sheet = await screen.findByRole("dialog", { name: "City" })
    const height = window.innerHeight * 0.85
    await waitFor(() => {
      const box = sheet.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
      expect(Math.abs(box.height - height)).toBeLessThan(1)
      expect(sheet.contains(document.activeElement)).toBe(true)
    })
    const search = screen.getByRole("combobox", { name: "Search" })
    await expect(search).not.toHaveFocus()
    // opening the sheet does not count as leaving the field
    await expect(args.onBlur).not.toHaveBeenCalled()

    await userEvent.type(search, "zzz")
    await expect(await screen.findByText("No results.")).toBeVisible()
    await expect(
      Math.abs(sheet.getBoundingClientRect().height - height)
    ).toBeLessThan(1)
    await userEvent.clear(search)
    await userEvent.type(search, "par")
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    const option = screen.getByRole("option", { name: "Paris" })
    // 44px, less a sub-pixel rounding error
    await expect(option.getBoundingClientRect().height).toBeGreaterThan(43.9)
    await userEvent.click(option)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("Paris")
    await expect(input).toHaveFocus()
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})`,...W.input.parameters?.docs?.source},description:{story:`On screens below 768px the field opens a bottom sheet with a search box and the list, with \`label\`
as its heading. A tap leaves the search box alone, so the keyboard does not cover the list.

@summary on small screens, where the list opens as a bottom sheet`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Keyboard On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    defaultValue: "london",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    input.focus()
    await userEvent.keyboard("{Enter}")
    const search = await screen.findByRole("combobox", { name: "Search" })
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.keyboard("tok")
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("London")
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus()
    )
    await userEvent.keyboard("tok{ArrowDown}{Enter}")
    await waitFor(() => expect(input).toHaveValue("Tokyo"))
  },
})`,...G.input.parameters?.docs?.source},description:{story:`With a keyboard, Enter opens the sheet in the search box, so typing filters at once. Escape closes
it and keeps the value.

@summary for keyboard use in a narrow window`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Clear On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    placeholder: "Any city",
    defaultValue: "paris",
    sheetHeight: "full",
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(input)
    const sheet = await screen.findByRole("dialog", { name: "City" })
    await waitFor(() =>
      expect(sheet.getBoundingClientRect().height).toBe(window.innerHeight)
    )
    await userEvent.click(screen.getByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
    await userEvent.click(input)
    // a full sheet leaves no backdrop to tap, so it shows the X button
    const close = await screen.findByRole("button", { name: "Close" })
    await expect(close.getBoundingClientRect().width).toBeGreaterThan(20)
    await expect(
      screen.queryByRole("button", { name: "Clear" })
    ).not.toBeInTheDocument()
    await userEvent.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...K.input.parameters?.docs?.source},description:{story:"The sheet has a Clear button while a value is set, because emptying its search box does not clear\nthe value. `clearLabel`, `searchLabel` and `closeLabel` translate its texts.\n\n@summary to take back a choice on a small screen",...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    defaultValue: "paris",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await expect(input).toBeDisabled()
    await expect(input).toHaveValue("Paris")
    // \`userEvent\` refuses to touch a disabled field, so send the events themselves
    fireEvent.click(input)
    fireEvent.keyDown(input, { key: "ArrowDown" })
    await new Promise((resolve) => setTimeout(resolve, 100))
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  },
})`,...q.input.parameters?.docs?.source},description:{story:`A disabled field shows its value and does not open the sheet.

@summary when the value cannot change on a small screen`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Resize",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const field = () => canvas.getByRole("combobox", { name: "City" })
    await waitFor(() => expect(field()).toHaveAttribute("readonly"))
    await userEvent.click(field())
    await userEvent.click(await screen.findByRole("option", { name: "Hanoi" }))
    await waitFor(() => expect(field()).toHaveValue("Hanoi"))
    const frame = window.frameElement as HTMLElement
    const { width, maxWidth } = frame.style
    try {
      frame.style.width = "1000px"
      frame.style.maxWidth = "none"
      await waitFor(() => expect(field()).not.toHaveAttribute("readonly"))
      await expect(field()).toHaveValue("Hanoi")
    } finally {
      frame.style.width = width
      frame.style.maxWidth = maxWidth
    }
    await waitFor(() => expect(field()).toHaveAttribute("readonly"))
    await expect(field()).toHaveValue("Hanoi")
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
})`,...J.input.parameters?.docs?.source},description:{story:`The value stays when the window crosses 768px, such as when a tablet is turned.

@summary when the screen size changes with a value picked`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Async Search On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: [] },
  render: AsyncSearch.input.render,
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(input)
    await userEvent.type(
      await screen.findByRole("combobox", { name: "Search" }),
      "ber"
    )
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeVisible()
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    await userEvent.click(screen.getByRole("option", { name: "Berlin" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(input)
    await userEvent.type(
      await screen.findByRole("combobox", { name: "Search" }),
      "zzz"
    )
    await expect(await screen.findByText("No city found.")).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("Berlin")
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`The same server search as [Async Search](?path=/story/composed-comboboxfield--async-search): the
spinner and \`emptyText\` show inside the sheet, and the field keeps the label of the picked city.

@summary for a server search on a small screen`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: cities },
  render: () => <OfficeForm />,
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a city.")).toBeInTheDocument()
    await waitFor(() => expect(input).toHaveFocus())
    await expect(input).toHaveAttribute("aria-invalid", "true")
    await userEvent.click(input)
    await screen.findByRole("dialog", { name: "City" })
    await userEvent.click(await screen.findByRole("option", { name: "Hanoi" }))
    await waitFor(() =>
      expect(canvas.queryByText("Choose a city.")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("Hanoi")
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Inside \`FormField\` the sheet takes the label of FormField as its heading.

@summary inside a react-hook-form form on a small screen`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Dialog On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: cities },
  render: () => (
    <ResponsiveDialog title="New office" trigger={<Button>New office</Button>}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="new-office-name">Name</FieldLabel>
          <Input id="new-office-name" />
        </Field>
        <ComboboxField items={cities} label="City" placeholder="Pick a city" />
        <MultiSelect items={cities} label="Also serves" />
        <DatePickerField label="Opens on" defaultValue="2026-01-15" />
      </FieldGroup>
    </ResponsiveDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New office" }))
    const dialog = await screen.findByRole("dialog", { name: "New office" })
    const name = within(dialog).getByLabelText("Name")
    await userEvent.type(name, "North")
    const city = within(dialog).getByRole("combobox", { name: "City" })
    const { width, height } = dialog.getBoundingClientRect()
    await userEvent.click(city)
    await screen.findByRole("dialog", { name: "City" })
    // the sheet on top dims this one, which keeps its size and content
    await new Promise((resolve) => setTimeout(resolve, 600))
    const overlays = document.querySelectorAll("[data-slot=drawer-overlay]")
    await expect(overlays).toHaveLength(2)
    await expect(overlays[1]).toBeVisible()
    await expect(
      dialog.compareDocumentPosition(overlays[1]) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    await expect(dialog.getBoundingClientRect().width).toBeCloseTo(width, 0)
    await expect(dialog.getBoundingClientRect().height).toBeCloseTo(height, 0)
    await expect(
      dialog.querySelector("[data-slot=drawer-content]")
    ).toHaveStyle({ opacity: "1" })
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "City" })
      ).not.toBeInTheDocument()
    )
    await expect(dialog).toBeVisible()
    await userEvent.click(city)
    await userEvent.click(await screen.findByRole("option", { name: "Hanoi" }))
    await waitFor(() => expect(city).toHaveValue("Hanoi"))
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Opens on" })
    )
    await userEvent.click(
      await screen.findByRole("button", { name: /January 20th/ })
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Opens on" })
      ).not.toBeInTheDocument()
    )
    await expect(dialog).toBeVisible()
    await expect(name).toHaveValue("North")
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Inside a \`ResponsiveDialog\` the field opens a second sheet on top. Escape or a swipe closes only that
one, and the text typed in the dialog stays.

@summary in a form that is itself a sheet on small screens`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Focus After Outside Press",
  // replaces \`focus\` for the whole page, and the docs page runs all stories at once
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onBlur: fn(),
  },
  beforeEach() {
    const focus = HTMLElement.prototype.focus
    HTMLElement.prototype.focus = function () {
      focus.call(this)
    }
    return () => {
      HTMLElement.prototype.focus = focus
    }
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const field = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(field).toHaveAttribute("readonly"))
    field.focus()
    await userEvent.keyboard("{ArrowUp}")
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus()
    )
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Chrome on Android cannot focus without scrolling, so Base UI leaves focus on `<body>` after a tap\noutside the sheet; the field takes it back, and `onBlur` runs when the user leaves.\n\n@summary focus after closing on Android",...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled Reset",
  args: { items: cities, label: "City", className: "w-64" },
  render: function Render(args) {
    const [value, setValue] = useState<string | null | undefined>("paris")
    return (
      <div className="grid gap-4">
        <ComboboxField {...args} value={value} />
        <Button onClick={() => setValue(undefined)}>Reset</Button>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.click(input)
    // no \`onValueChange\`, so the pick is refused
    await userEvent.click(await screen.findByRole("option", { name: "London" }))
    await expect(input).toHaveValue("Paris")
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }))
    await waitFor(() => expect(input).toHaveValue(""))
  },
})`,...$.input.parameters?.docs?.source},description:{story:`A controlled field stays controlled: \`value={undefined}\` shows it empty, and a pick the parent
does not accept never appears.

@summary resetting a controlled field`,...$.input.parameters?.docs?.description}}}})))()}Ve();export{z as AsyncSearch,Y as AsyncSearchOnMobile,K as ClearOnMobile,R as Controlled,$ as ControlledReset,H as CustomItem,L as Default,V as Disabled,q as DisabledOnMobile,Q as FocusAfterOutsidePress,Z as InDialogOnMobile,U as InFormField,X as InFormFieldOnMobile,B as Invalid,G as KeyboardOnMobile,W as Mobile,J as Resize,Be as __namedExportsOrder,F as default};