(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const cfg = window.EO_CONFIG || {};
  const products = window.EO_PRODUCTS || [];
  const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
  const whatsappUrl = message => `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;
  const productUrl = slug => `product.html?product=${encodeURIComponent(slug)}`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const activePage = document.body.dataset.page || '';

  function logoMarkup(){return `<a class="brand-logo" href="index.html" aria-label="Elysian Orchards home"><img src="assets/media/brand/logo.svg" alt="Elysian Orchards"></a>`;}
  function renderHeader(){
    const nav=[['Home','index.html','home'],['Dry Fruits','dry-fruits.html','catalog'],['FAQ','faq.html','faq'],['Contact','contact.html','contact'],['About Us','about.html','about']];
    const navHtml=nav.map(([label,url,key])=>`<a href="${url}" class="${activePage===key?'active':''}">${label}</a>`).join('');
    $('#site-header').innerHTML=`<header class="site-header"><div class="container header-inner">
      <button class="icon-button menu-toggle" id="menu-open" aria-label="Open menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      ${logoMarkup()}<nav class="main-nav" aria-label="Main navigation">${navHtml}</nav>
      <div class="header-actions"><button class="icon-button" id="search-open" aria-label="Search products"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.5 4.5"/></svg></button><a class="icon-button" href="dry-fruits.html" aria-label="Browse products"><svg viewBox="0 0 24 24"><path d="M5 8.5h14l-1 12H6zM8 9V6.5a4 4 0 0 1 8 0V9"/></svg></a></div>
      </div><div class="search-panel" id="search-panel"><form class="search-form" id="search-form"><input id="site-search" type="search" placeholder="Search dry fruits..." aria-label="Search products"><button class="button button-green" type="submit">Search</button></form></div></header>
      <aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true"><div class="drawer-top">${logoMarkup()}<button class="drawer-close" id="menu-close" aria-label="Close menu">×</button></div><nav class="drawer-nav">${navHtml}</nav><div class="drawer-bottom"><p>${esc(cfg.tagline)}</p><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></div></aside>`;
    $('#menu-open')?.addEventListener('click',()=>{ $('#mobile-drawer').classList.add('open'); $('#mobile-drawer').setAttribute('aria-hidden','false'); });
    $('#menu-close')?.addEventListener('click',()=>{ $('#mobile-drawer').classList.remove('open'); $('#mobile-drawer').setAttribute('aria-hidden','true'); });
    $('#search-open')?.addEventListener('click',()=>{const panel=$('#search-panel');panel.classList.toggle('open');if(panel.classList.contains('open'))$('#site-search').focus();});
    $('#search-form')?.addEventListener('submit',e=>{e.preventDefault();location.href=`dry-fruits.html?q=${encodeURIComponent($('#site-search').value.trim())}`;});
  }
  function renderFooter(){
    const links=[['Home','index.html'],['Dry Fruits','dry-fruits.html'],['FAQ','faq.html'],['Contact','contact.html'],['About Us','about.html'],['Stories & Guides','blog.html']];
    const social=[['Instagram',cfg.instagram],['YouTube',cfg.youtube],['LinkedIn',cfg.linkedin]].filter(x=>x[1]);
    $('#site-footer').innerHTML=`<footer class="site-footer"><div class="footer-main"><div class="footer-title">About Elysian Orchards</div><p>From thoughtful product selection to careful presentation, Elysian Orchards brings premium dry fruits and considered everyday nourishment to your table.<br><strong>Crafted by ${esc(cfg.business)}.</strong></p>${social.length?`<div class="footer-social">${social.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${n.slice(0,1)}</a>`).join('')}</div>`:''}</div><nav class="footer-nav">${links.map(([l,u])=>`<a href="${u}">${l}</a>`).join('')}</nav><div class="footer-bottom">© ${new Date().getFullYear()} Elysian Orchards · ${esc(cfg.tagline)}</div></footer>`;
    if(!$('.floating-whatsapp')) document.body.insertAdjacentHTML('beforeend',`<a class="floating-whatsapp" href="${whatsappUrl('Hello Elysian Orchards! I have an enquiry about your products.')}" target="_blank" rel="noopener" aria-label="Chat with Elysian Orchards on WhatsApp"><svg viewBox="0 0 24 24"><path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z"/><path d="M9 8.4c.3-.6.6-.6.9-.6.2 0 .4 0 .6.5l.7 1.5c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.4.7 1 1.3 1.7 1.7.3.2.5.2.7 0l.6-.6c.2-.2.4-.2.7-.1l1.5.7c.4.2.5.3.5.6 0 .3-.2.8-.7 1.1-.5.4-1.3.5-2.2.2-1-.3-2.2-1-3.2-2s-1.7-2.2-2-3.2c-.3-.9-.1-1.7.3-2.2Z"/></svg></a>`);
  }
  function mediaFallbackHTML(label='Image space'){return `<div class="media-fallback"><strong>Elysian Orchards</strong><span>${esc(label)}</span><small>MEDIA PLACEHOLDER · SEE README</small></div>`;}
  function imageFrame(src,label,cls=''){
    return `<div class="media-frame ${cls}" data-image="${esc(src)}" data-label="${esc(label)}"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy"></div>`;
  }
  function productCard(p){
    const v=p.variants[0]; const src=p.media[v.weight]?.[0] || '';
    const min=Math.min(...p.variants.map(x=>x.price));
    return `<article class="product-card"><a class="product-card-image media-frame" href="${productUrl(p.slug)}" data-image="${esc(src)}" data-label="${esc(p.title)} image"><span class="product-badge">${esc(p.label||p.category)}</span><img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy"></a><div class="product-card-info"><h3><a href="${productUrl(p.slug)}">${esc(p.title)}</a></h3><p class="product-subtitle">${esc(p.category)}</p><p class="product-price">${p.variants.length>1?'From ':''}${money(min)}</p><a class="card-order" href="${whatsappUrl(`Hello Elysian Orchards! I would like to order ${p.title}, ${v.weight}, quantity 1. Please share the next steps.`)}" target="_blank" rel="noopener">Order on WhatsApp ↗</a></div></article>`;
  }
  function renderHomeFaq(){const root=$('#home-faq-list');if(!root)return;const f=window.EO_CONTENT.faqs||[];root.innerHTML=f.map(([q,ans])=>`<details class="faq-item"><summary>${esc(q)}</summary><div class="faq-answer">${esc(ans).replace(/\n/g,'<br>')}</div></details>`).join('');}
  function renderHome(){
    $('#home-products').innerHTML=products.map(productCard).join('');
    $('#home-video-track').innerHTML=cfg.homeVideos.map((src,i)=>`<article class="video-card"><div class="video-box" data-video-box><div class="media-fallback"><strong>Behind the brand</strong><span>Home video ${String(i+1).padStart(2,'0')}</span><small>Upload home-video-${String(i+1).padStart(2,'0')}.mp4</small></div><video src="${esc(src)}" muted playsinline loop controls preload="none" aria-label="Elysian Orchards video ${i+1}"></video><button class="video-mute" type="button">Unmute</button></div><p class="video-label">A little more from Elysian Orchards</p></article>`).join('');
    renderReviews($('#google-reviews-home'));
    $('#home-blogs').innerHTML=(window.EO_ARTICLES?.blogs||[]).map(blogCard).join('');
  }
  function blogCard(b){return `<article class="blog-card"><a href="article.html?article=${encodeURIComponent(b.slug)}" class="blog-thumb media-frame" data-image="${esc(b.image)}" data-label="Blog thumbnail: ${esc(b.title)}"><img src="${esc(b.image)}" alt="${esc(b.title)}" loading="lazy"></a><div class="blog-copy"><p class="eyebrow">Stories & guides</p><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p><a class="read-link" href="article.html?article=${encodeURIComponent(b.slug)}">Read article →</a></div></article>`;}
  function renderReviews(root){
    if(!root||!window.EO_REVIEWS)return; const r=window.EO_REVIEWS;
    root.innerHTML=`<div class="reviews-top"><div><p class="eyebrow">Kind words, shared by customers</p><h2>What people say about us</h2><div class="rating-summary"><div class="rating-number">${esc(r.rating)}</div><div><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><div class="rating-caption"><span class="google-word">${['G','o','o','g','l','e'].map((x)=>`<span>${x}</span>`).join('')}</span> · Customer reviews</div></div></div></div><div class="reviews-controls"><button class="round-control" data-scroll="${root.id}-track" data-dir="-1" aria-label="Scroll reviews left">←</button><button class="round-control" data-scroll="${root.id}-track" data-dir="1" aria-label="Scroll reviews right">→</button></div></div><div class="review-chips">${r.chips.map(([n,c])=>`<span class="review-chip">${esc(n)} <b>${c}</b></span>`).join('')}</div><div class="review-track" id="${root.id}-track">${r.items.map(x=>`<article class="review-card"><div class="review-card-top"><span class="review-avatar">${esc(x.name.trim().slice(0,1).toUpperCase())}</span><div><div class="review-name">${esc(x.name)}</div><div class="review-source">Google review</div></div></div><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p class="review-text">${esc(x.text)}</p><div class="review-meta">Shared customer feedback</div></article>`).join('')}</div>`;
  }
  function renderCatalog(){
    const grid=$('#catalog-products'); const q=new URLSearchParams(location.search).get('q')||'';let current='All';
    const cats=['All',...new Set(products.map(p=>p.category))];
    $('#category-filters').innerHTML=cats.map(c=>`<button class="filter-pill ${c==='All'?'active':''}" data-category="${esc(c)}">${esc(c)}</button>`).join('');
    function apply(){const filtered=products.filter(p=>(current==='All'||p.category===current)&&(!q||`${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q.toLowerCase())));grid.innerHTML=filtered.length?filtered.map(productCard).join(''):`<div class="empty-state"><h3>No products found</h3><p>Try another search or view the full collection.</p><a class="button button-green" href="dry-fruits.html">View all products</a></div>`;$('#catalog-count').textContent=`${filtered.length} products${q?` · Search: “${q}”`:''}`;}
    $$('#category-filters [data-category]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.category;$$('#category-filters .filter-pill').forEach(x=>x.classList.toggle('active',x===b));apply();}));apply();renderReviews($('#google-reviews-catalog'));
  }
  function productGalleryMarkup(p,weight,activeIndex=0){
    const imgs=p.media[weight]||[];const media=[...imgs.map((src,i)=>({type:'image',src,label:`${p.title} ${weight} product image ${i+1}`})),{type:'video',src:p.media.video,label:`${p.title} product video`}];
    const active=media[activeIndex]||media[0];
    let main='';
    if(active.type==='image') main=`<div class="gallery-main media-frame" data-gallery-main data-image="${esc(active.src)}" data-label="${esc(active.label)}"><img src="${esc(active.src)}" alt="${esc(active.label)}"></div>`;
    else main=`<div class="gallery-main media-frame" data-gallery-main><div class="media-fallback"><strong>Product film</strong><span>Upload product-video.mp4</span><small>Muted by default · Tap unmute</small></div><video src="${esc(active.src)}" muted playsinline loop controls preload="none"></video><button class="video-mute gallery-mute" type="button">Unmute</button></div>`;
    const thumbs=media.map((m,i)=>`<button class="gallery-thumb ${i===activeIndex?'active':''}" type="button" data-gallery-index="${i}" aria-label="View ${esc(m.label)}">${m.type==='image'?`<img src="${esc(m.src)}" alt="">`:`<span class="thumb-video">▶</span>`}</button>`).join('');
    return `<div class="product-gallery" data-product-gallery data-product-slug="${esc(p.slug)}" data-weight="${esc(weight)}" data-active-index="${activeIndex}">${main}<div class="gallery-thumbs">${thumbs}</div></div>`;
  }
  function productDocBlockHTML(block){
    if(block.type==='table') return `<div class="table-scroll"><table class="nutrition-table"><tbody>${block.rows.map((r,i)=>`<tr>${r.map((c,j)=>i===0?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const lines=String(block.text||'').split('\n').map(x=>x.trim()).filter(Boolean);
    if(lines.length>1 && lines.every(x=>/^(?:[-•✓✗]|\d+[.)])\s*/.test(x))) return `<ul>${lines.map(x=>`<li>${esc(x.replace(/^(?:[-•✓✗]|\d+[.)])\s*/,''))}</li>`).join('')}</ul>`;
    if(lines.length>1 && lines.every(x=>/^\s*(?:[A-Z][^:]{1,45}:)/.test(x))) return `<p>${lines.map(esc).join('<br>')}</p>`;
    return `<p>${esc(block.text).replace(/\n/g,'<br>')}</p>`;
  }
  function renderProduct(){
    const slug=new URLSearchParams(location.search).get('product');const p=products.find(x=>x.slug===slug)||products[0];const productDoc=(window.EO_PRODUCT_DOCS||{})[p.slug];const fullProductDescription=productDoc?.description||p.description;
    if(!p){$('#product-page').innerHTML='<p>Product not found.</p>';return;}
    document.title=`${p.title} | Elysian Orchards`;
    const startWeight=p.variants[0].weight;
    $('#product-page').innerHTML=`<div class="product-detail-layout"><div id="product-gallery-root">${productGalleryMarkup(p,startWeight)}</div><section class="product-info"><p class="crumbs"><a href="index.html">Home</a> / <a href="dry-fruits.html">Dry Fruits</a> / ${esc(p.title)}</p><p class="eyebrow">${esc(p.category)} · Elysian Orchards</p><h1>${esc(p.fullTitle)}</h1><p class="detail-price" id="detail-price">${money(p.variants[0].price)}</p><p class="tax-note">Taxes included. Shipping details can be confirmed on WhatsApp.</p><p class="option-label">Net Weight</p><div class="variant-options" id="variant-options">${p.variants.map((v,i)=>`<button class="variant-option ${i===0?'active':''}" type="button" data-weight="${esc(v.weight)}">${esc(v.weight)}</button>`).join('')}</div><p class="option-label">Quantity</p><div class="quantity-row"><button class="quantity-button" id="qty-minus" aria-label="Decrease quantity">−</button><span class="quantity-value" id="qty-value">1</span><button class="quantity-button" id="qty-plus" aria-label="Increase quantity">+</button></div><a class="button button-green order-button" id="order-now" href="${whatsappUrl(`Hello Elysian Orchards! I would like to order ${p.title}, ${startWeight}, quantity 1. Please share the next steps.`)}" target="_blank" rel="noopener">Order now on WhatsApp <span>↗</span></a><a class="button button-outline buy-button" id="buy-now" href="${whatsappUrl(`Hello Elysian Orchards! I am interested in ${p.title}, ${startWeight}, quantity 1.`)}" target="_blank" rel="noopener">Buy now</a><div class="product-description"><strong>${esc(p.fullTitle)}</strong>${esc(fullProductDescription).replace(/\n/g,'<br><br>')}</div><div class="detail-accordions">${((window.EO_PRODUCT_DOCS||{})[p.slug]?.sections||[]).map((section,i)=>`<details class="detail-accordion" ${i===0?'open':''}><summary>${esc(section.title)}</summary><div class="accordion-content">${section.blocks.map(productDocBlockHTML).join('')}</div></details>`).join('')}</div></section></div><section class="related-section"><div class="section-heading"><div><p class="eyebrow">You may also like</p><h2>Discover more favourites</h2></div><a class="text-link" href="dry-fruits.html">View all <span>→</span></a></div><div class="product-grid">${[...new Set([...(p.related||[]),...products.filter(x=>x.slug!==p.slug).map(x=>x.slug)])].filter(s=>s!==p.slug).slice(0,4).map(s=>products.find(x=>x.slug===s)).filter(Boolean).map(productCard).join('')}</div></section><section class="product-collection-callout"><h2>Make every moment a little more thoughtful.</h2><div class="callout-squares"><div class="square-tile media-frame" data-image="assets/media/collection/collection-1.webp" data-label="Collection image 1"><div class="media-fallback"><strong>Everyday favourites</strong><small>Upload collection-1.webp</small></div></div><div class="square-tile media-frame" data-image="assets/media/collection/collection-2.webp" data-label="Collection image 2"><div class="media-fallback"><strong>Thoughtful gifting</strong><small>Upload collection-2.webp</small></div></div></div><div class="center"><a class="button button-green" id="collection-buy-now" href="${whatsappUrl(`Hello Elysian Orchards! I would like to order ${p.title}, ${startWeight}, quantity 1.`)}" target="_blank" rel="noopener">Buy now <span>↗</span></a></div></section>`;
    let weight=startWeight,qty=1,idx=0;
    function updateOrderLinks(){const variant=p.variants.find(v=>v.weight===weight);$('#detail-price').textContent=money(variant.price);const msg=`Hello Elysian Orchards! I would like to place an order:\n\nProduct: ${p.title}\nVariant / Net Weight: ${weight}\nQuantity: ${qty}\nUnit Price: ${money(variant.price)}\nTotal: ${money(variant.price*qty)}\n\nPlease share the payment and delivery details.`;const url=whatsappUrl(msg);['#order-now','#buy-now','#collection-buy-now'].forEach(sel=>{const el=$(sel);if(el)el.href=url;});}
    function updateGallery(){const root=$('#product-gallery-root');root.innerHTML=productGalleryMarkup(p,weight,idx);bindGallery();}
    function bindGallery(){const root=$('[data-product-gallery]');if(!root)return;$$('[data-gallery-index]',root).forEach(btn=>btn.addEventListener('click',()=>{idx=Number(btn.dataset.galleryIndex);updateGallery();}));initImageFrames(root);initVideoBoxes(root);}
    $$('#variant-options .variant-option').forEach(btn=>btn.addEventListener('click',()=>{weight=btn.dataset.weight;idx=0;$$('#variant-options .variant-option').forEach(x=>x.classList.toggle('active',x===btn));updateGallery();updateOrderLinks();}));
    $('#qty-minus').addEventListener('click',()=>{qty=Math.max(1,qty-1);$('#qty-value').textContent=qty;updateOrderLinks();});$('#qty-plus').addEventListener('click',()=>{qty=Math.min(99,qty+1);$('#qty-value').textContent=qty;updateOrderLinks();});
    bindGallery();updateOrderLinks();
  }
  function initImageFrames(root=document){
    $$('[data-image]',root).forEach(el=>{
      let img=$('img',el);
      if(!img){img=document.createElement('img');img.alt=el.dataset.label||'Elysian Orchards image';el.prepend(img);}
      if(!img.getAttribute('src'))img.src=el.dataset.image;
      if(!img.dataset.eoHandled){img.dataset.eoHandled='1';img.addEventListener('load',()=>{el.classList.add('has-image');const fb=$('.media-fallback',el);if(fb)fb.style.display='none';});img.addEventListener('error',()=>{img.style.display='none';if(!$('.media-fallback',el))el.insertAdjacentHTML('beforeend',mediaFallbackHTML(el.dataset.label||'Image space'));});}
    });
    $$('img',root).filter(img=>!img.dataset.eoHandled).forEach(img=>{img.dataset.eoHandled='1';img.addEventListener('error',()=>{img.style.display='none';});});
  }
  function initVideoBoxes(root=document){$$('[data-video-box]',root).forEach(box=>{const video=$('video',box),fallback=$('.media-fallback',box),btn=$('.video-mute',box);if(!video)return;video.addEventListener('loadeddata',()=>{box.classList.add('has-video');if(fallback)fallback.style.display='none';});video.addEventListener('error',()=>{video.style.display='none';if(btn)btn.disabled=true;});if(btn){btn.addEventListener('click',()=>{video.muted=!video.muted;btn.textContent=video.muted?'Unmute':'Mute';});}video.load();});$$('.gallery-main video',root).forEach(video=>{const box=video.parentElement,btn=$('.video-mute',box);video.addEventListener('loadeddata',()=>{box.classList.add('has-video');const fb=$('.media-fallback',box);if(fb)fb.style.display='none';});video.addEventListener('error',()=>{video.style.display='none';if(btn)btn.disabled=true;});if(btn)btn.addEventListener('click',()=>{video.muted=!video.muted;btn.textContent=video.muted?'Unmute':'Mute';});video.load();});}
  function renderAbout(){const a=window.EO_CONTENT.about;$('#about-page').innerHTML=`<header class="content-hero"><p class="eyebrow">${esc(a.eyebrow)}</p><h1>${esc(a.title)}</h1><p>${esc(a.intro)}</p></header><section class="story-section">${a.sections.map(s=>`<div><h2>${esc(s.title)}</h2>${s.body?`<p>${esc(s.body).replace(/\n/g,'<br>')}</p>`:''}${s.bullets?`<ul>${s.bullets.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div>`).join('')}<div class="story-closing">${esc(a.closing)}</div></section>`;}
  function renderContact(){const c=window.EO_CONTENT.contact;$('#contact-page').innerHTML=`<div class="contact-layout"><section class="contact-info"><p class="eyebrow">We're here to help</p><h1>Contact</h1><p>${esc(c.intro)}</p><div class="contact-line"><strong>Email</strong><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div><div class="contact-line"><strong>WhatsApp</strong><a href="${whatsappUrl('Hello Elysian Orchards! I have an enquiry.') }" target="_blank" rel="noopener">${esc(c.whatsappDisplay)}</a></div><div class="contact-line"><strong>Operated by</strong>${esc(c.operator)}<br><span class="muted">${esc(c.operatorNote)}</span></div><div class="contact-line"><strong>Business hours</strong>${c.hours.map(esc).join('<br>')}</div></section><form class="contact-form" id="contact-form"><p class="eyebrow">Send us a message</p><h2>How can we help?</h2><label class="field"><span>Your name</span><input name="name" required placeholder="Enter your name"></label><label class="field"><span>Email address</span><input name="email" type="email" required placeholder="Enter your email"></label><label class="field"><span>Your message</span><textarea name="message" required placeholder="Tell us how we can help"></textarea></label><button class="button button-green" type="submit">Send on WhatsApp <span>↗</span></button><p class="muted" style="font-size:10px">This form opens WhatsApp with your message; it does not store submissions on the website.</p></form></div>`;$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const msg=`Hello Elysian Orchards!\nName: ${f.get('name')}\nEmail: ${f.get('email')}\nMessage: ${f.get('message')}`;window.open(whatsappUrl(msg),'_blank','noopener');});}
  function renderFaq(){const f=window.EO_CONTENT.faqs;$('#faq-page').innerHTML=`<header class="content-hero"><p class="eyebrow">A little clarity</p><h1>Frequently asked questions</h1><p>Helpful information about our products, ordering and customer support.</p></header><div class="faq-list">${f.map(([q,a])=>`<details class="faq-item"><summary>${esc(q)}</summary><div class="faq-answer">${esc(a)}</div></details>`).join('')}</div>`;}
  function renderBlog(){const b=window.EO_ARTICLES.blogs;$('#blog-page').innerHTML=`<header class="content-hero"><p class="eyebrow">Notes, ideas & inspiration</p><h1>Stories & guides</h1><p>Thoughtful ideas for everyday snacking, gifting and mindful food moments.</p></header><div class="blog-listing">${b.map(blogCard).join('')}</div>`;}
  function bodyItemHTML(text){
    const t=text.trim();if(!t)return'';
    const h2s=['Why Dry Fruits Make the Perfect Gift','Occasion-Based Gifting Ideas','Creative Gifting Ideas & Presentations','Packaging Ideas That Elevate','Personalization Tips','Budget-Wise Gifting Guide','Elysian Orchards Gifting Solutions','Gifting Etiquette & Tips','Seasonal Gifting Calendar','Conclusion: Gift with Purpose','Creating the Perfect Dry Fruit Routine:','Important Tips:','Conclusion:'];
    if(h2s.includes(t))return `<h2>${esc(t)}</h2>`;
    if(/^(\d+\.\s).{2,95}$/.test(t))return `<h3>${esc(t)}</h3>`;
    if(t.endsWith(':')&&t.length<85)return `<h3>${esc(t)}</h3>`;
    if(t.includes('\n')||/^([•✓✗-]\s)/.test(t)){
      const lines=t.split(/\n/).map(x=>x.trim()).filter(Boolean);if(lines.every(x=>/^([•✓✗-]\s)/.test(x)))return `<ul>${lines.map(x=>`<li>${esc(x.replace(/^([•✓✗-]\s)/,''))}</li>`).join('')}</ul>`;
    }
    if(t.startsWith('Blog 1:')||t.startsWith('Blog 2:'))return'';
    return `<p>${esc(t)}</p>`;
  }
  function renderArticle(){const slug=new URLSearchParams(location.search).get('article');const b=(window.EO_ARTICLES?.blogs||[]).find(x=>x.slug===slug)||window.EO_ARTICLES.blogs[0];document.title=`${b.title} | Elysian Orchards`;$('#article-page').innerHTML=`<header class="article-header"><p class="eyebrow">Stories & guides</p><h1>${esc(b.title)}</h1><p>${esc(b.excerpt)}</p></header><div class="article-cover media-frame" data-image="${esc(b.image)}" data-label="Blog cover · ${esc(b.title)}"><img src="${esc(b.image)}" alt="${esc(b.title)}"></div><article class="article-body">${b.body.map(bodyItemHTML).join('')}</article><div class="article-end"><h2>Explore the Elysian selection</h2><p>Discover thoughtfully selected dry fruits for everyday moments and meaningful gifts.</p><a class="button button-green" href="dry-fruits.html">Shop dry fruits</a></div>`;}
  document.addEventListener('click',e=>{const btn=e.target.closest('[data-scroll]');if(btn){const target=document.getElementById(btn.dataset.scroll);if(target)target.scrollBy({left:Number(btn.dataset.dir||1)*Math.max(280,target.clientWidth*.8),behavior:'smooth'});}});
  renderHeader();renderFooter();
  if(activePage==='home'){renderHome();renderHomeFaq();}
  if(activePage==='catalog')renderCatalog();
  if(activePage==='product')renderProduct();
  if(activePage==='about')renderAbout();
  if(activePage==='contact')renderContact();
  if(activePage==='faq')renderFaq();
  if(activePage==='blog')renderBlog();
  if(activePage==='article')renderArticle();
  initImageFrames();initVideoBoxes();
})();
