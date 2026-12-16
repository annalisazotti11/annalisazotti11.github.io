/* Original prototype: learning production review board. No backend. */
(function(root){
"use strict";
const stages=["Draft","Review","Approved"];
const checks=["Content accuracy","Language and localisation","Visual and accessibility QA"];
function validItem(x){return x&&typeof x.title==="string"&&x.title.trim().length>0&&x.title.length<=160&&typeof x.owner==="string"&&x.owner.length<=80&&stages.includes(x.stage)&&Array.isArray(x.checks)&&x.checks.length===3&&x.checks.every(v=>typeof v==="boolean")&&typeof x.notes==="string"&&x.notes.length<=3000&&!(x.stage==="Approved"&&!x.checks.every(Boolean));}
function validate(data){if(!data||data.version!==1||!Array.isArray(data.items)||data.items.length>100||!data.items.every(validItem))throw new Error("Invalid project: expected version 1, up to 100 valid items; approved items must pass every check.");return data.items.map(x=>({title:x.title.trim(),owner:x.owner.trim(),stage:x.stage,checks:[...x.checks],notes:x.notes}));}
function summarise(items){return {total:items.length,approved:items.filter(x=>x.stage==="Approved"&&x.checks.every(Boolean)).length,review:items.filter(x=>x.stage==="Review").length,open:items.reduce((n,x)=>n+x.checks.filter(v=>!v).length,0)};}
function escapeCSV(value){let s=String(value??"");if(/^[\s\u0000-\u001f]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csv(items){return [["Title","Owner","Stage",...checks,"Notes"],...items.map(x=>[x.title,x.owner,x.stage,...x.checks.map(v=>v?"Pass":"Open"),x.notes])].map(r=>r.map(escapeCSV).join(",")).join("\r\n");}
const api={stages,checks,validate,summarise,csv};if(typeof module==="object"&&module.exports)module.exports=api;else root.ReviewBoard=api;
})(typeof globalThis!=="undefined"?globalThis:this);