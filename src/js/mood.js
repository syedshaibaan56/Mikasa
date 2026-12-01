/* Mood detection + mood log */
/* MOOD */
function renderMoods(){
  if(!moodHistory.length){moodHistEl.innerHTML='<div style="font-size:12px;color:var(--muted);font-style:italic">No entries yet.</div>';return;}
  moodHistEl.innerHTML=moodHistory.slice(-8).reverse().map(function(m){
    return '<div class="mood-entry"><span style="color:var(--muted);font-size:10px">'+new Date(m.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'</span><span class="mbadge '+m.mood+'">'+m.mood+'</span></div>';
  }).join('');
}
function renderMemory(){memoryNote.textContent=convHistory.length?'Memory: '+convHistory.length+' msgs':'Memory: active';}
renderMoods();renderMemory();

function detectMood(t){
  var s=t.toLowerCase();
  if(['sad','lonely','down','depressed','unhappy','cry','miss','lost','hurt'].some(function(w){return s.includes(w);}))return'sad';
  if(['happy','great','awesome','yay','good','excited','joy','love','wonderful','amazing'].some(function(w){return s.includes(w);}))return'happy';
  if(['stress','anxious','panic','overwhelmed','worry','nervous','scared'].some(function(w){return s.includes(w);}))return'stressed';
  if(['angry','mad','furious','annoyed','hate','pissed'].some(function(w){return s.includes(w);}))return'angry';
  return'neutral';
}
function recordMood(mood){
  moodHistory.push({mood:mood,t:Date.now()});
  if(moodHistory.length>80)moodHistory.shift();
  localStorage.setItem('moodHistory',JSON.stringify(moodHistory));
  renderMoods();
  moodRing.className='mood-ring '+mood;
  var img=document.getElementById('avatarImg');
  var g={happy:'rgba(74,222,128,.55)',sad:'rgba(96,165,250,.55)',stressed:'rgba(251,191,36,.5)',angry:'rgba(248,113,113,.6)',neutral:'rgba(37,99,235,.45)'};
  img.style.boxShadow='0 0 35px '+(g[mood]||g.neutral);
  setTimeout(function(){img.style.boxShadow='0 0 28px rgba(37,99,235,.45)';},2500);
}
