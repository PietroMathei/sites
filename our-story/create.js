'use strict';
(()=>{
// Preview only. Before launch the price, the payment answer and every order stage must come from the server.
const $=i=>document.getElementById(i),KEY='ourstory',F=['you','her','since','say','met','first','knew','best','hard','joke','next','title','must','avoid','mail'],R=['mood','voice','plan'];
const val=i=>$(i).value.trim(),steps=[...document.querySelectorAll('.step')],radio=n=>[...document.querySelectorAll(`[name=${n}]`)],pick=n=>radio(n).find(x=>x.checked).value;
const PLAN={trailer:['The Trailer',79],film:['The Animated Film',197]},MOOD={drama:'Romantic drama',comedy:'Romantic comedy',epic:'Epic adventure'};
let at=0,pics=[],demo=false,paid=false,stage=2,timer;
const set=(n,v)=>{const r=radio(n).find(x=>x.value===v);if(r)r.checked=true};
function load(){let d={};try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 let any=false;for(const k of F)if(typeof d[k]==='string'&&d[k]){$(k).value=d[k].slice(0,$(k).maxLength>0?$(k).maxLength:500);if(k!=='you'&&k!=='her')any=true}for(const k of R)set(k,d[k]);if(any)$('saved').textContent='Your answers are still here.'}
function save(){if(demo)return;const d={};for(const k of F)d[k]=val(k);for(const k of R)d[k]=pick(k);try{localStorage.setItem(KEY,JSON.stringify(d));$('saved').textContent='Answers saved'}catch{}}
const title=()=>val('title')||{drama:'It Was Always You',comedy:'The Inside Joke',epic:'Against All Odds'}[pick('mood')];
const end=s=>/[.!?]$/.test(s)?s:s+'.';
function poster(){$('poster').dataset.m=pick('mood');const t=title();$('ptitle').textContent=t;$('ptitle').className=t.length>18?'long':'';
 $('pby').textContent=`a love story by ${val('you')||'you'}${val('her')?', for '+val('her'):''}`;$('ps').textContent=val('since')?'together since '+val('since'):'this Valentine’s Day';
 $('ph').hidden=!pics[0];$('your').hidden=!!pics[0];if(pics[0])$('ph').style.backgroundImage=`url("${pics[0].url}")`}
function script(){const L=[{drama:'Every love story has a first scene.',comedy:'It was supposed to be a normal day.',epic:'Before the legend, there was a single moment.'}[pick('mood')],end(val('met'))];if(val('knew'))L.push(end(val('knew')));L.push(end(val('best')),`This Valentine’s Day: ${val('you')}, ${val('her')}, and the story only they could tell.`,end(title()));
 $('script').replaceChildren(...L.map(t=>{const p=document.createElement('p');p.textContent=t;return p}))}
function thumbs(){for(const th of document.querySelectorAll('.th'))th.replaceChildren(...pics.map((p,i)=>{const b=document.createElement('button');b.type='button';b.style.backgroundImage=`url("${p.url}")`;b.setAttribute('aria-label','Remove photo '+(i+1));b.onclick=()=>{URL.revokeObjectURL(p.url);pics.splice(i,1);thumbs();poster()};return b}))}
function pay(s){clearTimeout(timer);$('pay').className='pay'+(s==='ok'?' ok':s==='no'?' no':'');$('run').hidden=s!=='wait';$('sim').hidden=$('back').hidden=s==='ok';
 [$('ph1').textContent,$('ph2').textContent]={wait:['Waiting for your payment','This page updates by itself. The next step opens when the payment is confirmed.'],ok:['Payment confirmed','Opening the next step.'],no:['Payment not approved','You were not charged. Try again or use another card.']}[s];
 if(s==='ok'){paid=true;timer=setTimeout(()=>show(6),1300)}}
const ST=()=>['Payment confirmed','Story and photos received','Writing your script','Your script is ready for your okay','Recording the narration and editing','Sent to '+(val('mail')||'your email')];
function track(){$('track').replaceChildren(...ST().map((t,i)=>{const l=document.createElement('li');l.textContent=t;l.className=i<stage||stage===5&&i===5?'d':i===stage?'n':'';return l}));$('adv').disabled=stage>=5;steps[7].querySelector('h1').textContent=stage>=5?'Your movie is ready':'Your movie is in production'}
function label(){$('go').textContent=at===4?'Pay $'+PLAN[pick('plan')][1]:at===6?'Start my movie':'Continue'}
function show(n,focus=true){at=n;steps.forEach((s,i)=>s.hidden=i!==n);[...$('bar').children].forEach((b,i)=>b.className=i<=n?'on':'');$('err').textContent='';$('back').hidden=n===0||n>5;$('go').hidden=n===5||n===7;label();
 if(n===4)script();if(n===5){const p=PLAN[pick('plan')];$('pl').textContent=p[0];$('pp').textContent='$'+p[1];pay('wait')}if(n===7)track();
 if(focus){scrollTo(0,0);steps[n].querySelector('h1').focus({preventScroll:true})}}
const need=[()=>!val('you')||!val('her')?'Add both first names.':'',()=>!val('met')?'Tell us how you met. One sentence is enough.':'',()=>!val('best')?'Add one favorite memory.':'',()=>!demo&&!pics.length?'Add one photo for the poster.':'',
 ()=>!val('mail')||!$('mail').checkValidity()?'Add a valid email address.':!$('ok').checked?'Please confirm the note about photos and AI.':'',()=>'x',()=>!paid?'Payment is not confirmed yet.':!demo&&pics.length<5?`Add at least 5 photos. You have ${pics.length}.`:''];
const order=()=>[['Plan',PLAN[pick('plan')][0]],['Title',title()],['Buyer',val('you')],['Partner',val('her')],['Pronunciation',val('say')],['Together since',val('since')],['How they met',val('met')],['Noticed first',val('first')],['When they knew',val('knew')],['Favorite memory',val('best')],['Hard part',val('hard')],['Inside joke',val('joke')],['What comes next',val('next')],['Style',MOOD[pick('mood')]],['Narrator',pick('voice')],['MUST mention',val('must')],['Leave out',val('avoid')],['Photos',demo?'example, none':String(pics.length)],['Email',val('mail')]].filter(x=>x[1]).map(x=>x.join(': ')).join('\n');
$('f').addEventListener('submit',e=>{e.preventDefault();if(at===5||at>6)return;const m=need[at]();if(m){$('err').textContent=m;return}show(at+1)});
$('f').addEventListener('input',()=>{poster();label();save()});
$('back').onclick=()=>show(at-1);$('yes').onclick=()=>pay('ok');$('no').onclick=()=>pay('no');$('adv').onclick=()=>{if(stage<5){stage++;track()}};
$('pic1').onchange=$('pics').onchange=e=>{let bad=0;for(const f of e.target.files){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>25e6)bad++;else if(pics.length<12)pics.push({url:URL.createObjectURL(f)})}e.target.value='';thumbs();poster();$('err').textContent=bad?'Some files were skipped. Use JPG, PNG or WebP up to 25 MB.':''};
$('ex').onclick=()=>{demo=true;const d={you:'Jack',her:'Emma',title:'The Wrong Coffee',since:'2022',met:'A coffee shop, one winter morning. The barista called my name and she took the cup.',first:'She laughed before she said hello',knew:'I sat down instead of asking for it back',best:'Going back to the same table every Sunday',joke:'She still doesn’t know it was my coffee',next:'A house with a porch and a dog named Biscuit',must:'It was MY coffee',mail:'jack@example.com'};for(const k in d)$(k).value=d[k];$('ok').checked=true;$('saved').textContent='Showing an example. Nothing is saved.';poster();show(1)};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(order());$('copy').textContent='Copied'}catch{$('err').textContent='Your browser blocked copying.'}};
$('again').onclick=()=>{try{localStorage.removeItem(KEY)}catch{}location.href='create.html'};
load();const q=new URLSearchParams(location.search).get('plan');if(q&&Object.hasOwn(PLAN,q))set('plan',q);poster();show(0,false);
})();
