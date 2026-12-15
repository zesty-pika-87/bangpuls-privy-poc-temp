import{dg as U,dh as A,d8 as I,da as r,ep as z,dU as E,ff as b,fg as w,dd as a,dM as k,eb as q,fR as F,de as u,dY as P,fS as V,fT as H}from"./index-CihZQ6XW.js";import{h as J}from"./CopyToClipboard-i_OQSBJr-CQeuOdRc.js";import{d as G}from"./Layouts-CaU-iybi-Bl_rsCmU.js";import{a as K,i as Q}from"./JsonTree-BHzNC-ic-DzDxzrR9.js";import{a as W}from"./ScreenLayout-ClU-PHsQ-DfDIXt6l.js";import{c as Y}from"./createLucideIcon-C-L3gbYg.js";import"./ModalHeader-Cpr12QDv-fclLkefZ.js";import"./Screen-BeICRa3l-V4YElCWC.js";import"./index-CWARkn2w-BT4Dece-.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],O=Y("square-pen",B),X=u.img`
  && {
    height: ${e=>e.size==="sm"?"65px":"140px"};
    width: ${e=>e.size==="sm"?"65px":"140px"};
    border-radius: 16px;
    margin-bottom: 12px;
  }
`;let Z=e=>{if(!P(e))return e;try{let i=V(e);return i.includes("�")?e:i}catch{return e}},$=e=>{try{let i=H.decode(e),n=new TextDecoder().decode(i);return n.includes("�")?e:n}catch{return e}},ee=e=>{let{types:i,primaryType:n,...l}=e.typedData;return a.jsxs(a.Fragment,{children:[a.jsx(ie,{data:l}),a.jsx(J,{text:(o=e.typedData,JSON.stringify(o,null,2)),itemName:"full payload to clipboard"})," "]});var o};const te=({method:e,messageData:i,copy:n,iconUrl:l,isLoading:o,success:p,walletProxyIsLoading:g,errorMessage:m,isCancellable:x,onSign:c,onCancel:f,onClose:d})=>a.jsx(W,{title:n.title,subtitle:n.description,showClose:!0,onClose:d,icon:O,iconVariant:"subtle",helpText:m?a.jsx(se,{children:m}):void 0,primaryCta:{label:n.buttonText,onClick:c,disabled:o||p||g,loading:o},secondaryCta:x?{label:"Not now",onClick:f,disabled:o||p||g}:void 0,watermark:!0,children:a.jsxs(G,{children:[l?a.jsx(X,{style:{alignSelf:"center"},size:"sm",src:l,alt:"app image"}):null,a.jsxs(ae,{children:[e==="personal_sign"&&a.jsx(_,{children:Z(i)}),e==="eth_signTypedData_v4"&&a.jsx(ee,{typedData:i}),e==="solana_signMessage"&&a.jsx(_,{children:$(i)})]})]})}),me={component:()=>{let{authenticated:e}=U(),{initializeWalletProxy:i,closePrivyModal:n}=A(),{navigate:l,data:o,onUserCloseViaDialogOrKeybindRef:p}=I(),[g,m]=r.useState(!0),[x,c]=r.useState(""),[f,d]=r.useState(),[y,C]=r.useState(null),[R,S]=r.useState(!1);r.useEffect(()=>{e||l("LandingScreen")},[e]),r.useEffect(()=>{i(z).then(s=>{m(!1),s||(c("An error has occurred, please try again."),d(new E(new b(x,w.E32603_DEFAULT_INTERNAL_ERROR.eipCode))))})},[]);let{method:j,data:v,confirmAndSign:D,onSuccess:L,onFailure:M,uiOptions:t}=o.signMessage,N={title:(t==null?void 0:t.title)||"Sign message",description:(t==null?void 0:t.description)||"Signing this message will not cost you any fees.",buttonText:(t==null?void 0:t.buttonText)||"Sign and continue"},h=s=>{s?L(s):M(f||new E(new b("The user rejected the request.",w.E4001_USER_REJECTED_REQUEST.eipCode))),n({shouldCallAuthOnSuccess:!1}),setTimeout(()=>{C(null),c(""),d(void 0)},200)};return p.current=()=>{h(y)},a.jsx(te,{method:j,messageData:v,copy:N,iconUrl:t!=null&&t.iconUrl&&typeof t.iconUrl=="string"?t.iconUrl:void 0,isLoading:R,success:y!==null,walletProxyIsLoading:g,errorMessage:x,isCancellable:t==null?void 0:t.isCancellable,onSign:async()=>{S(!0),c("");try{let s=await D();C(s),S(!1),setTimeout(()=>{h(s)},k)}catch(s){console.error(s);let T=s instanceof q&&s.code===F.MISSING_MFA_ENROLLMENT?s.message:"An error has occurred, please try again.";c(T),d(new E(new b(T,w.E32603_DEFAULT_INTERNAL_ERROR.eipCode))),S(!1)}},onCancel:()=>h(null),onClose:()=>h(y)})}};let ae=u.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,se=u.p`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-error-dark);
    font-size: 14px;
    line-height: 22px;
  }
`,ie=u(K)`
  margin-top: 0;
`,_=u(Q)`
  margin-top: 0;
`;export{me as SignRequestScreen,te as SignRequestView,me as default};
