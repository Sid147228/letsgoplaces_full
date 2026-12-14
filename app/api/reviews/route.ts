import {NextResponse} from "next/server";import {reviewsProvider} from "@/lib/providers/services";export async function GET(){return NextResponse.json(await reviewsProvider.list());}
