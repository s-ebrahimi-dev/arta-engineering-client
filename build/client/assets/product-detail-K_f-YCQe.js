import{R as e,s as t,t as n}from"./jsx-runtime-Bh5mhta-.js";import{t as r}from"./lib-H5P4QrQc.js";import{n as i,t as a}from"./arrow-right-CjYOrw19.js";import{t as o}from"./useTranslation-CPZWpSOI.js";import{t as s}from"./featured-products-HQC3LufO.js";var c=n(),l=t(function(){let{locale:t,slug:n}=e(),l=t===`en`?`en`:`fa`,{t:u}=o(`common`,{lng:l}),d=s.find(e=>e.slug===n),f=l===`fa`?i:a;if(!d)return(0,c.jsxs)(`main`,{className:`\r
        flex min-h-[60vh]\r
        flex-col items-center\r
        justify-center gap-5\r
        px-6 text-center\r
      `,children:[(0,c.jsx)(`h1`,{className:`text-3xl font-bold text-brand-navy`,children:`404`}),(0,c.jsx)(`p`,{className:`text-brand-graphite`,children:u(`featuredProducts.detail.notFound`)}),(0,c.jsx)(r,{to:`/${l}/products`,className:`\r
            text-sm font-semibold\r
            text-brand-blue underline\r
          `,children:u(`featuredProducts.detail.backToProducts`)})]});let p=`featuredProducts.categories.${d.category}`;return(0,c.jsx)(`main`,{className:`\r
      bg-brand-off-white\r
      py-16 sm:py-20 lg:py-24\r
    `,children:(0,c.jsxs)(`div`,{className:`mx-auto max-w-7xl px-6 sm:px-8`,children:[(0,c.jsxs)(r,{to:`/${l}/products`,className:`\r
            inline-flex items-center gap-2\r
            text-sm font-medium\r
            text-brand-blue\r
            transition-colors\r
            hover:text-brand-copper\r
          `,children:[(0,c.jsx)(f,{size:17,"aria-hidden":`true`}),(0,c.jsx)(`span`,{children:u(`featuredProducts.detail.backToProducts`)})]}),(0,c.jsxs)(`section`,{className:`\r
          mt-10 grid grid-cols-1\r
          items-center gap-10\r
          lg:grid-cols-2 lg:gap-16\r
        `,children:[(0,c.jsx)(`div`,{className:`\r
            overflow-hidden\r
            rounded-2xl\r
            border border-brand-light-gray\r
            bg-white\r
            shadow-sm\r
          `,children:(0,c.jsx)(`img`,{src:d.image,alt:u(d.titleKey),className:`\r
                aspect-[4/3]\r
                h-full w-full\r
                object-cover\r
              `})}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`p`,{className:`\r
              text-xs font-semibold\r
              tracking-widest\r
              text-brand-copper\r
              sm:text-sm\r
            `,children:u(`featuredProducts.detail.eyebrow`)}),(0,c.jsx)(`p`,{className:`\r
              mt-5 text-sm font-medium\r
              text-brand-blue\r
            `,children:u(p)}),(0,c.jsx)(`h1`,{className:`\r
              mt-4\r
              text-3xl font-bold leading-[1.5]\r
              text-brand-navy\r
              sm:text-4xl sm:leading-[1.4]\r
            `,children:u(d.titleKey)}),(0,c.jsx)(`div`,{className:`\r
              mt-8 h-px w-full\r
              bg-brand-light-gray\r
            `}),(0,c.jsx)(`h2`,{className:`\r
              mt-8 text-xl font-bold\r
              text-brand-navy\r
            `,children:u(`featuredProducts.detail.overview`)}),(0,c.jsx)(`p`,{className:`\r
              mt-4\r
              text-base leading-8\r
              text-brand-graphite\r
            `,children:u(d.descriptionKey)}),(0,c.jsxs)(r,{to:`/${l}/request-quote?product=${d.slug}`,className:`\r
                mt-9\r
                inline-flex min-h-12\r
                items-center justify-center\r
                gap-3 rounded-lg\r
                bg-brand-copper\r
                px-7 py-3\r
                text-sm font-semibold text-white\r
                transition-colors duration-300\r
                hover:bg-brand-navy\r
                focus-visible:outline-2\r
                focus-visible:outline-offset-4\r
                focus-visible:outline-brand-copper\r
              `,children:[(0,c.jsx)(`span`,{children:u(`featuredProducts.detail.requestQuote`)}),(0,c.jsx)(f,{size:17,"aria-hidden":`true`})]})]})]})]})})});export{l as default};