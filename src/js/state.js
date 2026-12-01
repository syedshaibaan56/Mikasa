/* DOM refs + persisted state (loaded first) */
var chatEl=document.getElementById('chat'),inputEl=document.getElementById('input'),
    sendBtn=document.getElementById('sendBtn'),typingWrap=document.getElementById('typingWrap'),
    moodHistEl=document.getElementById('moodHistory'),statusText=document.getElementById('statusText'),
    memoryNote=document.getElementById('memoryNote'),headerName=document.getElementById('headerName'),
    titleEl=document.getElementById('companionTitle'),moodRing=document.getElementById('moodRing'),
    ttsBtn=document.getElementById('ttsBtn'),micBtn=document.getElementById('micBtn'),
    micStatus=document.getElementById('micStatus');

var companionName=localStorage.getItem('companionName')||'Mikasa';
var convHistory=JSON.parse(localStorage.getItem('convHistory')||'[]');
var moodHistory=JSON.parse(localStorage.getItem('moodHistory')||'[]');
var savedChats=JSON.parse(localStorage.getItem('savedChats')||'[]');
var mode=localStorage.getItem('mode')||'casual';
var ttsEnabled=localStorage.getItem('ttsEnabled')!=='false';
var isLoading=false,femaleVoice=null,recognition=null,isListening=false;
