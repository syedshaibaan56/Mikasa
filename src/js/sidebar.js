/* Mobile sidebar toggle + collapsible sections */
var sidebarEl=document.querySelector('.sidebar'),menuBtn=document.getElementById('menuBtn'),sidebarOverlay=document.getElementById('sidebarOverlay');
if(menuBtn){
  menuBtn.addEventListener('click',function(){sidebarEl.classList.add('open');sidebarOverlay.classList.add('open');});
  sidebarOverlay.addEventListener('click',function(){sidebarEl.classList.remove('open');sidebarOverlay.classList.remove('open');});
  sidebarEl.addEventListener('click',function(e){
    if(e.target.closest('button') && window.innerWidth<=640) {
      setTimeout(function(){sidebarEl.classList.remove('open');sidebarOverlay.classList.remove('open');}, 150);
    }
  });
}

/* COLLAPSIBLE SECTIONS */
document.querySelectorAll('.sec-header').forEach(function(hdr){
  hdr.addEventListener('click',function(){
    var id=hdr.getAttribute('data-target');
    var body=document.getElementById(id);
    var chv=document.getElementById('chv-'+id);
    if(!body)return;
    var open=!body.classList.contains('collapsed');
    if(open){body.classList.add('collapsed');chv.classList.add('closed');}
    else{body.classList.remove('collapsed');chv.classList.remove('closed');}
  });
});
