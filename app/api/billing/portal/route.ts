import {NextResponse} from "next/server";import {getActor} from "@/lib/server/http";import {billingProvider} from "@/lib/providers/services";
export async function POST(){const actor=await getActor();if(!actor)return NextResponse.json({error:"Sign in required"},{status:401});return NextResponse.json(await billingProvider.portal());}
