import{t as e}from"./createLucideIcon-C3z8PEbu.js";import{t}from"./circle-check-BSLBFjzo.js";import{t as n}from"./x-BseyrG55.js";import{t as r}from"./jsx-runtime-Dvfu4mSR.js";var i={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`,`circle-alert`]};i.node;var a=e(i),o={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};o.node;var s=e(o),c=r(),l={error:{container:`bg-red-50 text-red-600`,title:`text-red-700`,progress:`bg-red-500`,role:`alert`},success:{container:`bg-emerald-50 text-emerald-600`,title:`text-emerald-700`,progress:`bg-emerald-500`,role:`status`},info:{container:`bg-blue-50 text-blue-600`,title:`text-blue-700`,progress:`bg-blue-500`,role:`status`}},u={error:a,success:t,info:s};function d({type:e,title:t,message:r,closeLabel:i,onClose:a}){let o=l[e],s=u[e],d=e===`error`;return(0,c.jsxs)(`div`,{role:o.role,"aria-live":d?`assertive`:`polite`,className:`\r
        arta-status-toast\r
        fixed end-4 top-24 sm:top-28\r
        z-[100]\r
        w-[calc(100%-2rem)]\r
        max-w-md\r
        overflow-hidden\r
        rounded-2xl\r
        border border-brand-light-gray\r
        bg-white\r
        shadow-[0_12px_40px_rgba(18,43,67,0.16)]\r
      `,children:[(0,c.jsxs)(`div`,{className:`flex items-start gap-3 p-4 sm:p-5`,children:[(0,c.jsx)(`span`,{className:`
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl
            ${o.container}
          `,children:(0,c.jsx)(s,{size:23,"aria-hidden":`true`})}),(0,c.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,c.jsx)(`h3`,{className:`
              text-sm font-bold
              ${o.title}
            `,children:t}),(0,c.jsx)(`p`,{className:`\r
              mt-1.5\r
              text-sm leading-7\r
              text-brand-graphite\r
            `,children:r})]}),(0,c.jsx)(`button`,{type:`button`,onClick:a,"aria-label":i,className:`\r
            inline-flex size-8 shrink-0\r
            items-center justify-center\r
            rounded-lg\r
            text-brand-graphite/50\r
            transition-colors\r
            hover:bg-brand-light-gray\r
            hover:text-brand-navy\r
            focus-visible:outline-2\r
            focus-visible:outline-offset-2\r
            focus-visible:outline-brand-copper\r
          `,children:(0,c.jsx)(n,{size:18,"aria-hidden":`true`})})]}),(0,c.jsx)(`div`,{className:`h-1 w-full bg-brand-light-gray/50`,children:(0,c.jsx)(`div`,{className:`
            arta-status-toast-progress
            h-full w-full
            ${o.progress}
          `})})]})}export{d as t};