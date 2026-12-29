const STATES=['Andhra Pradesh','Telangana'];
const tidy=s=>String(s||'').trim();
const clean=s=>tidy(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ');
export function searchTheatres(records,{state='',city='',query=''}={}){
  const words=clean(query).split(' ').filter(Boolean);
  return records.filter(t=>(!state||t.state===state)&&(!city||clean(t.city)===clean(city))&&words.every(w=>clean([t.name,t.city,t.address,t.state].join(' ')).includes(w))).sort((a,b)=>a.name.localeCompare(b.name));
}
export function theatreCities(records,state=''){return [...new Set(records.filter(t=>(!state||t.state===state)&&t.city).map(t=>t.city))].sort((a,b)=>a.localeCompare(b));}
export function mergeTheatres(primary,reference){
  const valid=r=>r&&typeof r.id==='string'&&typeof r.name==='string'&&r.name.trim()&&STATES.includes(r.state);
  const out=[],seen=new Set();
  for(const r of [...primary,...reference]){
    if(!valid(r))continue;
    const key=clean(r.name)+'|'+clean(r.city)+'|'+r.state;
    if(seen.has(key))continue;seen.add(key);out.push(r);
  }
  return out;
}
export function mapsURL(t){
  if(Number.isFinite(t.lat)&&Number.isFinite(t.lon))return 'https://www.openstreetmap.org/?mlat='+encodeURIComponent(t.lat)+'&mlon='+encodeURIComponent(t.lon)+'#map=17/'+encodeURIComponent(t.lat)+'/'+encodeURIComponent(t.lon);
  return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([t.name,t.address,t.city,t.state,'India'].filter(Boolean).join(', '));
}
