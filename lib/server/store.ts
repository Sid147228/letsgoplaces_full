import { PLANS, type PlanId } from "@/lib/config/plans";
import type { GeneratedItinerary, PlannerInput } from "@/lib/providers/types";
export interface StoredTrip { id:string; ownerId:string; publicId:string|null; input:PlannerInput; itinerary:GeneratedItinerary; createdAt:string; updatedAt:string; }
interface State { trips:Map<string,StoredTrip>; plans:Map<string,PlanId>; usage:Map<string,number>; waitlist:Set<string>; webhooks:Set<string>; generations:number; failures:number; }
const g=globalThis as unknown as {__lgpState?:State};
export const store:State=g.__lgpState??(g.__lgpState={trips:new Map(),plans:new Map(),usage:new Map(),waitlist:new Set(),webhooks:new Set(),generations:0,failures:0});
const monthKey=(owner:string)=>`${owner}:${new Date().toISOString().slice(0,7)}`;
export const getPlan=(owner:string):PlanId=>store.plans.get(owner)||"free";
export const setPlan=(owner:string,plan:PlanId)=>store.plans.set(owner,plan);
export const usageFor=(owner:string)=>{const plan=getPlan(owner);const used=store.usage.get(monthKey(owner))||0;const limit=PLANS[plan].itineraryLimit;return{plan,used,limit,remaining:Math.max(0,limit-used),period:new Date().toISOString().slice(0,7)};};
export const consumeQuota=(owner:string)=>{const u=usageFor(owner);if(u.used>=u.limit)return{ok:false,...u};store.usage.set(monthKey(owner),u.used+1);store.generations++;return{ok:true,...usageFor(owner)};};
export const id=(p:string)=>`${p}_${Math.random().toString(36).slice(2,10)}${Date.now().toString(36)}`;
