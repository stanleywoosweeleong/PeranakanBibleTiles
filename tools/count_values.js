/* How many verses the list of each value, promise and great day holds, read from the app itself. Prints the NMANY line of src/app.js.
   Run after a change in src/match.js or src/promises.js.   NODE_PATH=<node_modules> node tools/count_values.js */
const {boot,wait}=require("../tests/review-test.js"),VT=require("../src/tiles.js");
(async()=>{const p=await boot("en"),o={};await wait(800);
 for(const k of VT.VALUES.concat("spirit",VT.PROMISES)){if(o[k])continue;p.w.location.hash="#tile-"+VT.heart(k);p.w.dispatchEvent(new p.w.Event("hashchange"));await wait(12);if(!p.q("#findTile img"))await wait(1500);
  if(p.q("#findTile img").dataset.id!==VT.heart(k))continue;o[k]=[...p.w.document.querySelectorAll("#find summary")].reduce((a,x)=>a+ +/(\d+)$/.exec(x.textContent)[1],0)}
 console.log(JSON.stringify(o));process.exit()})();
