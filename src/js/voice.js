/* Text-to-speech + microphone input */
/* VOICE LOAD */
function loadVoice(){
  var voices=speechSynthesis.getVoices();
  var pref=['Samantha','Karen','Victoria','Moira','Veena','Fiona','Tessa','Joanna','Kendra','Kimberly','Salli','Zira','Hazel','Susan'];
  for(var i=0;i<pref.length;i++){var v=voices.find(function(x){return x.name.includes(pref[i]);});if(v){femaleVoice=v;return;}}
  femaleVoice=voices.find(function(v){return v.lang.startsWith('en');})||voices[0];
}
if(speechSynthesis.onvoiceschanged!==undefined)speechSynthesis.onvoiceschanged=loadVoice;
loadVoice();
/* TTS */
ttsBtn.innerHTML=(ttsEnabled?'&#128266; Voice: On':'&#128263; Voice: Off');
ttsBtn.addEventListener('click',function(){
  ttsEnabled=!ttsEnabled;localStorage.setItem('ttsEnabled',ttsEnabled);
  ttsBtn.innerHTML=ttsEnabled?'&#128266; Voice: On':'&#128263; Voice: Off';
});
function speakText(text){
  if(!ttsEnabled||!('speechSynthesis' in window))return;
  if(!femaleVoice)loadVoice();
  var u=new SpeechSynthesisUtterance(text.replace(/[\u{1F000}-\u{1FFFF}]/gu,''));
  if(femaleVoice)u.voice=femaleVoice;
  u.lang='en-US';u.rate=0.92;u.pitch=1.08;
  speechSynthesis.cancel();speechSynthesis.speak(u);
}
/* MIC — click to start/stop */
function setupMic(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){micBtn.title='Not supported in this browser';micBtn.style.opacity='.4';return;}
  recognition=new SR();
  recognition.lang='en-US';recognition.interimResults=false;recognition.continuous=false;
  recognition.onstart=function(){
    isListening=true;micBtn.classList.add('listening');
    micStatus.style.display='block';statusText.textContent='Listening...';
  };
  recognition.onend=function(){
    isListening=false;micBtn.classList.remove('listening');
    micStatus.style.display='none';
    statusText.textContent=mode.charAt(0).toUpperCase()+mode.slice(1)+' \u00b7 Listening';
  };
  recognition.onerror=function(e){
    isListening=false;micBtn.classList.remove('listening');micStatus.style.display='none';
    statusText.textContent=mode.charAt(0).toUpperCase()+mode.slice(1)+' \u00b7 Listening';
    if(e.error!=='aborted')alert('Mic error: '+e.error);
  };
  recognition.onresult=function(e){
    var transcript=e.results[0][0].transcript;
    inputEl.value=transcript;
    sendMessage();
  };
  micBtn.addEventListener('click',function(){
    if(isListening){recognition.stop();}
    else{try{recognition.start();}catch(err){console.error(err);}}
  });
}
setupMic();
