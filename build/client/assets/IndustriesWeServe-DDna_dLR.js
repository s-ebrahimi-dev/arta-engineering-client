import{t as e}from"./lib-DzadjJXb.js";import{R as t,t as n}from"./jsx-runtime-Dvfu4mSR.js";import{t as r}from"./arrow-left-nXSSQMYp.js";import{t as i}from"./arrow-right-BXX4SLHN.js";import{t as a}from"./createLucideIcon-C3z8PEbu.js";import{t as o}from"./droplets-BliqoyfY.js";import{t as s}from"./factory-ElJVaJNq.js";import{t as c}from"./useTranslation-B8SWeUu-.js";var l={name:`flame`,size:24,node:[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,key:`1slcih`}]]};l.node;var u=a(l),d={name:`flask-conical`,size:24,node:[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`,key:`18mbvz`}],[`path`,{d:`M6.453 15h11.094`,key:`3shlmq`}],[`path`,{d:`M8.5 2h7`,key:`csnxdl`}]]};d.node;var f=a(d),p={name:`zap`,size:24,node:[[`path`,{d:`M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z`,key:`1ozidm`}]]};p.node;var m=a(p),h=n(),g=[{number:`01`,titleKey:`industries.items.oilGas.title`,descriptionKey:`industries.items.oilGas.description`,imageAltKey:`industries.items.oilGas.imageAlt`,image:`/images/industries/oil-gas.jpeg`,Icon:u,gridClass:`lg:col-span-2`},{number:`02`,titleKey:`industries.items.petrochemical.title`,descriptionKey:`industries.items.petrochemical.description`,imageAltKey:`industries.items.petrochemical.imageAlt`,image:`/images/industries/petrochemical.jpg`,Icon:f,gridClass:`lg:col-span-2`},{number:`03`,titleKey:`industries.items.powerGeneration.title`,descriptionKey:`industries.items.powerGeneration.description`,imageAltKey:`industries.items.powerGeneration.imageAlt`,image:`/images/industries/power-generation.jpg`,Icon:m,gridClass:`lg:col-span-2`},{number:`04`,titleKey:`industries.items.waterWastewater.title`,descriptionKey:`industries.items.waterWastewater.description`,imageAltKey:`industries.items.waterWastewater.imageAlt`,image:`/images/industries/water-wastewater.jpeg`,Icon:o,gridClass:`lg:col-span-3`},{number:`05`,titleKey:`industries.items.manufacturing.title`,descriptionKey:`industries.items.manufacturing.description`,imageAltKey:`industries.items.manufacturing.imageAlt`,image:`/images/industries/industrial-manufacturing.webp`,Icon:s,gridClass:`lg:col-span-3`}];function _({showExploreLinks:n=!0}){let{locale:a}=t(),o=a===`en`?`en`:`fa`,{t:s}=c(`common`,{lng:o}),l=o===`fa`?r:i;return(0,h.jsx)(`section`,{"aria-labelledby":`industries-title`,className:`\r
        bg-brand-off-white\r
pt-24 pb-16\r
sm:py-20\r
lg:py-24\r
      `,children:(0,h.jsxs)(`div`,{className:`mx-auto max-w-7xl px-6 sm:px-8`,children:[(0,h.jsxs)(`div`,{className:`mb-12 max-w-3xl sm:mb-14`,children:[(0,h.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,className:`h-px w-10 shrink-0 bg-brand-copper`}),(0,h.jsx)(`p`,{className:`\r
              text-xs font-semibold\r
              tracking-widest\r
              text-brand-copper\r
              sm:text-sm\r
            `,children:s(`industries.eyebrow`)})]}),(0,h.jsx)(`h2`,{id:`industries-title`,className:`\r
              mt-6\r
              text-3xl font-bold leading-[1.5]\r
              text-brand-navy\r
              sm:text-4xl sm:leading-[1.4]\r
              lg:text-5xl lg:leading-[1.3]\r
            `,children:s(`industries.title`)}),(0,h.jsx)(`p`,{className:`\r
            mt-5 max-w-2xl\r
            text-base leading-8\r
            text-brand-graphite\r
            sm:text-lg sm:leading-9\r
          `,children:s(`industries.description`)})]}),(0,h.jsx)(`div`,{className:`\r
          grid grid-cols-1 gap-6\r
          sm:grid-cols-2\r
          lg:grid-cols-6\r
        `,children:g.map(t=>{let r=t.Icon;return(0,h.jsxs)(`article`,{className:`
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  ${t.gridClass}
                `,children:[(0,h.jsxs)(`div`,{className:`\r
                  relative aspect-[16/10]\r
                  overflow-hidden\r
                  bg-brand-navy\r
                `,children:[(0,h.jsx)(`div`,{className:`\r
                    absolute inset-0\r
                    grid place-items-center\r
                    text-brand-copper/70\r
                  `,children:(0,h.jsx)(r,{size:64,strokeWidth:1.2})}),(0,h.jsx)(`img`,{src:t.image,alt:s(t.imageAltKey),loading:`lazy`,decoding:`async`,onError:e=>{e.currentTarget.style.display=`none`},className:`\r
                      absolute inset-0\r
                      h-full w-full\r
                      object-cover\r
                      transition-transform duration-700\r
                      group-hover:scale-105\r
                      motion-reduce:transition-none\r
                    `}),(0,h.jsx)(`div`,{"aria-hidden":`true`,className:`\r
                      pointer-events-none\r
                      absolute inset-0\r
                      bg-gradient-to-t\r
                      from-brand-navy/90\r
                      via-brand-navy/20\r
                      to-transparent\r
                    `}),(0,h.jsx)(`div`,{className:`\r
                    absolute top-4 start-4\r
                    grid size-11 place-items-center\r
                    rounded-lg\r
                    bg-brand-navy/90\r
                    text-brand-copper\r
                    backdrop-blur-sm\r
                  `,children:(0,h.jsx)(r,{size:21,strokeWidth:1.7})}),(0,h.jsx)(`h3`,{className:`\r
                    absolute bottom-5 start-5 end-5\r
                    text-xl font-bold\r
                    leading-8\r
                    text-white\r
                    sm:text-2xl\r
                  `,children:s(t.titleKey)})]}),(0,h.jsxs)(`div`,{className:`\r
                  flex flex-1 flex-col\r
                  p-5 sm:p-6\r
                `,children:[(0,h.jsx)(`p`,{className:`\r
                    text-sm leading-7\r
                    text-brand-graphite\r
                  `,children:s(t.descriptionKey)}),n&&(0,h.jsx)(`div`,{className:`mt-auto pt-7`,children:(0,h.jsxs)(e,{to:`/${o}/industries`,"aria-label":`${s(`industries.explore`)}: ${s(t.titleKey)}`,className:`\r
        group/link\r
        inline-flex items-center gap-2\r
        text-sm font-semibold\r
        text-brand-blue\r
        transition-colors\r
        hover:text-brand-copper\r
        focus-visible:outline-2\r
        focus-visible:outline-offset-4\r
        focus-visible:outline-brand-copper\r
      `,children:[(0,h.jsx)(`span`,{children:s(`industries.explore`)}),(0,h.jsx)(l,{size:17,"aria-hidden":`true`,className:`
          transition-transform duration-300
          ${o===`fa`?`group-hover/link:-translate-x-1`:`group-hover/link:translate-x-1`}
        `})]})})]})]},t.number)})})]})})}export{_ as t};