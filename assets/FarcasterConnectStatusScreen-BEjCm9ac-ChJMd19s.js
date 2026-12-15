import{dg as Y,d8 as G,d9 as Z,dh as ee,da as l,dk as u,dX as re,dM as $,dd as t,dO as H,eN as te,dJ as ae,de as s}from"./index-CihZQ6XW.js";import{n as oe}from"./OpenLink-CUpJ1mOr-C2AAN32s.js";import{$ as ie}from"./QrCode-C3Q67rD4-wBWZceLn.js";import{b as se}from"./ModalHeader-Cpr12QDv-fclLkefZ.js";import{r as ne}from"./LabelXs-oqZNqbm_-SiuYlNgo.js";import{a as le}from"./shouldProceedtoEmbeddedWalletCreationFlow-DtNboMmh-DAL7Vl0u.js";import{a as ce}from"./ScreenLayout-ClU-PHsQ-DfDIXt6l.js";import{l as F}from"./farcaster-DPlSjvF5-DXdE-v7x.js";import{C as de}from"./check-BrMbWJVr.js";import{C as ue}from"./copy-ByIFaXIt.js";import"./dijkstra-D_NXgYpA.js";import"./Screen-BeICRa3l-V4YElCWC.js";import"./index-CWARkn2w-BT4Dece-.js";import"./createLucideIcon-C-L3gbYg.js";let pe=s.div`
  width: 100%;
`,me=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem;
  height: 56px;
  background: ${r=>r.$disabled?"var(--privy-color-background-2)":"var(--privy-color-background)"};
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-md);

  &:hover {
    border-color: ${r=>r.$disabled?"var(--privy-color-foreground-4)":"var(--privy-color-foreground-3)"};
  }
