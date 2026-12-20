import{R as e,dt as t,lt as n,s as r,t as i}from"./jsx-runtime-Dvfu4mSR.js";import{t as a}from"./PageMetadata-B6LKEHzA.js";import{t as o}from"./lib-DzadjJXb.js";import{t as s}from"./search-BLHM-BkF.js";import{t as c}from"./package-search-eDNOJp1z.js";import{t as l}from"./arrow-left-nXSSQMYp.js";import{t as u}from"./arrow-right-BXX4SLHN.js";import{t as d}from"./useTranslation-B8SWeUu-.js";import{n as f,t as p}from"./use-products-DCmk7G1V.js";var m=t(n(),1),h=i(),g=[{value:`all`,labelKey:`productsPage.filters.all`},{value:`pumps`,labelKey:`featuredProducts.categories.pumps`},{value:`valves`,labelKey:`featuredProducts.categories.valves`},{value:`instrumentation`,labelKey:`featuredProducts.categories.instrumentation`},{value:`electricalEquipment`,labelKey:`featuredProducts.categories.electricalEquipment`}];function _(){let{locale:t}=e(),n=t===`en`?`en`:`fa`,{t:r}=d(`common`,{lng:n}),{products:i}=p(f),[a,_]=(0,m.useState)(``),[v,y]=(0,m.useState)(`all`),[b,x]=(0,m.useState)(`featured`),S=(0,m.useMemo)(()=>{let e=a.trim().normalize(`NFC`).toLocaleLowerCase(n),t=i.filter(t=>{let i=v===`all`||t.category===v,a=[r(t.titleKey),r(t.descriptionKey),r(`featuredProducts.categories.${t.category}`),t.slug].join(` `).normalize(`NFC`).toLocaleLowerCase(n),o=e===``||a.includes(e);return i&&o});return b===`nameAsc`&&(t=[...t].sort((e,t)=>r(e.titleKey).localeCompare(r(t.titleKey),n))),b===`nameDesc`&&(t=[...t].sort((e,t)=>r(t.titleKey).localeCompare(r(e.titleKey),n))),t},[a,v,b,n,r,i]);function C(){_(``),y(`all`),x(`featured`)}let w=n===`fa`?l:u;return(0,h.jsx)(`section`,{dir:n===`fa`?`rtl`:`ltr`,"aria-labelledby":`products-page-title`,className:`\r
        bg-brand-off-white\r
pt-24 pb-16\r
sm:py-20\r
lg:py-24\r
      `,children:(0,h.jsxs)(`div`,{className:`mx-auto max-w-7xl px-6 sm:px-8`,children:[(0,h.jsxs)(`header`,{className:`max-w-3xl`,children:[(0,h.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,className:`\r
                h-px w-10 shrink-0\r
                bg-brand-copper\r
              `}),(0,h.jsx)(`p`,{className:`\r
              text-xs font-semibold\r
              tracking-widest\r
              text-brand-copper\r
              sm:text-sm\r
            `,children:r(`productsPage.eyebrow`)})]}),(0,h.jsx)(`h1`,{id:`products-page-title`,className:`\r
              mt-6\r
              text-3xl font-bold\r
              leading-[1.5]\r
              text-brand-navy\r
              sm:text-4xl sm:leading-[1.4]\r
              lg:text-5xl lg:leading-[1.3]\r
            `,children:r(`productsPage.title`)}),(0,h.jsx)(`p`,{className:`\r
            mt-5 max-w-2xl\r
            text-base leading-8\r
            text-brand-graphite\r
            sm:text-lg sm:leading-9\r
          `,children:r(`productsPage.description`)})]}),(0,h.jsxs)(`div`,{className:`\r
          mt-12\r
          rounded-2xl\r
          border border-brand-light-gray\r
          bg-white\r
          p-5 sm:p-6\r
        `,children:[(0,h.jsxs)(`div`,{className:`\r
            grid grid-cols-1 gap-5\r
            lg:grid-cols-[1fr_auto]\r
            lg:items-end\r
          `,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`label`,{htmlFor:`product-search`,className:`\r
                  mb-3 block\r
                  text-sm font-semibold\r
                  text-brand-navy\r
                `,children:r(`productsPage.searchLabel`)}),(0,h.jsxs)(`div`,{className:`relative`,children:[(0,h.jsx)(s,{size:19,"aria-hidden":`true`,className:`\r
                    absolute start-4 top-1/2\r
                    -translate-y-1/2\r
                    text-brand-graphite/60\r
                  `}),(0,h.jsx)(`input`,{id:`product-search`,type:`search`,dir:`auto`,value:a,onChange:e=>_(e.target.value),placeholder:r(`productsPage.searchPlaceholder`),className:`\r
                    min-h-12 w-full\r
                    rounded-lg\r
                    border border-brand-light-gray\r
                    bg-brand-off-white\r
                    ps-12 pe-4 py-3\r
                    text-sm text-brand-navy\r
                    outline-none\r
                    transition-colors\r
                    placeholder:text-brand-graphite/50\r
                    focus:border-brand-copper\r
                    focus:ring-2\r
                    focus:ring-brand-copper/15\r
                  `})]})]}),(0,h.jsxs)(`div`,{className:`lg:w-64`,children:[(0,h.jsx)(`label`,{htmlFor:`product-sort`,className:`\r
                  mb-3 block\r
                  text-sm font-semibold\r
                  text-brand-navy\r
                `,children:r(`productsPage.sort.label`)}),(0,h.jsxs)(`select`,{id:`product-sort`,value:b,onChange:e=>x(e.target.value),className:`\r
                  min-h-12 w-full\r
                  rounded-lg\r
                  border border-brand-light-gray\r
                  bg-brand-off-white\r
                  px-4 py-3\r
                  text-sm text-brand-navy\r
                  outline-none\r
                  transition-colors\r
                  focus:border-brand-copper\r
                  focus:ring-2\r
                  focus:ring-brand-copper/15\r
                `,children:[(0,h.jsx)(`option`,{value:`featured`,children:r(`productsPage.sort.featured`)}),(0,h.jsx)(`option`,{value:`nameAsc`,children:r(`productsPage.sort.nameAsc`)}),(0,h.jsx)(`option`,{value:`nameDesc`,children:r(`productsPage.sort.nameDesc`)})]})]})]}),(0,h.jsxs)(`div`,{className:`mt-7`,children:[(0,h.jsx)(`p`,{className:`\r
              mb-3 text-sm font-semibold\r
              text-brand-navy\r
            `,children:r(`productsPage.filters.label`)}),(0,h.jsx)(`div`,{className:`\r
              flex flex-wrap\r
              gap-2\r
            `,children:g.map(e=>{let t=v===e.value;return(0,h.jsx)(`button`,{type:`button`,"aria-pressed":t,onClick:()=>y(e.value),className:`
                      min-h-10 rounded-lg
                      border px-4 py-2
                      text-sm font-medium
                      transition-colors duration-200
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-brand-copper
                      ${t?`border-brand-navy bg-brand-navy text-white`:`border-brand-light-gray bg-white text-brand-graphite hover:border-brand-copper hover:text-brand-copper`}
                    `,children:r(e.labelKey)},e.value)})})]})]}),(0,h.jsx)(`div`,{className:`\r
          mt-9 mb-6\r
          flex flex-wrap\r
          items-center justify-between\r
          gap-3\r
        `,children:(0,h.jsx)(`p`,{"aria-live":`polite`,className:`\r
              text-sm font-medium\r
              text-brand-graphite\r
            `,children:r(`productsPage.resultsCount`,{count:S.length})})}),S.length>0?(0,h.jsx)(`div`,{className:`\r
            grid grid-cols-1 gap-6\r
            sm:grid-cols-2\r
            lg:grid-cols-3\r
          `,children:S.map(e=>(0,h.jsxs)(`article`,{className:`\r
                  group flex h-full flex-col\r
                  overflow-hidden\r
                  rounded-2xl\r
                  border border-brand-light-gray\r
                  bg-white\r
                  shadow-sm\r
                  transition-all duration-300\r
                  hover:-translate-y-1\r
                  hover:shadow-xl\r
                  motion-reduce:transform-none\r
                `,children:[(0,h.jsx)(o,{to:`/${n}/products/${e.slug}`,"aria-label":`${r(`featuredProducts.viewDetails`)}: ${r(e.titleKey)}`,className:`\r
    relative block\r
    aspect-[4/3]\r
    overflow-hidden\r
    bg-white\r
  `,children:(0,h.jsx)(`img`,{src:e.image,alt:``,loading:`lazy`,decoding:`async`,onError:e=>{e.currentTarget.style.display=`none`},className:`\r
                      h-full w-full\r
                      bg-white\r
                      object-contain\r
                      p-5 sm:p-6\r
                      transition-transform duration-500\r
                      group-hover:scale-105\r
                      motion-reduce:transition-none\r
                    `})}),(0,h.jsxs)(`div`,{className:`\r
                  flex flex-1 flex-col\r
                  bg-brand-off-white\r
                  p-5 sm:p-6\r
                `,children:[(0,h.jsx)(`span`,{className:`\r
                    mb-4 inline-flex w-fit\r
                    rounded-full\r
                    bg-brand-copper/10\r
                    px-3 py-1\r
                    text-xs font-semibold\r
                    text-brand-copper\r
                  `,children:r(`featuredProducts.categories.${e.category}`)}),(0,h.jsx)(`h2`,{className:`\r
                    text-lg font-bold\r
                    leading-8\r
                    text-brand-navy\r
                    sm:text-xl\r
                  `,children:r(e.titleKey)}),(0,h.jsx)(`p`,{className:`\r
                    mt-3\r
                    text-sm leading-7\r
                    text-brand-graphite\r
                  `,children:r(e.descriptionKey)}),(0,h.jsx)(`div`,{className:`mt-auto pt-7`,children:(0,h.jsxs)(o,{to:`/${n}/products/${e.slug}`,className:`\r
                        group/link\r
                        inline-flex min-h-10\r
                        items-center gap-2\r
                        text-sm font-semibold\r
                        text-brand-blue\r
                        transition-colors\r
                        hover:text-brand-copper\r
                        focus-visible:outline-2\r
                        focus-visible:outline-offset-4\r
                        focus-visible:outline-brand-copper\r
                      `,children:[(0,h.jsx)(`span`,{children:r(`featuredProducts.viewDetails`)}),(0,h.jsx)(w,{size:17,"aria-hidden":`true`,className:`
                          transition-transform duration-300
                          ${n===`fa`?`group-hover/link:-translate-x-1`:`group-hover/link:translate-x-1`}
                        `})]})})]})]},e.slug))}):(0,h.jsxs)(`div`,{className:`\r
            flex min-h-72\r
            flex-col items-center\r
            justify-center\r
            rounded-2xl\r
            border border-dashed\r
            border-brand-light-gray\r
            bg-white\r
            px-6 py-12\r
            text-center\r
          `,children:[(0,h.jsx)(c,{size:42,strokeWidth:1.4,"aria-hidden":`true`,className:`text-brand-copper`}),(0,h.jsx)(`h2`,{className:`\r
              mt-5 text-xl font-bold\r
              text-brand-navy\r
            `,children:r(`productsPage.emptyTitle`)}),(0,h.jsx)(`p`,{className:`\r
              mt-3 max-w-md\r
              text-sm leading-7\r
              text-brand-graphite\r
            `,children:r(`productsPage.emptyDescription`)}),(0,h.jsx)(`button`,{type:`button`,onClick:C,className:`\r
                mt-6 rounded-lg\r
                bg-brand-navy\r
                px-5 py-3\r
                text-sm font-semibold\r
                text-white\r
                transition-colors\r
                hover:bg-brand-blue\r
                focus-visible:outline-2\r
                focus-visible:outline-offset-4\r
                focus-visible:outline-brand-copper\r
              `,children:r(`productsPage.resetFilters`)})]})]})})}var v=r(function(){let{locale:t}=e(),n=t===`en`;return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{title:n?`Industrial Equipment Catalog | Arta Engineering`:`کاتالوگ تجهیزات صنعتی آرتا انجینیرینگ | پمپ، شیرآلات و ابزار دقیق`,description:n?`Explore industrial pumps, gate valves, flow meters, pressure transmitters, electric motors and temperature sensors in the Arta Engineering product catalog.`:`در کاتالوگ آرتا انجینیرینگ انواع پمپ‌های صنعتی، شیرآلات، فلومتر، ترانسمیتر فشار، موتورهای الکتریکی و سنسورهای دما را مشاهده کنید.`,locale:n?`en`:`fa`}),(0,h.jsx)(`main`,{children:(0,h.jsx)(_,{})})]})});export{v as default};