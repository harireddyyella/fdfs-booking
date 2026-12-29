import {cinemaMovies,filterMovies,personalReview,mergeMovies} from './movies.js?v=5';
import {seed} from './theatres-seed.js';
import {searchTheatres,theatreCities,mergeTheatres,mapsURL} from './theatres.js';
import {cities,films,times,showDates,seats,showKey,reservedSeats,quote,createTestBooking} from './catalog.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const key='fdfs.test.bookings.v1';let bookings=[];try{const value=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(value))bookings=value.filter(b=>b&&b.test===true&&Array.isArray(b.seats)&&b.show);}catch{}
function textNode(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;}
function button(text,fn,cls){const b=textNode('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
let timer;function notify(msg){const t=$('#toast');t.textContent=msg;t.className='visible';clearTimeout(timer);timer=setTimeout(()=>t.className='',3600);}
for(const group of cities){const g=document.createElement('optgroup');g.label=group.state;for(const city of group.names){const opt=textNode('option',city);opt.value=city;g.append(opt)}$('#city').append(g)}
$('#city').value='Kurnool';
let language='All',film,show,selected=new Set(),date;
const currency=n=>'₹'+n.toLocaleString('en-IN');
const ratingsKey='fdfs.personal.movie-reviews.v1';let personal={};
try{const data=JSON.parse(localStorage.getItem(ratingsKey)||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))personal=data}catch{}
function external(text,href,cls){const a=textNode('a',text,cls);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;}
let filmCatalog=cinemaMovies;
function renderMovies(){
  const grid=$('#movie-grid');grid.replaceChildren();
  for(const f of filterMovies(language,filmCatalog)){
    const card=textNode('article','','movie review-card');
    const artwork=button('',()=>openMovieDetails(f),'movie-artwork');artwork.setAttribute('aria-label','View FDFS movie details for '+f.title);
    const img=document.createElement('img');img.src=f.poster;img.alt=f.title+' movie poster';img.loading='lazy';img.referrerPolicy='no-referrer';
    const fallback=textNode('span',f.title+' · View details','poster-fallback');fallback.hidden=true;
    img.addEventListener('error',()=>{img.hidden=true;fallback.hidden=false});artwork.append(img,fallback);
    const info=textNode('div','','movie-info');
    info.append(textNode('h3',f.title),textNode('p',f.language+' · '+f.genre,'movie-meta'));
    const row=textNode('div','','critic-row'),stars=textNode('span','★★★★★','critic-stars');stars.setAttribute('aria-hidden','true');stars.style.setProperty('--fill',((f.score??0)/5*100)+'%');
    row.append(stars,textNode('strong',f.score===null?'Not rated':f.score.toFixed(2).replace(/0+$/,'').replace(/\.$/,'')+'/5'),textNode('small',f.critic+(f.ratingType==='audience'?' · '+f.voteCount+' votes':'')));
    row.setAttribute('aria-label',(f.critic||'Film')+' rating '+(f.score===null?'not available':f.score+' out of 5 stars'));
    const review=textNode('p',f.review||'No review available.','review-copy');if(f.ratingType==='audience')review.textContent=f.review?'Synopsis: '+f.review:'Synopsis unavailable.';
    info.append(row,review);info.append(button('View booking details →',()=>openMovieDetails(f),'fdfs-book-button'));
    const saved=personal[f.id];let chosen=Number.isInteger(saved?.rating)&&saved.rating>=1&&saved.rating<=5?saved.rating:0;
    const personalBox=textNode('div','','personal-rating');
    const heading=textNode('span','Your rating');const ratingMsg=textNode('small',chosen?chosen+'/5 · Saved on this device':'Not rated');
    const starRow=textNode('div','','rating-buttons');starRow.setAttribute('role','group');starRow.setAttribute('aria-label','Rate '+f.title+' out of five');
    const details=document.createElement('details'),summary=textNode('summary','Write your review');const textarea=document.createElement('textarea');textarea.maxLength=500;textarea.rows=3;textarea.placeholder='Share your thoughts…';textarea.setAttribute('aria-label','Your review of '+f.title);textarea.value=typeof saved?.review==='string'?saved.review:'';
    function draw(){[...starRow.children].forEach((b,i)=>{b.classList.toggle('filled',i<chosen);b.setAttribute('aria-pressed',String(i+1===chosen))});ratingMsg.textContent=chosen?chosen+'/5 · Saved on this device':'Not rated'}
    function save(value=textarea.value){try{const item=personalReview(chosen,value);const next={...personal,[f.id]:item};localStorage.setItem(ratingsKey,JSON.stringify(next));personal=next;draw();return true}catch(e){notify(e.message);return false}}
    for(let i=1;i<=5;i++){const b=button('★',()=>{const prev=chosen;chosen=i;if(!save(personal[f.id]?.review??''))chosen=prev;draw()},'rating-star');b.setAttribute('aria-label',i+' '+(i===1?'star':'stars')+' for '+f.title);starRow.append(b)}
    details.append(summary,textarea,button('Save review',()=>{if(save()){notify('Review saved on this device.');details.open=false}},'outline review-save'));
    const label=textNode('div','','personal-label');label.append(heading,ratingMsg);personalBox.append(label,starRow,details);info.append(personalBox);card.append(artwork,info);grid.append(card);draw();
  }
}
for(const f of $$('[data-language]'))f.addEventListener('click',()=>{language=f.dataset.language;$$('[data-language]').forEach(b=>b.classList.toggle('selected',b===f));renderMovies()})
function page(id){$$('.page').forEach(p=>p.hidden=p.id!==id);$$('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===id));if(id==='bookings')renderBookings();if(id==='theatres')renderTheatres();window.scrollTo({top:0,behavior:'smooth'})}
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>page(b.dataset.page)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>page(b.dataset.go)));$('#browse').addEventListener('click',()=>$('#listing').scrollIntoView({behavior:'smooth'}));
$('#try-test').addEventListener('click',()=>openFilm(films[0]));
function step(id){for(const s of ['show','seat','success'])$('#'+s+'-step').hidden=s!==id}
function openFilm(f){film=f;date=showDates()[0].key;selected.clear();$('#dialog-title').textContent=f.title;$('#dialog-desc').textContent=f.language+' · '+f.genre;$('#theatre-city').textContent=$('#city').value+' · Sample venue';renderShows();step('show');$('#booking-dialog').showModal()}
function renderShows(){const d=$('#dates');d.replaceChildren();for(const x of showDates()){const b=button('',()=>{date=x.key;renderShows()});b.classList.toggle('selected',date===x.key);b.append(textNode('small',x.day),textNode('strong',String(x.date)),textNode('small',x.month));d.append(b)}$('#times').replaceChildren(...times.map(t=>button(t,()=>{show={city:$('#city').value,film:film.id,date,time:t};selected.clear();$('#show-info').textContent=show.city+' · '+show.date+' · '+show.time;renderSeats();step('seat')})))}
function renderSeats(){const map=$('#seat-map'),blocked=reservedSeats(show,bookings);map.replaceChildren();const all=seats();for(let i=0;i<8;i++){if([0,2,6].includes(i))map.append(textNode('p',({0:'Silver — ₹120',2:'Gold — ₹180',6:'Premium — ₹250'})[i],'seat-price'));const row=textNode('div','','seat-row');row.append(textNode('span',all[i*10].row));for(let j=0;j<10;j++){if(j===5)row.append(textNode('span',''));const s=all[i*10+j],b=button(String(j+1),()=>{if(selected.has(s.id))selected.delete(s.id);else if(selected.size<6)selected.add(s.id);else return notify('Maximum six test seats.');renderSeats()},'seat');b.disabled=blocked.has(s.id);b.setAttribute('aria-label',s.id+', '+currency(s.price)+(b.disabled?', reserved in test mode':''));b.setAttribute('aria-pressed',String(selected.has(s.id)));row.append(b)}map.append(row)}$('#selection').textContent=selected.size?[...selected].sort().join(', ')+' · '+selected.size+' seat(s)':'No seats selected';$('#total').textContent=currency(selected.size?quote([...selected]).ticketTotal:0);$('#confirm').disabled=!selected.size}
$('#close-book').addEventListener('click',()=>$('#booking-dialog').close());$('#back-shows').addEventListener('click',()=>step('show'));$('#confirm').addEventListener('click',()=>{try{const b=createTestBooking(show,[...selected],bookings);const next=[b,...bookings];localStorage.setItem(key,JSON.stringify(next));bookings=next;$('#receipt').textContent=b.id+' · '+film.title+' · '+show.date+' '+show.time+' · Seats '+b.seats.join(', ')+' · '+currency(b.ticketTotal)+' illustrative total';step('success')}catch(e){notify(e.message)}});$('#view-booking').addEventListener('click',()=>{$('#booking-dialog').close();page('bookings')});
function renderBookings(){const list=$('#booking-list');list.replaceChildren();if(!bookings.length){list.append(textNode('div','No test bookings yet. Choose a sample movie and reserve seats to try the flow.','empty'));return}for(const b of bookings){const box=textNode('article','','booking-card');box.append(textNode('span',b.id,'test-id'),textNode('h3',films.find(f=>f.id===b.show.film)?.title||'Test film'),textNode('p',b.show.city+' · '+b.show.date+' · '+b.show.time),textNode('p','Seats '+b.seats.join(', ')+' · '+currency(b.ticketTotal)+' · No payment'),textNode('p','NOT VALID FOR CINEMA ENTRY','warning'));list.append(box)}}
renderMovies();

let directory=mergeTheatres([],seed),directoryPage=1,osmInfo={states:[],updated:null};
const dirPageSize=20;
function cityOptions(){
  const select=$('#theatre-filter-city'),old=select.value;
  select.replaceChildren(textNode('option','All cities and towns'));select.firstChild.value='';
  for(const city of theatreCities(directory,$('#theatre-state').value)){const o=textNode('option',city);o.value=city;select.append(o)}
  if([...select.options].some(o=>o.value===old))select.value=old;
}
function venueDetails(venue){
  $('#venue-title').textContent=venue.name;
  $('#venue-location').textContent=[venue.address,venue.city,venue.state].filter(Boolean).join(' · ');
  $('#venue-map').href=mapsURL(venue);
  const src=$('#venue-source');src.hidden=!venue.source;if(venue.source)src.href=venue.source;
  $('#theatre-dialog').showModal();
}
function renderTheatres(){
  const state=$('#theatre-state').value,city=$('#theatre-filter-city').value,query=$('#theatre-search').value;
  const filtered=searchTheatres(directory,{state,city,query}),pages=Math.max(1,Math.ceil(filtered.length/dirPageSize));directoryPage=Math.min(directoryPage,pages);
  const start=(directoryPage-1)*dirPageSize,list=$('#theatre-list');list.replaceChildren();
  $('#theatre-count').textContent=filtered.length+' listed theatres'+(filtered.length!==directory.length?' of '+directory.length:'');
  $('#theatre-source').textContent=osmInfo.states.length?'Mapped data: '+osmInfo.states.join(' & ')+' · May be incomplete or outdated':'Reference directory · Map data unavailable · Coverage incomplete';
  for(const t of filtered.slice(start,start+dirPageSize)){
    const card=textNode('article','','venue-card'),icon=textNode('div','▰','venue-icon'),info=textNode('div','','venue-info'),head=textNode('h3',t.name);
    const loc=[t.address,t.city&&(t.locationEstimated?'Near '+t.city:t.city),t.state].filter(Boolean).join(' · ');
    info.append(head,textNode('p',loc),textNode('small',t.kind+' · Booking not connected'));
    const actions=textNode('div','','venue-actions'),map=textNode('a','Map ↗','outline');map.href=mapsURL(t);map.target='_blank';map.rel='noopener';
    actions.append(map,button('View theatre',()=>venueDetails(t),'outline view-venue'));card.append(icon,info,actions);list.append(card);
  }
  if(!filtered.length)list.append(textNode('div','No listings match your filters. Try another city or search.','empty'));
  const pager=$('#theatre-pagination');pager.replaceChildren();if(pages>1){const prev=button('← Previous',()=>{directoryPage--;renderTheatres();$('#theatre-list').scrollIntoView({block:'start'})},'outline'),next=button('Next →',()=>{directoryPage++;renderTheatres();$('#theatre-list').scrollIntoView({block:'start'})},'outline');prev.disabled=directoryPage===1;next.disabled=directoryPage===pages;pager.append(prev,textNode('span','Page '+directoryPage+' of '+pages),next)}
}
function resetDirectory(){directoryPage=1;renderTheatres()}
$('#theatre-state').addEventListener('change',()=>{cityOptions();resetDirectory()});
$('#theatre-filter-city').addEventListener('change',resetDirectory);$('#theatre-search').addEventListener('input',resetDirectory);
$('#reset-theatres').addEventListener('click',()=>{$('#theatre-state').value='';$('#theatre-search').value='';$('#theatre-filter-city').value='';cityOptions();resetDirectory()});
$('#close-venue').addEventListener('click',()=>$('#theatre-dialog').close());
cityOptions();renderTheatres();
fetch('./theatres-osm.json').then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()}).then(data=>{if(Array.isArray(data.records)&&Array.isArray(data.states)){directory=mergeTheatres(data.records,seed);osmInfo=data;cityOptions();renderTheatres()}}).catch(()=>{});

