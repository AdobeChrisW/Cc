const cheerio=require('/app/node_modules/cheerio');const fs=require('fs');
const $=cheerio.load(fs.readFileSync('stardust/current/pages/home-html.html','utf8'));
const t=s=>$(s).text().replace(/[ \t\n\r\f]+/g,' ').replace(/^[ \t\n\r\f]+|[ \t\n\r\f]+$/g,'');
const nav=[];
$('#header_main .nav_primary_ul_level_1 > li').each((i,li)=>{
  const a=$(li).children('a').first();const item={text:t(a),href:a.attr('href'),id:$(li).attr('id'),cls:$(li).attr('class')||''};
  const l2=$(li).children('ul.nav_primary_ul_level_2');
  if(l2.length){const hs=l2.children('li.li_show_children').map((k,g)=>{const m=/height:\s*([\d.]+)px/.exec($(g).children('ul').attr('style')||'');return m?+m[1]:0}).get();item.l2={cls:l2.attr('class'),items:[],h:Math.max(0,...hs)};
    l2.children().each((j,c)=>{const $c=$(c);
      if($c.is('li.li_intro')){const own=$c.contents().filter((k,n)=>n.type==='text').text().replace(/[ \t\n\r\f]+/g,' ').trim();item.l2.items.push({type:'intro',cls:$c.attr('class'),text:$c.find('form').length?null:own,form:$c.find('form').length>0,p:$c.find('p').length?t($c.find('p')):null,links:$c.find('ul a').map((k,a)=>({text:t(a),href:$(a).attr('href')})).get()});}
      else if($c.is('li')){const ca=$c.children('a').first();const g={type:'group',cls:$c.attr('class'),text:t(ca),href:ca.attr('href'),items:[]};
        $c.children('ul').children().each((k,x)=>{const $x=$(x);const xa=$x.is('a')?$x:$x.children('a').first();g.items.push({text:t(xa),href:xa.attr('href'),visit:$x.is('a'),cls:$x.attr('class')||''});});
        item.l2.items.push(g);}
      else if($c.is('a')){item.l2.items.push({type:'visit',text:t(c),href:$c.attr('href'),cls:$c.attr('class')});}
      else item.l2.items.push({type:'other',tag:c.tagName,cls:$c.attr('class'),text:t(c).slice(0,80)});
    });}
  nav.push(item);});
const out={nav};
// footer news + footer links + tkosp + hero + TL
out.hero=$('#header_marquee .imagetextblock').map((i,b)=>({h2:t($(b).find('h2')),p:$(b).find('p').length?t($(b).find('p')):'',href:$(b).find('a.a_standardlink').attr('href'),img:$(b).find('img').attr('src'),alt:$(b).find('img').attr('alt')})).get();
out.tl=$('.carouselContainer .article_imagetextblock article').map((i,b)=>({title:$(b).find('a.a_standardlink').attr('title'),h2:t($(b).find('h2')),p:t($(b).find('p')),href:$(b).find('a.a_standardlink').attr('href'),more:t($(b).find('.span_find_out_more')),img:$(b).find('img').attr('src'),alt:$(b).find('img').attr('alt')})).get();
out.news=$('#ul_footer_features li a').map((i,a)=>{const sp=t($(a).find('span'));const all=t(a);return {href:$(a).attr('href'),title:sp,body:all.slice(sp.length).trim()}}).get();
out.footer=$('#ul_footer li a').map((i,a)=>({text:t(a),href:$(a).attr('href')})).get();
out.social=$('#footer_main .ul_sharing li').map((i,l)=>({cls:$(l).attr('class'),text:t($(l).find('a')),href:$(l).find('a').attr('href')})).get();
out.tk=$('#ul_tkosp_toolkits_list > li').map((i,l)=>({id:$(l).children('a').attr('id'),href:$(l).children('a').attr('href'),strong:t($(l).find('strong')),rest:$(l).children('a').contents().filter((k,n)=>n.type==='text').text().trim()})).get();
out.headerOther={skip:$('#a_skip').attr('href'),logo:$('.header_logo').attr('src'),secondNav:$('#div_fixed_header > nav').map((i,n)=>$(n).attr('class')+':'+$.html(n).length).get(), searchForm:$.html('#header_main .form_search')};
out.meta={title:$('title').text(),desc:$('meta[name=description]').attr('content'),lang:$('html').attr('lang')};
fs.writeFileSync('stardust/.work/content.json',JSON.stringify(out,null,1));
for(const n of nav){console.log(n.text,n.href,n.cls,n.l2?n.l2.items.map(x=>x.type+(x.text?':'+x.text.slice(0,30):'')+(x.items?'['+x.items.length+']':'')).join(' | '):'');}
console.log('hero',out.hero.length,'tl',out.tl.length,'news',out.news.length,'footer',out.footer.length,'tk',JSON.stringify(out.tk));console.log(JSON.stringify(out.headerOther).slice(0,1500));console.log(out.meta);
