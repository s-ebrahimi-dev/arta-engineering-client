import{P as e,R as t,ct as n,n as r,r as i,s as a,t as o,ut as s}from"./jsx-runtime-Bh5mhta-.js";import{n as c,t as l}from"./lib-G00gnKNJ.js";import{t as u}from"./createLucideIcon-B2-RatoQ.js";import{t as d}from"./x-Tsp8e8AK.js";import{t as f}from"./useTranslation-CPZWpSOI.js";var p={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};p.node;var m=u(p),h=s(n(),1),g=o();function _(){let{locale:n}=t(),{pathname:r,search:i,hash:a}=e(),o=n===`fa`?`fa`:`en`,s=o===`fa`?`en`:`fa`,{t:c}=f(`common`,{lng:o}),u=/^\/(fa|en)(?=\/|$)/,d=u.test(r)?r.replace(u,`/${s}`):`/${s}`,p=c(s===`en`?`language.english`:`language.persian`),m=c(s===`en`?`language.switchToEnglish`:`language.switchToPersian`);return(0,g.jsx)(l,{to:{pathname:d,search:i,hash:a},lang:s,dir:s===`fa`?`rtl`:`ltr`,"aria-label":m,title:m,className:`\r
        inline-flex\r
        min-h-10\r
        items-center\r
        justify-center\r
        rounded-lg\r
        border\r
        border-brand-light-gray\r
        px-4\r
        py-2\r
        text-sm\r
        font-semibold\r
        text-brand-navy\r
        transition-colors\r
        hover:border-brand-copper\r
        hover:text-brand-copper\r
        focus-visible:outline-2\r
        focus-visible:outline-offset-2\r
        focus-visible:outline-brand-copper\r
      `,children:p})}var v=[{path:`about`,labelKey:`navigation.about`},{path:`services`,labelKey:`navigation.services`},{path:`industries`,labelKey:`navigation.industries`},{path:`products`,labelKey:`navigation.products`},{path:`projects`,labelKey:`navigation.projects`},{path:`contact`,labelKey:`navigation.contact`}];function y(){let{locale:n}=t(),{pathname:r}=e(),i=n===`en`?`en`:`fa`,{t:a}=f(`common`,{lng:i}),[o,s]=(0,h.useState)(!1),[u,p]=(0,h.useState)(!1);(0,h.useEffect)(()=>{s(!1)},[r]),(0,h.useEffect)(()=>{let e=()=>{p(window.scrollY>32)};return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>{window.removeEventListener(`scroll`,e)}},[]);let y=(e=!1)=>v.map(t=>(0,g.jsx)(c,{to:`/${i}/${t.path}`,onClick:()=>s(!1),className:({isActive:t})=>[`block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors`,t?`text-brand-copper`:`text-brand-graphite hover:text-brand-copper`,e?`w-full`:``].join(` `),children:a(t.labelKey)},t.path));return(0,g.jsx)(`header`,{className:`
    fixed inset-x-0 top-0 z-50
    flex justify-center
    transition-[padding] duration-400 ease-in-out
    ${u?`px-3 pt-3 sm:px-6 sm:pt-4`:`px-0 pt-0`}
  `,children:(0,g.jsxs)(`div`,{className:`
    w-full
   transition-[max-width,border-radius,box-shadow,background-color]
duration-400 ease-in-out
    ${u?`
          max-w-6xl
          overflow-hidden
          rounded-2xl
          border border-brand-light-gray
          bg-brand-off-white/95
          shadow-xl
          backdrop-blur-xl
        `:`
          max-w-full
          rounded-none
          border-b border-brand-light-gray
          bg-brand-off-white/95
          backdrop-blur
        `}
  `,children:[(0,g.jsxs)(`div`,{className:`
    mx-auto flex w-full max-w-7xl
    items-center justify-between gap-4
    px-4 sm:px-6 lg:px-8
    transition-all duration-400 ease-in-out
    ${u?`py-3 sm:px-5 lg:px-6`:`py-4`}
  `,children:[(0,g.jsxs)(l,{to:`/${i}`,"aria-label":a(`brand.name`),className:`inline-flex shrink-0 items-center gap-3`,children:[(0,g.jsx)(`img`,{src:`/images/brand/arta-symbol-light.svg`,alt:``,"aria-hidden":`true`,className:`size-10 shrink-0 object-contain`}),(0,g.jsxs)(`span`,{className:`flex flex-col`,children:[(0,g.jsx)(`span`,{className:`text-sm font-bold tracking-wider text-brand-navy`,children:a(`brand.name`)}),(0,g.jsx)(`span`,{className:`mt-1 hidden text-xs text-brand-graphite sm:block`,children:a(`brand.tagline`)})]})]}),(0,g.jsxs)(`div`,{className:`hidden items-center gap-3 xl:flex`,children:[(0,g.jsx)(`nav`,{"aria-label":a(`navigation.primary`),className:`flex items-center gap-1`,children:y()}),(0,g.jsx)(_,{}),(0,g.jsx)(l,{to:`/${i}/request-quote`,className:`inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-brand-copper px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper`,children:a(`navigation.requestQuote`)})]}),(0,g.jsxs)(`div`,{className:`flex items-center gap-2 xl:hidden`,children:[(0,g.jsx)(_,{}),(0,g.jsx)(`button`,{type:`button`,"aria-label":a(o?`navigation.closeMenu`:`navigation.openMenu`),"aria-expanded":o,"aria-controls":`mobile-navigation`,onClick:()=>s(e=>!e),className:`inline-flex size-10 items-center justify-center rounded-lg border border-brand-light-gray text-brand-navy transition-colors hover:border-brand-copper hover:text-brand-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper`,children:o?(0,g.jsx)(d,{size:22,"aria-hidden":`true`}):(0,g.jsx)(m,{size:22,"aria-hidden":`true`})})]})]}),(0,g.jsx)(`div`,{id:`mobile-navigation`,className:o?`border-t border-brand-light-gray bg-brand-off-white xl:hidden`:`hidden`,children:(0,g.jsxs)(`nav`,{"aria-label":a(`navigation.primary`),className:`mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6`,children:[y(!0),(0,g.jsx)(l,{to:`/${i}/request-quote`,onClick:()=>s(!1),className:`mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-copper px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-navy`,children:a(`navigation.requestQuote`)})]})})]})})}var b=[`equipmentSupply`,`instrumentation`,`engineering`,`procurement`,`projectSupport`];function x(){let{locale:e}=t(),n=e===`en`?`en`:`fa`,{t:r}=f(`common`,{lng:n}),i=new Date().getFullYear();return(0,g.jsxs)(`footer`,{className:`border-t border-white/10\r
  bg-[#0B1D2E] text-brand-off-white`,children:[(0,g.jsxs)(`div`,{className:`mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 xl:grid-cols-4`,children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(l,{to:`/${n}`,className:`inline-block text-xl font-bold tracking-wider text-white`,children:r(`brand.name`)}),(0,g.jsx)(`p`,{className:`mt-5 text-sm leading-7 text-slate-300`,children:r(`footer.description`)}),(0,g.jsx)(`p`,{className:`mt-4 text-sm font-medium text-brand-copper`,children:r(`brand.tagline`)})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h2`,{className:`mb-5 text-base font-semibold text-white`,children:r(`footer.quickLinks`)}),(0,g.jsx)(`ul`,{className:`space-y-3`,children:v.map(e=>(0,g.jsx)(`li`,{children:(0,g.jsx)(l,{to:`/${n}/${e.path}`,className:`text-sm text-slate-300 transition-colors hover:text-brand-copper`,children:r(e.labelKey)})},e.path))})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h2`,{className:`mb-5 text-base font-semibold text-white`,children:r(`footer.services`)}),(0,g.jsx)(`ul`,{className:`space-y-3`,children:b.map(e=>(0,g.jsx)(`li`,{children:(0,g.jsx)(l,{to:`/${n}/services`,className:`text-sm text-slate-300 transition-colors hover:text-brand-copper`,children:r(`servicesList.${e}`)})},e))})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h2`,{className:`mb-5 text-base font-semibold text-white`,children:r(`footer.contact`)}),(0,g.jsxs)(`div`,{className:`space-y-4 text-sm`,children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`p`,{className:`mb-1 font-medium text-brand-copper`,children:r(`footer.email`)}),(0,g.jsx)(`a`,{href:`mailto:info@arta-engineering.example`,dir:`ltr`,className:`text-slate-300 transition-colors hover:text-white`,children:`info@arta-engineering.example`})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`p`,{className:`mb-1 font-medium text-brand-copper`,children:r(`footer.phone`)}),(0,g.jsx)(`a`,{href:`tel:+982100000000`,dir:`ltr`,className:`text-slate-300 transition-colors hover:text-white`,children:`+98 21 0000 0000`})]}),(0,g.jsx)(`p`,{className:`text-xs leading-6 text-slate-400`,children:r(`footer.demoNotice`)}),(0,g.jsxs)(`div`,{className:`flex flex-wrap gap-3 border-t border-slate-600 pt-4`,children:[(0,g.jsx)(`span`,{className:`text-xs text-slate-400`,children:`LinkedIn`}),(0,g.jsx)(`span`,{className:`text-xs text-slate-400`,children:`Instagram`})]})]})]})]}),(0,g.jsx)(`div`,{className:`border-t border-slate-600`,children:(0,g.jsx)(`div`,{className:`mx-auto max-w-7xl px-6 py-5`,children:(0,g.jsx)(`p`,{dir:`auto`,className:`text-center text-xs text-slate-400`,children:r(`footer.copyright`,{year:i})})})})]})}var S=a(function(){let{locale:e}=t();return e!==`fa`&&e!==`en`?(0,g.jsx)(r,{to:`/fa`,replace:!0}):(0,g.jsxs)(`div`,{lang:e,dir:e===`fa`?`rtl`:`ltr`,className:`flex min-h-screen flex-col`,children:[(0,g.jsx)(y,{}),(0,g.jsx)(`div`,{className:`flex-1`,children:(0,g.jsx)(i,{})}),(0,g.jsx)(x,{})]})});export{S as default};