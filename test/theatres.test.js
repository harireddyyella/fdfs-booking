import test from 'node:test';
import assert from 'node:assert/strict';
import {seed} from '../public/theatres-seed.js';
import {searchTheatres,theatreCities,mergeTheatres,mapsURL} from '../public/theatres.js';
import {parseOSM} from '../scripts/import-theatres.mjs';
test('reference directory covers two states, searches city and neighbourhood',()=>{
  const all=mergeTheatres([],seed);assert.ok(all.length>=30);assert.ok(searchTheatres(all,{state:'Telangana',query:'Kukatpally'}).length>=3);assert.ok(theatreCities(all,'Andhra Pradesh').includes('Nandyal'));assert.ok(searchTheatres(all,{city:'Nandyal'}).length>=7);
});
test('directory dedupes same name and city and escapes map queries',()=>{
  assert.equal(mergeTheatres([seed[0]],[seed[0]]).length,1);
  assert.match(mapsURL(seed[0]),/^https:\/\/www.google.com\/maps\/search/);
});
test('OSM transformer supports nodes and centers and tags approximate locality',()=>{
 const records=parseOSM([{type:'node',id:1,lat:17.1,lon:78.1,tags:{place:'town',name:'Test Town'}},{type:'way',id:2,center:{lat:17.11,lon:78.11},tags:{amenity:'cinema',name:'Test Cinema'}},{type:'node',id:3,lat:17.2,lon:78.2,tags:{amenity:'cinema',name:'Example Cinema','addr:city':'Example City'}}],'Telangana');
 assert.equal(records.length,2);assert.equal(records[0].city,'Test Town');assert.equal(records[0].locationEstimated,true);assert.equal(records[1].locationEstimated,false);assert.match(mapsURL(records[0]),/^https:\/\/www.openstreetmap.org/);
});
