import{da as a,dg as E,dh as T,d8 as _,dd as e,e$ as I,f0 as O,eo as U,de as p,ey as W}from"./index-CihZQ6XW.js";import{F as N}from"./ShieldCheckIcon-DMgwSTvZ.js";import{n as V}from"./ModalHeader-Cpr12QDv-fclLkefZ.js";import{l as F}from"./Layouts-CaU-iybi-Bl_rsCmU.js";import{g as H,h as z,y as B,w as D,k as K}from"./shared-DHCXBpBN-DimrsVBT.js";import{w as t}from"./Screen-BeICRa3l-V4YElCWC.js";import"./index-CWARkn2w-BT4Dece-.js";const re={component:()=>{let[o,y]=a.useState(!0),{authenticated:m,user:j}=E(),{walletProxy:i,closePrivyModal:v,createAnalyticsEvent:x,client:b}=T(),{navigate:k,data:A,onUserCloseViaDialogOrKeybindRef:C}=_(),[n,S]=a.useState(void 0),[f,d]=a.useState(""),[c,w]=a.useState(!1),{entropyId:h,entropyIdVerifier:$,onCompleteNavigateTo:g,onSuccess:u,onFailure:P}=A.recoverWallet,l=(r="User exited before their wallet could be recovered")=>{v({shouldCallAuthOnSuccess:!1}),P(typeof r=="string"?new U(r):r)};return C.current=l,a.useEffect(()=>{if(!m)return l("User must be authenticated and have a Privy wallet before it can be recovered")},[m]),e.jsxs(t,{children:[e.jsx(t.Header,{icon:N,title:"Enter your password",subtitle:"Please provision your account on this new device. To continue, enter your recovery password.",showClose:!0,onClose:l}),e.jsx(t.Body,{children:e.jsx(M,{children:e.jsxs("div",{children:[e.jsxs(H,{children:[e.jsx(z,{type:o?"password":"text",onChange:r=>(s=>{s&&S(s)})(r.target.value),disabled:c,style:{paddingRight:"2.3rem"}}),e.jsx(B,{style:{right:"0.75rem"},children:o?e.jsx(D,{onClick:()=>y(!1)}):e.jsx(K,{onClick:()=>y(!0)})})]}),!!f&&e.jsx(Y,{children:f})]})})}),e.jsxs(t.Footer,{children:[e.jsx(t.HelpText,{children:e.jsxs(F,{children:[e.jsx("h4",{children:"Why is this necessary?"}),e.jsx("p",{children:"You previously set a password for this wallet. This helps ensure only you can access it"})]})}),e.jsx(t.Actions,{children:e.jsx(q,{loading:c||!i,disabled:!n,onClick:async()=>{w(!0);let r=await b.getAccessToken(),s=I(j,h);if(!r||!s||n===null)return l("User must be authenticated and have a Privy wallet before it can be recovered");try{x({eventName:"embedded_wallet_recovery_started",payload:{walletAddress:s.address}}),await(i==null?void 0:i.recover({accessToken:r,entropyId:h,entropyIdVerifier:$,recoveryPassword:n})),d(""),g?k(g):v({shouldCallAuthOnSuccess:!1}),u==null||u(s),x({eventName:"embedded_wallet_recovery_completed",payload:{walletAddress:s.address}})}catch(R){O(R)?d("Invalid recovery password, please try again."):d("An error has occurred, please try again.")}finally{w(!1)}},$hideAnimations:!h&&c,children:"Recover your account"})}),e.jsx(t.Watermark,{})]})]})}};let M=p.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,Y=p.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`,q=p(V)`
  ${({$hideAnimations:o})=>o&&W`
      && {
        /* Remove animations because the recoverWallet task on the iframe partially
           blocks the renderer, so the animation stutters and doesn't look good */
        transition: none;
      }
    `}
`;export{re as PasswordRecoveryScreen,re as default};
