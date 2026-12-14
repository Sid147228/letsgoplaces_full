import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { mockMode } from "@/lib/config/plans";
export interface Actor{id:string;email?:string|null;mock:boolean}
export async function getActor():Promise<Actor|null>{
 try{const s=await getServerSession(authOptions);if(s?.user?.id)return{id:s.user.id,email:s.user.email,mock:false};}catch{}
 if(mockMode()){const v=cookies().get("lgp_mock_user")?.value;if(v)return{id:v,email:"demo@letsgoplaces.local",mock:true};}
 return null;
}
const buckets=new Map<string,{count:number;reset:number}>();
export function rateLimit(key:string,limit=20,windowMs=60000){const now=Date.now();const b=buckets.get(key);if(!b||b.reset<now){buckets.set(key,{count:1,reset:now+windowMs});return true;}b.count++;return b.count<=limit;}
export function cleanText(v:unknown,max:number){return typeof v==="string"?v.trim().slice(0,max):"";}
export function parsePlanner(body:any){
 const destination=cleanText(body?.destination,120); const days=Math.min(14,Math.max(1,Number(body?.days)||1));
 if(destination.length<2)return null;
 return{destination,days,startDate:cleanText(body?.startDate,20)||undefined,endDate:cleanText(body?.endDate,20)||undefined,groupType:cleanText(body?.groupType||body?.group,40)||undefined,vibes:Array.isArray(body?.vibes)?body.vibes.map((x:any)=>cleanText(x,40)).filter(Boolean).slice(0,8):cleanText(body?.vibes||body?.types,200).split(",").map((x:string)=>x.trim()).filter(Boolean).slice(0,8),pace:cleanText(body?.pace,40)||undefined,budget:cleanText(body?.budget,40)||undefined,notes:cleanText(body?.notes||body?.description,1000)||undefined,transport:cleanText(body?.transport,40)||undefined};
}
