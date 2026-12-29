import test from 'node:test';
import assert from 'node:assert/strict';
import {cinemaMovies,filterMovies,personalReview} from '../public/movies.js';
test('movie gallery contains sourced scores and movie posters',()=>{assert.equal(cinemaMovies.length,4);assert.equal(new Set(cinemaMovies.map(f=>f.id)).size,4);for(const f of cinemaMovies){assert.ok(f.score>=0&&f.score<=5);assert.match(f.poster,/^https:\/\//);assert.match(f.source,/^https:\/\//);assert.ok(f.critic&&f.review)}});
test('language filter and personal rating constraints',()=>{assert.equal(filterMovies('Telugu').length,2);assert.equal(filterMovies('Hindi').length,1);assert.equal(filterMovies('All').length,4);assert.deepEqual(personalReview(5,' Great film! '),{rating:5,review:'Great film!'});assert.throws(()=>personalReview(0,'bad'));assert.throws(()=>personalReview(5.5));assert.equal(personalReview(3,'a'.repeat(600)).review.length,500)});
