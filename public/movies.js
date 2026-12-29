// Editorial snapshot of selected December releases, not a live showtime feed.
// Poster URLs reference public promotional images; do not mirror third-party art.
export const cinemaMovies=[
  {id:'reality-2026',title:'Reality',language:'Telugu',genre:'Family · Drama',date:'25 Dec 2026',score:3.25,critic:'123telugu',review:'Relatable family dynamics, gentle humour and emotional moments lift a familiar story, although the second half could be tighter.',source:'https://www.123telugu.com/reviews/kiran-abbavarams-reality-telugu-movie-review-and-rating.html',poster:'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/reality-et00526620-1797247990.jpg',filmPage:'https://in.bookmyshow.com/movies/hyderabad/reality/ET00526620'},
  {id:'rendu-2026',title:'Rendu Aakashalu',language:'Telugu',genre:'Romance · Fantasy',date:'25 Dec 2026',score:2.75,critic:'123telugu',review:'The performances and romantic fantasy premise offer some affecting scenes, but uneven pacing and the ending hold it back.',source:'https://www.123telugu.com/telugu/news/vishnu-vishals-rendu-aakashalu-movie-review-in-telugu.html?amp=1',poster:'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/rendu-aakashalu-et00526713-1797920811.jpg',filmPage:'https://in.bookmyshow.com/movies/hyderabad/rendu-aakashalu/ET00526713'},
  {id:'king-2026',title:'King',language:'Hindi',genre:'Action · Thriller',date:'24 Dec 2026',score:3,critic:'The Times of India',review:'The stars and energetic action make for a strong start, but a prolonged second half weakens the overall momentum.',source:'https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/king/movie-review/137007761.cms',poster:'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/king-et00526716-1797933445.jpg',filmPage:'https://in.bookmyshow.com/movies/hyderabad/king/ET00526716'},
  {id:'moonwalk-2026',title:'Moonwalk',language:'Tamil',genre:'Comedy · Musical',date:'24 Dec 2026',score:2,critic:'The Times of India',review:'Prabhu Deva’s dance sequences provide lively highlights, while the comedy and dialogue are less consistent.',source:'https://timesofindia.indiatimes.com/entertainment/tamil/movie-reviews/moonwalk/movie-review/137011816.cms',poster:'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/moonwalk-2026-et00482656-1768929181.jpg',filmPage:'https://in.bookmyshow.com/movies/hyderabad/moonwalk/ET00482656'}
];
export const filterMovies=(language='All',items=cinemaMovies)=>items.filter(f=>language==='All'||f.language===language);
export function mergeMovies(manual,feed){
 const valid=f=>f&&typeof f.id==='string'&&typeof f.title==='string'&&typeof f.language==='string'&&/^https:\/\//.test(f.poster||'')&&/^https:\/\//.test(f.filmPage||'')&&(f.score===null||(Number.isFinite(f.score)&&f.score>=0&&f.score<=5));
 const seen=new Set();return [...manual,...feed].filter(valid).filter(f=>{const key=f.title.toLowerCase().trim()+'|'+f.language;if(seen.has(key))return false;seen.add(key);return true});
}
export function personalReview(rating,text=''){
  if(!Number.isInteger(rating)||rating<1||rating>5)throw Error('Choose a rating from 1 to 5 stars.');
  return {rating,review:String(text).trim().slice(0,500)};
}
