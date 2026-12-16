const assert=require("node:assert/strict");const S=require("./service-scenario.js");
const cases=[
["language parity",()=>{assert.equal(S.content.en.steps.length,3);assert.equal(S.content.it.steps.length,3);for(let i=0;i<3;i++){const a=S.content.en.steps[i],b=S.content.it.steps[i];assert.equal(a.correct,b.correct);assert.equal(a.options.length,3);assert.equal(b.options.length,3);assert.equal(a.feedback.length,3);assert.equal(b.feedback.length,3);}}],
["initial score",()=>assert.equal(S.score(S.initial()),0)],
["cannot skip",()=>assert.equal(S.advance(S.initial()).index,0)],
["incorrect answer recorded",()=>{const r=S.choose(S.initial(),0);assert.equal(r.attempts[0],false);assert.equal(r.mastered[0],false);}],
["retry retains first attempt",()=>{const r=S.choose(S.choose(S.initial(),0),1);assert.equal(r.attempts[0],false);assert.equal(r.mastered[0],true);assert.equal(S.score(r),0);}],
["correct advances",()=>assert.equal(S.advance(S.choose(S.initial(),1)).index,1)],
["invalid option ignored",()=>{const r=S.initial();assert.strictEqual(S.choose(r,9),r);}],
["mastered answer locked",()=>{const r=S.choose(S.initial(),1);assert.strictEqual(S.choose(r,0),r);}],
["full completion",()=>{let r=S.initial();for(const n of [1,2,0])r=S.advance(S.choose(r,n));assert.equal(r.index,3);assert.equal(S.score(r),3);}],
["completed state unchanged",()=>{let r=S.initial();for(const n of [1,2,0])r=S.advance(S.choose(r,n));assert.strictEqual(S.choose(r,0),r);assert.strictEqual(S.advance(r),r);}]
];for(const [name,test] of cases){test();console.log("PASS",name)}console.log(cases.length+" tests passed.");
