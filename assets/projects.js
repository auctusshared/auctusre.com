/* Auctus project case studies: data, cards and pop-up. Shared by the home and Expertise pages. */
{
  // Project facts from the Auctus Overview deck (page 5). Photos: add file names to "photos" as they arrive.
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/assets\/projects\.js.*$/, '');
  const P = f => BASE + 'assets/projects/' + f + '.jpg';
  const projects = [
    {id:"das",name:"DAS Build-to-Suit",size:"200,000",unit:"SF",done:"2024",place:"Metter, GA",label:"Major tenant",who:"DAS North America",badge:"2024 GEDA Deal of the Year",
     photos:[[P('das-1'),"Completed facility"],[P('das-2'),"Truck court and docks"],[P('das-3'),"Grand opening"],[P('das-4'),"Slab complete, January 2024"],[P('das-5'),"GEDA 2024 Awards Gala, Deal of the Year"]],
     text:["DAS North America needed a new plant near Savannah open quickly to meet production demand, and it wanted to own the building. Its production deadline, corporate capital plans and the timing of incentives pulled in different directions: owning the plant, keeping costs low and capturing incentives all at once looked out of reach.", "Auctus stepped in as capital and development partner. We developed the facility and leased it to DAS with a purchase option, so DAS could keep its capital for other priorities and still have a path to ownership. We also helped negotiate the incentives, securing a strong package, including industrial revenue bonds, on a short timeline while approvals ran through DAS's international headquarters.", "Construction took 10 months. Measured from the incentive announcement to occupancy, it is the fastest industrial project financed with industrial revenue bonds in Georgia's history, and the Georgia Economic Developers Association named it the 2024 Deal of the Year for small communities."]},
    {id:"ecoplastic",name:"Ecoplastic Phases 1 and 2",size:"690,000",unit:"SF",done:"2025 and 2026",place:"Statesboro, GA",label:"Major tenant",who:"Ecoplastic America Corp.",
     photos:[[P('eco-1'),"Phases 1 and 2"],[P('eco-2'),"Main entrance and parking"],[P('eco-3'),"Phase 2"],[P('eco-4'),"Production floor during fit-out"]],text:["Ecoplastic was partway through building its Phase 1 plant in Statesboro when it terminated its original prime contractor. Tensions on the project team were high, and international stakeholders were increasingly concerned the plant would miss its deadlines. Ecoplastic already knew our team as a tenant of an affiliate in Opelika, and asked for help.", "We helped procure a new contractor, got the project back on track and finished the plant ahead of the prior contractor's schedule. Phase 1 is a 400,000 SF manufacturing plant with plastic injection molding equipment, a 70,000 SF paint booth, specialized fire protection, 55-ton and 30-ton cranes and about 20,000 SF of office.", "For Phase 2, a 290,000 SF plant for a different product line, Ecoplastic engaged us from the start. We scoped the building, prepared the design-build RFP and led contractor selection. Three qualified bidders came in tightly grouped, confirming the scope was complete and the pricing was at market. Phase 2 finished on time and on budget, a significant improvement over the first phase."]},
    {id:"frito-lay",name:"Frito Lay Build-to-Suit",size:"25,000",unit:"SF",done:"2025",place:"Mobile, AL",label:"Major tenant",who:"Frito Lay",
     photos:[[P('fl-1'),"Truck court and docks"],[P('fl-2'),"Front of building"],[P('fl-3'),"Site and surrounding area"],[P('fl-4'),"Parking and truck court"],[P('fl-5'),"Warehouse interior"]],text:["Frito Lay needed a new facility in Mobile and ran a competitive process among developers. Each had a short window to find sites, get them under control and submit a complete build-to-suit proposal with costs, rental rate and lease terms.", "We had never worked in the Mobile market. Starting from zero, we worked through Frito Lay's specifications, found three off-market sites, put them under contract and submitted a proposal that came in well ahead of the competition on value.", "The building finished on time and under budget, delivering value to Frito Lay, our investors and the community. For a corporate user with a precise program and a short clock, it is the kind of work we do best: reading the specifications closely, working a new market quickly and finding sites others never see."]},
    {id:"orr",name:"ORR DC Phases 1 and 2",size:"475,000",unit:"SF",done:"2023 and 2024",place:"Opelika, AL",label:"Major tenants",who:"Ecoplastic, Miele, GMB",
     photos:[[P('orr-1'),"Phases 1 and 2"],[P('orr-2'),"Building 95"],[P('orr-3'),"Warehouse interior"],[P('orr-4'),"Interior and dock doors"]],text:["A former manufacturing site in Opelika had sat dilapidated for years, holding back the surrounding area. We took it on as a brownfield redevelopment, handled demolition and environmental monitoring, and rebuilt it as three modern warehouses.", "The buildings are leased to Ecoplastic, Miele and GMB, a supplier to Hyundai and Kia. What had been an eyesore is now a major improvement for the community."]},
    {id:"adc",name:"ADC Phases 2 and 3",size:"376,000",unit:"SF",done:"2023 and 2025",place:"Auburn, AL",label:"Major tenants",who:"KRAEM, Aptar, spec",
     photos:[[P('adc-1'),"Auburn Distribution Center"],[P('adc-2'),"The park and its next pad"],[P('adc-3'),"Building 314"],[P('adc-4'),"Building 305"],[P('adc-5'),"Building 305 truck court"]],text:["Auburn Distribution Center is a master-planned industrial park in Auburn, built out one building at a time as demand arrives.", "Phase 2 buildings were built for specific users, including a lease with a purchase option for KRAEM, which has since exercised it.", "Phase 3 added two speculative buildings: ADC 400, an 84,000 SF multi-tenant warehouse, and ADC 500, a 61,000 SF light manufacturing building with added parking. The project's funding demanded a tight timeline, and each building went from start to finish in under six months."]},
    {id:"caec",name:"CAEC Building 3",size:"50,000",unit:"SF",done:"2023",place:"Prattville, AL",label:"Major tenant",who:"Universal Forest Products",
     photos:[[P('caec-1'),"Completed building"],[P('caec-2'),"Building 3 in the park"],[P('caec-3'),"Interior"]],text:["The owner of Interstate Business Park wanted move-in-ready space to attract new employers to the area. Acting as the owner's representative, we managed the development of Building 3 on spec and pre-leased it during construction, so the tenant moved in soon after completion.", "The building can expand to 100,000 SF, and a sister building is planned across the truck court."]},
    {id:"interstate",name:"Interstate Business Park",size:"80",unit:"acres",done:"Ongoing",place:"Prattville, AL",label:"Service",who:"Master development",
     photos:[[P('interstate-1'),"The park from above"]],text:["An affiliate of Central Alabama Electric Cooperative owns Interstate Business Park and is developing it to bring new jobs and new power customers to the region, which helps keep rates lower for the cooperative's members. It needed a real estate partner to turn that goal into a working plan.", "We serve as that partner, leading the park's master plan, the development and leasing of buildings, and the sale of lots."]}
  ];
  if (!document.getElementById('cs')) document.body.insertAdjacentHTML('beforeend', '<dialog id="cs" aria-labelledby="csTitle">  <div class="cs">    <div class="gal">      <div class="slides" id="slides" tabindex="0" aria-label="Project photos"></div>      <div class="galnav"><button id="prev" aria-label="Previous photo">←</button><span id="count"></span><button id="next" aria-label="Next photo">→</button></div>    </div>    <div class="csinfo">      <h3 id="csTitle"></h3>      <p class="place" id="csPlace"></p>      <dl id="csFacts"></dl>    </div>  </div>  <div class="cstext" id="csText"></div>  <nav class="csnav" aria-label="Other projects"><button id="prevProj"></button><button id="nextProj"></button></nav>  <button class="x" id="close" aria-label="Close">×</button></dialog>');
  const SHOW = 6;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const noPhoto = `<div class="none"><div><svg viewBox="0 0 545 542" fill="currentColor"><use href="#a"/></svg>Photo coming</div></div>`;

  const grid = document.getElementById('projectGrid'), moreBtn = document.getElementById('moreBtn');
  if (grid) grid.innerHTML = projects.map((p,i) => `
    <button class="card${i >= SHOW ? ' extra' : ''}" data-id="${esc(p.id)}" aria-label="${esc(p.name)}: view project">
      <div class="ph">${p.photos[0] ? `<img src="${esc(p.photos[0][0])}" alt="" loading="lazy">` : noPhoto}${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}<div class="tag">${esc(p.name)}</div></div>
      <div class="cbody">
        <div class="sf">${p.unit==='acres'?'±':''}${esc(p.size)}<small>${esc(p.unit)}</small></div>
        <div class="row"><span>Completion</span><b>${esc(p.done)}</b></div>
        <div class="row"><span>Location</span><b>${esc(p.place)}</b></div>
        <div class="row"><span>${esc(p.label)}</span><b>${esc(p.who)}</b></div>
        <div class="go">View project →</div>
      </div>
    </button>`).join('');

  const extra = projects.length - SHOW;
  if (grid && moreBtn && extra > 0) { moreBtn.hidden = false; moreBtn.textContent = 'Show more projects'; }
  if (moreBtn) moreBtn.addEventListener('click', () => {
    const open = grid.classList.toggle('all');
    moreBtn.textContent = open ? 'Show fewer projects' : 'Show more projects';
    if (!open) grid.scrollIntoView({block:'start'});
  });
  const dlg = document.getElementById('cs'), slides = document.getElementById('slides'), count = document.getElementById('count');
  let total = 1;
  const at = () => Math.round(slides.scrollLeft / Math.max(1, slides.clientWidth));
  const show = i => { i = Math.max(0, Math.min(total - 1, i)); slides.scrollTo({left: i * slides.clientWidth, behavior: 'smooth'}); };
  const setCount = () => { count.textContent = total > 1 ? `${at() + 1} of ${total}` : (total === 1 && slides.querySelector('img') ? '1 photo' : 'Photos coming'); };
  function open(id){
    const p = projects.find(x => x.id === id); if (!p) return;
    document.getElementById('csTitle').textContent = p.name;
    document.getElementById('csPlace').textContent = p.place;
    document.getElementById('csFacts').innerHTML =
      `<dt>${p.unit==='acres'?'Size':'Building size'}</dt><dd>${p.unit==='acres'?'±':''}${esc(p.size)} ${esc(p.unit)}</dd>
       <dt>Completion</dt><dd>${esc(p.done)}</dd><dt>${esc(p.label)}</dt><dd>${esc(p.who)}</dd>`;
    document.getElementById('csText').innerHTML = p.text.map(t => `<p>${esc(t)}</p>`).join('');
    const idx = projects.indexOf(p), prev = projects[(idx - 1 + projects.length) % projects.length], next = projects[(idx + 1) % projects.length];
    const pb = document.getElementById('prevProj'), nb = document.getElementById('nextProj');
    pb.textContent = '← ' + prev.name; pb.dataset.id = prev.id;
    nb.textContent = next.name + ' →'; nb.dataset.id = next.id;
    dlg.scrollTop = 0;
    total = Math.max(1, p.photos.length);
    slides.innerHTML = p.photos.length ? p.photos.map(([src,cap]) => `<div><img src="${esc(src)}" alt="${esc(p.name)}: ${esc(cap)}" loading="lazy"><span class="cap">${esc(cap)}</span></div>`).join('') : `<div>${noPhoto}</div>`;
    if (!dlg.open) dlg.showModal();
    slides.scrollTo({left: 0, behavior: 'instant'});
    requestAnimationFrame(() => { slides.scrollTo({left: 0, behavior: 'instant'}); setCount(); });
    setCount();
    if (location.hash !== '#project-' + id) history.replaceState(null, '', '#project-' + id);
  }
  function close(){ if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', () => { if (location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname + location.search); });
  document.addEventListener('click', e => { const c = e.target.closest('[data-project], #projectGrid .card'); if (!c) return; e.preventDefault(); open(c.dataset.project || c.dataset.id); });
  document.getElementById('close').addEventListener('click', close);
  document.getElementById('prevProj').addEventListener('click', e => open(e.currentTarget.dataset.id));
  document.getElementById('nextProj').addEventListener('click', e => open(e.currentTarget.dataset.id));
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  document.getElementById('prev').addEventListener('click', () => show(at() - 1));
  document.getElementById('next').addEventListener('click', () => show(at() + 1));
  slides.addEventListener('scroll', setCount, {passive:true});
  dlg.addEventListener('keydown', e => { if (document.querySelector('.lb.on')) return; if (e.key === 'ArrowLeft') show(at() - 1); if (e.key === 'ArrowRight') show(at() + 1); });
  const fromHash = () => { const m = location.hash.match(/^#project-([a-z0-9-]+)$/); if (m) open(m[1]); };
  window.addEventListener('hashchange', fromHash); fromHash();

}