`,he=s.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
`,J=s.span`
  display: block;
  font-size: 16px;
  line-height: 24px;
  color: ${r=>r.$disabled?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* Single-line truncation: as a flex item this would otherwise be floored at its
     min-content width, so min-width: 0 lets it shrink and the ellipsis land at the
     container edge. */
  min-width: 0;

  @media (min-width: 441px) {
    font-size: 14px;
    line-height: 20px;
  }
`,fe=s(J)`
  color: var(--privy-color-foreground-3);
  font-style: italic;
`,ge=s(ne)`
  margin-bottom: 0.5rem;
`,ve=s(se)`
  && {
    gap: 0.375rem;
    font-size: 14px;
    flex-shrink: 0;
  }
`;const xe=({value:r,title:p,placeholder:c,className:a,showCopyButton:d=!0,truncate:i,maxLength:m=40,disabled:h=!1})=>{let[n,x]=l.useState(!1),S=i&&r?((o,C,f)=>{if((o=o.startsWith("https://")?o.slice(8):o).length<=f)return o;if(C==="middle"){let y=Math.ceil(f/2)-2,E=Math.floor(f/2)-1;return`${o.slice(0,y)}...${o.slice(-E)}`}return`${o.slice(0,f-3)}...`})(r,i,m):r;return l.useEffect(()=>{if(n){let o=setTimeout(()=>x(!1),3e3);return()=>clearTimeout(o)}},[n]),t.jsxs(pe,{className:a,children:[p&&t.jsx(ge,{children:p}),t.jsxs(me,{$disabled:h,children:[t.jsx(he,{children:r?t.jsx(J,{$disabled:h,title:r,children:S}):t.jsx(fe,{$disabled:h,children:c||"No value"})}),d&&r&&t.jsx(ve,{onClick:function(o){o.stopPropagation(),navigator.clipboard.writeText(r).then(()=>x(!0)).catch(console.error)},size:"sm",children:t.jsxs(t.Fragment,n?{children:["Copied",t.jsx(de,{size:14})]}:{children:["Copy",t.jsx(ue,{size:14})]})})]})]})},ye=({connectUri:r,loading:p,success:c,errorMessage:a,onBack:d,onClose:i,onOpenFarcaster:m})=>t.jsx(ce,H||p?te?{title:a?a.message:"Sign in with Farcaster",subtitle:a?a.detail:"To sign in with Farcaster, please open the Farcaster app.",icon:F,iconVariant:"loading",iconLoadingStatus:{success:c,fail:!!a},primaryCta:r&&m?{label:"Open Farcaster app",onClick:m}:void 0,onBack:d,onClose:i,watermark:!0}:{title:a?a.message:"Signing in with Farcaster",subtitle:a?a.detail:"This should only take a moment",icon:F,iconVariant:"loading",iconLoadingStatus:{success:c,fail:!!a},onBack:d,onClose:i,watermark:!0,children:r&&H&&t.jsx(be,{children:t.jsx(oe,{text:"Take me to Farcaster",url:r,color:"#8a63d2"})})}:{title:"Sign in with Farcaster",subtitle:"Scan with your phone's camera to continue.",onBack:d,onClose:i,watermark:!0,children:t.jsxs(we,{children:[t.jsx(Se,{children:r?t.jsx(ie,{url:r,size:275,squareLogoElement:F}):t.jsx(Te,{children:t.jsx(ae,{})})}),t.jsxs(Ce,{children:[t.jsx(Ee,{children:"Or copy this link and paste it into a phone browser to open the Farcaster app."}),r&&t.jsx(xe,{value:r,truncate:"end",maxLength:30,showCopyButton:!0,disabled:!0})]})]})}),ze={component:()=>{let{authenticated:r,logout:p,ready:c,user:a}=Y(),{lastScreen:d,navigate:i,navigateBack:m,setModalData:h}=G(),n=Z(),{getAuthFlow:x,loginWithFarcaster:S,closePrivyModal:o,createAnalyticsEvent:C}=ee(),[f,y]=l.useState(void 0),[E,Q]=l.useState(!1),[b,X]=l.useState(!1),T=l.useRef([]),w=x(),j=w==null?void 0:w.meta.connectUri;return l.useEffect(()=>{let g=Date.now(),k=setInterval(async()=>{var _,O,N,R,L,I,U,M,D,z,B,W,q,V,P;let A=await w.pollForReady.execute(),K=Date.now()-g;if(A){clearInterval(k),Q(!0);try{await S(),X(!0)}catch(e){let v={retryable:!1,message:"Authentication failed"};if((e==null?void 0:e.privyErrorCode)===u.ALLOWLIST_REJECTED)return void i("AllowlistRejectionScreen");if((e==null?void 0:e.privyErrorCode)===u.USER_LIMIT_REACHED)return console.error(new re(e).toString()),void i("UserLimitReachedScreen");if((e==null?void 0:e.privyErrorCode)===u.USER_DOES_NOT_EXIST)return void i("AccountNotFoundScreen");if((e==null?void 0:e.privyErrorCode)===u.LINKED_TO_ANOTHER_USER)v.detail=e.message??"This account has already been linked to another user.";else{if((e==null?void 0:e.privyErrorCode)===u.ACCOUNT_TRANSFER_REQUIRED&&((O=(_=e.data)==null?void 0:_.data)!=null&&O.nonce))return h({accountTransfer:{nonce:(R=(N=e.data)==null?void 0:N.data)==null?void 0:R.nonce,account:(I=(L=e.data)==null?void 0:L.data)==null?void 0:I.subject,displayName:(D=(M=(U=e.data)==null?void 0:U.data)==null?void 0:M.account)==null?void 0:D.displayName,linkMethod:"farcaster",embeddedWalletAddress:(W=(B=(z=e.data)==null?void 0:z.data)==null?void 0:B.otherUser)==null?void 0:W.embeddedWalletAddress,farcasterEmbeddedAddress:(P=(V=(q=e.data)==null?void 0:q.data)==null?void 0:V.otherUser)==null?void 0:P.farcasterEmbeddedAddress}}),void i("LinkConflictScreen");(e==null?void 0:e.privyErrorCode)===u.INVALID_CREDENTIALS?(v.retryable=!0,v.detail="Something went wrong. Try again."):(e==null?void 0:e.privyErrorCode)===u.TOO_MANY_REQUESTS&&(v.detail="Too many requests. Please wait before trying again.")}y(v)}}else K>12e4&&(clearInterval(k),y({retryable:!0,message:"Authentication failed",detail:"The request timed out. Try again."}))},2e3);return()=>{clearInterval(k),T.current.forEach(A=>clearTimeout(A))}},[]),l.useEffect(()=>{if(c&&r&&b&&a){if(n!=null&&n.legal.requireUsersAcceptTerms&&!a.hasAcceptedTerms){let g=setTimeout(()=>{i("AffirmativeConsentScreen")},$);return()=>clearTimeout(g)}b&&(le(a,n.embeddedWallets)?T.current.push(setTimeout(()=>{h({createWallet:{onSuccess:()=>{},onFailure:g=>{console.error(g),C({eventName:"embedded_wallet_creation_failure_logout",payload:{error:g,screen:"FarcasterConnectStatusScreen"}}),p()},callAuthOnSuccessOnClose:!0}}),i("EmbeddedWalletOnAccountCreateScreen")},$)):T.current.push(setTimeout(()=>o({shouldCallAuthOnSuccess:!0,isSuccess:!0}),$)))}},[b,c,r,a]),t.jsx(ye,{connectUri:j,loading:E,success:b,errorMessage:f,onBack:d?m:void 0,onClose:()=>o(),onOpenFarcaster:()=>{j&&(window.location.href=j)}})}};let be=s.div`
  margin-top: 24px;
`,we=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`,Se=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`,Ce=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,Ee=s.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`,Te=s.div`
  position: relative;
  width: 82px;
  height: 82px;
`;export{ze as FarcasterConnectStatusScreen,ye as FarcasterConnectStatusView,ze as default};
