import{t as e}from"./lib-DzadjJXb.js";import{R as t,t as n}from"./jsx-runtime-Dvfu4mSR.js";import{t as r}from"./arrow-left-nXSSQMYp.js";import{t as i}from"./arrow-right-BXX4SLHN.js";import{t as a}from"./droplets-BliqoyfY.js";import{t as o}from"./gauge-xfMrfdHr.js";import{t as s}from"./createLucideIcon-C3z8PEbu.js";import{t as c}from"./useTranslation-B8SWeUu-.js";import{t as l}from"./featured-projects-DdQ4oTlS.js";var u={name:`git-branch`,size:24,node:[[`path`,{d:`M15 6a9 9 0 0 0-9 9V3`,key:`1cii5b`}],[`circle`,{cx:`18`,cy:`6`,r:`3`,key:`1h7g24`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}]]};u.node;var d=s(u),f=n(),p=[a,d,o];function m({showViewAll:n=!0,isProjectsPage:a=!1}){let{locale:o}=t(),s=o===`en`?`en`:`fa`,{t:u}=c(`common`,{lng:s}),d=a?`projectsPage`:`featuredProjects`,m=s===`fa`?r:i;return(0,f.jsx)(`section`,{"aria-labelledby":`featured-projects-title`,className:`\r
        bg-brand-off-white\r
pt-24 pb-16\r
sm:py-20\r
lg:py-24\r
      `,children:(0,f.jsxs)(`div`,{className:`mx-auto max-w-7xl px-6 sm:px-8`,children:[(0,f.jsxs)(`div`,{className:`\r
          mb-12\r
          flex flex-col\r
          gap-6\r
          sm:mb-14\r
          lg:flex-row\r
          lg:items-end\r
          lg:justify-between\r
        `,children:[(0,f.jsxs)(`div`,{className:`max-w-3xl`,children:[(0,f.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,className:`h-px w-10 shrink-0 bg-brand-copper`}),(0,f.jsx)(`p`,{className:`\r
                text-xs font-semibold\r
                tracking-widest\r
                text-brand-copper\r
                sm:text-sm\r
              `,children:u(`${d}.eyebrow`)})]}),(0,f.jsx)(`h2`,{id:`featured-projects-title`,className:`\r
                mt-6\r
                text-3xl font-bold leading-[1.5]\r
                text-brand-navy\r
                sm:text-4xl sm:leading-[1.4]\r
                lg:text-5xl lg:leading-[1.3]\r
              `,children:u(`${d}.title`)}),(0,f.jsx)(`p`,{className:`\r
              mt-5 max-w-2xl\r
              text-base leading-8\r
              text-brand-graphite\r
              sm:text-lg sm:leading-9\r
            `,children:u(`${d}.description`)})]}),n&&(0,f.jsxs)(e,{to:`/${s}/projects`,className:`\r
                inline-flex min-h-11\r
                shrink-0 items-center gap-3\r
                text-sm font-semibold\r
                text-brand-navy\r
                transition-colors\r
                hover:text-brand-copper\r
                focus-visible:outline-2\r
                focus-visible:outline-offset-4\r
                focus-visible:outline-brand-copper\r
              `,children:[(0,f.jsx)(`span`,{children:u(`featuredProjects.viewAll`)}),(0,f.jsx)(m,{size:18,"aria-hidden":`true`})]})]}),(0,f.jsx)(`div`,{className:`\r
          grid grid-cols-1 gap-6\r
          md:grid-cols-2\r
          xl:grid-cols-3\r
        `,children:l.map((t,n)=>{let r=p[n%p.length],i=`/${s}/projects/${t.slug}`;return(0,f.jsxs)(`article`,{className:`\r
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
                `,children:[(0,f.jsxs)(e,{to:i,"aria-label":`${u(`featuredProjects.exploreCaseStudy`)}: ${u(t.titleKey)}`,className:`\r
    relative block\r
    aspect-[16/10]\r
    overflow-hidden\r
    bg-brand-navy\r
  `,children:[(0,f.jsx)(`div`,{className:`\r
                    absolute inset-0\r
                    grid place-items-center\r
                    text-brand-copper\r
                  `,children:(0,f.jsx)(r,{size:64,strokeWidth:1.2})}),(0,f.jsx)(`img`,{src:t.coverImage,alt:``,loading:`lazy`,decoding:`async`,onError:e=>{e.currentTarget.style.display=`none`},className:`\r
                      absolute inset-0\r
                      h-full w-full\r
                      object-cover\r
                      transition-transform duration-700\r
                      group-hover:scale-105\r
                      motion-reduce:transition-none\r
                    `}),(0,f.jsx)(`div`,{"aria-hidden":`true`,className:`\r
                      pointer-events-none\r
                      absolute inset-0\r
                      bg-gradient-to-t\r
                      from-brand-navy/70\r
                      via-transparent\r
                      to-brand-navy/10\r
                    `}),(0,f.jsx)(`span`,{className:`\r
                    absolute top-4 start-4\r
                    rounded-md\r
                    border border-white/30\r
                    bg-brand-navy/85\r
                    px-3 py-2\r
                    text-xs font-semibold\r
                    text-white\r
                    backdrop-blur-sm\r
                  `,children:u(`featuredProjects.caseStudyLabel`)})]}),(0,f.jsxs)(`div`,{className:`\r
                  flex flex-1 flex-col\r
                  p-5 sm:p-6\r
                `,children:[(0,f.jsx)(`p`,{className:`\r
                    text-xs font-semibold\r
                    tracking-wide\r
                    text-brand-copper\r
                  `,children:u(t.industryKey)}),(0,f.jsx)(`h3`,{className:`\r
                    mt-3\r
                    text-xl font-bold\r
                    leading-8\r
                    text-brand-navy\r
                  `,children:u(t.titleKey)}),(0,f.jsx)(`p`,{className:`\r
                    mt-4\r
                    text-sm leading-7\r
                    text-brand-graphite\r
                  `,children:u(t.cardDescriptionKey)}),(0,f.jsx)(`div`,{className:`mt-auto pt-7`,children:(0,f.jsxs)(e,{to:i,"aria-label":`${u(`featuredProjects.exploreCaseStudy`)}: ${u(t.titleKey)}`,className:`\r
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
                      `,children:[(0,f.jsx)(`span`,{children:u(`featuredProjects.exploreCaseStudy`)}),(0,f.jsx)(m,{size:17,"aria-hidden":`true`,className:`
    transition-transform duration-300
    ${s===`fa`?`group-hover/link:-translate-x-1`:`group-hover/link:translate-x-1`}
    motion-reduce:transition-none
  `})]})})]})]},t.slug)})})]})})}export{m as t};