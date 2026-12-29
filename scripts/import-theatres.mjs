import {writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const states=['Andhra Pradesh','Telangana'];
const endpoint='https://overpass-api.de/api/interpreter';
function position(e){const lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon;return Number.isFinite(lat)&&Number.isFinite(lon)?{lat,lon}:null;}
function nearest(loc,places){
  let best=null,dist=Infinity;
  for(const p of places){const pt=position(p);if(!pt)continue;const d=Math.hypot((pt.lat-loc.lat)*111,(pt.lon-loc.lon)*111*Math.cos(loc.lat*Math.PI/180));if(d<dist){best=p;dist=d}}
  return dist<=12?best?.tags?.['name:en']||best?.tags?.name||'':'';
}
export function parseOSM(elements,state){
  const towns=elements.filter(e=>['city','town'].includes(e.tags?.place));
  return elements.filter(e=>e.tags?.amenity==='cinema'&&(e.tags['name:en']||e.tags.name)&&position(e)).map(e=>{
    const t=e.tags,loc=position(e),explicit=t['addr:city']||t['addr:town']||t['addr:village']||'';
    const city=explicit||nearest(loc,towns);
    const address=[t['addr:street'],t['addr:suburb'],t['addr:postcode']].filter(Boolean).join(', ');
    return {id:'osm-'+e.type+'-'+e.id,state,name:t['name:en']||t.name,city,address,...loc,locationEstimated:!explicit&&Boolean(city),source:'https://www.openstreetmap.org/'+e.type+'/'+e.id,kind:'OpenStreetMap listing'};
  });
}
async function importState(state){
  const code=state==='Telangana'?'^IN-(TS|TG)$':'^IN-AP$';
  const query='[out:json][timeout:35];(area["ISO3166-2"~"'+code+'"];area["boundary"="administrative"]["admin_level"="4"]["name"="'+state+'"];area["boundary"="administrative"]["admin_level"="4"]["name:en"="'+state+'"];)->.region;(nwr["amenity"="cinema"]["name"](area.region);node["place"~"^(city|town)$"]["name"](area.region););out center;';
  const url=endpoint+'?data='+encodeURIComponent(query);
  const response=await fetch(url,{signal:AbortSignal.timeout(55000),headers:{'User-Agent':'FDFS public theatre directory import (GitHub Pages)'}});
  if(!response.ok)throw Error('Overpass HTTP '+response.status);
  const data=await response.json();if(data.remark)throw Error(data.remark);
  const records=parseOSM(data.elements||[],state);if(!records.length)throw Error('No cinema records returned');
  return records;
}
async function main(){
  const result={records:[],states:[],updated:null};
  for(const state of states){
    try{const records=await importState(state);result.records.push(...records);result.states.push(state);console.log(state+': '+records.length+' mapped cinema records');}
    catch(e){console.warn(state+' import unavailable: '+e.message);}
  }
  if(result.records.length){result.updated=new Date().toISOString();await writeFile(new URL('../public/theatres-osm.json',import.meta.url),JSON.stringify(result));}
  else console.warn('Using reference listings; OpenStreetMap import unavailable.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url) await main();
