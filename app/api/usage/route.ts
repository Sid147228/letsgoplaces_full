import {NextResponse} from "next/server";import {getActor} from "@/lib/server/http";import {usageFor} from "@/lib/server/repository";import {PLANS} from "@/lib/config/plans";
export async function GET(){const actor=await getActor();if(!actor)return NextResponse.json({error:"Sign in required"},{status:401});return NextResponse.json({usage:await usageFor(actor.id),plans:Object.values(PLANS)});}
