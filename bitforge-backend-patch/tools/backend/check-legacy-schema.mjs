import {spawnSync} from "node:child_process";
// No changes are made. The datasource reads the URL from the environment.
if(!process.env.DATABASE_URL){console.error("Set DATABASE_URL for the database you intend to migrate.");process.exit(1);}
const result=spawnSync(process.execPath,["node_modules/prisma/build/index.js","migrate","diff","--from-schema-datasource","prisma/legacy-studio-14.0.prisma","--to-schema-datamodel","prisma/legacy-studio-14.0.prisma","--exit-code"],{stdio:"inherit"});
if(result.status===0) console.log("Legacy schema matches Prisma's old model. Verify migration history and backups before marking the baseline applied.");
else console.error("Do not baseline: schema verification failed or differs.");
process.exitCode=result.status??1;
