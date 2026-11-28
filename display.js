import {firebaseConfig} from './firebase-config.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getDatabase,ref,onValue} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
const app=initializeApp(firebaseConfig),db=getDatabase(app);let state={timer:{elapsedMs:0,running:false}};const $=id=>document.getElementById(id);
const elapsed=()=>Math.max(0,(state.timer?.elapsedMs||0)+(state.timer?.running&&state.timer.startedAt?Date.now()-state.timer.startedAt:0));
const fmt=ms=>{let s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function render(){ $('homeRibbon').textContent=state.homeName||'HOME';$('awayRibbon').textContent=state.awayName||'AWAY';$('homeScore').textContent=state.homeScore??0;$('awayScore').textContent=state.awayScore??0;$('homeLogo').src=state.homeLogo||'/ovalbox-logo.png';$('awayLogo').src=state.awayLogo||'/ovalbox-logo.png';$('homeLogo').alt=(state.homeName||'Home')+' logo';$('awayLogo').alt=(state.awayName||'Away')+' logo';$('status').textContent=state.timer?.running?'LIVE':elapsed()>0?'PAUSED':'READY';}
onValue(ref(db,'match'),snap=>{state={...state,...(snap.val()||{})};render();},()=>{$('status').textContent='CONNECTION LOST';});
setInterval(()=>{$('timer').textContent=fmt(elapsed());$('status').textContent=state.timer?.running?'LIVE':elapsed()>0?'PAUSED':'READY';},200);
