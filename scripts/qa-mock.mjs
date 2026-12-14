const base=process.env.BASE_URL||"http://127.0.0.1:3100";
let cookie="";
async function call(path,opts={}){const r=await fetch(base+path,{signal:AbortSignal.timeout(10000),...opts,headers:{"Content-Type":"application/json",cookie,...opts.headers}});const set=r.headers.get("set-cookie");if(set)cookie=set.split(";")[0];const text=await r.text();let data;try{data=JSON.parse(text)}catch{data=text}return{r,data,text};}
function assert(c,m){if(!c)throw new Error(m);console.log("PASS",m);}
let x=await call("/api/itineraries/generate",{method:"POST",body:JSON.stringify({destination:"Lewes",days:2})});assert(x.r.status===401,"unauthenticated generation blocked");
x=await call("/api/mock/session",{method:"POST",body:JSON.stringify({user:"qa-user"})});assert(x.r.ok&&x.data.mock,"mock session");
let trip;
for(let i=1;i<=1;i++){x=await call("/api/itineraries/generate",{method:"POST",body:JSON.stringify({destination:"Lewes",days:2,vibes:["Cafés","Nature"],pace:"Slow",budget:"Mid-range"})});assert(x.r.status===201&&x.data.trip.itinerary.days.length===2,`free generation ${i}`);trip=x.data.trip;}
x=await call("/api/itineraries/generate",{method:"POST",body:JSON.stringify({destination:"Lewes",days:1})});assert(x.r.status===402,"2nd free generation quota blocked (Free = 1/month)");
x=await call("/api/billing/checkout",{method:"POST",body:JSON.stringify({plan:"silver",interval:"month"})});assert(x.r.ok&&x.data.amountGbp===6&&x.data.mock,"dummy Silver checkout £6");
x=await call("/api/usage");assert(x.data.usage.plan==="silver"&&x.data.usage.limit===10,"Silver limit 10/month");x=await call("/api/itineraries/generate",{method:"POST",body:JSON.stringify({destination:"Grassington",days:3})});assert(x.r.status===201,"Silver quota allows generation");trip=x.data.trip;
x=await call(`/api/itineraries/${trip.id}/regenerate-day`,{method:"POST",body:JSON.stringify({day:2})});assert(x.r.ok&&x.data.trip.itinerary.days[1].day===2,"regenerate single day");
x=await call(`/api/itineraries/${trip.id}`,{method:"PUT",body:JSON.stringify({share:true})});assert(x.r.ok&&x.data.trip.publicId,"share opt-in");const publicId=x.data.trip.publicId;
const savedCookie=cookie;cookie="";x=await call(`/api/trips/public/${publicId}`);assert(x.r.ok&&x.data.itinerary,"public share readable");cookie=savedCookie;
x=await call(`/api/itineraries/${trip.id}/export?format=json`);assert(x.r.ok&&x.text.includes("Grassington"),"JSON export reflects trip");
x=await call(`/api/itineraries/${trip.id}/export?format=pdf`);assert(x.r.ok&&x.text.startsWith("%PDF"),"PDF export");
cookie="";await call("/api/mock/session",{method:"POST",body:JSON.stringify({user:"other-user"})});x=await call(`/api/itineraries/${trip.id}`);assert(x.r.status===403,"owner isolation");cookie=savedCookie;
x=await call("/api/early-access",{method:"POST",body:JSON.stringify({email:"qa@example.co.uk",consent:true,source:"qa"})});assert(x.r.ok&&x.data.mock,"waitlist stored + mock email");
x=await call("/api/webhooks/stripe",{method:"POST",body:JSON.stringify({id:"evt_qa_1",type:"checkout.session.completed",data:{object:{metadata:{userId:"qa-user",plan:"gold"}}}})});assert(x.r.ok&&!x.data.duplicate,"webhook processed");
x=await call("/api/webhooks/stripe",{method:"POST",body:JSON.stringify({id:"evt_qa_1",type:"checkout.session.completed",data:{object:{metadata:{userId:"qa-user",plan:"gold"}}}})});assert(x.r.ok&&x.data.duplicate,"duplicate webhook idempotent");
x=await call("/api/reviews");assert(x.data.mock&&/not customer/.test(x.data.label),"sample reviews labelled");
x=await call("/api/maps/route",{method:"POST",body:JSON.stringify({queries:["Lewes Castle","River Ouse"]})});assert(x.data.provider==="mock-maps"&&x.data.estimatedTravelMinutes===null,"mock maps claims no journey time");
x=await call("/api/admin/summary");assert(x.r.ok&&x.data.trips>=2,"admin aggregates");
for(const path of ["/","/plan","/dashboard","/privacy","/terms","/deals"]){x=await call(path);assert(x.r.ok&&x.text.length>500,`page ${path}`);}
console.log("ALL MOCK QA PASSED");
