import{de as n,dg as I,fJ as L,dh as N,d8 as A,da as m,dd as e,dj as b,dk as v,ey as P,fK as S}from"./index-CihZQ6XW.js";import{a as M,c as g}from"./TodoList-DnyULl18-d6vK7ZUB.js";import{a as j}from"./ScreenLayout-ClU-PHsQ-DfDIXt6l.js";import{C as z}from"./circle-check-big-V7SJS3KL.js";import{F as C}from"./fingerprint-pattern-Cy3luS8k.js";import{c as B}from"./createLucideIcon-C-L3gbYg.js";import"./x-BcK39tvU.js";import"./check-BrMbWJVr.js";import"./ModalHeader-Cpr12QDv-fclLkefZ.js";import"./Screen-BeICRa3l-V4YElCWC.js";import"./index-CWARkn2w-BT4Dece-.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],W=B("trash-2",U),$=({passkeys:i,name:l,isLoading:u,errorReason:y,success:a,expanded:o,onLinkPasskey:f,onUnlinkPasskey:t,onExpand:r,onBack:s,onClose:d})=>a?e.jsx(j,{title:"Passkeys updated",icon:z,iconVariant:"success",primaryCta:{label:"Done",onClick:d},onClose:d,watermark:!0}):o?e.jsx(j,{icon:C,title:"Your passkeys",onBack:s,onClose:d,watermark:!0,children:e.jsx(E,{passkeys:i,expanded:o,onUnlink:t,onExpand:r})}):e.jsxs(j,{icon:C,title:"Set up passkey verification",subtitle:"Verify with passkey",primaryCta:{label:"Add new passkey",onClick:f,loading:u},onClose:d,watermark:!0,helpText:y||void 0,children:[i.length===0?e.jsx(O,{}):e.jsx(T,{children:e.jsx(E,{passkeys:i,expanded:o,onUnlink:t,onExpand:r})}),l?e.jsxs(_,{children:[e.jsx(V,{children:"New Passkey Name"}),e.jsx(D,{children:l})]}):null]});let T=n.div`
  margin-bottom: 0.75rem;
`,_=n.div`
  margin-top: 0.25rem;
`,V=n.div`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,D=n.div`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.25rem;
`,E=({passkeys:i,expanded:l,onUnlink:u,onExpand:y})=>{let[a,o]=m.useState([]),f=l?i.length:2;return e.jsxs("div",{children:[e.jsx(K,{children:"Your passkeys"}),e.jsxs(Y,{children:[i.slice(0,f).map(t=>{var s;return e.jsxs(H,{children:[e.jsxs("div",{children:[e.jsx(q,{children:(r=t,r.authenticatorName?r.createdWithBrowser?`${r.authenticatorName} on ${r.createdWithBrowser}`:r.authenticatorName:r.createdWithBrowser?r.createdWithOs?`${r.createdWithBrowser} on ${r.createdWithOs}`:`${r.createdWithBrowser}`:"Unknown device")}),e.jsxs(G,{children:["Last used:"," ",((s=t.latestVerifiedAt??t.firstVerifiedAt)==null?void 0:s.toLocaleString())??"N/A"]})]}),e.jsx(Q,{disabled:a.includes(t.credentialId),onClick:()=>(async d=>{o(c=>c.concat([d])),await u(d),o(c=>c.filter(k=>k!==d))})(t.credentialId),children:a.includes(t.credentialId)?e.jsx(S,{}):e.jsx(W,{size:16})})]},t.credentialId);var r}),i.length>2&&!l&&e.jsx(R,{onClick:y,children:"View all"})]})]})},O=()=>e.jsxs(M,{style:{color:"var(--privy-color-foreground)"},children:[e.jsx(g,{children:"Verify with Touch ID, Face ID, PIN, or hardware key"}),e.jsx(g,{children:"Takes seconds to set up and use"}),e.jsx(g,{children:"Use your passkey to verify transactions and login to your account"})]});const le={component:()=>{var w;let{user:i}=I(),{unlink:l}=L(),{linkWithPasskey:u,closePrivyModal:y}=N(),{data:a}=A(),o=i==null?void 0:i.linkedAccounts.filter(p=>p.type==="passkey"),[f,t]=m.useState(!1),[r,s]=m.useState(""),[d,c]=m.useState(!1),[k,x]=m.useState(!1);return m.useEffect(()=>{o.length===0&&x(!1)},[o.length]),e.jsx($,{passkeys:o,name:(w=a==null?void 0:a.passkeyAuthModalData)==null?void 0:w.name,isLoading:f,errorReason:r,success:d,expanded:k,onLinkPasskey:()=>{var p;t(!0),u({name:(p=a==null?void 0:a.passkeyAuthModalData)==null?void 0:p.name}).then(()=>c(!0)).catch(h=>{if(h instanceof b){if(h.privyErrorCode===v.CANNOT_LINK_MORE_OF_TYPE)return void s("Cannot link more passkeys to account.");if(h.privyErrorCode===v.PASSKEY_NOT_ALLOWED)return void s("Passkey request timed out or rejected by user.")}s("Unknown error occurred.")}).finally(()=>{t(!1)})},onUnlinkPasskey:async p=>(t(!0),await l({credentialId:p}).then(()=>c(!0)).catch(h=>{h instanceof b&&h.privyErrorCode===v.MISSING_MFA_CREDENTIALS?s("Cannot unlink a passkey enrolled in MFA"):s("Unknown error occurred.")}).finally(()=>{t(!1)})),onExpand:()=>x(!0),onBack:()=>x(!1),onClose:()=>y()})}},ce=n.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 90px;
  border-radius: 50%;
  svg + svg {
    margin-left: 12px;
  }
  > svg {
    z-index: 2;
    color: var(--privy-color-accent) !important;
    stroke: var(--privy-color-accent) !important;
    fill: var(--privy-color-accent) !important;
  }
`;let F=P`
  && {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1rem;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    justify-content: center;

    padding: 6px 8px;
    background-color: var(--privy-color-background);
    transition: background-color 200ms ease;
    color: var(--privy-color-accent) !important;

    :focus {
      outline: none;
      box-shadow: none;
    }
  }
`;const R=n.button`
  ${F}
`;let Y=n.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  padding: 0.5rem 0 0;
  flex-grow: 1;
  width: 100%;
`,K=n.div`
  line-height: 20px;
  height: 20px;
  font-size: 1em;
  font-weight: 450;
  display: flex;
  justify-content: flex-start;
  width: 100%;
`,q=n.div`
  font-size: 1em;
  line-height: 1.3em;
  font-weight: 500;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,G=n.div`
  font-size: 0.875rem;
  line-height: 1rem;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,H=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em;
  gap: 10px;
  font-size: 0.875rem;
  line-height: 1rem;
  text-align: left;
  border-radius: 8px;
  border: 1px solid var(--privy-color-border-default) !important;
  width: 100%;
  height: 5em;
`,J=P`
  :focus,
  :hover,
  :active {
    outline: none;
  }
  display: flex;
  width: 2em;
  height: 2em;
  justify-content: center;
  align-items: center;
  svg {
    color: var(--privy-color-error);
  }
  svg:hover {
    color: var(--privy-color-foreground-3);
  }
`,Q=n.button`
  ${J}
`;export{ce as DoubleIconWrapper,R as LinkButton,le as LinkPasskeyScreen,$ as LinkPasskeyView,le as default};
