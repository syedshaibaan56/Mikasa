/* Background particles + rotating quotes */
/* PARTICLES */
(function(){
  var c=document.getElementById('particles');
  for(var i=0;i<20;i++){
    var p=document.createElement('div');p.className='particle';
    p.style.cssText='left:'+(Math.random()*100)+'%;width:'+(1+Math.random()*2.5)+'px;height:'+(1+Math.random()*2.5)+'px;animation-duration:'+(9+Math.random()*14)+'s;animation-delay:'+(Math.random()*12)+'s;opacity:'+(0.1+Math.random()*0.3);
    c.appendChild(p);
  }
})();
/* QUOTES */
var quotes=["The world is cruel, but also beautiful. \u00b7 Mikasa","I can do it. I can fight. \u00b7 Mikasa","As long as I am alive, I will protect you. \u00b7 Mikasa","I am always on your side. \u00b7 Mikasa","Survive. No matter what it takes. \u00b7 Mikasa","Move forward. Keep moving forward. \u00b7 Mikasa"];
var qIdx=0,qBanner=document.getElementById('quoteBanner');
setInterval(function(){qIdx=(qIdx+1)%quotes.length;qBanner.style.opacity='0';setTimeout(function(){qBanner.textContent=quotes[qIdx];qBanner.style.opacity='1';},400);},8000);
