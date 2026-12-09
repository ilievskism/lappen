/* Legger en liten «‹ Lappen»-linje øverst på hver side, så du alltid kommer tilbake til forsiden. */
(function(){
  try{
    var titles={"ovelse.html":"Kjøretur","teori.html":"Teori","trinn.html":"Trinnsjekk","skilt.html":"Skilt og lamper"};
    var f=(location.pathname.split("/").pop()||"");
    var bar=document.createElement("div");bar.className="hubbar";
    bar.innerHTML='<a href="./"><span aria-hidden="true">‹</span><span class="hb-dot" aria-hidden="true"></span>Lappen</a><span class="hb-t"></span>';
    bar.querySelector(".hb-t").textContent=titles[f]||"";
    document.body.prepend(bar);
  }catch(e){}
})();
