import{R as e,ct as t,s as n,t as r,ut as i}from"./jsx-runtime-CjZotKrE.js";import{i as a}from"./lib-3zkG5ir4.js";import{t as o}from"./useTranslation-BVf4bpDd.js";import{n as s,t as c}from"./StatusToast-CSRJjkrA.js";import{i as l,r as u,t as d}from"./contact-inquiry-repository.factory-_kweY5Rr.js";import{t as f}from"./shield-check-B75vRkbd.js";var p=i(t(),1),m=r();function h(e){if(e instanceof u){if(e.status===429||e.code===`RATE_LIMIT_EXCEEDED`)return`rateLimited`;if(e.code===`ADMIN_ACTION_ALREADY_USED`)return`alreadyUsed`;if(e.code===`INVALID_STATUS_TRANSITION`)return`invalidTransition`;if(e.status===404||e.code===`ADMIN_ACTION_INVALID`)return`invalidLink`}return`generic`}function g(){let{locale:t}=e(),n=t===`en`?`en`:`fa`,{t:r}=o(`common`,{lng:n}),[i]=a(),u=i.get(`trackingCode`)??``,g=i.get(`token`)??``,[_,v]=(0,p.useState)(null),[y,b]=(0,p.useState)(``),[x,S]=(0,p.useState)(null),[C,w]=(0,p.useState)(null),[T,E]=(0,p.useState)(!0),[D,O]=(0,p.useState)(!1),[k,A]=(0,p.useState)(!1),[j,M]=(0,p.useState)(!1),[N,P]=(0,p.useState)(null);(0,p.useEffect)(()=>{let e=!0;return E(!0),w(null),v(null),S(null),A(!1),M(!1),!u||!g?(w(`invalidLink`),E(!1),()=>{e=!1}):((async()=>{try{let t=await d().previewAdminAction({trackingCode:u,token:g});if(!e)return;if(t.mode===`demo`){M(!0),P({type:`info`,title:r(`adminActionPage.demo.title`),message:r(`adminActionPage.demo.message`)});return}v(t.data),b(t.data.allowedStatuses[0]??``)}catch(t){if(!e)return;w(h(t))}finally{e&&E(!1)}})(),()=>{e=!1})},[u,g,r]),(0,p.useEffect)(()=>{if(!N)return;let e=window.setTimeout(()=>{P(null)},5500);return()=>{window.clearTimeout(e)}},[N]);let F=e=>{e.preventDefault(),y&&!D&&(w(null),A(!0))},I=async()=>{if(y&&!D){w(null),O(!0);try{let e=await d().updateStatusFromAdminAction({trackingCode:u,token:g,status:y});if(e.mode===`demo`){M(!0),A(!1),P({type:`info`,title:r(`adminActionPage.demo.title`),message:r(`adminActionPage.demo.message`)});return}S(e.data.status),A(!1)}catch(e){let t=h(e);w(t),A(!1),(t===`invalidLink`||t===`alreadyUsed`)&&v(null)}finally{O(!1)}}},L=e=>{b(e),w(null),A(!1)};return(0,m.jsxs)(`section`,{dir:n===`fa`?`rtl`:`ltr`,"aria-labelledby":`admin-action-title`,className:`\r
        bg-brand-off-white\r
        py-20\r
        sm:py-24\r
        lg:py-28\r
      `,children:[N&&(0,m.jsx)(c,{type:N.type,title:N.title,message:N.message,closeLabel:r(`adminActionPage.demo.close`),onClose:()=>P(null)}),(0,m.jsx)(`div`,{className:`mx-auto max-w-3xl px-6 sm:px-8`,children:(0,m.jsxs)(`div`,{className:`\r
            rounded-2xl\r
            border border-brand-light-gray\r
            bg-white\r
            p-6\r
            shadow-sm\r
            sm:p-8\r
            lg:p-10\r
          `,children:[(0,m.jsxs)(`div`,{className:`flex items-start gap-4`,children:[(0,m.jsx)(`div`,{className:`\r
                flex size-12 shrink-0 items-center justify-center\r
                rounded-xl\r
                bg-brand-copper/10\r
                text-brand-copper\r
              `,children:(0,m.jsx)(f,{size:25,"aria-hidden":`true`})}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`h1`,{id:`admin-action-title`,className:`\r
                  text-2xl font-bold\r
                  text-brand-navy\r
                  sm:text-3xl\r
                `,children:r(`adminActionPage.title`)}),(0,m.jsx)(`p`,{className:`\r
                  mt-3\r
                  text-sm leading-7\r
                  text-brand-graphite\r
                `,children:r(`adminActionPage.description`)})]})]}),T&&(0,m.jsxs)(`div`,{className:`\r
                flex min-h-48\r
                flex-col items-center justify-center\r
                gap-4\r
              `,role:`status`,"aria-live":`polite`,children:[(0,m.jsx)(l,{size:32,className:`animate-spin text-brand-copper`,"aria-hidden":`true`}),(0,m.jsx)(`p`,{className:`text-sm text-brand-graphite`,children:r(`adminActionPage.loading`)})]}),!T&&C&&(0,m.jsx)(`div`,{role:`alert`,className:`\r
                mt-8 rounded-xl\r
                border border-red-200\r
                bg-red-50\r
                p-5\r
                text-sm leading-7\r
                text-red-700\r
              `,children:r(`adminActionPage.errors.${C}`)}),!T&&j&&(0,m.jsx)(`div`,{className:`\r
                mt-8 rounded-xl\r
                border border-brand-light-gray\r
                bg-brand-off-white\r
                p-5\r
              `,children:(0,m.jsx)(`p`,{className:`text-sm leading-7 text-brand-graphite`,children:r(`adminActionPage.demo.message`)})}),!T&&_&&(0,m.jsxs)(`div`,{className:`mt-8 space-y-8`,children:[(0,m.jsxs)(`div`,{className:`\r
                  rounded-xl\r
                  border border-brand-light-gray\r
                  p-5\r
                  sm:p-6\r
                `,children:[(0,m.jsx)(`h2`,{className:`\r
                    text-lg font-bold\r
                    text-brand-navy\r
                  `,children:r(`adminActionPage.inquiry.title`)}),(0,m.jsxs)(`div`,{className:`mt-5 space-y-5`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.trackingCode`)}),(0,m.jsx)(`p`,{dir:`ltr`,className:`\r
                        mt-1 break-all\r
                        text-sm font-semibold\r
                        text-brand-navy\r
                      `,children:_.trackingCode})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.customer`)}),(0,m.jsx)(`p`,{className:`mt-1 text-sm font-semibold text-brand-navy`,children:_.customerName})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.subject`)}),(0,m.jsx)(`p`,{className:`mt-1 text-sm font-semibold text-brand-navy`,children:_.subject})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`text-xs font-medium text-brand-graphite/70`,children:r(`adminActionPage.inquiry.currentStatus`)}),(0,m.jsx)(`p`,{className:`mt-1 text-sm font-semibold text-brand-copper`,children:r(`adminActionPage.status.${_.currentStatus}`)})]})]})]}),x&&(0,m.jsxs)(`div`,{role:`status`,className:`\r
                    rounded-xl\r
                    border border-green-200\r
                    bg-green-50\r
                    p-5\r
                    sm:p-6\r
                  `,children:[(0,m.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,m.jsx)(s,{size:22,className:`shrink-0 text-green-700`,"aria-hidden":`true`}),(0,m.jsx)(`h2`,{className:`font-bold text-green-800`,children:r(`adminActionPage.success.title`)})]}),(0,m.jsx)(`p`,{className:`mt-4 text-sm leading-7 text-green-800`,children:r(`adminActionPage.success.message`)}),(0,m.jsx)(`p`,{className:`mt-2 text-sm font-semibold text-green-800`,children:r(`adminActionPage.status.${x}`)}),(0,m.jsx)(`p`,{className:`mt-4 text-sm leading-7 text-green-800`,children:r(x===`CLOSED`?`adminActionPage.success.closed`:`adminActionPage.success.nextEmail`)})]}),!x&&_.allowedStatuses.length>0&&!j&&(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`form`,{onSubmit:F,children:[(0,m.jsx)(`label`,{htmlFor:`admin-inquiry-status`,className:`\r
                          text-sm font-semibold\r
                          text-brand-navy\r
                        `,children:r(`adminActionPage.status.label`)}),(0,m.jsx)(`select`,{id:`admin-inquiry-status`,name:`status`,required:!0,value:y,disabled:k||D,onChange:e=>L(e.target.value),className:`\r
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
                        `,children:_.allowedStatuses.map(e=>(0,m.jsx)(`option`,{value:e,children:r(`adminActionPage.status.${e}`)},e))}),!k&&(0,m.jsx)(`button`,{type:`submit`,disabled:!y||D,className:`\r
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
                          `,children:r(`adminActionPage.actions.submit`)})]}),k&&(0,m.jsxs)(`div`,{role:`alertdialog`,"aria-labelledby":`admin-confirmation-title`,"aria-describedby":`admin-confirmation-description`,className:`\r
                          mt-6 rounded-xl\r
                          border border-brand-copper/30\r
                          bg-brand-off-white\r
                          p-5\r
                          sm:p-6\r
                        `,children:[(0,m.jsx)(`h3`,{id:`admin-confirmation-title`,className:`font-bold text-brand-navy`,children:r(`adminActionPage.confirmation.title`)}),(0,m.jsx)(`p`,{id:`admin-confirmation-description`,className:`\r
                            mt-3 text-sm leading-7\r
                            text-brand-graphite\r
                          `,children:r(`adminActionPage.confirmation.description`)}),(0,m.jsx)(`p`,{className:`mt-3 text-sm font-semibold text-brand-copper`,children:r(`adminActionPage.status.${y}`)}),(0,m.jsxs)(`div`,{className:`mt-6 flex flex-col gap-3 sm:flex-row`,children:[(0,m.jsx)(`button`,{type:`button`,onClick:I,disabled:D,className:`\r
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
                            `,children:D?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(l,{size:18,className:`animate-spin`,"aria-hidden":`true`}),r(`adminActionPage.confirmation.updating`)]}):r(`adminActionPage.confirmation.confirm`)}),(0,m.jsx)(`button`,{type:`button`,onClick:()=>{A(!1)},disabled:D,className:`\r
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
                            `,children:r(`adminActionPage.confirmation.cancel`)})]})]})]}),!x&&_.allowedStatuses.length===0&&(0,m.jsx)(`p`,{className:`\r
                      rounded-xl\r
                      bg-brand-off-white\r
                      p-5\r
                      text-sm leading-7\r
                      text-brand-graphite\r
                    `,children:r(`adminActionPage.success.closed`)})]}),!T&&(0,m.jsx)(`div`,{className:`mt-8 border-t border-brand-light-gray pt-6`,children:(0,m.jsx)(`a`,{href:`/${n}`,className:`\r
                  text-sm font-semibold\r
                  text-brand-copper\r
                  transition-colors\r
                  hover:text-brand-navy\r
                `,children:r(`adminActionPage.actions.backToHome`)})})]})})]})}var _=n(function(){return(0,m.jsx)(`main`,{children:(0,m.jsx)(g,{})})});export{_ as default};