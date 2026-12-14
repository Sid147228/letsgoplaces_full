import {NextResponse} from "next/server";import {getActor} from "@/lib/server/http";import {listTrips,usageFor} from "@/lib/server/repository";
export async function GET(){const actor=await getActor();if(!actor)return NextResponse.json({error:"Sign in required"},{status:401});return NextResponse.json({trips:await listTrips(actor.id),usage:await usageFor(actor.id)});}
