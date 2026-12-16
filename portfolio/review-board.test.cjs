const assert=require("node:assert/strict");const R=require("./review-board.js");
const item={title:"Lesson",owner:"Reviewer",stage:"Review",checks:[true,false,true],notes:"Review captions."};
const cases=[
["valid import",()=>assert.deepEqual(R.validate({version:1,items:[item]}),[item])],
["invalid schema version",()=>assert.throws(()=>R.validate({version:2,items:[item]}))],
["approval gate",()=>assert.throws(()=>R.validate({version:1,items:[{...item,stage:"Approved"}]}))],
["all checks pass",()=>assert.equal(R.validate({version:1,items:[{...item,stage:"Approved",checks:[true,true,true]}]})[0].stage,"Approved")],
["reject invalid checks",()=>assert.throws(()=>R.validate({version:1,items:[{...item,checks:[1,1,1]}]}))],
["reject blank title",()=>assert.throws(()=>R.validate({version:1,items:[{...item,title:"  "}]}))],
["import limit",()=>assert.throws(()=>R.validate({version:1,items:Array(101).fill(item)}))],
["metrics",()=>assert.deepEqual(R.summarise([item,{...item,stage:"Approved",checks:[true,true,true]}]),{total:2,approved:1,review:1,open:1})],
["CSV formula escape",()=>assert.ok(R.csv([{...item,title:"=1+1"}]).includes("\"'=1+1\""))],
["CSV quote escape",()=>assert.ok(R.csv([{...item,title:'A "quote"'}]).includes('"A ""quote"""'))]
];for(const [name,test] of cases){test();console.log("PASS",name)}console.log(cases.length+" tests passed.");
