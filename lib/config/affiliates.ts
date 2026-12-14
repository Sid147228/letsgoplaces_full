import type {PlanId} from "./plans";
export interface AffiliateCard{kind:string;title:string;description:string;url:string;badge:string}
const url=(v:string|undefined)=>v&&v!=="dummy"?v:"#mock-affiliate-link";
export function affiliateCards(destination:string,plan:PlanId):AffiliateCard[]{
 const all:AffiliateCard[]=[
  {kind:"hotel",title:`Stay ideas in ${destination}`,description:"Mock hotel booking card. Real affiliate link and live prices added later.",url:url(process.env.NEXT_PUBLIC_AFFILIATE_HOTELS_URL),badge:plan==="gold"?"Gold priority pick":plan==="silver"?"Silver curated":"Basic"},
  {kind:"tour",title:`Tours and tickets in ${destination}`,description:"Mock tours card. Check availability, price and official details with the provider.",url:url(process.env.NEXT_PUBLIC_AFFILIATE_TOURS_URL),badge:plan==="gold"?"Gold priority pick":"Silver curated"},
  {kind:"deal",title:`Deals for ${destination}`,description:"Mock deal card. No live discount or availability is claimed.",url:url(process.env.NEXT_PUBLIC_AFFILIATE_DEALS_URL),badge:plan==="gold"?"Best deal":"Curated deal"},
  {kind:"transport",title:`Getting to ${destination}`,description:"Mock transport/booking card. No fare or journey time is claimed.",url:url(process.env.NEXT_PUBLIC_AFFILIATE_TRANSPORT_URL),badge:"Gold booking link"},
 ];
 return plan==="free"?all.slice(0,1):plan==="silver"?all.slice(0,3):all;
}
export const affiliateDisclosure="#Ad — affiliate links. LetsGoPlaces may earn commission if you book through these links, at no extra cost to you. Mock links in this internal build; prices and availability must be checked with the provider.";
