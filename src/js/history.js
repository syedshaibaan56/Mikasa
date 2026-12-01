/* Saved chats, load, clear */
/* HISTORY */
function renderHistory(){
  var el=document.getElementById('historyList');
  if(!savedChats.length){el.innerHTML='<div style="font-size:12px;color:var(--muted);font-style:italic">No saved chats yet.</div>';return;}
  el.innerHTML=savedChats.slice().reverse().map(function(c,i){
    var idx=savedChats.length-1-i;
    return '<div class="hist-item" data-idx="'+idx+'"><div class="hi-date">'+new Date(c.t).toLocaleDateString()+' '+new Date(c.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'</div><div class="hi-preview">'+(c.preview||'Chat session')+'</div></div>';
  }).join('');
  el.querySelectorAll('.hist-item').forEach(function(item){
    item.addEventListener('click',function(){
      var idx=parseInt(item.getAttribute('data-idx'));
      loadChat(idx);
    });
  });
}
function saveCurrentChat(){
  if(!convHistory.length)return;
  var preview=convHistory[0]?convHistory[0].content.slice(0,40)+'...':'Chat session';
  savedChats.push({t:Date.now(),preview:preview,messages:JSON.parse(JSON.stringify(convHistory))});
  if(savedChats.length>20)savedChats.shift();
  localStorage.setItem('savedChats',JSON.stringify(savedChats));
  renderHistory();
  alert('Chat saved! \u2713');
}
function loadChat(idx){
  if(!confirm('Load this chat? Current chat will be saved first.'))return;
  saveCurrentChat();
  convHistory=JSON.parse(JSON.stringify(savedChats[idx].messages));
  localStorage.setItem('convHistory',JSON.stringify(convHistory));
  chatEl.innerHTML='';chatEl.appendChild(typingWrap);
  convHistory.forEach(function(m){pushMessageSilent(m.role==='user'?'user':'bot',m.content);});
  renderMemory();
}
renderHistory();
document.getElementById('saveHistBtn').addEventListener('click',saveCurrentChat);
/* CLEAR */
document.getElementById('clearBtn').addEventListener('click',function(){
  if(!confirm('Clear current chat and mood history?'))return;
  saveCurrentChat();
  convHistory=[];moodHistory=[];
  localStorage.removeItem('convHistory');localStorage.removeItem('moodHistory');
  renderMoods();renderMemory();
  chatEl.innerHTML='';chatEl.appendChild(typingWrap);
  pushMessage('bot',"Fresh start! \u2728 What\'s on your mind?");
});
