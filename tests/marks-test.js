/* The words marked in the Chinese verses of the concordance (src/zhwords.js).   node tests/marks-test.js */
const {list,W,Q}=require('../tools/zh_marks.js');let n=0,bad=0;const yes=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const says=(k,s)=>Q.spots(s,k).map(p=>s.substr(p[0],p[1])).join('|');
/* every tile has its words, every mark lies inside the verse and none covers another, and few verses stay without one */
let all=0,with1=0;yes(Object.keys(Q.Z).sort().join()===W.ids.slice().sort().join(),'the same 92 tiles');
for(const k of W.ids){const l=list(k);let m=0;for(const x of l){let at=0;const s=Q.spots(x[1],k);if(s.length)m++;for(const p of s){if(p[0]<at||p[1]<1||p[0]+p[1]>x[1].length||/[，。；：、？！“”‘’（）\s]/.test(x[1].substr(p[0],p[1])))yes(false,k+' '+x[0]+' '+p);at=p[0]+p[1]}}all+=l.length;with1+=m;yes(m/l.length>.8,k+' '+m+' of '+l.length)}
yes(with1/all>.94,'in all '+with1+' of '+all);
/* the same sign in another word is not the word of the tile */
for(const [k,s,w] of [
 ['covenant','约翰和约瑟在约但河外，大约三千人','' ],['covenant','我与你立约，约书亚也在那里','立约'],['covenant','我的约必立定','约'],['covenant','耶和华的约柜',''],
 ['heaven','今天，天使从天上降下','天上'],['heaven','第三天',''],['heaven','起初神创造天地','天'],['way','你们知道道路','道路'],['way','难道耶路撒冷的人不知道',''],['way','路得和路加',''],
 ['gate','所罗门的门徒站在城门口','城门'],['valley','五谷新酒在平原','平原'],['valley','哈巴谷',''],['fig','无花果树','无花果'],['fruit','无花果树结果子','果子'],['fruit','如果',''],['altar','祭司用香柏木',''],['altar','祭司献燔祭','燔祭'],
 ['trumpet','名号和记号',''],['trumpet','吹角','角'],['washing','不洁净的人',''],['washing','洗净他，他就洁净了','洗净|洁净'],['word','他说话，神的话临到','话'],['word','你们知道',''],['name','五百名',''],['name','他的名','名'],
 ['healing','治理全地',''],['healing','医治他','医治'],['desert','约沙法和押沙龙在旷野','旷野'],['strength','巴力的先知',''],['strength','强盗',''],['book','以斯拉已经回来，巴录就念',''],['book','律法书上所写的','律法书|写'],
 ['family','撒母耳的母亲','母亲'],['family','玛代人',''],['heart','你们要小心',''],['heart','中心的喜乐',''],['life','命令',''],['sun','三日之后',''],['moon','正月初一',''],['light','按照他的话',''],['light','使我眼目光明','光明'],
 ['rain','露出来',''],['wind','名声风声',''],['harvest','山谷里',''],['olive','脂油',''],['news','假见证',''],['house','我们的国家',''],['field','地方',''],['honey','奶母',''],['ship','约柜','']])yes(says(k,s)===w,k+' '+s+' = '+says(k,s)+' not '+w);
/* the Malay verses of Alkitab Versi Borneo */
const fs=require('fs'),root=require('path').join(__dirname,'..'),A=eval('('+fs.readFileSync(root+'/src/avb.js','utf8').match(/AVB\s*=\s*(\{[\s\S]*?\n\})/)[1]+')');let mv=0,mm=0;for(const k of W.ids)for(const x of list(k))if(A[x[0]]){mv++;const s=Q.spotsMs(A[x[0]],k);if(s.length)mm++;for(const p of s)if(!/^[a-z][a-z -]*[a-z]$/i.test(A[x[0]].substr(p[0],p[1])))yes(false,'ms '+k+' '+x[0])}yes(mv>200&&mm/mv>.92,'Malay '+mm+' of '+mv);
yes(Q.spotsMs('beribu-ribu keturunan','family').length===1&&Q.spotsMs('Diberkatilah Dia','blessing')[0][1]===12,'whole Malay words');
/* the ark of the covenant is no ship, and "be grave" is no tomb */
yes(!list('ship').some(x=>/^(2|5|11|14)-/.test(x[0])&&/\bark\b/.test(x[2])),'ship');yes(!list('tomb').some(x=>/^(54|56)-/.test(x[0])&&/\bgrave\b/.test(x[2])),'tomb');
console.log(bad?bad+' of '+n+' failed':'PASS all '+n+' checks: '+with1+' of '+all+' Chinese verses and '+mm+' of '+mv+' Malay ones carry a mark');process.exit(bad?1:0);
