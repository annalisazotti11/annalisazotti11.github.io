/* Caption QA — original portfolio prototype; browser-only, no dependencies. */
(function(root){
"use strict";
function analyseSrt(input, options={}) {
  const maxCps=Number(options.maxCps)||17,maxLine=Number(options.maxLine)||42;
  const parseTime=(s)=>{const m=s.trim().match(/^(\d{2,}):([0-5]\d):([0-5]\d)[,.](\d{3})$/);return m?+m[1]*3600 + +m[2]*60 + +m[3]+ +m[4]/1000:NaN;};
  const text=String(input??"").replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").trim();
  const blocks=text?text.split(/\n[ \t]*\n+/):[];
  const flags=[];let valid=0,maxEnd=0,lastStart=-1;
  for(let i=0;i<blocks.length;i++){
    const lines=blocks[i].split("\n"),timeIdx=lines.findIndex(l=>l.includes("-->")),n=i+1;
    const add=(code,message)=>flags.push({cue:n,code,message});
    if(timeIdx<0){add("MISSING_TIME","Missing timestamp");continue;}
    const pair=lines[timeIdx].split("-->");
    const start=parseTime(pair[0]),end=parseTime(pair[1]||"");
    if(pair.length!==2||!Number.isFinite(start)||!Number.isFinite(end)||end<=start){add("INVALID_TIME","Invalid or non-positive cue duration");continue;}
    valid++;
    if(timeIdx!==1||!/^\d+$/.test(lines[0].trim()))add("CUE_ID","Missing or non-standard numeric cue identifier");
    if(start<lastStart-0.001)add("ORDER","Cue starts before the preceding cue");
    if(start<maxEnd-0.001)add("OVERLAP","Overlaps an earlier cue");
    lastStart=start;maxEnd=Math.max(maxEnd,end);
    const content=lines.slice(timeIdx+1).map(l=>l.replace(/<[^>]*>/g,"").trim());
    const count=Array.from(content.join(" ").trim()).length, speed=count/(end-start);
    if(!count)add("EMPTY","Missing caption text");
    if(speed>maxCps)add("SPEED",speed.toFixed(1)+" characters/second exceeds "+maxCps);
    if(content.some(l=>Array.from(l).length>maxLine))add("LINE_LENGTH","Line exceeds "+maxLine+" characters");
    if(content.length>2)add("LINE_COUNT","More than two caption lines");
  }
  return {total:blocks.length,valid,flags,maxCps,maxLine};
}
const api={analyseSrt};
if(typeof module==="object"&&module.exports){module.exports=api;}else{root.CaptionQA=api;}
})(typeof globalThis!=="undefined"?globalThis:this);
