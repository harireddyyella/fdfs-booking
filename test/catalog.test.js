import test from 'node:test';
import assert from 'node:assert/strict';
import {cities,films,showDates,seats,reservedSeats,quote,createTestBooking} from '../public/catalog.js';
const now=new Date(2026,11,29,12),show={city:'Kurnool',film:'orbit',date:showDates(now)[0].key,time:'10:30 AM'};
test('both states supported and sample titles unique',()=>{assert.equal(cities.length,2);assert.ok(cities.flatMap(x=>x.names).length>=30);assert.equal(new Set(films.map(f=>f.id)).size,films.length)});
test('seat map, total and zero platform fee',()=>{assert.equal(seats().length,80);assert.deepEqual(quote(['A1','C1','H1']),{ticketTotal:550,platformFee:0})});
test('reject invalid seat selections',()=>{for(const ids of [[],['A1','A1'],['Z1'],['A1','A2','A3','A4','A5','A6','A7']])assert.throws(()=>quote(ids))});
test('reservation validates show and disallows already reserved seats',()=>{const blocked=reservedSeats(show),id=seats().find(s=>!blocked.has(s.id)).id,b=createTestBooking(show,[id],[],now);assert.equal(b.test,true);assert.match(b.id,/^TEST-/);assert.throws(()=>createTestBooking(show,[id],[b],now),/reserved/);assert.throws(()=>createTestBooking({...show,city:'Unknown'},[id],[],now),/valid/);assert.throws(()=>createTestBooking(show,[...blocked].slice(0,1),[],now),/reserved/)});
