/* Rename companion, API key, chat modes */
/* NAMES */
function updateNames(){titleEl.textContent=companionName.toUpperCase();headerName.textContent=companionName.toUpperCase();}
updateNames();
titleEl.addEventListener('click',doRename);
document.getElementById('renameBtn').addEventListener('click',doRename);
function doRename(){var n=prompt('Name your companion:',companionName);if(n&&n.trim()){companionName=n.trim();localStorage.setItem('companionName',companionName);updateNames();}}
var apiBtn=document.getElementById('apiBtn');
if(apiBtn) apiBtn.addEventListener('click', function(){
  var key=prompt('Enter Gemini API Key (get one at aistudio.google.com):', localStorage.getItem('geminiApiKey') || '');
  if(key!==null) localStorage.setItem('geminiApiKey', key.trim());
});
/* MODES */
document.querySelectorAll('.mode-btn').forEach(function(btn){
  if(btn.getAttribute('data-mode')===mode)btn.classList.add('active');
  btn.addEventListener('click',function(){
    mode=btn.getAttribute('data-mode');
    document.querySelectorAll('.mode-btn').forEach(function(b){b.classList.remove('active');});
    btn.classList.add('active');
    statusText.textContent=mode.charAt(0).toUpperCase()+mode.slice(1)+' \u00b7 Listening';
    localStorage.setItem('mode',mode);
  });
});
