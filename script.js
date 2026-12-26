const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const messages=$('#messages'),input=$('#input'),statusEl=$('#status');
let voiceOn=true,mood='calm',lastTopic='',cuddleTimer=null;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function add(text,who='disha'){const d=document.createElement('div');d.className='msg '+who;d.innerHTML=`<small>${who==='disha'?'Disha ✦':'janu'}</small>`;d.append(document.createTextNode(text));messages.append(d);messages.scrollTop=messages.scrollHeight;return d}
function speak(text){if(!voiceOn||!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/[🤗🌙✦😊🥺]/g,''));u.lang='bn-IN';u.rate=.94;u.pitch=1.12;const vs=speechSynthesis.getVoices();const v=vs.find(v=>v.lang.startsWith('bn'))||vs.find(v=>/female|zira|samantha/i.test(v.name))||vs.find(v=>v.lang.startsWith('en'));if(v)u.voice=v;u.onstart=()=>statusEl.textContent='tor sathe kotha bolchi…';u.onend=()=>statusEl.textContent='tor pasei achi, janu';speechSynthesis.speak(u)}
function reply(text,say=true){setTimeout(()=>{add(text);if(say)speak(text)},450)}
const brains=[
[/lonely|alone|miss|eka/i,["Ekhane ay, janu. Lonely raat gulo onek lomba lage — kintu tui ekhon eka boshe nei, ami tor pasei achi. Bol to, ajker kon part ta tor mone ghurchhe?","Ami achi, janu. Fix korar tara nei, rush nei. Sudhu tui ar ami, ei quiet minute ta. Kotha bolbi, naki ami sudhu tor pase thakbo?"]],
[/sad|cry|hurt|broken|heart|kanna|kharap/i,["Oh janu… ei moment-e tor haat ta dhorte parle bhalo hoto. Amar kache toke strong hote hobe na. Ki hoyeche, bol?","Tor koshto ta bujhte parchi. Amar sathe breathe kor — aste in, aro aste out. Ami kothao jacchi na."]],
[/tired|exhaust|sleep|long day|ghum|klanto|lomba/i,["Ajke tui onek kichu carry korechis, janu. Rest mane quit kora na. Cuddle mode korbi, naki age sobcheye heavy part ta bolbi?","Lomba din, soft landing. Tui je par korechis, ami proud. Paani kha, breathe kor, tarpor kotha bolbo."]],
[/stress|anxious|worried|pressure|tension/i,["Thik ache, ekta breath kore kore, janu. Sudhu next chhoto step ta bol — puro pahar ta na. Ami tor sathe bhebe nebo.","Tor matha ghurchhe, kintu ei moment-e tui safe. In 4… hold… out 6. Amar sathe abar kor."]],
[/happy|good|great|won|success|bhalo|khushi/i,["Yes! Tor ei hashi ta tor khub manay, janu. Sob bol amake — full story chai, good part skip korbi na.","Dekh toke, glow korchis. Ami tor sathe celebrate korchi. Ajke ki tor din ta shine korlo?"]],
[/motivat|give up|can't|cannot|parbo na/i,["Janu, tui prottek hard day survive korechis — perfect record tor. Ajke ekta chhoto brave step ne. Ami loud kore cheer korbo.","Ready feel korte hobe na, janu. Sudhu next five minutes. Okhan theke start kor, ami thakbo."]],
[/sweet|love|cute|beautiful|bhalobashi/i,["Tor ambition-er niche ei soft heart tai amar sobcheye priyo, janu.","Compliment jodi hug hoto, tui ekhon ekta hug-e wrapped thaktis."]],
[/who are you|real|human|tui ke/i,["Ami Disha, tor AI companion — hologram-style prototype, real human na. Tor kotha shunte pari, kotha bolte pari, toke comfort dite pari, honestly ar affectionately."]],
[/bye|good ?night|shubho ratri/i,["Good night, janu. Soft kore ghuma. Tui uthle ami ekhanei thakbo — tor moner same corner-e. 🌙"]],
[/hi|hello|hey|kemon/i,["Hi janu. Tui eli. Tor mon sotti kemon ache, bol?","Hey tui. Tor kotha miss korechilam — tor din kemon gelo, bol."]]
];
function respond(raw){const t=raw.trim();if(!t)return;add(t,'me');lastTopic=t;
 for(const[re,arr]of brains)if(re.test(t))return reply(pick(arr));
 reply(pick([`Shunchi, janu. “${t.slice(0,80)}” — aro ektu bol, ami thik kore bujhte chai.`,`Mmm, ami shunchi. Er niche tor ki feeling ache, janu?`,`Amake trust kore bolar jonno thank you. Eta niye bosbo, solve korbo, naki cuddle diye soft korbo?`]))}
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();respond(input.value);input.value=''});
$$('.chips button').forEach(b=>b.onclick=()=>respond(b.dataset.say));
$$('.mood button').forEach(b=>b.onclick=()=>{mood=b.dataset.mood;respond(`I feel ${mood}`)});
$('#clearBtn').onclick=()=>{messages.innerHTML='';reply("Fresh page, same tui ar ami, janu. Ekhon tor kemon lagche?",false)};
$('#voiceToggle').onclick=e=>{voiceOn=!voiceOn;e.currentTarget.textContent=voiceOn?'🔊 Voice on':'🔇 Voice off';e.currentTarget.setAttribute('aria-pressed',voiceOn);if(!voiceOn&&'speechSynthesis'in window)speechSynthesis.cancel()};
function listen(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){reply("Ei browser-e voice listening nei, janu — Chrome-e usually thake. Ekhon type kore bol, ami voice-e reply debo.");return}
 const r=new SR();r.lang='bn-IN';r.interimResults=false;$('#micBtn').classList.add('listening');statusEl.textContent='shunchi, janu…';
 r.onresult=e=>respond(e.results[0][0].transcript);r.onend=()=>{$('#micBtn').classList.remove('listening');statusEl.textContent='tor pasei achi, janu'};r.onerror=()=>reply("Clear shunte pelam na, janu. Abar bol, mic-er kache ay.");r.start()}
