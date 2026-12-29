import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {cinemaMovies} from '../public/movies.js';
const text=(x,max)=>String(x||'').trim().slice(0,max);
const safeURL=x=>{const url=new URL(x);if(url.protocol!=='https:'||url.username||url.password)throw Error('Use an HTTPS URL without credentials.');return url.href;};
export function upsertMovie(items,input){
 const title=text(input.title,120),language=text(input.language,30),genre=text(input.genre,80),date=text(input.date,32);
 if(!title||!language||!genre||!date)throw Error('Title, language, genre and release date are required.');
 const score=input.score===''||input.score==null?null:Number(input.score);
 if(score!==null&&(!Number.isFinite(score)||score<0||score>5))throw Error('Rating must be between 0 and 5.');
 const critic=text(input.critic,100),review=text(input.review,700),source=text(input.source,1000);
 if((score!==null||review)&&(!critic||!source))throw Error('Supply a review author/publisher and source for every published score or review.');
 const existing=items.find(m=>m.title.toLowerCase()===title.toLowerCase()&&m.language===language);
 const id=existing?.id||'manual-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,80)+'-'+Date.now();
 const entry={id,title,language,genre,date,score,critic,review,source:source?safeURL(source):'',poster:safeURL(input.poster),filmPage:safeURL(input.filmPage)};
 return [entry,...items.filter(m=>m.id!==id)];
}
async function main(){
 const path=new URL('../public/movies-manual.json',import.meta.url);
 let items;try{items=JSON.parse(await readFile(path,'utf8'))}catch{items=cinemaMovies}
 const input={title:process.env.MOVIE_TITLE,language:process.env.MOVIE_LANGUAGE,genre:process.env.MOVIE_GENRE,date:process.env.MOVIE_DATE,score:process.env.MOVIE_SCORE,critic:process.env.MOVIE_CRITIC,review:process.env.MOVIE_REVIEW,source:process.env.MOVIE_REVIEW_SOURCE,poster:process.env.MOVIE_POSTER,filmPage:process.env.MOVIE_LINK};
 if(!String(input.title||'').trim())return;
 await writeFile(path,JSON.stringify(upsertMovie(items,input),null,2)+'\n'); console.log('Movie catalogue saved.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await main();
