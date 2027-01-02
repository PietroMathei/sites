'use strict';
(()=>{
// Preview only. Before launch the price, the payment answer and every order stage must come from the server.
const $=i=>document.getElementById(i),KEY='ourstory',F=['you','her','since','say','met','first','knew','best','hard','joke','next','title','must','avoid','mail'],R=['mood','voice','plan'];
const val=i=>$(i).value.trim(),steps=[...document.querySelectorAll('.step')],radio=n=>[...document.querySelectorAll(`[name=${n}]`)],pick=n=>radio(n).find(x=>x.checked).value;
const PLAN={trailer:['The Trailer',79],film:['The Animated Film',197]},MOOD={drama:'Romantic drama',comedy:'Romantic comedy',epic:'Epic adventure'};
let at=0,pics=[],demo=false,paid=false,stage=0,timer,mailTo="",due;
const set=(n,v)=>{const r=radio(n).find(x=>x.value===v);if(r)r.checked=true};
function load(){let d={};try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 let any=false;for(const k of F)if(typeof d[k]==='string'&&d[k]){$(k).value=d[k].slice(0,$(k).maxLength>0?$(k).maxLength:500);if(k!=='you'&&k!=='her')any=true}for(const k of R)set(k,d[k]);if(any)$('saved').textContent='Your answers are still here.'}
function save(){if(demo)return;const d={};for(const k of F)d[k]=val(k);for(const k of R)d[k]=pick(k);try{localStorage.setItem(KEY,JSON.stringify(d));$('saved').textContent='Answers saved'}catch{}}
const title=()=>val('title')||{drama:'It Was Always You',comedy:'The Inside Joke',epic:'Against All Odds'}[pick('mood')];
const cost=()=>pick('plan')==='film'?(offer.taken()?157:197):79;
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
const film=()=>pick('plan')==='film';
// Example line for the preview. The live numbers and stages come from the server.
const TR=[[3,'You’re third in line','Keep this page open and it updates by itself.'],[2,'You’re second in line','Keep this page open and it updates by itself.'],[1,'You’re next','Your movie starts in a moment.'],['▶','Recording your narration','Your script is being read out loud.'],['▶','Editing your movie','Photos, music and captions are coming together.']];
const last=()=>film()?3:TR.length;
function track(){const f=film(),done=stage>=last();
 $('qbox').hidden=f||done;$('by').hidden=!f||done;$('get').hidden=f||!done;$('adv').disabled=done;
 $('endH').textContent=f?(done?'Your film is in your inbox':'We’ve got it from here'):done?'Your movie is ready':'Your movie is being made';
 if(f)$('by').textContent=`You can close this page. Your film arrives at ${val('mail')} by ${due.toLocaleString('en-US',{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})}.`;
 else if(!done)[$('qn').textContent,$('q1').textContent,$('q2').textContent]=TR[stage];
 const L=f?['Payment confirmed','Story and photos received','Animating your scenes','Narration, music and editing','Sent to your email']:['Payment confirmed','Story and photos received','Waiting in line','Recording the narration','Editing','Ready'],now=f?[2,3,3,4][stage]:[2,2,2,3,4,5][stage];
 $('track').replaceChildren(...L.map((t,k)=>{const l=document.createElement('li');l.textContent=t;l.className=k<now||done?'d':k===now?'n':'';return l}))}
function label(){$('mailF').hidden=!film();$('was').hidden=!offer.taken();$('fp').textContent=offer.taken()?'$157':'$197';$('go').textContent=at===4?'Pay $'+cost():at===6?'Start my movie':'Continue'}
function show(n,focus=true){at=n;steps.forEach((s,i)=>s.hidden=i!==n);[...$('bar').children].forEach((b,i)=>b.className=i<=n?'on':'');$('err').textContent='';$('back').hidden=n===0||n>5;$('go').hidden=n===5||n===7;label();
 if(n===4)script();if(n===5){const p=PLAN[pick('plan')];$('pl').textContent=p[0];$('pp').textContent='$'+cost();pay('wait')}if(n===7){stage=0;due=new Date(Date.now()+864e5);track()}
 if(focus){scrollTo(0,0);steps[n].querySelector('h1').focus({preventScroll:true})}}
const need=[()=>!val('you')||!val('her')?'Add both first names.':'',()=>!val('met')?'Tell us how you met. One sentence is enough.':'',()=>!val('best')?'Add one favorite memory.':'',()=>!demo&&!pics.length?'Add one photo for the poster.':'',
 ()=>!$('okS').checked?'Please read the script and confirm it is right.':film()&&(!val('mail')||!$('mail').checkValidity())?'Add a valid email address.':!$('ok').checked?'Please accept the photo, delivery and refund rules.':'',()=>'x',()=>!paid?'Payment is not confirmed yet.':!demo&&pics.length<5?`Add at least 5 photos. You have ${pics.length}.`:''];
const order=()=>[['Plan',PLAN[pick('plan')][0]+' ($'+cost()+')'],['Title',title()],['Buyer',val('you')],['Partner',val('her')],['Pronunciation',val('say')],['Together since',val('since')],['How they met',val('met')],['Noticed first',val('first')],['When they knew',val('knew')],['Favorite memory',val('best')],['Hard part',val('hard')],['Inside joke',val('joke')],['What comes next',val('next')],['Style',MOOD[pick('mood')]],['Narrator',pick('voice')],['MUST mention',val('must')],['Leave out',val('avoid')],['Photos',demo?'example, none':String(pics.length)],['Delivery',film()?'email within 24 hours':'on the page'+(mailTo?', and email':'')],['Email',film()?val('mail'):mailTo]].filter(x=>x[1]).map(x=>x.join(': ')).join('\n');
$('f').addEventListener('submit',e=>{e.preventDefault();if(at===5||at>6)return;const m=need[at]();if(m){$('err').textContent=m;return}
 if(at===4&&!film()&&!offer.seen()){offer.ask(y=>{if(!y){show(5);return}set('plan','film');label();save();$('mail').scrollIntoView({block:'center'});$('mail').focus()});return}
 show(at+1)});
$('f').addEventListener('input',e=>{if(at<4&&!demo)$('okS').checked=false;poster();label();save()});
$('back').onclick=()=>show(at-1);$('yes').onclick=()=>pay('ok');$('no').onclick=()=>pay('no');$('adv').onclick=()=>{if(stage<last()){stage++;track()}};
$('pic1').onchange=$('pics').onchange=e=>{let bad=0;for(const f of e.target.files){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>25e6)bad++;else if(pics.length<12)pics.push({url:URL.createObjectURL(f)})}e.target.value='';thumbs();poster();$('err').textContent=bad?'Some files were skipped. Use JPG, PNG or WebP up to 25 MB.':''};
$('ex').onclick=()=>{demo=true;const d={you:'Jack',her:'Emma',title:'The Wrong Coffee',since:'2022',met:'A coffee shop, one winter morning. The barista called my name and she took the cup.',first:'She laughed before she said hello',knew:'I sat down instead of asking for it back',best:'Going back to the same table every Sunday',joke:'She still doesn’t know it was my coffee',next:'A house with a porch and a dog named Biscuit',must:'It was MY coffee',mail:'jack@example.com'};for(const k in d)$(k).value=d[k];$('ok').checked=$('okS').checked=true;$('saved').textContent='Showing an example. Nothing is saved.';poster();show(1)};
$('send').onclick=()=>{const v=val('mail2');if(!v||!$('mail2').checkValidity()){$('err').textContent='Add a valid email address.';return}$('err').textContent='';mailTo=v;$('leave').hidden=true;$('sent').hidden=false;$('sent').textContent=`Done. We’ll send it to ${v}. You can close this page.`;scrollTo(0,0)};
$('mail2').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('send').click()}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(order());$('copy').textContent='Copied'}catch{$('err').textContent='Your browser blocked copying.'}};
$('again').onclick=()=>{try{localStorage.removeItem(KEY)}catch{}offer.reset();location.href='create.html'};
// clicking the $79 card opens the offer too
radio('plan').find(x=>x.value==='trailer').addEventListener('click',()=>{if(offer.seen()&&!offer.preview)return;offer.ask(y=>{if(y)set('plan','film');label();save()})});
load();const q=new URLSearchParams(location.search).get('plan');if(q&&Object.hasOwn(PLAN,q))set('plan',q);else if(offer.preview&&!offer.taken())offer.reset();poster();show(0,false);
})();
