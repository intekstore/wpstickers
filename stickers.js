(()=>{
const $=id=>document.getElementById(id), el=(t,p={})=>Object.assign(document.createElement(t),p);
const get=u=>fetch(u+'?'+Date.now()).then(r=>r.ok?r.json():null).catch(()=>null);
get('packs.json').then(packs=>{
  if(!packs){$('list').textContent='Could not load packs.';return}
  const show=cat=>{
    $('list').replaceChildren(...packs.filter(p=>cat==='All'||p.cat===cat).reverse().map(p=>{
      const c=el('section',{className:'card'}),g=el('div',{className:'grid'});
      g.append(...p.files.map(f=>el('img',{src:`packs/${p.id}/${f}`,loading:'lazy',alt:p.name+' sticker'})));
      c.append(el('h3',{textContent:p.name}),el('p',{textContent:`${p.cat} · ${p.files.length} stickers${p.anim?' · Animated':''}${p.by?' · by '+p.by:''}`}),g);return c}));
    if(!$('list').children.length)$('list').textContent='No sticker packs yet.'};
  $('cats').append(...['All',...new Set(packs.map(p=>p.cat))].map(n=>el('button',{textContent:n,onclick:()=>show(n)})));show('All')});
})();
