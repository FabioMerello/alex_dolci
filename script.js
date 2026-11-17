(function(){
  // ====== DATI PRODOTTI: modifica qui nomi, descrizioni, prezzi e immagini ======
  // I prezzi sono ESEMPI: sostituiscili con quelli reali.
  var PRODOTTI=[
    {id:"p1",cat:"Torte",nome:"Torta personalizzata",desc:"Tema, gusti e decorazioni scelti insieme a te. Realizzata a mano su ordinazione.",prezzo:38,unita:"a partire da",img:"assets/img/prodotto-01.svg"},
    {id:"p2",cat:"Torte",nome:"Torta a due piani",desc:"Scenografica e pensata per cerimonie, battesimi e grandi occasioni.",prezzo:75,unita:"a partire da",img:"assets/img/prodotto-02.svg"},
    {id:"p3",cat:"Torte",nome:"Torta di compleanno",desc:"La classica torta di festa, con candeline e decorazione a tema.",prezzo:35,unita:"a partire da",img:"assets/img/prodotto-03.svg"},
    {id:"p4",cat:"Biscotti",nome:"Biscotti decorati",desc:"Biscotti fatti a mano e decorati uno a uno, in confezione regalo.",prezzo:18,unita:"box da 6",img:"assets/img/prodotto-04.svg"},
    {id:"p5",cat:"Biscotti",nome:"Biscotti a tema",desc:"Forme e colori per nascite, lauree, San Valentino e ricorrenze.",prezzo:24,unita:"box da 8",img:"assets/img/prodotto-05.svg"},
    {id:"p6",cat:"Dolcetti",nome:"Cupcake",desc:"Soffici cupcake con decorazione personalizzata.",prezzo:15,unita:"box da 4",img:"assets/img/prodotto-06.svg"},
    {id:"p7",cat:"Dolcetti",nome:"Tartellette alla frutta",desc:"Monoporzioni con crema e frutta di stagione.",prezzo:16,unita:"box da 4",img:"assets/img/prodotto-07.svg"},
    {id:"p8",cat:"Dolcetti",nome:"Vassoio di dolcetti",desc:"Assortimento di dolcetti per buffet e feste, composto sull'occasione.",prezzo:30,unita:"a partire da",img:"assets/img/prodotto-08.svg"}
  ];
  var WA="https://wa.me/message/IZJTPYRUTQX3O1",KEY="adc-carrello";
  var eur=function(n){return n.toLocaleString("it-IT",{style:"currency",currency:"EUR"});};
  var cart={};
  try{cart=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){cart={};}
  var save=function(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch(e){}};
  var byId=function(id){return PRODOTTI.filter(function(p){return p.id===id;})[0];};

  // menu
  var btn=document.querySelector(".menu-btn"),nav=document.querySelector(".nav");
  if(btn&&nav){
    btn.addEventListener("click",function(){var o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o);btn.setAttribute("aria-label",o?"Chiudi il menu":"Apri il menu");});
    nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-label","Apri il menu");}});
  }
  var y=document.getElementById("anno");if(y)y.textContent=new Date().getFullYear();

  // catalogo
  function card(p){return '<article class="prod"><img src="'+p.img+'" alt="'+p.nome+'" loading="lazy"><div class="b"><span class="cat">'+p.cat+'</span><h3>'+p.nome+'</h3><p>'+p.desc+'</p><div class="row"><div class="price"><small>'+p.unita+'</small>'+eur(p.prezzo)+'</div><button class="btn" data-add="'+p.id+'">Aggiungi</button></div></div></article>';}
  document.querySelectorAll("[data-products]").forEach(function(box){
    var lim=parseInt(box.getAttribute("data-products"),10)||PRODOTTI.length;
    var draw=function(cat){box.innerHTML=PRODOTTI.filter(function(p){return !cat||p.cat===cat;}).slice(0,lim).map(card).join("");};
    draw();
    document.querySelectorAll("[data-filter]").forEach(function(b){b.addEventListener("click",function(){
      document.querySelectorAll("[data-filter]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");draw(b.getAttribute("data-filter")||"");});});
  });

  // carrello
  var ov=document.createElement("div");ov.className="cart-ov";
  var panel=document.createElement("aside");panel.className="cart";panel.setAttribute("aria-label","Carrello");panel.setAttribute("aria-hidden","true");
  document.body.appendChild(ov);document.body.appendChild(panel);
  var toast=function(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove();},3500);};
  function msg(){
    var tot=0,r=["Ciao! Vorrei ordinare:"];
    Object.keys(cart).forEach(function(id){var p=byId(id);if(!p)return;tot+=p.prezzo*cart[id];r.push("- "+cart[id]+" x "+p.nome+" ("+p.unita+" "+eur(p.prezzo)+")");});
    r.push("Totale indicativo: "+eur(tot),"Data di ritiro desiderata: ","Allergie o intolleranze: ","Grazie!");
    return r.join("\n");
  }
  function render(){
    var ids=Object.keys(cart).filter(function(id){return byId(id)&&cart[id]>0;}),tot=0,n=0;
    var rows=ids.map(function(id){var p=byId(id),q=cart[id];tot+=p.prezzo*q;n+=q;return '<div class="line"><img src="'+p.img+'" alt=""><div><b>'+p.nome+'</b><span>'+p.unita+' '+eur(p.prezzo)+'</span></div><div class="qty"><button data-dec="'+id+'" aria-label="Diminuisci">-</button><span>'+q+'</span><button data-inc="'+id+'" aria-label="Aumenta">+</button></div></div>';}).join("");
    panel.innerHTML='<div class="cart-h"><h2>Il tuo ordine</h2><button class="x" data-close aria-label="Chiudi il carrello">&times;</button></div><div class="cart-b">'+(rows||'<p class="empty">Il carrello &egrave; vuoto. Scegli qualcosa dal catalogo.</p>')+'</div>'+(ids.length?'<div class="cart-f"><div class="tot"><span>Totale indicativo</span><span>'+eur(tot)+'</span></div><small>Prezzi indicativi: personalizzazioni e quantit&agrave; si confermano in chat. Pagamento e ritiro a Brusaporto (BG) si concordano con noi.</small><textarea readonly aria-label="Messaggio dell\'ordine">'+msg()+'</textarea><button class="btn" data-send>Invia l\'ordine su WhatsApp</button><button class="btn alt" data-copy>Copia il messaggio</button></div>':'');
    document.querySelectorAll(".count").forEach(function(c){c.textContent=n;});
  }
  function set(id,d){cart[id]=Math.max(0,(cart[id]||0)+d);if(!cart[id])delete cart[id];save();render();}
  function open(o){document.body.classList.toggle("cart-open",o);panel.setAttribute("aria-hidden",!o);if(o){var c=panel.querySelector("[data-close]");if(c)c.focus();}}
  function copy(t,ok){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){if(ok)toast("Messaggio copiato: incollalo nella chat di WhatsApp");},function(){});}}
  document.addEventListener("click",function(e){
    var t=e.target.closest("button");if(!t)return;
    if(t.dataset.add){set(t.dataset.add,1);toast("Aggiunto all'ordine");}
    else if(t.dataset.inc)set(t.dataset.inc,1);
    else if(t.dataset.dec)set(t.dataset.dec,-1);
    else if(t.hasAttribute("data-cart-open"))open(true);
    else if(t.hasAttribute("data-close"))open(false);
    else if(t.hasAttribute("data-copy"))copy(msg(),true);
    else if(t.hasAttribute("data-send")){copy(msg(),true);toast("Messaggio copiato: incollalo nella chat di WhatsApp");setTimeout(function(){window.open(WA,"_blank","noopener");},900);}
  });
  ov.addEventListener("click",function(){open(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")open(false);});
  render();
})();
