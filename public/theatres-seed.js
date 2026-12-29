// Factual venue names from cited public sources; operation/booking status unverified.
const ap='Andhra Pradesh',ts='Telangana';
const apRegister='https://apsftvtdc.in/pdf/TOTAL-CINEMA-THEATRES-UNDER-APSFTVTDC.pdf';
const tsReport='https://www.123telugu.com/mnews/rent-is-out-sharing-is-in-a-new-era-for-23-telangana-theatres-starts-april-3-hk.html';
const rows=[
 [ap,'Kurnool','Venkatesh Cine Complex','Park Road, Gandhi Nagar',''],[ap,'Kurnool','SVC Cinemas, City Square Mall','New Bus Stand Road',''],[ap,'Kurnool','Anand Cine Complex','',apRegister],
 [ap,'Kurnool','Ravi Kiran Mini Theatre','Gooty Road',apRegister],
 [ap,'Nandyal','Raghu Ram Theatre','',apRegister],[ap,'Nandyal','Sree Rama Theatre','',apRegister],[ap,'Nandyal','Abhiram Theatre','',apRegister],[ap,'Nandyal','Ramanatha Talkies','',apRegister],[ap,'Nandyal','Nidhi Cinema','',apRegister],[ap,'Nandyal','Mini Pratap Theatre','',apRegister],[ap,'Nandyal','Pratap Picture Palace','',apRegister],
 [ap,'Adoni','Dwaraka Cine Complex','',apRegister],[ap,'Allagadda','Sri Rama Mini Theatre','',apRegister],[ap,'Anantapur','Triveni Theatre Complex','Triveni Talkies Road, Old Town',''],[ap,'Vijayawada','Capital Cinemas','Trendset Mall, MG Road',''],[ap,'Vizianagaram','Siva Ranjani Theatre','',apRegister],
 [ts,'Hyderabad','Prasads Multiplex','NTR Gardens, Khairatabad',''],
 ...[['Hitech Theatre','Madhapur'],['Sridevi Theatre','Chilkalguda'],['Eeshwar Theatre','Attapur'],['Sri Ramulu Theatre','Moosapet'],['Gokul Theatre','Erragadda'],['Sri Sairam Theatre','Malkajgiri'],['Arjun Theatre','Kukatpally'],['Bramaramba Theatre','Kukatpally'],['Mallikarjuna Theatre','Kukatpally'],['Sairanga Theatre','Miyapur'],['Sri Ramana 70 mm','Amberpet'],['Sri Ramana 35 mm','Amberpet'],['Yadagiri Theatre','Santosh Nagar'],['Super Theatre','Balapur'],['Rajyalaxmi Theatre','Uppal'],['Srikrishna Theatre','Uppal'],['Mukund Theatre','Medchal'],['Vyjayanthi Theatre','Nacharam'],['Pratap Theatre','Langer House'],['Vimal Theatre','Balanagar'],['Sangeetha Theatre','RC Puram'],['Jyothi Theatre','RC Puram'],['Shiva Shakthi Theatre','Kapra']].map(([name,area])=>[ts,'Hyderabad',name,area,tsReport])
];
export const seed=rows.map(([state,city,name,address,source],i)=>({id:'seed-'+i,state,city,name,address,source,kind:'Reference listing',locationEstimated:false}));
