export const cities=[
  {state:'Andhra Pradesh',names:['Kurnool','Nandyal','Anantapur','Vijayawada','Visakhapatnam','Guntur','Tirupati','Nellore','Kadapa','Rajahmundry','Kakinada','Ongole','Eluru','Chittoor','Srikakulam','Vizianagaram']},
  {state:'Telangana',names:['Hyderabad','Secunderabad','Warangal','Karimnagar','Khammam','Nizamabad','Mahabubnagar','Nalgonda','Siddipet','Adilabad','Suryapet','Miryalaguda','Mancherial','Jagtial','Sangareddy']}
];
export const films=[
  {id:'orbit',title:'Beyond the Sky',language:'Telugu',genre:'Sci-fi · Adventure',duration:'2h 18m',rating:'U/A',art:'orbit',tag:'The unknown awaits'},
  {id:'rain',title:'City of Rain',language:'Telugu',genre:'Drama · Romance',duration:'2h 06m',rating:'U/A',art:'rain',tag:'Every street has a story'},
  {id:'dawn',title:'Red Dawn',language:'Telugu',genre:'Action · Thriller',duration:'2h 32m',rating:'U/A',art:'dawn',tag:'One last stand'},
  {id:'weekend',title:'Weekend Express',language:'Hindi',genre:'Comedy · Adventure',duration:'1h 54m',rating:'U',art:'weekend',tag:'The ride of a lifetime'}
];
export const times=['10:30 AM','01:45 PM','05:15 PM','08:30 PM'];
export function showDates(now=new Date()){
  return Array.from({length:5},(_,i)=>{
    const d=new Date(now);d.setDate(d.getDate()+i);
    return {key:[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),day:i===0?'TODAY':d.toLocaleDateString('en-IN',{weekday:'short'}).toUpperCase(),date:d.getDate(),month:d.toLocaleDateString('en-IN',{month:'short'}).toUpperCase()};
  });
}
export function seats(){
  return Array.from({length:8},(_,r)=>Array.from({length:10},(_,i)=>({id:String.fromCharCode(65+r)+(i+1),row:String.fromCharCode(65+r),price:r<2?120:r<6?180:250}))).flat();
}
export function validateShow(show,now=new Date()){
  return Boolean(show&&cities.some(s=>s.names.includes(show.city))&&films.some(f=>f.id===show.film)&&showDates(now).some(d=>d.key===show.date)&&times.includes(show.time));
}
export function showKey(show){return [show.city,show.film,show.date,show.time].join('|');}
export function reservedSeats(show,bookings=[]){
  const base=seats().filter((s,i)=>(i*7+showKey(show).length)%17<3).map(s=>s.id);
  return new Set([...base,...bookings.filter(b=>b.key===showKey(show)).flatMap(b=>b.seats)]);
}
export function quote(ids){
  if(!Array.isArray(ids)||ids.length<1||ids.length>6||new Set(ids).size!==ids.length)throw Error('Choose between 1 and 6 distinct seats.');
  const lookup=new Map(seats().map(s=>[s.id,s.price]));
  if(ids.some(id=>!lookup.has(id)))throw Error('Unknown seat.');
  return {ticketTotal:ids.reduce((n,id)=>n+lookup.get(id),0),platformFee:0};
}
export function createTestBooking(show,ids,bookings=[],now=new Date()){
  if(!validateShow(show,now))throw Error('Select a valid test screening.');
  const price=quote(ids),reserved=reservedSeats(show,bookings);
  if(ids.some(id=>reserved.has(id)))throw Error('One or more seats are already reserved in this browser.');
  return {id:'TEST-'+globalThis.crypto.randomUUID().slice(0,8).toUpperCase(),key:showKey(show),show:{...show},seats:[...ids],...price,createdAt:now.toISOString(),test:true};
}
