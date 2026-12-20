// EMBERLINE final proof: same physics the player flies, all 12 sorties,
// plus heading liveness and touch==keyboard input equivalence.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'game/index.html'),'utf8');
fs.writeFileSync('/tmp/emberline-final.js',html.split('<script>')[1].split('</script>')[0]);
const g=require('/tmp/emberline-final.js');
let landed=0,delivered=0,total=0,fail=0;
const check=(name,cond)=>{console.log((cond?'PASS':'FAIL')+' '+name);if(!cond)fail++;};
check('12 sorties',g.SORTIES.length===12);
check('3 valleys',new Set(g.SORTIES.map(s=>s.valley)).size===3);
check('12 refits',g.REFITS.length===12);
check('16 feats',g.FEATS.length===16);
check('18 letters',g.LETTERS.length===18);
check('9 winds',g.WINDS.length===9);
check('canvas 1280x480',/width="1280" height="480"/.test(html));
check('no network refs',!/https?:\/\//.test(html));
check('chase view + heading HUD + touch buttons in source',
  /drawGliderChase/.test(html)&&/HDG /.test(html)&&/TOUCH_BTNS/.test(html)&&/pointerdown/.test(html));
for(let i=0;i<12;i++){const f=g.simulate(i,7+i);
 landed+=f.landed;delivered+=f.delivered;total+=f.sortie.letters;
 console.log('sortie '+(i+1)+': '+f.delivered+'/'+f.sortie.letters+
  ' landed='+f.landed+' t='+Math.round(f.t)+'s score='+f.score+
  ' hdg='+g.headingOf(f)+' '+g.cardinal(g.headingOf(f)));}
check('all 42 letters delivered by autopilot',delivered===total&&total===42);
check('at least 10/12 autopilot landings',landed>=10);
/* heading is live: eastbound 090, swings through the turn to 270 */
const f=g.newFlight(g.SORTIES[0],g.baseStats(),7,'campaign');
check('starts heading 090 E',g.headingOf(f)===90&&g.cardinal(90)==='E');
f.x=2400; /* mid-valley: the west boundary would flip dir back east */
f.dir=-1;const seen=new Set();
for(let i=0;i<180;i++){g.stepFlight(f,{pitch:0,trim:0},1/60);seen.add(g.headingOf(f));}
check('heading swings through turn (>20 distinct values)',seen.size>20);
check('ends heading 270 W',g.headingOf(f)===270&&g.cardinal(270)==='W');
/* touch maps to the exact keyboard control shape */
const kb=g.ctlFromInput({ArrowUp:true,ArrowLeft:true,' ':true},{});
const tc=g.ctlFromInput({},{up:true,left:true,drop:true});
check('touch up/left/drop == keyboard up/left/space',
  JSON.stringify(kb)===JSON.stringify(tc)&&kb.pitch===1&&kb.trim===-1&&kb.drop===true);
const kb2=g.ctlFromInput({ArrowDown:true,ArrowRight:true},{});
const tc2=g.ctlFromInput({},{down:true,right:true});
check('touch down/right == keyboard down/right',
  JSON.stringify(kb2)===JSON.stringify(tc2)&&kb2.pitch===-1&&kb2.trim===1);
/* identical inputs => identical flight, whichever device sent them */
const a=g.newFlight(g.SORTIES[3],g.baseStats(),11,'campaign');
const b=g.newFlight(g.SORTIES[3],g.baseStats(),11,'campaign');
for(let i=0;i<600;i++){
 g.stepFlight(a,g.ctlFromInput({ArrowUp:i%3===0,ArrowRight:i%5===0},{}),1/60);
 g.stepFlight(b,g.ctlFromInput({},{up:i%3===0,right:i%5===0}),1/60);}
check('keyboard flight == touch flight after 10s',
  a.x===b.x&&a.y===b.y&&a.speed===b.speed&&g.headingOf(a)===g.headingOf(b));
console.log(fail?fail+' FAIL':'ALL PASS — landed '+landed+'/12, letters '+delivered+'/'+total);
process.exit(fail?1:0);
