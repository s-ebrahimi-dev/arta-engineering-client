import{R as e,t}from"./jsx-runtime-Dvfu4mSR.js";import{t as n}from"./useTranslation-B8SWeUu-.js";import{t as r}from"./createLucideIcon-C3z8PEbu.js";import{t as i}from"./clipboard-check-DcFojhVW.js";import{t as a}from"./clipboard-list-CWeDYlyO.js";import{t as o}from"./drafting-compass-Dw22E4wV.js";import{t as s}from"./factory-ElJVaJNq.js";import{t as c}from"./gauge-xfMrfdHr.js";import{t as l}from"./package-search-eDNOJp1z.js";var u={name:`settings-2`,size:24,node:[[`path`,{d:`M14 17H5`,key:`gfn3mx`}],[`path`,{d:`M19 7h-9`,key:`6i9tg`}],[`circle`,{cx:`17`,cy:`17`,r:`3`,key:`18b49y`}],[`circle`,{cx:`7`,cy:`7`,r:`3`,key:`dfmy0x`}]]};u.node;var d=r(u),f={name:`truck`,size:24,node:[[`path`,{d:`M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`,key:`wrbu53`}],[`path`,{d:`M15 18H9`,key:`1lyqi6`}],[`path`,{d:`M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,key:`lysw3i`}],[`circle`,{cx:`17`,cy:`18`,r:`2`,key:`332jqn`}],[`circle`,{cx:`7`,cy:`18`,r:`2`,key:`19iecd`}]]};f.node;var p=r(f),m=[{id:`equipment-supply`,titleKey:`servicesList.equipmentSupply`,descriptionKey:`coreServices.items.equipmentSupply.description`,image:`/images/services/industrial-equipment-supply.jpeg`,Icon:d,gridClass:`lg:col-span-2`},{id:`instrumentation`,titleKey:`servicesList.instrumentation`,descriptionKey:`coreServices.items.instrumentation.description`,image:`/images/services/instrumentation-control.jpg`,Icon:c,gridClass:`lg:col-span-2`},{id:`engineering`,titleKey:`servicesList.engineering`,descriptionKey:`coreServices.items.engineering.description`,image:`/images/services/engineering-solutions.jpg`,Icon:o,gridClass:`lg:col-span-2`},{id:`procurement`,titleKey:`servicesList.procurement`,descriptionKey:`coreServices.items.procurement.description`,image:`/images/services/procurement-services.jpg`,Icon:l,gridClass:`lg:col-span-3`},{id:`project-support`,titleKey:`servicesList.projectSupport`,descriptionKey:`coreServices.items.projectSupport.description`,image:`/images/services/industrial-project-support.jpg`,Icon:s,gridClass:`lg:col-span-3`}],h=[{number:`01`,icon:`requirements`,titleKey:`ourApproach.steps.requirements.title`,descriptionKey:`ourApproach.steps.requirements.description`},{number:`02`,icon:`evaluation`,titleKey:`ourApproach.steps.evaluation.title`,descriptionKey:`ourApproach.steps.evaluation.description`},{number:`03`,icon:`sourcing`,titleKey:`ourApproach.steps.sourcing.title`,descriptionKey:`ourApproach.steps.sourcing.description`},{number:`04`,icon:`delivery`,titleKey:`ourApproach.steps.delivery.title`,descriptionKey:`ourApproach.steps.delivery.description`}],g=t(),_={requirements:a,evaluation:i,sourcing:l,delivery:p};function v({variant:t=`timeline`}){let{locale:r}=e(),i=r===`en`?`en`:`fa`,{t:a}=n(`common`,{lng:i});return(0,g.jsx)(`section`,{dir:i===`fa`?`rtl`:`ltr`,"aria-labelledby":`our-approach-title`,className:`
  py-20
  sm:py-24
  lg:py-28
  ${t===`cards`?`bg-brand-off-white`:`bg-white`}
`,children:(0,g.jsxs)(`div`,{className:`mx-auto max-w-7xl px-6 sm:px-8`,children:[(0,g.jsxs)(`div`,{className:`mb-14 max-w-3xl`,children:[(0,g.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,g.jsx)(`span`,{"aria-hidden":`true`,className:`h-px w-10 shrink-0 bg-brand-copper`}),(0,g.jsx)(`p`,{className:`\r
              text-xs font-semibold\r
              tracking-widest\r
              text-brand-copper\r
              sm:text-sm\r
            `,children:a(`ourApproach.eyebrow`)})]}),(0,g.jsx)(`h2`,{id:`our-approach-title`,className:`\r
              mt-6\r
              text-3xl font-bold leading-[1.5]\r
              text-brand-navy\r
              sm:text-4xl sm:leading-[1.4]\r
              lg:text-5xl lg:leading-[1.3]\r
            `,children:a(`ourApproach.title`)}),(0,g.jsx)(`p`,{className:`\r
            mt-5 max-w-2xl\r
            text-base leading-8\r
            text-brand-graphite\r
            sm:text-lg sm:leading-9\r
          `,children:a(`ourApproach.description`)})]}),(0,g.jsxs)(`div`,{className:`relative`,children:[t===`timeline`&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`div`,{"aria-hidden":`true`,className:`\r
          absolute start-[27px]\r
          top-7 bottom-7\r
          w-px\r
          bg-brand-light-gray\r
          md:hidden\r
        `}),(0,g.jsx)(`div`,{"aria-hidden":`true`,className:`\r
          absolute start-[12.5%] end-[12.5%]\r
          top-7\r
          hidden h-px\r
          bg-brand-light-gray\r
          md:block\r
        `})]}),(0,g.jsx)(`ol`,{"aria-label":a(`ourApproach.stepsLabel`),className:t===`cards`?`
          grid grid-cols-1
          gap-5
          sm:grid-cols-2
          lg:grid-cols-4
        `:`
          relative grid grid-cols-1
          gap-9
          md:grid-cols-4 md:gap-6
        `,children:h.map(e=>{let n=_[e.icon];return(0,g.jsx)(`li`,{className:t===`cards`?`
                flex h-full flex-col
                min-w-0
                rounded-2xl
                border border-brand-light-gray
                bg-white
                p-5
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-lg
                motion-reduce:transform-none
                sm:p-6
              `:`relative z-10 min-w-0`,children:(0,g.jsxs)(`div`,{className:t===`cards`?`flex h-full flex-col gap-5`:`
                  flex items-start gap-4
                  md:flex-col
                  md:items-center
                  md:gap-5
                  md:text-center
                `,children:[t===`cards`?(0,g.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,g.jsx)(`div`,{className:`\r
                    grid size-12 shrink-0\r
                    place-items-center\r
                    rounded-xl\r
                    bg-brand-navy\r
                    text-brand-copper\r
                  `,children:(0,g.jsx)(n,{size:22,strokeWidth:1.7,"aria-hidden":`true`})}),(0,g.jsx)(`p`,{dir:`ltr`,className:`\r
                    text-sm font-bold\r
                    tracking-widest\r
                    text-brand-copper\r
                  `,children:e.number})]}):(0,g.jsx)(`div`,{className:`\r
                  relative z-10\r
                  grid size-14 shrink-0\r
                  place-items-center\r
                  rounded-full\r
                  border-4 border-white\r
                  bg-brand-navy\r
                  text-brand-copper\r
                  shadow-sm\r
                `,children:(0,g.jsx)(n,{size:23,strokeWidth:1.7,"aria-hidden":`true`})}),(0,g.jsxs)(`div`,{className:t===`cards`?`min-w-0 flex-1`:`
                    min-w-0 flex-1
                    pt-1
                    md:flex-none
                    md:pt-0
                  `,children:[t===`timeline`&&(0,g.jsx)(`p`,{dir:`ltr`,className:`\r
                    text-xs font-bold\r
                    tracking-widest\r
                    text-brand-copper\r
                  `,children:e.number}),(0,g.jsx)(`h3`,{className:`\r
                  mt-2\r
                  text-lg font-bold\r
                  leading-8\r
                  text-brand-navy\r
                  sm:text-xl\r
                `,children:a(e.titleKey)}),(0,g.jsx)(`p`,{className:`\r
                  mt-3\r
                  text-sm leading-7\r
                  text-brand-graphite\r
                  md:mx-auto\r
                `,children:a(e.descriptionKey)})]})]})},e.number)})})]})]})})}export{m as n,d as r,v as t};