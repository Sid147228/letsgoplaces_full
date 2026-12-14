import { providerMode } from "@/lib/config/plans";
import type { GeneratedItinerary, ItineraryDay, PlannerInput } from "./types";
const themes=["Hidden corners and a slow start","Local food and neighbourhood life","Views, walks and quieter landmarks","Markets, makers and green spaces","A gentle finale and favourite spots"];
function day(input:PlannerInput,n:number,seed=0):ItineraryDay{
 const dest=input.destination; const vibe=input.vibes?.[ (n+seed)%Math.max(1,input.vibes.length)]||"hidden gems";
 const pace=(input.pace||"Balanced").toLowerCase();
 return {day:n,title:`${themes[(n-1+seed)%themes.length]} in ${dest}`,summary:`A ${pace} day shaped around ${vibe.toLowerCase()}, with time to wander rather than rush.`,stops:[
  {time:"09:30",title:`Independent café breakfast in ${dest}`,description:"Start locally, then check the day's weather and official opening information before setting off.",durationMinutes:60,estimatedCostGbp:12,costNote:"Estimate only; check current prices.",placeQuery:`independent cafe ${dest}`},
  {time:"11:00",title:`Quieter landmark or neighbourhood walk`,description:`Explore a lesser-known side of ${dest} connected with ${vibe.toLowerCase()}. Keep the route flexible and verify access on the official source.`,durationMinutes:120,estimatedCostGbp:null,costNote:"Cost varies; no live price claimed.",placeQuery:`hidden gems ${dest}`},
  {time:"13:30",title:"Local lunch and rest stop",description:"Choose a well-reviewed independent place nearby and build in a proper break, especially for families.",durationMinutes:75,estimatedCostGbp:18,costNote:"Estimate only.",placeQuery:`local lunch ${dest}`},
  {time:"15:30",title:"Viewpoint, garden or small museum",description:"A calmer afternoon option with a wet-weather alternative nearby. Confirm opening times before travel.",durationMinutes:105,estimatedCostGbp:10,costNote:"Estimate only; concessions may apply.",placeQuery:`viewpoint garden museum ${dest}`},
  {time:"18:30",title:"Early evening food and golden-hour stroll",description:"Finish with dinner and a short, well-lit walk back towards your stay or station.",durationMinutes:120,estimatedCostGbp:28,costNote:"Estimate only.",placeQuery:`dinner ${dest}`},
 ],practicalTips:["Check official opening times, tickets and transport before you go.","Estimates are planning guides, not live quotes.","Keep one flexible slot for weather, queues or a place you discover."]};
}
export const aiProvider={
 mode:()=>providerMode(process.env.AI_API_KEY),
 async generate(input:PlannerInput):Promise<GeneratedItinerary>{
  if(this.mode()!=="mock") throw new Error("Live AI provider is not configured in this build; set AI_PROVIDER and implement its server adapter before removing dummy mode.");
  const days=Array.from({length:input.days},(_,i)=>day(input,i+1));
  const perDay=input.budget?.toLowerCase().includes("premium")?145:input.budget?.toLowerCase().includes("budget")?65:95;
  return {title:`${input.days} ${input.days===1?"day":"days"} in ${input.destination}`,destination:input.destination,days,budgetEstimate:{transport:Math.round(perDay*.18*input.days),food:Math.round(perDay*.38*input.days),activities:Math.round(perDay*.2*input.days),accommodation:Math.round(perDay*.24*input.days),total:perDay*input.days,note:"Mock planning estimate in GBP. Not a live quote; verify travel, tickets and accommodation."},map:{provider:"mock-maps",centreQuery:input.destination,routeQueries:days.flatMap(d=>d.stops.map(s=>s.placeQuery)),note:"Mock map data. Link Mapbox or Google Maps later for verified coordinates and routing."},disclaimer:"Internal mock itinerary. Suggestions and estimates must be checked against official sources; opening times, prices and availability are not verified.",provider:"mock-ai",generatedAt:new Date().toISOString()};
 },
 async regenerateDay(input:PlannerInput,dayNumber:number){ if(this.mode()!=="mock") throw new Error("Live AI provider not configured."); return day(input,dayNumber,Math.floor(Math.random()*3)+1); }
};
