# Dynamic features — detected (2026-12-07T13:58:20.938Z)

Pages probed: /home.html, /people_and_places/people/lawyers.html, /people_and_places/people/lawyers/ae/ahmed-shafiek.html · settle 5000 ms · width 1440 · reach from 100/100 crawled pages

Evidence only. Every row must receive a disposition in `stardust/dynamic-features.md` (`dynamics-plan.mjs` drafts it).

| id | class | feature | pages | reach | evidence | hint |
|---|---|---|---|---|---|---|
| a-unknown-third-party-host-px-ads-linkedin-com | A API / personalisation / settings | unknown third-party host px.ads.linkedin.com | 3/3 |  | px.ads.linkedin.com | inspect |
| a-experimentation-adobe-target | A API / personalisation / settings | experimentation: Adobe Target | 3/3 |  | cliffordchance.tt.omtrdc.net | inspect |
| a-cms-app-settings-object-digitaldata | A API / personalisation / settings | CMS / app settings object digitalData | 3/3 |  |  | settings |
| a-cms-app-settings-object-datalayer | A API / personalisation / settings | CMS / app settings object dataLayer | 3/3 |  |  | settings |
| f-form-form19-origin-home-html-3-fields | F form | form "form19" → origin /home.html (3 fields) | 1/3 |  | text:username,password:password,checkbox:remember | forms |
| f-form-peoplesearchform-origin-people-and-places-people-html | F form | form "peoplesearchform" → origin /people_and_places/people.html (5 fields) | 1/3 |  | text:fname,text:lname,select:tags,select:office,image:<br>_charset_ | forms |
| f-form-form19-origin-people-and-places-people-html-3-fields | F form | form "form19" → origin /people_and_places/people.html (3 fields) | 1/3 |  | text:username,password:password,checkbox:remember | forms |
| f-form-form19-origin-people-and-places-people-lawyers-ae-ahm | F form | form "form19" → origin /people_and_places/people/lawyers/ae/ahmed-shafiek.html (3 fields) | 1/3 |  | text:username,password:password,checkbox:remember | forms |
| m-modal-trigger-aria-haspopup-chrome-only-button-content | M modal / interactive | modal trigger aria-haspopup (chrome only) → button:content | 3/3 | 3/100 | Filter Icon | chrome-interaction |
| s-site-search-form-search-html | S search | site search form → /search.html | 3/3 | 0/100 | text:query | search |
| s-site-search-form-people-and-places-people-html | S search | site search form → /people_and_places/people.html | 3/3 | 0/100 | text:query_nav | search |
| s-site-search-form-search-2019-html | S search | site search form → /search-2019.html | 3/3 | 0/100 | select:contenttype,text:query | search |
| s-first-party-api-get-content-cliffordchance-search-2019-sea | S search | first-party API GET /content/cliffordchance/search-2019/search-2019-results.html | 1/3 | 54/100 | GET /content/cliffordchance/search-2019/search-2019-results.html?_charset_,c,date,exact,facets,options,page,pageitems,path,query,sort → 301 | search |
| s-first-party-api-get-search-2019-search-2019-results-html | S search | first-party API GET /search-2019/search-2019-results.html | 1/3 | 108/100 | GET /search-2019/search-2019-results.html?_charset_,c,date,exact,facets,options,page,pageitems,path,query,sort → 200 | search |
| t-unknown-third-party-host-rum-hlx-page | T tag / consent | unknown third-party host rum.hlx.page | 3/3 |  | rum.hlx.page | inspect |
| t-unknown-third-party-host-global-oktacdn-com | T tag / consent | unknown third-party host global.oktacdn.com | 3/3 |  | global.oktacdn.com | inspect |
| t-tag-manager-adobe-launch | T tag / consent | tag manager: Adobe Launch | 3/3 |  | assets.adobedtm.com | tags |
| t-unknown-third-party-host-siteimproveanalytics-com | T tag / consent | unknown third-party host siteimproveanalytics.com | 3/3 |  | siteimproveanalytics.com | inspect |
| t-marketing-ad-retargeting-pixel | T tag / consent | marketing: ad / retargeting pixel | 3/3 |  | snap.licdn.com<br>stats.g.doubleclick.net<br>cm.everesttech.net | tags |
| t-consent-onetrust | T tag / consent | consent: OneTrust | 3/3 |  | cdn-ukwest.onetrust.com<br>cliffordchance-privacy.my.onetrust.com | tags |
| t-unknown-third-party-host-10168-global-siteimproveanalytics | T tag / consent | unknown third-party host 10168.global.siteimproveanalytics.io | 3/3 |  | 10168.global.siteimproveanalytics.io | inspect |
| t-unknown-third-party-host-www-linkedin-com | T tag / consent | unknown third-party host www.linkedin.com | 3/3 |  | www.linkedin.com | inspect |
| t-analytics-google-analytics-ads | T tag / consent | analytics: Google Analytics / Ads | 3/3 |  | www.google-analytics.com | tags |
| t-analytics-adobe-analytics-experience-cloud-id | T tag / consent | analytics: Adobe Analytics / Experience Cloud ID | 3/3 |  | dpm.demdex.net<br>cliffordchance.demdex.net | tags |
| t-analytics-adobe-analytics-experience-cloud-id-first-party- | T tag / consent | analytics: Adobe Analytics / Experience Cloud ID (first-party subdomain — needs a CNAME on the new host) | 3/3 |  | smetrics.cliffordchance.com | tags |
| t-tag-manager-google-tag-manager | T tag / consent | tag manager: Google Tag Manager | 1/3 |  | www.googletagmanager.com | tags |
| v-iframe-without-src-runtime-injected-embed | V media | iframe without src (runtime-injected embed) | 3/3 |  | onetrust-text-resize | embed-runtime |
