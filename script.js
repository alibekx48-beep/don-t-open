var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var cur=0,timer=null,chosenTime='',fliers=[],autoYes=false;

// character in every card
$$('[data-hero]').forEach(function(c){c.insertBefore($('#hero').content.cloneNode(true),c.firstChild)});
document.addEventListener('pointermove',function(e){
  $$('.pup').forEach(function(p){
    var r=p.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(4,d/30);
    p.style.transform='translate('+dx/d*k+'px,'+dy/d*k+'px)';
  });
});

function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function flash(){vib([120,60,120]);document.body.classList.add('bad');setTimeout(function(){document.body.classList.remove('bad')},650)}
function note(t){var n=$('#note');n.textContent=t;n.classList.add('show')}

function go(n){
  fliers.forEach(function(f){f.b.remove();f.ph.remove()});fliers=[];
  clearInterval(timer);
  $$('.page').forEach(function(p){p.classList.remove('on')});
  $('#p'+n).classList.add('on');cur=n;
  if(n==2)startCountdown();
  if(n==5)finale();
}
$$('[data-go]').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.go)})});

// dodging buttons
function fly(b,bad){
  if(b.classList.contains('busy'))return;
  if(!b.classList.contains('fly')){
    var r=b.getBoundingClientRect(),ph=document.createElement('span');
    ph.className='ph';ph.style.width=r.width+'px';ph.style.height=r.height+'px';
    b.parentNode.insertBefore(ph,b);document.body.appendChild(b);
    b.classList.add('fly');b.style.left=r.left+'px';b.style.top=r.top+'px';
    fliers.push({b:b,ph:ph});
  }
  var w=b.offsetWidth,h=b.offsetHeight,x,y,t=0;
  do{x=10+Math.random()*(innerWidth-w-20);y=60+Math.random()*(innerHeight-h-130);t++}
  while(t<12&&Math.hypot(x-parseFloat(b.style.left),y-parseFloat(b.style.top))<120);
  b.style.left=x+'px';b.style.top=y+'px';
}
$$('.dodge').forEach(function(b){
  var bad=b.hasAttribute('data-bad');
  function hit(e){e.preventDefault();e.stopPropagation();if(bad)flash();else vib(60);fly(b,bad)}
  b.addEventListener('pointerdown',hit);
  b.addEventListener('touchstart',hit,{passive:false});
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation()});
});
document.addEventListener('pointermove',function(e){
  if(e.pointerType==='touch')return;
  $$('.dodge').forEach(function(b){
    if(!b.closest('.page.on')&&!b.classList.contains('fly'))return;
    if(b.classList.contains('fly')&&!$('#p'+cur).querySelector('.card'))return;
    var r=b.getBoundingClientRect();
    if(Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2))<Math.max(r.width,70)*.9){fly(b,b.hasAttribute('data-bad'))}
  });
});

// Ha page: 10 s countdown, auto-yes
function startCountdown(){
  var s=10;$('#cd').textContent=s;
  timer=setInterval(function(){
    s--;$('#cd').textContent=s;
    if(s<=0){
      clearInterval(timer);
      autoYes=true;note('10 soniya ichida javob bermading, shuning uchun men sening oʻrningga “Ha” deb yozdim 😉💕');
      setTimeout(function(){go(3)},900);
    }
  },1000);
}
$('[data-yes]').addEventListener('click',function(){autoYes=false;note('Ha dedingiz, rahmat! 🥰')});

// time chips
['14:00','14:30','15:00','15:30','16:00','16:30','17:00'].forEach(function(t){
  var b=document.createElement('button');b.className='glass';b.textContent=t;
  b.onclick=function(){
    $$('#chips .glass').forEach(function(x){x.classList.remove('sel')});
    b.classList.add('sel');chosenTime=t;vib(30);
    var ok=$('#timeOk');ok.disabled=false;ok.style.opacity=1;
  };
  $('#chips').appendChild(b);
});
$('#timeOk').onclick=function(){if(chosenTime)go(4)};

// finale
function love(){
  var h=document.createElement('div');h.className='heart';h.textContent=['💖','💗','💕','✨','🌸'][Math.random()*5|0];
  h.style.left=Math.random()*100+'vw';h.style.fontSize=14+Math.random()*22+'px';
  h.style.animationDuration=6+Math.random()*6+'s';document.body.appendChild(h);
  setTimeout(function(){h.remove()},12500);
}
function finale(){
  $('#ft').textContent=chosenTime;
  var msg='Taklifnomaga javobim 💌\nKayfiyatim: Yaxshi\nUchrashuvga: Ha'+(autoYes?' (10 soniyada javob bermadim, avtomatik “Ha” berildi 😄)':'')+'\nVaqt: '+chosenTime+'\nJoy: telefonda kelishamiz 💖';
  $('#tg').href='https://t.me/xudoyqulovvu?text='+encodeURIComponent(msg);
  for(var i=0;i<30;i++)setTimeout(love,i*80);
  vib([80,40,80,40,200]);
}
setInterval(love,900);
