/* Message rendering + send flow + quick messages */
/* MESSAGES */
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function formatMsg(text){
  // preserve line breaks
  return esc(text).replace(/\n/g,'<br>');
}
function pushMessage(who,text){
  var div=document.createElement('div');
  div.className='msg '+who;
  var now=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  div.innerHTML='<div class="msg-who">'+(who==='user'?'You':companionName)+'</div><div class="bubble">'+formatMsg(text)+'</div><div class="msg-time">'+now+'</div>';
  chatEl.insertBefore(div,typingWrap);
  chatEl.scrollTop=chatEl.scrollHeight;
}
function pushMessageSilent(who,text){
  var div=document.createElement('div');
  div.className='msg '+who;
  var d=new Date();
  div.innerHTML='<div class="msg-who">'+(who==='user'?'You':companionName)+'</div><div class="bubble">'+formatMsg(text)+'</div><div class="msg-time">'+d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'</div>';
  div.style.animation='none';
  chatEl.insertBefore(div,typingWrap);
}
/* SEND */
async function sendMessage(){
  if(isLoading)return;
  var text=inputEl.value.trim();if(!text)return;
  isLoading=true;inputEl.value='';
  pushMessage('user',text);
  recordMood(detectMood(text));
  var reply=await callAI(text);
  pushMessage('bot',reply);
  recordMood(detectMood(reply));
  speakText(reply);
  isLoading=false;
}
sendBtn.addEventListener('click',sendMessage);
inputEl.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}});
/* QUICK */
document.querySelectorAll('[data-quick]').forEach(function(b){
  b.addEventListener('click',function(){inputEl.value=b.getAttribute('data-quick');sendMessage();});
});
