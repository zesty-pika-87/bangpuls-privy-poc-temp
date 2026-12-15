import{da as i,d9 as P,eB as V,eE as l,eF as z,eG as T,eH as U,eI as q,dd as n,eJ as p,de as v}from"./index-CihZQ6XW.js";import{a as L,n as R}from"./ModalHeader-Cpr12QDv-fclLkefZ.js";import{r as B}from"./PhoneCountryDropdown-ByTf_otu-BCWg1iyW.js";import{n as I}from"./Chip-CZKIKt9K-B0V8Ykut.js";const Q=i.forwardRef((e,w)=>{let c=P(),[y,C]=i.useState(!1),{accountType:k}=V(),[a,s]=i.useState(""),[r,$]=i.useState(e.defaultCountry??(c==null?void 0:c.intl.defaultCountry)??"US"),S=l(a,r),h=z(r),j=T(r),N=U(r),g=!S,[x,b]=i.useState(!1),E=N.length,f=o=>{let t=o.target.value;$(t),s(""),e.onChange&&e.onChange({rawPhoneNumber:a,qualifiedPhoneNumber:p(a,t),countryCode:t,isValid:l(a,r)})},m=(o,t)=>{try{let d=o.replace(/\D/g,"")===a.replace(/\D/g,"")?o:h.input(o);s(d),e.onChange&&e.onChange({rawPhoneNumber:d,qualifiedPhoneNumber:p(o,t),countryCode:t,isValid:l(o,t)})}catch(d){console.error("Error processing phone number:",d)}},u=()=>{b(!0);let o=p(a,r);e.onSubmit({rawPhoneNumber:a,qualifiedPhoneNumber:o,countryCode:r,isValid:l(a,r)}).finally(()=>b(!1))};return i.useEffect(()=>{if(e.defaultValue){let o=q(e.defaultValue);h.reset(),f({target:{value:o.countryCode}}),m(o.phone,o.countryCode)}},[e.defaultValue]),n.jsxs(n.Fragment,{children:[n.jsx(D,{children:n.jsxs(F,{$callingCodeLength:E,$stacked:e.stacked,children:[n.jsx(B,{value:r,onChange:f}),n.jsx("input",{ref:w,id:"phone-number-input",className:"login-method-button",type:"tel",placeholder:j,onFocus:()=>C(!0),onChange:o=>{m(o.target.value,r)},onKeyUp:o=>{o.key==="Enter"&&u()},value:a,autoComplete:"tel"}),k!=="phone"||y||e.hideRecent?e.stacked||e.noIncludeSubmitButton?n.jsx("span",{}):n.jsx(L,{isSubmitting:x,onClick:u,disabled:g,children:"Submit"}):n.jsx(I,{color:"gray",children:"Recent"})]})}),e.stacked&&!e.noIncludeSubmitButton?n.jsx(R,{loading:x,loadingText:null,onClick:u,disabled:g,children:"Submit"}):null]})});let D=v.div`
  width: 100%;
`,F=v.label`
  --country-code-dropdown-width: calc(54px + calc(12 * ${e=>e.$callingCodeLength}px));
  --phone-input-extra-padding-left: calc(12px + calc(3 * ${e=>e.$callingCodeLength}px));
  display: block;
  position: relative;
  width: 100%;

  /* Tablet and Up */
  @media (min-width: 441px) {
    --country-code-dropdown-width: calc(52px + calc(10 * ${e=>e.$callingCodeLength}px));
  }

  && > select {
    font-size: 16px;
    height: 24px;
    position: absolute;
    margin: 13px calc(var(--country-code-dropdown-width) / 4);
    line-height: 24px;
    width: var(--country-code-dropdown-width);
    background-color: var(--privy-color-background);
    background-size: auto;
    background-position-x: right;
    cursor: pointer;

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      width: var(--country-code-dropdown-width);
    }

    :focus {
      outline: none;
      box-shadow: none;
    }
  }

  && > input {
    font-size: 16px;
    line-height: 24px;
    color: var(--privy-color-foreground);

    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    padding: 12px 88px 12px
      calc(var(--country-code-dropdown-width) + var(--phone-input-extra-padding-left));
    padding-right: ${e=>e.$stacked?"16px":"88px"};
    flex-grow: 1;
    background: var(--privy-color-background);
    border: 1px solid var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
    width: 100%;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }

    :autofill,
    :-webkit-autofill {
      background: var(--privy-color-background);
    }

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      padding-right: 78px;
    }
  }

  && > :last-child {
    right: 16px;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > button:last-child {
    right: 0;
    line-height: 24px;
    padding: 13px 17px;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }
  }

  && > input::placeholder {
    color: var(--privy-color-foreground-3);
  }
`;export{Q as v};
