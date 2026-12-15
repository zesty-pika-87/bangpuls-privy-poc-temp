import{dx as j,dd as t,dt as $,de as o}from"./index-CihZQ6XW.js";import{l as g,m as d,o as a,c as x}from"./ethers-P5gD0HNb-B0R035pa.js";import{r as k}from"./getFormattedUsdFromLamports-De3U9GlO-C446pzMl.js";import{t as y}from"./transaction-BNTP-bFm-CrebgH-D.js";const O=({weiQuantities:e,tokenPrice:n,tokenSymbol:s})=>{let i=d(e),r=n?a(i,n):void 0,l=x(i,s);return t.jsx(c,{children:r||l})},P=({weiQuantities:e,tokenPrice:n,tokenSymbol:s})=>{let i=d(e),r=n?a(i,n):void 0,l=x(i,s);return t.jsx(c,{children:r?t.jsxs(t.Fragment,{children:[t.jsx(S,{children:"USD"}),r==="<$0.01"?t.jsxs(p,{children:[t.jsx(h,{children:"<"}),"$0.01"]}):r]}):l})},D=({quantities:e,tokenPrice:n,tokenSymbol:s="SOL",tokenDecimals:i=9})=>{let r=e.reduce((u,f)=>u+f,0n),l=n&&s==="SOL"&&i===9?k(r,n):void 0,m=s==="SOL"&&i===9?y(r):`${j(r,i)} ${s}`;return t.jsx(c,{children:l?t.jsx(t.Fragment,{children:l==="<$0.01"?t.jsxs(p,{children:[t.jsx(h,{children:"<"}),"$0.01"]}):l}):m})};let c=o.span`
  font-size: 14px;
  line-height: 140%;
  display: flex;
  gap: 4px;
  align-items: center;
`,S=o.span`
  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
`,h=o.span`
  font-size: 10px;
`,p=o.span`
  display: flex;
  align-items: center;
`;function v(e,n){return`https://explorer.solana.com/account/${e}?chain=${n}`}const F=e=>t.jsx(b,{href:e.chainType==="ethereum"?g(e.chainId,e.walletAddress):v(e.walletAddress,e.chainId),target:"_blank",children:$(e.walletAddress)});let b=o.a`
  &:hover {
    text-decoration: underline;
  }
`;export{F as S,D as f,P as h,O as p};
