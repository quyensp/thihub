(() => {
 const main=document.querySelector('main.subpage-main')
 if(!main)return
 const find=(s,p=main)=>p.querySelector(s), all=(s,p=main)=>Array.from(p.querySelectorAll(s))
 const en=document.documentElement.lang.startsWith('en'), t=(a,b)=>en?b:a
 const brand=main.dataset.brand, page=location.pathname.split('/').pop().split('.')[0]
 const el=(tag,cls,label)=>{
   const n=document.createElement(tag)
   n.className=cls
   if(label)n.textContent=label
   return n
 }
 const top=find('.subpage-heading .wrap'), title=find('h1',top)
 const inner=find('.ph-art,.news-archive-head')
 if(inner){
   const crumb=find('.crumb',inner)
   if(crumb){crumb.className='page-crumb';find('.page-crumb',top).replaceWith(crumb)}
   const h=find('h1',inner)
   if(h){title.replaceChildren(...h.childNodes);h.remove()}
   top.append(...inner.childNodes)
   inner.remove()
 }
 const eyebrow=find('.eyebrow',top)
 if(eyebrow)eyebrow.remove()
 const article=find('.prose'), lead=find('.prose > .lead'), figure=find('.prose > figure:first-child')
 const visual=find('.facts')||figure||find('.space > .img')
 const intro=el('div','intro-copy')
 intro.append(...top.childNodes)
 top.append(intro)
 if(lead&&!/^tin-/.test(page))intro.append(lead)
 if(visual){
   visual.classList.add('opening')
   top.append(visual)
   if(find('img',visual))find('img',visual).loading='eager'
 }
 const navFor=(nodes,host)=>{
   const nav=el('nav','jump')
   nav.setAttribute('aria-label',t('Đi tới mục','Jump to section'))
   nodes.forEach((node,i)=>{
     node.id ||= 'part-'+(i+1)
     const a=el('a','',node.textContent.trim())
     a.href='#'+node.id
     nav.append(a)
   })
   host.append(nav)
 }
 if(article){
   const heads=all(':scope > h2',article)
   if(heads.length>1)navFor(heads,intro)
   heads.forEach(h=>{
     const part=el('section','chapter'),body=el('div','chapter-body')
     h.before(part)
     while(h.nextElementSibling&&!h.nextElementSibling.matches('h2,.nextp,.tagrow,form,script'))body.append(h.nextElementSibling)
     part.append(h,body)
   })
   if(!visual&&heads.length>1){
     const map=el('div','route')
     map.setAttribute('aria-label',t('Các phần','Sections'))
     map.innerHTML='<svg viewBox="0 0 400 170"><path d="M20 135 C130 135 100 35 200 35 S270 135 380 135" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5"/></svg>'
     const path=find('path',map)
     heads.forEach((h,i)=>{
       const pt=path.getPointAtLength(path.getTotalLength()*i/(heads.length-1))
       const dot=el('a','',String(i+1).padStart(2,'0'))
       dot.href='#'+h.id
       dot.setAttribute('aria-label',h.textContent)
       dot.title=h.textContent
       dot.style.left=pt.x/4+'%'
       dot.style.top=pt.y/1.7+'%'
       map.append(dot)
     })
     top.append(map)
   }
 }
 const form=find('form[data-demo]')
 if(form){
   const legends=all('legend',form)
   if(legends.length>1)navFor(legends,intro)
   const info=find('.cinfo')
   if(info&&page==='lien-he')top.append(info)
   form.addEventListener('input',()=>{
     const fields=all('[required]',form)
     if(fields.length)form.style.setProperty('--filled',100*fields.filter(f=>f.validity.valid).length/fields.length+'%')
   })
   form.addEventListener('reset',()=>form.style.removeProperty('--filled'))
 }
 const list=find('.docs,.nfull,.pcards,.evs,.zones,.pgrid,.fnd-list,.org-leadership')
 if(list){
   const filters=find('.filters')
   const dock=el('div','browse')
   list.before(dock)
   if(filters)dock.append(filters)
   const change=el('button','switch',t('Xem dạng danh sách','List view'))
   change.type='button'
   change.setAttribute('aria-pressed','false')
   change.onclick=()=>{
     const on=list.classList.toggle('linear')
     change.setAttribute('aria-pressed',String(on))
     change.textContent=on?t('Bố cục ban đầu','Original layout'):t('Xem dạng danh sách','List view')
   }
   dock.append(change)
   list.classList.add('collection')
   if(brand==='VDC'&&filters&&list.parentElement===dock.parentElement){
     const split=el('div','split')
     dock.before(split)
     split.append(dock,list)
   }
 }
 const front=find('.news-front')
 if(front){
   const hero=find('.news-front-main'), briefs=find('.news-front-briefs'),side=find('.news-front-side')
   if(hero)front.prepend(hero)
   if(brand==='SIHUB'&&briefs)front.after(briefs)
   if(brand==='VDC'&&hero)top.append(hero)
   if(brand==='NIC'&&side)front.after(side)
   const bar=find('.news-topic-bar')
   if(bar&&brand==='SIHUB')intro.append(bar)
   const key=new URLSearchParams(location.search).get('chuyen-muc')
   const sections=all('[data-news-topic]')
   const selected=sections.find(n=>n.dataset.newsTopic===key)
   if(selected){
     main.classList.add('is-topic-view')
     selected.classList.add('is-expanded')
     sections.forEach(n=>n.hidden=n!==selected)
     for(const n of [front,hero,briefs,side,find('.news-feed-heading')])if(n)n.hidden=true
     title.textContent=find('h2',selected).textContent
     if(bar){
       all('a',bar).forEach(a=>{
         const active=new URL(a.href).searchParams.get('chuyen-muc')===key
         a.classList.toggle('is-current',active)
         if(active)a.setAttribute('aria-current','page')
         else a.removeAttribute('aria-current')
       })
     }
   }
 }
 if(!main.querySelector('#noi-dung')&&!document.getElementById('noi-dung'))intro.id='noi-dung'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
     if(isIntersecting){target.classList.add('arrive');observer.unobserve(target)}
   }))
   all('.chapter,.collection > :nth-child(-n+8),fieldset,.news-topic-section').forEach(n=>observer.observe(n))
 }
})()

