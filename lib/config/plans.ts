export type PlanId = "free" | "silver" | "gold";
export interface Plan { id: PlanId; name: string; monthlyGbp: number; annualGbp: number; itineraryLimit: number; fairUseLimit?: number; features: string[]; }
export const PLANS: Record<PlanId, Plan> = {
  free: { id:"free", name:"Free", monthlyGbp:0, annualGbp:0, itineraryLimit:1, features:["1 itinerary a month","Basic hidden-gem planner","Save and share trips","Limited edits","Limited deals"] },
  silver: { id:"silver", name:"Silver", monthlyGbp:6, annualGbp:60, itineraryLimit:10, features:["10 itineraries a month","Full edit and regenerate days","Downloadable PDF itinerary","Hidden-gems café and stay picks","Curated hotel, tour and deal links","No ads"] },
  gold: { id:"gold", name:"Gold", monthlyGbp:15, annualGbp:150, itineraryLimit:500, fairUseLimit:500, features:["Unlimited itineraries (fair use)","Downloadable PDF itinerary","Downloadable offline maps and walking day pack","Installable mobile app with offline trips","Road-trip planning","Budget planner","Best/priority hotel, tour and booking links","Priority support","Early access to guides"] },
};
export const isPlanId=(v:unknown):v is PlanId=>v==="free"||v==="silver"||v==="gold";
export const mockMode=()=>process.env.NEXT_PUBLIC_MOCK_MODE==="true"||process.env.MOCK_MODE==="true"||!process.env.DATABASE_URL||process.env.DATABASE_URL.includes("dummy");
export const providerMode=(key?:string)=>!key||key==="dummy"||key.startsWith("dummy_")||mockMode() ? "mock" : "live";
