import{R as e,dt as t,lt as n,s as r,t as i}from"./jsx-runtime-Dvfu4mSR.js";import{t as a}from"./useTranslation-B8SWeUu-.js";import{t as o}from"./circle-check-BSLBFjzo.js";import{t as s}from"./loader-circle-BOC4zxaE.js";import{t as c}from"./shield-check-DYcrxQKl.js";import{r as l,t as u}from"./contact-inquiry-repository.factory-BGCsEvI2.js";import{t as d}from"./StatusToast-C_PO7A1d.js";var f=t(n(),1),p=i();function m(e){if(e instanceof l){if(e.status===429||e.code===`RATE_LIMIT_EXCEEDED`)return`rateLimited`;if(e.code===`ADMIN_ACTION_ALREADY_USED`)return`alreadyUsed`;if(e.code===`INVALID_STATUS_TRANSITION`)return`invalidTransition`;if(e.status===404||e.code===`ADMIN_ACTION_INVALID`)return`invalidLink`}return`generic`}function h(){let{locale:t}=e(),n=t===`en`?`en`:`fa`,{t:r}=a(`common`,{lng:n}),[i]=(0,f.useState)(()=>{let e=new URL(window.location.href),t=new URLSearchParams(e.hash.slice(1));return{trackingCode:t.get(`trackingCode`)??e.searchParams.get(`trackingCode`)??``,token:t.get(`token`)??e.searchParams.get(`token`)??``}}),{trackingCode:l,token:h}=i;(0,f.useEffect)(()=>{let e=new URL(window.location.href),t=new URLSearchParams(e.hash.slice(1));(t.has(`trackingCode`)||t.has(`token`)||e.searchParams.has(`trackingCode`)||e.searchParams.has(`token`))&&(e.hash=``,e.searchParams.delete(`trackingCode`),e.searchParams.delete(`token`),window.history.replaceState(window.history.state,``,`${e.pathname}${e.search}`))},[]);let[g,_]=(0,f.useState)(null),[v,y]=(0,f.useState)(``),[b,x]=(0,f.useState)(null),[S,C]=(0,f.useState)(null),[w,T]=(0,f.useState)(!0),[E,D]=(0,f.useState)(!1),[O,k]=(0,f.useState)(!1),[A,j]=(0,f.useState)(!1),[M,N]=(0,f.useState)(null);(0,f.useEffect)(()=>{let e=!0;return T(!0),C(null),_(null),x(null),k(!1),j(!1),!l||!h?(C(`invalidLink`),T(!1),()=>{e=!1}):((async()=>{try{let t=await u().previewAdminAction({trackingCode:l,token:h});if(!e)return;if(t.mode===`demo`){j(!0),N({type:`info`,title:r(`adminActionPage.demo.title`),message:r(`adminActionPage.demo.message`)});return}_(t.data),y(t.data.allowedStatuses[0]??``)}catch(t){if(!e)return;C(m(t))}finally{e&&T(!1)}})(),()=>{e=!1})},[l,h,r]),(0,f.useEffect)(()=>{if(!M)return;let e=window.setTimeout(()=>{N(null)},5500);return()=>{window.clearTimeout(e)}},[M]);let P=e=>{e.preventDefault(),v&&!E&&(C(null),k(!0))},F=async()=>{if(v&&!E){C(null),D(!0);try{let e=await u().updateStatusFromAdminAction({trackingCode:l,token:h,status:v});if(e.mode===`demo`){j(!0),k(!1),N({type:`info`,title:r(`adminActionPage.demo.title`),message:r(`adminActionPage.demo.message`)});return}_(t=>t&&{...t,currentStatus:e.data.status,allowedStatuses:[]}),x(e.data.status),k(!1)}catch(e){let t=m(e);C(t),k(!1),(t===`invalidLink`||t===`alreadyUsed`)&&_(null)}finally{D(!1)}}},I=e=>{y(e),C(null),k(!1)};return(0,p.jsxs)(`section`,{dir:n===`fa`?`rtl`:`ltr`,"aria-labelledby":`admin-action-title`,className:`\r
        bg-brand-off-white\r
        py-20\r
        sm:py-24\r
        lg:py-28\r
      `,children:[M&&(0,p.jsx)(d,{type:M.type,title:M.title,message:M.message,closeLabel:r(`adminActionPage.demo.close`),onClose:()=>N(null)}),(0,p.jsx)(`div`,{className:`mx-auto max-w-3xl px-6 sm:px-8`,children:(0,p.jsxs)(`div`,{className:`\r
            rounded-2xl\r
            border border-brand-light-gray\r
            bg-white\r
            p-6\r
            shadow-sm\r
            sm:p-8\r
            lg:p-10\r
          `,children:[(0,p.jsxs)(`div`,{className:`flex items-start gap-4`,children:[(0,p.jsx)(`div`,{className:`\r
                flex size-12 shrink-0 items-center justify-center\r
                rounded-xl\r
                bg-brand-copper/10\r
                text-brand-copper\r
              `,children:(0,p.jsx)(c,{size:25,"aria-hidden":`true`})}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h1`,{id:`admin-action-title`,className:`\r
                  text-2xl font-bold\r
                  text-brand-navy\r
                  sm:text-3xl\r
                `,children:r(`adminActionPage.title`)}),(0,p.jsx)(`p`,{className:`\r
                  mt-3\r
                  text-sm leading-7\r
                  text-brand-graphite\r
                `,children:r(`adminActionPage.description`)})]})]}),w&&(0,p.jsxs)(`div`,{className:`\r
                flex min-h-48\r
                flex-col items-center justify-center\r
                gap-4\r
              `,role:`status`,"aria-live":`polite`,children:[(0,p.jsx)(s,{size:32,className:`animate-spin text-brand-copper`,"aria-hidden":`true`}),(0,p.jsx)(`p`,{className:`text-sm text-brand-graphite`,children:r(`adminActionPage.loading`)})]}),!w&&S&&(0,p.jsx)(`div`,{role:`alert`,className:`\r
                mt-8 rounded-xl\r
                border border-red-200\r
                bg-red-50\r
                p-5\r
                text-sm leading-7\r
                text-red-700\r
              `,children:r(`adminActionPage.errors.${S}`)}),!w&&A&&(0,p.jsx)(`div`,{className:`\r
                mt-8 rounded-xl\r
                border border-brand-light-gray\r
                bg-brand-off-white\r
                p-5\r
              `,children:(0,p.jsx)(`p`,{className:`text-sm leading-7 text-brand-graphite`,children:r(`adminActionPage.demo.message`)})}),!w&&g&&(0,p.jsxs)(`div`,{className:`mt-8 space-y-8`,children:[(0,p.jsxs)(`div`,{className:`\r
                  rounded-xl\r
                  border border-brand-light-gray\r
                  p-5\r
                  sm:p-6\r
                `,children:[(0,p.jsx)(`h2`,{className:`\r
                    text-lg font-bold\r
                    text-brand-navy\r
                  `,children:r(`adminActionPage.inquiry.title`)}),(0,p.jsxs)(`div`,{className:`mt-5 space-y-5`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.trackingCode`)}),(0,p.jsx)(`p`,{dir:`ltr`,className:`\r
                        mt-1 break-all\r
                        text-sm font-semibold\r
                        text-brand-navy\r
                      `,children:g.trackingCode})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.customer`)}),(0,p.jsx)(`p`,{className:`mt-1 text-sm font-semibold text-brand-navy`,children:g.customerName})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.subject`)}),(0,p.jsx)(`p`,{className:`mt-1 text-sm font-semibold text-brand-navy`,children:g.subject})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.currentStatus`)}),(0,p.jsx)(`p`,{className:`mt-1 text-sm font-semibold text-brand-copper`,children:r(`adminActionPage.status.${g.currentStatus}`)})]})]})]}),b&&(0,p.jsxs)(`div`,{role:`status`,className:`\r
                    rounded-xl\r
                    border border-green-200\r
                    bg-green-50\r
                    p-5\r
                    sm:p-6\r
                  `,children:[(0,p.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,p.jsx)(o,{size:22,className:`shrink-0 text-green-700`,"aria-hidden":`true`}),(0,p.jsx)(`h2`,{className:`font-bold text-green-800`,children:r(`adminActionPage.success.title`)})]}),(0,p.jsx)(`p`,{className:`mt-4 text-sm leading-7 text-green-800`,children:r(`adminActionPage.success.message`)}),(0,p.jsx)(`p`,{className:`mt-2 text-sm font-semibold text-green-800`,children:r(`adminActionPage.status.${b}`)}),(0,p.jsx)(`p`,{className:`mt-4 text-sm leading-7 text-green-800`,children:r(b===`CLOSED`?`adminActionPage.success.closed`:`adminActionPage.success.nextEmail`)})]}),!b&&g.allowedStatuses.length>0&&!A&&(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`form`,{onSubmit:P,children:[(0,p.jsx)(`label`,{htmlFor:`admin-inquiry-status`,className:`\r
                          text-sm font-semibold\r
                          text-brand-navy\r
                        `,children:r(`adminActionPage.status.label`)}),(0,p.jsx)(`select`,{id:`admin-inquiry-status`,name:`status`,required:!0,value:v,disabled:O||E,onChange:e=>I(e.target.value),className:`\r
                          mt-2 min-h-12 w-full\r
                          rounded-lg\r
                          border border-brand-light-gray\r
                          bg-brand-off-white\r
                          px-4 py-3\r
                          text-sm\r
                          text-brand-graphite\r
                          outline-none\r
                          transition-colors\r
                          focus:border-brand-copper\r
                          focus:ring-2\r
                          focus:ring-brand-copper/10\r
                          disabled:cursor-not-allowed\r
                          disabled:opacity-60\r
                        `,children:g.allowedStatuses.map(e=>(0,p.jsx)(`option`,{value:e,children:r(`adminActionPage.status.${e}`)},e))}),!O&&(0,p.jsx)(`button`,{type:`submit`,disabled:!v||E,className:`\r
                            mt-6 inline-flex min-h-12\r
                            w-full items-center justify-center\r
                            rounded-lg\r
                            bg-brand-copper\r
                            px-7 py-3\r
                            text-sm font-semibold\r
                            text-white\r
                            transition-colors duration-300\r
                            hover:bg-brand-navy\r
                            disabled:cursor-not-allowed\r
                            disabled:opacity-60\r
                            focus-visible:outline-2\r
                            focus-visible:outline-offset-4\r
                            focus-visible:outline-brand-copper\r
                            motion-reduce:transition-none\r
                          `,children:r(`adminActionPage.actions.submit`)})]}),O&&(0,p.jsxs)(`div`,{role:`alertdialog`,"aria-labelledby":`admin-confirmation-title`,"aria-describedby":`admin-confirmation-description`,className:`\r
                          mt-6 rounded-xl\r
                          border border-brand-copper/30\r
                          bg-brand-off-white\r
                          p-5\r
                          sm:p-6\r
                        `,children:[(0,p.jsx)(`h3`,{id:`admin-confirmation-title`,className:`font-bold text-brand-navy`,children:r(`adminActionPage.confirmation.title`)}),(0,p.jsx)(`p`,{id:`admin-confirmation-description`,className:`\r
                            mt-3 text-sm leading-7\r
                            text-brand-graphite\r
                          `,children:r(`adminActionPage.confirmation.description`)}),(0,p.jsx)(`p`,{className:`mt-3 text-sm font-semibold text-brand-copper`,children:r(`adminActionPage.status.${v}`)}),(0,p.jsxs)(`div`,{className:`mt-6 flex flex-col gap-3 sm:flex-row`,children:[(0,p.jsx)(`button`,{type:`button`,onClick:F,disabled:E,className:`\r
                              inline-flex min-h-12 flex-1\r
                              items-center justify-center gap-2\r
                              rounded-lg\r
                              bg-brand-copper\r
                              px-5 py-3\r
                              text-sm font-semibold\r
                              text-white\r
                              transition-colors duration-300\r
                              hover:bg-brand-navy\r
                              disabled:cursor-not-allowed\r
                              disabled:opacity-60\r
                              focus-visible:outline-2\r
                              focus-visible:outline-offset-4\r
                              focus-visible:outline-brand-copper\r
                              motion-reduce:transition-none\r
                            `,children:E?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{size:18,className:`animate-spin`,"aria-hidden":`true`}),r(`adminActionPage.confirmation.updating`)]}):r(`adminActionPage.confirmation.confirm`)}),(0,p.jsx)(`button`,{type:`button`,onClick:()=>{k(!1)},disabled:E,className:`\r
                              min-h-12 flex-1\r
                              rounded-lg\r
                              border border-brand-light-gray\r
                              px-5 py-3\r
                              text-sm font-semibold\r
                              text-brand-graphite\r
                              transition-colors duration-300\r
                              hover:bg-brand-light-gray/40\r
                              disabled:cursor-not-allowed\r
                              disabled:opacity-60\r
                            `,children:r(`adminActionPage.confirmation.cancel`)})]})]})]}),!b&&g.allowedStatuses.length===0&&(0,p.jsx)(`p`,{className:`\r
                      rounded-xl\r
                      bg-brand-off-white\r
                      p-5\r
                      text-sm leading-7\r
                      text-brand-graphite\r
                    `,children:r(`adminActionPage.success.closed`)})]}),!w&&(0,p.jsx)(`div`,{className:`mt-8 border-t border-brand-light-gray pt-6`,children:(0,p.jsx)(`a`,{href:`/${n}`,className:`\r
                  text-sm font-semibold\r
                  text-brand-copper\r
                  transition-colors\r
                  hover:text-brand-navy\r
                `,children:r(`adminActionPage.actions.backToHome`)})})]})})]})}var g=r(function(){return(0,p.jsx)(`main`,{children:(0,p.jsx)(h,{})})});export{g as default};