(()=>{
'use strict';
const by=id=>document.getElementById(id),main=document.querySelector('main'),nav=document.querySelector('.atlas-nav');
if(!main||!nav)return;
const defs=[['today','☀','Dzisiaj'],['map','⌖','Mapa'],['analyses','▥','Analizy'],['calendar','▦','Kalendarz'],['options','⚙','Opcje']], panels={},buttons={};
nav.replaceChildren();nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Nawigacja HELIOGRAPH');
for(const [id,icon,label] of defs){const panel=document.createElement('div');panel.className='tab18';panel.id='tab18-'+id;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','nav18-'+id);main.append(panel);panels[id]=panel;const b=document.createElement('button');b.type='button';b.id='nav18-'+id;b.setAttribute('role','tab');b.setAttribute('aria-controls',panel.id);b.innerHTML='<span class="tabicon" aria-hidden="true">'+icon+'</span><span>'+label+'</span>';nav.append(b);buttons[id]=b;b.addEventListener('click',()=>show(id,true))}
const move=(id,to)=>{const el=by(id);if(el)to.append(el)};
for(const id of ['todaypanel','live17','dayanalysis','observatory'])move(id,panels.today);move('location',panels.map);move('annualcharts',panels.analyses);
const profile=by('profileCompare');if(profile){const section=document.createElement('section');section.append(profile);panels.analyses.append(section)}
const advanced=document.createElement('details');advanced.className='advanced18';advanced.innerHTML='<summary>Zaawansowane · roczny atlas wysokości Słońca</summary>';panels.analyses.append(advanced);move('heat17section',advanced);advanced.addEventListener('toggle',()=>{if(advanced.open)resize()});
const stats=document.createElement('section');stats.id='stats18';stats.innerHTML='<h2>Statystyki miesiąca i roku</h2>';panels.analyses.append(stats);move('monthanalysis',stats);move('yearanalysis',stats);
move('astro17',panels.calendar);move('calendar',panels.calendar);move('settings17',panels.options);
const model=[...main.children].find(e=>e.tagName==='P'&&e.textContent.includes('NOAA'));if(model)panels.options.append(model);
const mapButton=by('mapFull17');if(mapButton)by('location')?.querySelector('.mapbar')?.append(mapButton);const install=by('pwa-install-panel');if(install)panels.options.append(install);
const loc=document.createElement('button');loc.type='button';loc.textContent='Lokalizacja i strefa czasowa →';loc.onclick=()=>show('map',true);by('settings17')?.querySelector('.controls')?.prepend(loc);
const mapTime=document.createElement('button');mapTime.type='button';mapTime.textContent='Zmień datę i godzinę symulacji →';mapTime.onclick=()=>{show('today',true);by('dayanalysis')?.scrollIntoView({block:'start'})};by('location')?.querySelector('.mapbar')?.append(mapTime);
const ex=document.createElement('div');ex.id='export18';ex.innerHTML='<h3>Eksport danych</h3><select aria-label="Wybierz dane do eksportu" id="exportChoice18"></select><button type="button" id="exportGo18">Pobierz</button>';by('settings17')?.append(ex);
const csv=by('csv'),heat=by('heatPng17');if(csv)csv.hidden=true;if(heat)heat.hidden=true;
const getExports=()=>[{label:'Kalendarz · CSV',el:csv},{label:'Atlas wysokości · PNG',el:heat},...[...document.querySelectorAll('.chart17')].map(e=>({label:(e.querySelector('h3')?.textContent||'Wykres')+' · PNG',el:[...e.querySelectorAll('button')].find(b=>b.textContent.trim()==='PNG'),canvas:e.querySelector('canvas')}))].filter(o=>o.el);
function fillExports(){let sel=by('exportChoice18');if(!sel)return;let old=sel.value;sel.replaceChildren(...getExports().map((o,i)=>new Option(o.label,i)));if([...sel.options].some(o=>o.value===old))sel.value=old}
by('exportGo18').onclick=()=>{const item=getExports()[+by('exportChoice18').value];if(!item)return;if(item.el===heat){show('analyses',true);advanced.open=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{resize();heat.click()}))}else if(item.canvas&&!item.canvas.clientWidth){show('analyses',true);requestAnimationFrame(()=>requestAnimationFrame(()=>{resize();item.el.click()}))}else item.el.click()};
function resize(){window.dispatchEvent(new Event('resize'));try{if(typeof map!=='undefined'&&map)map.invalidateSize()}catch{}}
let active='today';function show(id,scroll){if(!panels[id])id='today';active=id;for(const [key,p] of Object.entries(panels)){p.hidden=key!==id;buttons[key].setAttribute('aria-selected',String(key===id));buttons[key].tabIndex=key===id?0:-1}if(id==='options')fillExports();if(scroll){history.replaceState(null,'','#'+id);window.scrollTo({top:0,behavior:'auto'})}requestAnimationFrame(()=>requestAnimationFrame(resize))}
nav.addEventListener('keydown',e=>{let i=defs.findIndex(d=>d[0]===active);if(e.key==='ArrowRight')i=(i+1)%defs.length;else if(e.key==='ArrowLeft')i=(i+defs.length-1)%defs.length;else return;e.preventDefault();show(defs[i][0],true);buttons[defs[i][0]].focus()});
const aliases={location:'map',live17:'today',dayanalysis:'today',observatory:'today',annualcharts:'analyses',heat17section:'analyses',monthanalysis:'analyses',yearanalysis:'analyses',astro17:'calendar',settings17:'options'};const fromHash=()=>{let h=location.hash.slice(1);return aliases[h]||h||'today'};window.addEventListener('hashchange',()=>show(fromHash(),false));show(fromHash(),false);
})();
