/* Turns TikTok Studio analytics exports into the chart data for the Statistics section.

   1. In TikTok Studio (web) → Analytics → Followers / Viewers, pick the longest range and Download data.
   2. Put the downloaded .zip files (or the CSVs inside them) in the stats/ folder.
   3. Run:  node scripts/tiktok-export.mjs
   It merges the days into stats/history.js, which the page loads after config.js. Days added by
   the daily TikTok sync (scripts/tiktok.mjs) are kept. No packages needed.

   TikTok's CSV dates have no year ("November 20"), so years are worked out backwards from the
   export date (the zip's file date). Pass --end 2026-11-21 to set that date by hand. */
import {readFileSync,readdirSync,statSync} from "node:fs";
import {inflateRawSync} from "node:zlib";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {writeHistory} from "./history-file.mjs";

const root=join(dirname(fileURLToPath(import.meta.url)),"..");
const dir=join(root,"stats");
const MONTHS=["january","february","march","april","may","june","july","august","september","october","november","december"];

/* Minimal zip reader (stored or deflated entries), enough for TikTok exports. */
function unzip(buf){
 const out={};let eocd=buf.length-22;
 while(eocd>=0&&buf.readUInt32LE(eocd)!==0x06054b50)eocd--;
 if(eocd<0)throw new Error("not a zip file");
 let p=buf.readUInt32LE(eocd+16);const n=buf.readUInt16LE(eocd+10);
 for(let i=0;i<n;i++){
  const method=buf.readUInt16LE(p+10),size=buf.readUInt32LE(p+20),nl=buf.readUInt16LE(p+28),el=buf.readUInt16LE(p+30),cl=buf.readUInt16LE(p+32),off=buf.readUInt32LE(p+42);
  const name=buf.toString("utf8",p+46,p+46+nl);
  const ln=buf.readUInt16LE(off+26),le=buf.readUInt16LE(off+28),data=buf.subarray(off+30+ln+le,off+30+ln+le+size);
  out[name.split("/").pop()]=method===0?data:inflateRawSync(data);
  p+=46+nl+el+cl;
 }
 return out;
}
const csv=t=>t.replace(/^﻿/,"").split(/\r?\n/).filter(Boolean).map(l=>[...l.matchAll(/"([^"]*)"|([^,]+)/g)].map(m=>m[1]??m[2]));

/* Collect CSV text by file name from every zip and loose CSV in stats/. */
const files={};let exportDate=null;
for(const f of readdirSync(dir)){
 const fp=join(dir,f),low=f.toLowerCase();
 if(low.endsWith(".zip")){for(const [k,v] of Object.entries(unzip(readFileSync(fp))))files[k]=v.toString("utf8")}
 else if(low.endsWith(".csv"))files[f]=readFileSync(fp,"utf8");
 else continue;
 const m=statSync(fp).mtime;if(!exportDate||m>exportDate)exportDate=m;
}
const endArg=process.argv.indexOf("--end");
if(endArg>0)exportDate=new Date(process.argv[endArg+1]);
if(!exportDate||isNaN(exportDate))throw new Error("No exports found in stats/ (or a bad --end date).");

/* "Month Day" rows, oldest first → ISO dates, stepping the year back whenever the month wraps. */
function dated(rows){
 let year=exportDate.getFullYear(),next=null;const out=[];
 for(let i=rows.length-1;i>=0;i--){
  const [mName,day]=rows[i][0].trim().split(/\s+/),mo=MONTHS.indexOf((mName||"").toLowerCase());
  if(mo<0||!+day)continue;
  if(next===null){if(mo>exportDate.getMonth())year--}else if(mo>next)year--;
  next=mo;
  out.push({date:`${year}-${String(mo+1).padStart(2,"0")}-${String(+day).padStart(2,"0")}`,row:rows[i]});
 }
 return out.reverse();
}
const byDate=new Map();
/* Reads one column, found by its header, from whichever export file has it. */
const put=(name,header,key)=>{
 const f=Object.keys(files).find(k=>k.toLowerCase()===name.toLowerCase());if(!f)return 0;
 const rows=csv(files[f]),col=rows[0].findIndex(h=>header.test(h.trim()));if(col<1)return 0;let n=0;
 for(const {date,row} of dated(rows.slice(1))){
  const v=Number(row[col]);if(!Number.isFinite(v))continue;
  (byDate.get(date)||byDate.set(date,{date}).get(date))[key]=v;n++;
 }
 return n;
};
const nf=put("FollowerHistory.csv",/^followers$/i,"followers"),nv=put("Viewers.csv",/^total viewers$/i,"viewers"),
 nw=put("Overview.csv",/^video views$/i,"views");
if(!nf&&!nv&&!nw)throw new Error("Found no FollowerHistory.csv, Viewers.csv or Overview.csv in the exports.");

const exported=[...byDate.values()].sort((a,b)=>a.date<b.date?-1:1);
/* Merge: days the daily API sync added are kept; where both have a day, the export's numbers win. */
const history=writeHistory(exported,{source:"scripts/tiktok-export.mjs and the daily TikTok sync"});
const lastF=[...history].reverse().find(h=>h.followers!=null);
console.log(`Wrote stats/history.js: ${exported.length} exported days (${exported[0].date} to ${exported.at(-1).date}), ${history.length} days in total, ${nf} follower rows, ${nv} viewer rows, ${nw} video-view rows.`);
if(!nw)console.log("No Overview.csv found, so the chart shows daily viewers. Export Analytics → Overview to chart video views instead.");
if(lastF)console.log(`Latest followers: ${lastF.followers.toLocaleString("en-US")} on ${lastF.date}.`);
