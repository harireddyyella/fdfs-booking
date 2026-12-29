import test from 'node:test';
import assert from 'node:assert/strict';
import {upsertMovie} from '../scripts/publish-movie.mjs';
import {transformMovie} from '../scripts/refresh-movies.mjs';
import {mergeMovies,cinemaMovies} from '../public/movies.js';
const input={title:'Test title',language:'Telugu',genre:'Drama',date:'2026-12-29',poster:'https://example.com/test.jpg',filmPage:'https://example.com/movie',score:'4',critic:'Example critic',review:'An example',source:'https://example.com/review'};
test('publisher validates source, HTTPS and score and preserves id on update',()=>{const items=upsertMovie([],input);assert.equal(items[0].score,4);assert.equal(upsertMovie(items,{...input,score:'5'})[0].id,items[0].id);assert.throws(()=>upsertMovie([],{...input,score:'6'}));assert.throws(()=>upsertMovie([],{...input,source:''}));assert.throws(()=>upsertMovie([],{...input,poster:'javascript:alert(1)'}));assert.equal(upsertMovie([],{...input,score:'',review:'',critic:'',source:''})[0].score,null)});
test('feed translates audience score to five stars without inventing critic reviews',()=>{const m=transformMovie({id:1,title:'Test',original_language:'te',poster_path:'/test.jpg',vote_count:10,vote_average:8.5,genre_ids:[18],overview:'Story'});assert.equal(m.score,4.3);assert.equal(m.ratingType,'audience');assert.equal(transformMovie({id:1,title:'Test',original_language:'te',poster_path:'/test.jpg',vote_count:0}).score,null);assert.equal(transformMovie({id:1,title:'Test',original_language:'te',poster_path:'https://invalid'}),null)});
test('curated releases win duplicate matches',()=>{assert.equal(mergeMovies(cinemaMovies,[{...cinemaMovies[0],id:'tmdb-fake'}]).length,cinemaMovies.length)});
