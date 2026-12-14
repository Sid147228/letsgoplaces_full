import {spawnSync} from "node:child_process";
const mock=process.env.MOCK_MODE==="true"||process.env.NEXT_PUBLIC_MOCK_MODE==="true"||!process.env.DATABASE_URL||process.env.DATABASE_URL.includes("dummy");
if(!mock){const g=spawnSync("npx",["prisma","generate"],{stdio:"inherit",shell:true});if(g.status)process.exit(g.status||1);}else{console.log("Mock mode: skipping prisma generate (dummy database).");}
const b=spawnSync("npx",["next","build"],{stdio:"inherit",shell:true});process.exit(b.status||0);
