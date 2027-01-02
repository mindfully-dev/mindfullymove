{
const EX=[
{id:"reach",mood:["tense","scattered"],n:"Breathe and reach",m:2,where:["desk","standing"],d:"Lift your arms with each inhale and float them down as you exhale.",r:6,s:[["in",4,"Breathe in, raise your arms overhead"],["out",6,"Breathe out, float your arms down"],["hold",10,"Rest your hands. Notice your shoulders"]]},
{id:"shoulders",mood:["tense"],n:"Shoulder release",m:1,where:["desk"],d:"Roll and drop the tension that builds up while you sit or study.",r:3,s:[["free",8,"Roll your shoulders slowly backward"],["in",4,"Breathe in, lift shoulders to your ears"],["out",6,"Sigh out and let them drop"]]},
{id:"walk",mood:["scattered","low"],n:"Five senses walk",m:5,where:["outside","standing"],d:"A slow walk that brings you back to the present, one sense at a time.",r:1,s:[["free",60,"Walk slowly. Find five things you can see"],["free",60,"Notice four things you can feel"],["free",60,"Listen for three sounds"],["free",60,"Find two things you can smell"],["free",60,"Notice one thing you are grateful for"]]},
{id:"neck",mood:["tense"],n:"Soft neck stretch",m:1,where:["desk"],d:"Easy side tilts to loosen a stiff neck and slow your breathing.",r:2,s:[["out",8,"Tilt your right ear toward your shoulder"],["in",4,"Breathe in, return to centre"],["out",8,"Tilt your left ear toward your shoulder"],["in",4,"Breathe in, return to centre"]]},
{id:"twist",mood:["low","tense"],n:"Seated twist",m:2,where:["desk"],d:"A gentle twist in your chair to wake up your spine.",r:4,s:[["in",4,"Sit tall and breathe in"],["out",8,"Breathe out, turn gently to the right"],["in",4,"Breathe in, come back to centre"],["out",8,"Breathe out, turn gently to the left"]]},
{id:"shake",mood:["restless","low"],n:"Shake it out",m:1,where:["standing"],d:"Loosen up hands, arms and legs to release restless energy.",r:1,s:[["free",15,"Shake out your hands"],["free",15,"Let your arms join in"],["free",15,"Bounce softly through your knees"],["hold",15,"Stand still. Feel the buzz settle"]]},
{id:"box",mood:["restless","scattered"],n:"Box breathing steps",m:3,where:["standing","outside"],d:"Take one step on each count to pair a steady breath with gentle walking.",r:5,s:[["in",4,"Step and breathe in for four"],["hold",4,"Step and hold for four"],["out",4,"Step and breathe out for four"],["hold",4,"Step and rest for four"]]},
{id:"fold",mood:["tense","restless"],n:"Fold and rise",m:2,where:["standing"],d:"Hang forward like a rag doll, then roll up slowly one bone at a time.",r:4,s:[["out",8,"Breathe out, soften your knees and fold forward"],["free",6,"Hang loose. Let your head be heavy"],["in",8,"Breathe in, roll up slowly"]]},
{id:"hands",mood:["tense"],n:"Hand and wrist reset",m:1,where:["desk"],d:"Ease tired hands after typing or scrolling.",r:3,s:[["free",8,"Circle your wrists slowly"],["in",4,"Spread your fingers wide as you breathe in"],["out",6,"Make a soft fist as you breathe out"]]},
{id:"catcow",yoga:1,mood:["tense","low"],n:"Chair cat-cow",m:2,where:["desk"],d:"A seated yoga classic. Arch and round your back in time with your breath.",r:6,s:[["in",5,"Breathe in, lift your chest and arch"],["out",5,"Breathe out, round your spine"]]},
{id:"tree",yoga:1,mood:["scattered","restless"],n:"Tree pose",m:2,where:["standing"],d:"Balance on one leg and grow tall. A quick way to steady a busy mind.",r:2,s:[["free",6,"Rest one foot on your ankle or calf"],["in",5,"Breathe in, raise your arms overhead"],["hold",20,"Hold and breathe. Wobbling is part of it"],["out",6,"Breathe out, lower arms, switch legs"]]},
{id:"warrior",yoga:1,mood:["low"],n:"Warrior breath",m:2,where:["standing"],d:"Step wide, bend a knee and open your arms. Strong and steady, for low-energy days.",r:4,s:[["free",6,"Step wide and bend your front knee"],["in",5,"Breathe in, open your arms out wide"],["hold",10,"Hold. Look past your front hand"],["out",6,"Breathe out, hands to your heart"]]},
{id:"child",yoga:1,mood:["tense","restless"],n:"Child's pose rest",m:3,where:["floor"],d:"Kneel and fold forward to rest. Lets your whole back and mind soften.",r:4,s:[["in",5,"Kneel and sit back on your heels"],["out",8,"Breathe out, fold forward, arms ahead"],["hold",20,"Rest your forehead. Breathe into your back"],["in",6,"Breathe in, sit up slowly"]]},
{id:"wallpush",mood:["low","restless"],n:"Wall push-ups",m:1,where:["standing"],d:"A gentle strength boost against any wall. Wakes you up without breaking a sweat.",r:8,s:[["out",3,"Breathe out and lean into the wall"],["in",3,"Breathe in and push back to standing"]]}
];
const FEEL=[
["stressed","Stressed",["tense","scattered"],"stress pressure busy deadline exam exams work school"],
["anxious","Anxious",["restless","tense"],"anxious anxiety worried worry nervous panic panicky scared afraid uneasy on edge"],
["tense","Tense",["tense"],"tense tight stiff sore achy clenched"],
["overwhelmed","Overwhelmed",["tense","scattered"],"overwhelmed too much drowning swamped"],
["restless","Restless",["restless"],"restless fidgety antsy jittery wired hyper buzzing"],
["frustrated","Frustrated",["restless","tense"],"frustrated angry mad annoyed irritated upset"],
["tired","Tired",["low"],"tired sleepy exhausted drained burnt out burned out fatigued"],
["sad","Sad or low",["low","tense"],"sad low down blue unhappy lonely empty hopeless"],
["unmotivated","Unmotivated",["low"],"unmotivated stuck lazy bored meh blah"],
["scattered","Scattered",["scattered"],"scattered distracted unfocused foggy all over the place cant focus can't focus"],
["okay","Okay, just need a break",null,"okay ok fine good alright happy calm great"]];
const MOODF=FEEL.map(f=>["m:"+f[0],f[1]]);
const FILTERS=[["all","All"],["yoga","Yoga"],["desk","At my desk"],["standing","Standing"],["floor","On the floor"],["outside","Outside"],["1","1 min"],["2","2–3 min"],["5","5 min"]];
const MOODS=["Tense","Restless","Okay","Calm","Light"];
const RATE=["Not really","A little","Somewhat","Quite a bit","A lot"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const where={desk:"Desk",standing:"Standing",outside:"Outside",floor:"On the floor"};
let cur=EX[0],seq=[],idx=0,left=0,running=false,timer=null,before=null,after=null,rating=null,saved=false,filter="all";
const sun=$("sun");
function scaleFor(k){return k==="in"?1:k==="out"?.62:null}
function chips(el,list,sel){el.innerHTML=list.map((m,i)=>`<button type="button" class="chip" aria-pressed="${sel===i}" data-i="${i}">${m}</button>`).join("")}
function build(){
  seq=[];for(let r=0;r<cur.r;r++)cur.s.forEach(([k,d,c])=>seq.push({k,d,c}));
  idx=0;left=seq[0].d;running=false;clearInterval(timer);
  $("exname").textContent=cur.n;
  $("exmeta").textContent=(cur.m===1?"1 minute":cur.m+" minutes")+" · "+cur.where.map(w=>where[w]).join(", ").toLowerCase()+(cur.r>1?" · "+cur.r+" rounds":"");
  $("steps").innerHTML=cur.s.map(([k,d,c])=>`<li><b>${d}s</b><span>${esc(c)}</span></li>`).join("");
  $("play").textContent="Begin";$("bigcue").textContent="Ready when you are";
  sun.style.transitionDuration="1.2s";sun.style.transform="scale(.62)";
  before=null;after=null;rating=null;saved=false;
  $("moodbox").hidden=false;$("after").classList.remove("show");$("steps").hidden=false;$("savemsg").textContent="";
  chips($("moods"),MOODS,null);bigFig();paint();
}
function total(){return seq.reduce((a,s)=>a+s.d,0)}
function elapsed(){let e=0;for(let i=0;i<idx;i++)e+=seq[i].d;return e+(seq[idx]?seq[idx].d-left:0)}
function paint(){
  const t=total();$("count").textContent=fmt(t-elapsed());
  $("prog").style.width=(elapsed()/t*100)+"%";
  const si=idx%cur.s.length;
  [...$("steps").children].forEach((li,i)=>li.classList.toggle("on",(running||elapsed()>0)&&i===si&&idx<seq.length));
}
function enter(){
  const st=seq[idx];$("bigcue").textContent=st.c;
  const sc=scaleFor(st.k);
  if(sc!==null){sun.style.transitionDuration=st.d+"s";sun.style.transform="scale("+sc+")"}
  else if(st.k==="free"){sun.style.transitionDuration="3s";sun.style.transform="scale(.8)"}
  const P=POSE[cur.id];if(P)setPose(P.s[idx%cur.s.length]||{},Math.min(st.d,6));
  paint();
}
function tick(){left-=.25;if(left<=0){idx++;if(idx>=seq.length)return finish();left=seq[idx].d;enter()}paint()}
function start(){
  if(idx>=seq.length)build();
  running=true;$("play").textContent="Pause";if($("bigfig"))$("bigfig").classList.remove("paused");
  if(elapsed()===0)enter();
  clearInterval(timer);timer=setInterval(tick,250);
}
function pause(){running=false;if($("bigfig"))$("bigfig").classList.add("paused");clearInterval(timer);$("play").textContent="Continue";sun.style.transform=getComputedStyle(sun).transform}
function finish(){
  running=false;clearInterval(timer);idx=seq.length;left=0;
  $("bigcue").textContent="Well done. Take one more easy breath";
  sun.style.transitionDuration="3s";sun.style.transform="scale(.85)";
  {const P=POSE[cur.id];setPose((P&&P.init)||{},2)}
  $("play").textContent="Do it again";paint();
  $("prog").style.width="100%";$("count").textContent="0:00";
  $("moodbox").hidden=true;$("steps").hidden=true;$("after").classList.add("show");
  chips($("moodsAfter"),MOODS,null);rateUI();$("savemsg").textContent="";
}
function rateUI(){$("rate").innerHTML=RATE.map((r,i)=>`<button type="button" aria-label="${r}" title="${r}" aria-pressed="${rating===i}" data-i="${i}">${i+1}</button>`).join("")+`<small>${rating==null?"1 is not really, 5 is a lot":RATE[rating]}</small>`}
if($("play")){
$("play").onclick=()=>running?pause():start();
$("skip").onclick=()=>{if(idx>=seq.length)return;idx++;if(idx>=seq.length)return finish();left=seq[idx].d;enter()};
$("reset").onclick=build;
$("moods").onclick=e=>{const b=e.target.closest("button");if(!b)return;before=+b.dataset.i;chips($("moods"),MOODS,before)};
$("moodsAfter").onclick=e=>{const b=e.target.closest("button");if(!b)return;after=+b.dataset.i;chips($("moodsAfter"),MOODS,after)};
$("rate").onclick=e=>{const b=e.target.closest("button");if(!b)return;rating=+b.dataset.i;rateUI()};
$("saveM").onclick=async()=>{
  if(saved)return;
  if(after==null){$("savemsg").textContent="Pick how you feel now first.";return}
  const entry={n:cur.n,ex:cur.id,mins:cur.m,b:before,a:after,r:rating==null?null:rating+1,at:Date.now()};
  $("saveM").disabled=true;$("savemsg").textContent="Saving…";
  const ok=await store.add(entry);
  $("saveM").disabled=false;
  if(ok){saved=true;$("savemsg").textContent="Saved. Thank you for taking this time."; if($("seeM"))$("seeM").hidden=false}
};
}
// filters and cards
// small line drawings for each exercise (viewBox 0 0 80 80)
const G='<path d="M10 74h60" stroke="var(--line)"/>';
const HEAD=(x=40,y=16)=>`<path d="M${x-1} ${y-7}c-5 0-8 4-8 7 0 5 4 8 8 8 5 0 8-4 8-8 0-4-3-7-7-7.5"/>`;
const LEGS='<path d="M40 50l-9 23M40 50l9 23"/>';
const FIG={
reach:G+HEAD()+'<path d="M40 23v27"/>'+LEGS+'<g class="m m-reach a-l"><path d="M40 29l-12-3-3-17"/></g><g class="m m-reach a-r"><path d="M40 29l12-3 3-17"/></g>',
shoulders:G+'<g class="m m-shrug">'+HEAD()+'<path d="M40 23v27M28 30h24M28 30l-4 18M52 30l4 18"/></g>'+LEGS+'<path d="M20 22q-4-8 4-10M60 22q4-8-4-10" stroke="var(--soft)" stroke-width="2"/>',
walk:G+'<g class="m m-walk">'+HEAD(42)+'<path d="M42 23l-2 27M41 31l-10 12M41 31l11 9M40 50l-12 22M40 50l10 22"/></g>',
neck:G+'<g class="m m-tilt">'+HEAD(43,16)+'</g><path d="M40 23v27M40 30l-10 18M40 30l10 18"/>'+LEGS,
twist:'<path d="M24 52h30M28 52v22M50 52v22M54 52V30" stroke="var(--line)"/>'+HEAD(40,14)+'<path d="M40 21v30M40 51h14l2 22"/><g class="m m-twist"><path d="M40 30l-14 6M40 30l14 6"/></g>',
shake:G+HEAD()+'<path d="M40 23v27"/>'+LEGS+'<g class="m m-shake"><path d="M40 30l-16 10M40 30l16 10"/></g><path d="M17 46l-4 3M63 46l4 3M15 40l-5 0M65 40l5 0" stroke="var(--soft)" stroke-width="2"/>',
box:'<rect x="12" y="12" width="56" height="56" rx="3" stroke="var(--line)"/><rect class="m m-box" x="12" y="12" width="56" height="56" rx="3" pathLength="4" stroke-dasharray="1 3"/>'+HEAD(40,28)+'<path d="M40 35v14M40 49l-6 12M40 49l6 12M40 40l-7 6M40 40l7 6"/>',
fold:G+'<g class="m m-fold"><path d="M32 44q16-6 26 6M52 46l2 20"/>'+HEAD(62,58)+'</g><path d="M32 44l-4 29M32 44l5 29"/>',
catcow:'<path d="M20 52h28M22 52v22M46 52v22M20 52V30" stroke="var(--line)"/><path d="M34 52h16l2 22"/><g class="m m-spine"><path d="M34 52c-1-8 0-16 0-24"/>'+HEAD(34,20)+'<path d="M34 34l9 9 7 9"/></g>',
tree:G+HEAD()+'<path d="M40 23v27M40 50l-1 23M40 50l9 8-8 6"/><g class="m m-tree"><path d="M40 29l-10-4-5-16M40 29l10-4 5-16"/></g>',
warrior:G+HEAD()+'<path d="M40 23v25M40 48l-14 9-5 16M40 48l20 25"/><g class="m m-war"><path d="M40 30H17M40 30h23"/></g>',
child:G+'<path d="M64 73H44l12-17"/><g class="m m-child"><path d="M56 56L33 64"/>'+HEAD(26,65)+'<path d="M36 64L10 72"/></g>',
wallpush:'<path d="M20 6v68" stroke="var(--line)"/>'+G+'<g class="m m-push">'+HEAD()+'<path d="M40 23v27M40 50l-6 23M40 50l6 23M40 30l-11 2"/></g>',
hands:'<path d="M22 66V44M58 66V44"/><g class="m m-hands"><path d="M22 40l-6-12M22 40l-2-14M22 40l3-14M22 40l7-11M22 40l9-3"/></g><g class="m m-hands2"><path d="M58 40l6-12M58 40l2-14M58 40l-3-14M58 40l-7-11M58 40l-9-3"/></g><path d="M15 45c0-5 3-8 7-8 5 0 7 4 7 7 0 5-4 7-7 7-4 0-7-2-7-6z" fill="var(--sun)"/><path d="M51 45c0-5 3-8 7-8 5 0 7 4 7 7 0 5-4 7-7 7-4 0-7-2-7-6z" fill="var(--sun)"/>'
};
const DOWN={".a-l":"rotate(-120deg)",".a-r":"rotate(120deg)"},UP={".a-l":"none",".a-r":"none"};
const POSE={
reach:{init:DOWN,s:[UP,DOWN,DOWN]},
shoulders:{s:["loop",{".m-shrug":"translateY(-6px)"},{".m-shrug":"none"}]},
walk:{s:["loop","loop","loop","loop","loop"]},
neck:{s:[{".m-tilt":"rotate(24deg)"},{".m-tilt":"none"},{".m-tilt":"rotate(-24deg)"},{".m-tilt":"none"}]},
twist:{s:[{".m-twist":"none"},{".m-twist":"rotate(22deg) scaleX(.6)"},{".m-twist":"none"},{".m-twist":"rotate(-22deg) scaleX(.6)"}]},
shake:{s:["loop","loop","loop",{}]},
box:{s:[{},{},{},{}]},
fold:{init:{".m-fold":"rotate(-55deg)"},s:[{".m-fold":"none"},{".m-fold":"none"},{".m-fold":"rotate(-55deg)"}]},
hands:{s:["loop",{".m-hands,.m-hands2":"scale(1.15)"},{".m-hands,.m-hands2":"scale(.45)"}]},
catcow:{s:[{".m-spine":"rotate(-8deg)"},{".m-spine":"rotate(14deg)"}]},
tree:{init:{".m-tree":"scaleY(.45)"},s:[{".m-tree":"scaleY(.45)"},{".m-tree":"none"},{".m-tree":"none"},{".m-tree":"scaleY(.45)"}]},
warrior:{init:{".m-war":"scaleX(.35)"},s:[{".m-war":"scaleX(.35)"},{".m-war":"none"},{".m-war":"none"},{".m-war":"scaleX(.35)"}]},
child:{init:{".m-child":"rotate(28deg)"},s:[{".m-child":"rotate(28deg)"},{".m-child":"none"},{".m-child":"none"},{".m-child":"rotate(28deg)"}]},
wallpush:{init:{".m-push":"rotate(-10deg)"},s:[{".m-push":"rotate(-24deg)"},{".m-push":"rotate(-10deg)"}]}
};
function bigFig(){
  const g=$("bigfig");if(!g)return;
  g.innerHTML=`<g fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${FIG[cur.id]||""}</g>`;
  g.classList.remove("loop");setPose((POSE[cur.id]||{}).init||{},0);
}
function setPose(p,dur){
  const g=$("bigfig");if(!g)return;
  g.querySelectorAll(".m").forEach(el=>{el.style.transition="transform "+dur+"s ease-in-out,stroke-dashoffset "+dur+"s linear";el.style.transform=""});
  if(p==="loop"){g.classList.add("loop");return}
  g.classList.remove("loop");
  for(const sel in p)g.querySelectorAll(sel).forEach(el=>el.style.transform=p[sel]);
  const bx=g.querySelector(".m-box");if(bx)bx.style.strokeDashoffset=String(-idx);
}
const fig=id=>`<svg class="fig" viewBox="0 0 80 80" aria-hidden="true"><g filter="url(#pencil-sm)" fill="none" stroke="var(--ink)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${FIG[id]||""}</g></svg>`;
const chipB=([k,l])=>`<button class="chip" data-f="${k}" aria-pressed="${k==="all"}">${l}</button>`;
function match(x){if(filter==="all")return true;if(filter.startsWith("m:")){const f=FEEL.find(f=>f[0]===filter.slice(2));if(!f||!f[2])return true;return (x.mood||[]).some(m=>f[2].includes(m))}if(filter==="yoga")return !!x.yoga;if(filter==="1")return x.m===1;if(filter==="2")return x.m>=2&&x.m<=3;if(filter==="5")return x.m>=5;return x.where.includes(filter)}
function cards(){$("grid").innerHTML=EX.filter(match).map((x,i)=>`<li class="ex drift" style="--i:${i}">${fig(x.id)}<h3>${esc(x.n)}</h3><p>${esc(x.d)}</p><div class="tags"><span>${x.m} min</span>${x.yoga?"<span>Yoga</span>":""}${x.where.map(w=>`<span>${where[w]}</span>`).join("")}</div><button class="ghost" data-x="${x.id}">Start</button></li>`).join("");exIn()}
addEventListener("scroll",()=>{document.querySelectorAll(".ex.later:not(.in)").forEach(li=>{if(li.getBoundingClientRect().top<innerHeight*.92)li.classList.add("in")})},{passive:true});
let exIO=null;function exIn(){if(!("IntersectionObserver" in window))return;exIO=exIO||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");exIO.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});let k=0;$("grid").querySelectorAll(".ex").forEach(li=>{if(li.getBoundingClientRect().top>innerHeight-40){li.classList.remove("drift");li.classList.add("later");exIO.observe(li)}})}
const ALL_LEAD="Fourteen small ones so far, including a few gentle yoga poses.";
function showResults(f,title,lead){filter=f;$("rtitle").textContent=title;$("rlead").textContent=lead;
  $("filters").querySelectorAll("button[data-f]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.f===f));
  $("ask").hidden=true;const r=$("results");r.hidden=false;cards();r.classList.remove("fadein");void r.offsetWidth;r.classList.add("fadein");scrollTo({top:0})}
function showAsk(){$("results").hidden=true;const k=$("ask");k.hidden=false;k.classList.remove("fadein");void k.offsetWidth;k.classList.add("fadein");$("feelnote").textContent="";$("feelnote").classList.remove("care");scrollTo({top:0})}
const feelTitle=f=>f[0]==="okay"?"Just need a break":"Feeling "+f[1].toLowerCase();
if($("feelchips")){
  $("feelchips").innerHTML=FEEL.map(f=>`<button class="chip big" data-k="${f[0]}">${f[1]}</button>`).join("");
  $("filters").innerHTML=`<span class="flabel">Browse by</span>`+FILTERS.map(chipB).join("");
  cards();
  $("feelchips").onclick=e=>{const b=e.target.closest("button[data-k]");if(!b)return;const f=FEEL.find(x=>x[0]===b.dataset.k);
    showResults("m:"+f[0],feelTitle(f),f[0]==="okay"?"Any of these will do. Pick whichever sounds nice.":"Here are a few that tend to help. Go with whatever feels right.")};
  $("browseall").onclick=()=>showResults("all","All exercises",ALL_LEAD);
  $("back").onclick=showAsk;
  $("filters").onclick=e=>{const b=e.target.closest("button[data-f]");if(!b)return;showResults(b.dataset.f,b.dataset.f==="all"?"All exercises":b.textContent,b.dataset.f==="all"?ALL_LEAD:"")};
  $("feelf").onsubmit=e=>{e.preventDefault();const t=$("feel").value.toLowerCase().replace(/[^a-z' ]/g," ").trim();if(!t)return;const n=$("feelnote");
    if(/suicid|kill myself|end my life|end it all|want to die|wanna die|self harm|self-harm|hurt myself|cutting|hopeless|no reason to live/.test(t)){n.innerHTML="It sounds like things are really heavy right now, and we're glad you said it. You don't have to carry this alone: in Canada you can call or text <b>9-8-8</b> any time, day or night. If you're in danger right now, call <b>911</b>.";n.classList.add("care");return}
    const hit=FEEL.find(f=>f[3].split(" ").some(w=>w.length>2&&new RegExp("\\b"+w+"\\b").test(t))||t.includes(f[1].toLowerCase()));
    $("feel").value="";
    if(hit)showResults("m:"+hit[0],"Thanks for sharing","Here are a few that might help with feeling "+(hit[0]==="okay"?"okay":hit[1].toLowerCase())+".");
    else showResults("all","Thanks for sharing","Every exercise here is gentle, so pick whichever sounds good. Moving a little often helps, whatever you're feeling.")};
}
if($("grid"))$("grid").onclick=e=>{const b=e.target.closest("button");if(!b)return;location.href="move.html?ex="+encodeURIComponent(b.dataset.x)};

// ---------- moments store: account (db) or this device (localStorage) ----------
const KEY="mindfully-move-moments";
const norm=e=>e&&e.v===2?{...e,v:3,b:e.b==null?null:5-e.b,a:e.a==null?null:5-e.a}:e;
let log=[];try{log=JSON.parse(localStorage.getItem(KEY)||"[]").map(norm)}catch(e){log=[]}
const store={mode:"local",col:null,
  async add(e){
    if(this.mode==="account"){
      try{await this.col.add(e);return true}
      catch(err){$("savemsg").textContent=err&&err.code==="quota_exceeded"?"Your moments are full. Please contact us.":"Couldn't save to your account. Saved on this device instead.";}
    }
    log.unshift(e);log=log.slice(0,365);try{localStorage.setItem(KEY,JSON.stringify(log))}catch(x){}
    renderLog();return true;
  }};
const now=Date.now(),D=864e5;
const SAMPLE=[{n:"Five senses walk",mins:5,b:1,a:3,r:5,at:now-.8*D},{n:"Shoulder release",mins:1,b:0,a:2,r:4,at:now-1.9*D},{n:"Breathe and reach",mins:2,b:2,a:4,r:4,at:now-2.7*D},{n:"Seated twist",mins:2,b:1,a:2,r:3,at:now-5.2*D}];
const dayNo=t=>{const d=new Date(t);return Math.round(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/D)};
function when(t){const days=dayNo(Date.now())-dayNo(t);const d=new Date(t);const hm=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return days===0?"Today, "+hm:days===1?"Yesterday, "+hm:d.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}
function streaks(rows){
  const days=[...new Set(rows.map(r=>dayNo(r.at)))].sort((a,b)=>a-b);const set=new Set(days);
  const today=dayNo(Date.now());let d=set.has(today)?today:today-1,c=0;while(set.has(d)){c++;d--}
  let best=0,run=0;days.forEach((x,i)=>{run=i&&x===days[i-1]+1?run+1:1;best=Math.max(best,run)});
  return{cur:c,best,doneToday:set.has(today)};
}
function renderLog(){
  if(!$("streak"))return;
  const real=log.length>0,rows=real?log:SAMPLE;
  $("sample").hidden=real;$("clear").hidden=!(real&&store.mode==="local");
  const st=streaks(rows);
  $("streak").textContent=st.cur;$("streakl").textContent=st.cur===1?"day streak":"day streak";
  $("streaknote").textContent=st.doneToday?"You took a moment today. Lovely.":st.cur?"Take a moment today to keep it going.":"Take a moment today to start a new streak.";
  const withBoth=rows.filter(r=>r.b!=null&&r.a!=null);
  const better=withBoth.filter(r=>r.a>r.b).length;
  const rated=rows.filter(r=>r.r);const avg=rated.length?(rated.reduce((a,r)=>a+r.r,0)/rated.length).toFixed(1):"–";
  const mins=rows.reduce((a,r)=>a+(r.mins||0),0);
  {const n=rows.length,days=new Set(rows.map(r=>dayNo(r.at))).size,pl=(k,w)=>k+" "+w+(k===1?"":"s");
   let t="You've taken "+pl(n,"moment")+" over "+pl(days,"day")+", about "+pl(mins,"minute")+" of moving in all.";
   if(withBoth.length)t+=" You felt better afterwards "+better+" "+(better===1?"time":"times")+" out of "+withBoth.length+".";
   if(rated.length)t+=" On average they helped "+avg+" out of 5.";
   if(st.best>1)t+=" Your longest streak so far is "+st.best+" days.";
   $("stats").textContent=t;}
  const counts={};rows.forEach(r=>{const k=dayNo(r.at);counts[k]=(counts[k]||0)+1});
  const today=dayNo(Date.now()),wd=new Date().getDay(),startDay=today-wd-21;
  let html=["S","M","T","W","T","F","S"].map(h=>`<span class="h">${h}</span>`).join("");
  for(let i=0;i<28;i++){const dn=startDay+i,c=counts[dn]||0;const lv=c>=3?3:c;html+=`<span class="d${dn>today?" f":""}${lv?" l"+lv:""}${dn===today?" t":""}" title="${c} moment${c===1?"":"s"}"></span>`}
  $("cal").innerHTML=html;
  $("entries").innerHTML=rows.slice(0,8).map(r=>`<li><span><b>${esc(r.n)}</b><br><span class="when">${esc(when(r.at))}</span></span><span class="shift">${r.b==null?"":esc(MOODS[r.b]||"")+" to "}${esc(MOODS[r.a]||"")}${r.r?`<br><span class="stars" aria-label="Helped ${r.r} of 5">${"★".repeat(r.r)}${"☆".repeat(5-r.r)}</span>`:""}</span></li>`).join("");
}
if($("clear"))$("clear").onclick=()=>{log=[];try{localStorage.removeItem(KEY)}catch(e){}renderLog()};

// ---------- mailing list (Netlify Forms) ----------
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
if($("joinf"))$("joinf").onsubmit=async e=>{
  e.preventDefault();
  const email=$("jemail").value.trim();
  if(!emailOk(email)){$("jmsg").textContent="Please enter a valid email address.";$("jemail").focus();return}
  if(!$("jok").checked){$("jmsg").textContent="Please tick the box so we know you'd like our emails.";return}
  $("jbtn").disabled=true;$("jmsg").textContent="Signing you up…";
  try{
    // Sign-ups are collected by Netlify Forms. If this copy isn't hosted on Netlify (e.g. Cloudflare Pages),
    // posting to "/" fails, so send it to the old netlify.app address instead.
    const body=new URLSearchParams(new FormData($("joinf"))).toString(),h={"Content-Type":"application/x-www-form-urlencoded"};
    let r=await fetch("/",{method:"POST",headers:h,body}).catch(()=>null);
    if(!r||!r.ok)r=await fetch("https://mindfullymove.netlify.app/",{method:"POST",mode:"no-cors",headers:h,body});
    if(r.type!=="opaque"&&!r.ok)throw new Error(r.status);
    $("jmsg").textContent="You're on the list. Welcome!";$("joinf").reset();
  }catch(err){$("jmsg").textContent="That didn't go through. Please try again in a moment."}
  $("jbtn").disabled=false;
};

if($("grid"))cards();
renderLog();
if($("play")){const q=new URLSearchParams(location.search).get("ex");cur=EX.find(x=>x.id===q)||cur;build();}
for(const a of document.querySelectorAll("nav ul a"))if(a.getAttribute("href").replace(/\.html$/,"")===((location.pathname.split("/").pop()||"index").replace(/\.html$/,"")))a.setAttribute("aria-current","page");


}
// ---------- gentle motion ----------
{
const calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!calm&&"IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(".sub,.entries li,.notes>div,.front>.ps,.steps3>li,.why,.faq,.howh").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("reveal");io.observe(el)}});
}
const sk=document.getElementById("streak");
if(sk&&!calm){const n=+sk.textContent||0;if(n>0){let i=0;sk.textContent="0";const t=setInterval(()=>{i++;sk.textContent=i;if(i>=n)clearInterval(t)},Math.max(40,600/n))}}
document.querySelectorAll(".cal .d").forEach((d,i)=>d.style.setProperty("--i",i));
}

{const y=new Date().getFullYear(),e=document.getElementById("yr");if(e&&y>2026)e.textContent="2026\u2013"+y;}
