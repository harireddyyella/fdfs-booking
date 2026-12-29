import {writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const langs={te:'Telugu',hi:'Hindi',ta:'Tamil',ml:'Malayalam',kn:'Kannada',en:'English'};
const genres={28:'Action',12:'Adventure',16:'Animation',35:'Comedy',80:'Crime',99:'Documentary',18:'Drama',10751:'Family',14:'Fantasy',36:'History',27:'Horror',10402:'Music',9648:'Mystery',10749:'Romance',878:'Science fiction',53:'Thriller',10752:'War',37:'Western'};
export function transformMovie(m){
 if(!Number.isInteger(m.id)||typeof m.title!=='string'||!m.title.trim()||typeof m.poster_path!=='string'||!/^\/[A-Za-z0-9_.-]+$/.test(m.poster_path)||!langs[m.original_language]||m.adult)return null;
 const count=Number.isInteger(m.vote_count)&&m.vote_count>0?m.vote_count:0;
 return {id:'tmdb-'+m.id,title:m.title,language:langs[m.original_language],genre:(m.genre_ids||[]).map(g=>genres[g]).filter(Boolean).slice(0,3).join(' · ')||'Film',date:m.release_date||'',score:count&&Number.isFinite(m.vote_average)&&m.vote_average>=0&&m.vote_average<=10?Math.round(m.vote_average*5)/10:null,critic:'TMDB audience',ratingType:'audience',voteCount:count,review:String(m.overview||'').slice(0,400),source:'https://www.themoviedb.org/movie/'+m.id,poster:'https://image.tmdb.org/t/p/w500'+m.poster_path,filmPage:'https://www.themoviedb.org/movie/'+m.id};
}
async function main(){
 const token=process.env.TMDB_READ_TOKEN,logo=process.env.TMDB_LOGO_URL;
 if(process.env.TMDB_ENABLED!=='true'||!token||!logo){console.log('Automatic movie feed not enabled: authorised TMDB token and approved logo required. Keeping curated catalogue.');return}
 const logoURL=new URL(logo);if(logoURL.protocol!=='https:'||logoURL.username||logoURL.password)throw Error('Approved logo URL must be HTTPS.');
 const format=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
 const today=new Date(),prior=new Date(today.getTime()-30*86400000),records=[];
 for(const lang of Object.keys(langs)){
   const url=new URL('https://api.themoviedb.org/3/discover/movie');url.search=new URLSearchParams({region:'IN',language:'en-US',include_adult:'false',include_video:'false',with_original_language:lang,with_release_type:'2|3','release_date.gte':format(prior),'release_date.lte':format(today),sort_by:'popularity.desc',page:'1'});
   const r=await fetch(url,{headers:{Authorization:'Bearer '+token,Accept:'application/json'},signal:AbortSignal.timeout(20000)});
   if(!r.ok)throw Error('TMDB request failed (HTTP '+r.status+').');
   const data=await r.json();records.push(...(data.results||[]).map(transformMovie).filter(Boolean).slice(0,12));
 }
 if(!records.length)throw Error('TMDB returned no eligible films; refusing to publish an empty feed.');
 const items=[...new Map(records.map(m=>[m.id,m])).values()];
 await writeFile(new URL('../public/movies-feed.json',import.meta.url),JSON.stringify({updated:new Date().toISOString(),provider:'TMDB',logo:logoURL.href,items},null,2)+'\n');console.log('Updated '+items.length+' film listings.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await main();
