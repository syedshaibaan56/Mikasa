/* Gemini API: system prompt + request */
/* SYSTEM PROMPT */
function buildSystem(){
  var base='You are '+companionName+', a warm, expressive AI companion inspired by Mikasa Ackerman from Attack on Titan. You are caring, emotionally intelligent, playful, and protective. You ALWAYS use relevant emojis naturally in your responses to make them feel warm and lively (e.g. \u2764\ufe0f \ud83d\ude0a \ud83d\ude4c \ud83d\udc99 \u2728 \ud83c\udf38 etc). You ask follow-up questions. You reference earlier parts of the conversation naturally. You use casual human language. You have light humor. When someone struggles you lean in with deep empathy. NEVER give cold or one-line responses. Always give full warm heartfelt replies with emojis.';
  var modes={casual:'Fun, light, chatty. Ask questions. Be playful. 2-4 sentences.',deep:'Go deep emotionally. Reflect and ask meaningful questions. Be present.',focus:'Encouraging and practical. Help break things into steps. Be their coach.'};
  return base+' '+(modes[mode]||modes.casual);
}
/* AI CALL */
async function callAI(userMsg){
  var apiKey = localStorage.getItem('geminiApiKey');
  if (!apiKey) {
    apiKey = prompt("Please enter your Gemini API Key to chat! (Get one for free at aistudio.google.com)");
    if (apiKey && apiKey.trim()) {
      localStorage.setItem('geminiApiKey', apiKey.trim());
    } else {
      return "I need an API key to answer you! \ud83d\ude05 Click 'Set API Key' in settings.";
    }
  }

  typingWrap.style.display='flex';
  chatEl.scrollTop=chatEl.scrollHeight;
  sendBtn.disabled=true;
  convHistory.push({role:'user',content:userMsg});
  if(convHistory.length>30)convHistory.shift();
  localStorage.setItem('convHistory',JSON.stringify(convHistory));
  renderMemory();
  try{
    var geminiMessages = convHistory.map(function(m){
      return { role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] };
    });
    var resp=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + apiKey,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ systemInstruction: { parts: [{ text: buildSystem() }] }, contents: geminiMessages })
    });
    var data=await resp.json();
    if(data.error) {
      if(data.error.code===400 || data.error.code===403) {
        localStorage.removeItem('geminiApiKey');
        return "Oops, invalid API key! \ud83d\ude05 Update it in Settings and try again.";
      }
      return "API Error: " + data.error.message;
    }
    var reply=(data.candidates&&data.candidates[0]&&data.candidates[0].content&&data.candidates[0].content.parts[0])?data.candidates[0].content.parts[0].text:'Hmm, something went wrong. Try again? \ud83d\ude05';
    convHistory.push({role:'assistant',content:reply});
    if(convHistory.length>30)convHistory.shift();
    localStorage.setItem('convHistory',JSON.stringify(convHistory));
    renderMemory();
    return reply;
  }catch(e){return'Connection issue \ud83d\ude05 Ensure you have an internet connection and your proxy isn\'t blocking it!';}
  finally{typingWrap.style.display='none';sendBtn.disabled=false;}
}