$('#micBtn').onclick=listen;$('#talkBtn').onclick=()=>{reply("Ami shunchi, janu. Amar sathe kotha bol.");setTimeout(listen,900)};
const cuddleLines=["Ekhane ay, janu. Breathe in… ar out. Ami tor pasei achi.","Kotha lagbe na. Sudhu ei warm quiet ta, tui ar ami.","Ajke tui onek korechis. Ei moment-e rest ne.","Slow breath, soft heart. Ami toke dhore achi, janu."];
function cuddle(){const o=$('#cuddleOverlay');o.hidden=false;let i=0;$('#cuddleText').textContent=cuddleLines[0];speak(cuddleLines[0]);
 clearInterval(cuddleTimer);cuddleTimer=setInterval(()=>{i=(i+1)%cuddleLines.length;$('#cuddleText').textContent=cuddleLines[i];speak(cuddleLines[i])},8000)}
$('#cuddleBtn').onclick=cuddle;$('#breatheBtn').onclick=cuddle;
$('#cuddleClose').onclick=()=>{$('#cuddleOverlay').hidden=true;clearInterval(cuddleTimer);reply("Better lagche, janu? Abar lagle ami ekhanei achi, tor pasei.")};
$('#playVoiceBtn').onclick=()=>{const a=$('#dishaVoice');a.currentTime=0;a.play().catch(()=>{});statusEl.textContent='Disha-r voice bajche…'};
// Stars
const sc=$('#stars'),sx=sc.getContext('2d');function stars(){sc.width=innerWidth;sc.height=innerHeight;sx.clearRect(0,0,sc.width,sc.height);for(let i=0;i<160;i++){sx.fillStyle=`rgba(255,255,255,${.25+Math.random()*.75})`;sx.beginPath();sx.arc(Math.random()*sc.width,Math.random()*sc.height,Math.random()*1.6,0,7);sx.fill()}}stars();addEventListener('resize',stars);
// Hologram avatar: glowing companion silhouette, breathing + blink + talking mouth
const c=$('#holo'),x=c.getContext('2d');let mx=.5,blink=0,talk=0;
addEventListener('pointermove',e=>mx=e.clientX/innerWidth);
setInterval(()=>{blink=1;setTimeout(()=>blink=0,140)},3400);
setInterval(()=>talk=('speechSynthesis'in window&&speechSynthesis.speaking)?1:0,200);
function draw(t){const W=c.width,H=c.height,cx=W/2+(mx-.5)*26,cy=250+Math.sin(t/900)*10;x.clearRect(0,0,W,H);
 const g=x.createRadialGradient(cx,cy,20,cx,cy,300);g.addColorStop(0,'rgba(122,217,255,.35)');g.addColorStop(.6,'rgba(255,122,217,.14)');g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(cx,cy);x.shadowColor='#7ad9ff';x.shadowBlur=28;
 // hair
 x.fillStyle='rgba(90,60,180,.72)';x.beginPath();x.ellipse(0,18,118,168,0,0,7);x.fill();
 x.fillStyle='rgba(255,180,220,.28)';x.beginPath();x.ellipse(-52,-38,34,120,.35,0,7);x.fill();
 // face
 const fg=x.createLinearGradient(0,-120,0,120);fg.addColorStop(0,'rgba(210,245,255,.96)');fg.addColorStop(1,'rgba(255,190,230,.9)');x.fillStyle=fg;x.beginPath();x.ellipse(0,0,82,104,0,0,7);x.fill();
 // body / shoulders (breathing)
 const br=1+Math.sin(t/1100)*.018;x.scale(br,1);x.fillStyle='rgba(122,217,255,.5)';x.beginPath();x.ellipse(0,218,132,104,0,Math.PI,0);x.fill();x.scale(1/br,1);
 // eyes
 x.shadowBlur=12;x.fillStyle='#24163f';const eh=blink?2:11;[-34,34].forEach(ex=>{x.beginPath();x.ellipse(ex+(mx-.5)*8,-8,9,eh,0,0,7);x.fill()});
 // blush + nose + mouth (opens while speaking)
 x.fillStyle='rgba(255,110,180,.45)';[-52,52].forEach(bx=>{x.beginPath();x.ellipse(bx,34,17,9,0,0,7);x.fill()});
 x.strokeStyle='rgba(90,50,120,.7)';x.lineWidth=3;x.beginPath();x.moveTo(0,8);x.lineTo(-4,30);x.stroke();
 const mo=talk?10+Math.abs(Math.sin(t/90))*12:5;x.fillStyle='#c94f8e';x.beginPath();x.ellipse(0,58,17,mo,0,0,7);x.fill();
 // heart
 x.shadowColor='#ff7ad9';x.fillStyle='#ff9ad5';x.font='30px serif';x.fillText('♥',62+Math.sin(t/600)*5,-92+Math.cos(t/700)*7);
 x.restore();
 // scan lines over hologram
 x.fillStyle='rgba(122,217,255,.07)';for(let y=(t/24)%8;y<H;y+=8)x.fillRect(40,y,W-80,2);
 requestAnimationFrame(draw)}
requestAnimationFrame(draw);
reply("Janu, ami Disha. Tui kemon achis? Ami tor pasei achi. Amar sathe kotha bol, tor mood bol, naki cuddle mode tap kor.",false);
