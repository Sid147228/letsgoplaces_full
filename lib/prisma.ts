// Lazy Prisma client: mock mode must build/run without a generated client or database.
// In live mode, run `prisma generate` during deployment before starting the app.
let client:any;
function getClient(){if(!client){const {PrismaClient}=require("@prisma/client");client=new PrismaClient({log:process.env.NODE_ENV==="development"?["error","warn"]:["error"]});}return client;}
export const prisma:any=new Proxy({},{get(_t,prop){const c=getClient();const v=c[prop];return typeof v==="function"?v.bind(c):v;}});
export default prisma;