Promise.all([fetch('./movies-manual.json').then(r=>r.ok?r.json():null).catch(()=>null),fetch('./movies-feed.json').then(r=>r.ok?r.json():null).catch(()=>null)]).then(([manual,feed])=>{
  filmCatalog=mergeMovies(Array.isArray(manual)?manual:cinemaMovies,Array.isArray(feed?.items)?feed.items:[]);
  const filters=$('#movie-filters');for(const l of new Set(filmCatalog.map(f=>f.language))){if([...filters.querySelectorAll('button')].some(b=>b.dataset.language===l))continue;const b=button(l,()=>{language=l;$$('[data-language]').forEach(x=>x.classList.toggle('selected',x===b));renderMovies()},'filter');b.dataset.language=l;filters.append(b)}
  if(feed?.updated&&feed.provider==='TMDB'&&feed.logo){$('#movie-date').textContent='Movie feed updated '+new Date(feed.updated).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'});$('#tmdb-credit').hidden=false;$('#tmdb-logo').src=feed.logo}
  else $('#movie-date').textContent='Curated movie listings · Updated by FDFS';
  renderMovies();
});

function openMovieDetails(f){
  $('#movie-dialog-title').textContent=f.title;
  $('#movie-dialog-meta').textContent=[f.language,f.genre,f.date].filter(Boolean).join(' · ');
  $('#movie-dialog-review').textContent=f.review||'No review available yet.';
  $('#movie-dialog-rating').textContent=f.score===null?'Not rated':(f.critic||'Rating')+' · '+f.score+'/5';
  $('#movie-dialog-poster').src=f.poster;$('#movie-dialog-poster').alt=f.title+' movie poster';
  const source=$('#movie-dialog-source');source.textContent=f.critic?'Rating source: '+f.critic:'';
  $('#movie-details-dialog').showModal();
}
$('#close-movie-details').addEventListener('click',()=>$('#movie-details-dialog').close());
$('#movie-theatres').addEventListener('click',()=>{$('#movie-details-dialog').close();page('theatres')});
