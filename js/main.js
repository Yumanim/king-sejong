/* =========================================================
   세종대왕 학습 자료 - 동작 파일
   메뉴, 돌아가기 버튼, 체험 ①~⑧처럼 '눌렀을 때 어떻게 움직일지'를 적어요.
   index.html의 <head>에서 defer로 불러오므로, 화면(HTML)을 다 읽은 뒤에 실행돼요.
   ========================================================= */

(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){
  var n=document.createElementNS(NS,tag);
  for(var k in attrs)n.setAttribute(k,attrs[k]);
  if(parent)parent.appendChild(n);
  return n;
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function setMsg(node,text,kind){node.textContent=text;node.className='msg'+(kind?' '+kind:'')}

/* 묶음 메뉴: 스크롤 위치에 맞춰 묶음과 세부 번호를 표시해요 */
var tabs=[].slice.call(document.querySelectorAll('.tabs a'));
var subs=[].slice.call(document.querySelectorAll('.subnav'));
var subLinks=[].slice.call(document.querySelectorAll('.subnav a'));
var marks=[];
subs.forEach(function(s){
  var g=s.dataset.group,list=[].slice.call(s.querySelectorAll('a'));
  marks.push({a:list[0],el:document.getElementById(g),g:g});   /* 묶음 제목에 닿으면 그 묶음의 첫 번호를 켜요 */
  list.forEach(function(a){marks.push({a:a,el:document.querySelector(a.getAttribute('href')),g:g})});
});
function navUpdate(){
  var line=(document.querySelector('.nav').offsetHeight||0)+40,cur=marks[0];
  marks.forEach(function(m){if(m.el.getBoundingClientRect().top<=line)cur=m});
  var atEnd=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;
  if(atEnd)cur=marks[marks.length-1];
  tabs.forEach(function(t){
    var on=t.dataset.group===cur.g;
    t.classList.toggle('on',on);
    if(on)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current');
  });
  subs.forEach(function(s){s.hidden=s.dataset.group!==cur.g});
  subLinks.forEach(function(a){
    var on=a===cur.a;
    a.classList.toggle('on',on);
    if(on){
      a.setAttribute('aria-current','true');
      var box=a.closest('.subnav');
      box.scrollLeft=a.offsetLeft-(box.clientWidth-a.offsetWidth)/2;
    }else a.removeAttribute('aria-current');
  });
}
var navTick=false;
function navQueue(){
  if(navTick)return;
  navTick=true;
  requestAnimationFrame(function(){navTick=false;navUpdate()});
}
window.addEventListener('scroll',navQueue,{passive:true});
window.addEventListener('resize',navQueue);
navUpdate();

/* 돌아가기: 페이지 안에서 이동할 때 보던 자리를 기억해요.
   체험 중에 페이지 길이가 바뀌어도 어긋나지 않도록 숫자 대신 그 자리의 요소를 기준으로 삼아요. */
var trail=[],returnBtn=$('return-btn');
function placeName(el){
  if(el.matches('.ach-card'))return el.querySelector('h3').textContent;
  if(el.matches('.sec'))return el.querySelector('h2').lastChild.textContent;
  if(el.matches('.group-head'))return el.querySelector('h2').textContent;
  return '처음';
}
function placeNow(link){
  var el=link.closest('.ach-card,.sec');
  if(!el){
    var line=document.querySelector('.nav').getBoundingClientRect().bottom+8;
    var hit=null,passed=null;
    document.querySelectorAll('.group-head,.sec,.ach-card').forEach(function(x){
      var r=x.getBoundingClientRect();
      if(r.top>line)return;
      passed=x;
      if(r.bottom>line)hit=x;
    });
    el=hit||passed||document.documentElement;
  }
  return {el:el,top:el.getBoundingClientRect().top};
}
function trailShow(){
  var last=trail[trail.length-1];
  returnBtn.hidden=!last;
  document.body.classList.toggle('has-return',!!last);
  if(last)returnBtn.textContent='↩ 돌아가기 · '+placeName(last.el);
}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a)return;
  var target=document.querySelector(a.getAttribute('href'));
  if(!target)return;
  var navBottom=document.querySelector('.nav').getBoundingClientRect().bottom;
  var move=target.getBoundingClientRect().top-navBottom;
  if(Math.abs(move)<40)return;                       /* 이미 그 자리예요 */
  settleId++;
  var last=trail[trail.length-1];
  if(last&&last.el===target){
    trail.pop();                                     /* 📖 링크로 왔던 카드에 돌아간 경우예요 */
  }else{
    trail.push(placeNow(a));
    if(trail.length>20)trail.shift();
  }
  trailShow();
});
returnBtn.onclick=function(){
  var last=trail.pop();
  if(!last)return;
  settle(last);
  trailShow();
};
/* 바로 이동한 뒤, 사진이 불러와져 높이가 바뀌어도 자리가 어긋나지 않게 잠시 맞춰요 */
var settleId=0;
function settle(place){
  var id=++settleId,start=performance.now();
  (function fix(){
    if(id!==settleId)return;
    var d=place.el.getBoundingClientRect().top-place.top;
    if(Math.abs(d)>1)window.scrollBy({top:d,behavior:'instant'});
    if(performance.now()-start<1200)requestAnimationFrame(fix);
  })();
}
['wheel','touchstart','keydown'].forEach(function(n){
  window.addEventListener(n,function(){settleId++},{passive:true});
});

/* ① 한글 있는 세상 / 없는 세상 */
function world(on){
  $('w-on').setAttribute('aria-pressed',on);
  $('w-off').setAttribute('aria-pressed',!on);
  document.querySelectorAll('.sign b').forEach(function(b){b.textContent=on?b.dataset.ko:b.dataset.hj});
  $('w-msg').hidden=on;
}
$('w-on').onclick=function(){world(true)};
$('w-off').onclick=function(){world(false)};

/* ② 발음 기관 맞히기 */
var ORGANS=[
 {l:'ㄱ',name:'혀뿌리',why:'ㄱ은 혀뿌리가 목구멍을 막는 모양이에요.',
  svg:'<path d="M20 52C40 34 78 34 98 54V96" fill="none" stroke="#cfd3e2" stroke-width="4"/><path d="M34 58H88V92" fill="none" stroke="#ef7666" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>'},
 {l:'ㄴ',name:'혀끝',why:'ㄴ은 혀끝이 윗잇몸에 닿는 모양이에요.',
  svg:'<path d="M20 44C40 30 78 32 98 54V96" fill="none" stroke="#cfd3e2" stroke-width="4"/><path d="M34 44V78H90" fill="none" stroke="#ef7666" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>'},
 {l:'ㅁ',name:'입술',why:'ㅁ은 입 모양을 본떴어요.',
  svg:'<rect x="30" y="26" width="60" height="48" rx="9" fill="#3a1d2a" stroke="#ef7666" stroke-width="10"/>'},
 {l:'ㅅ',name:'이',why:'ㅅ은 뾰족한 이 모양을 본떴어요.',
  svg:'<path d="M18 22H102" stroke="#ef7666" stroke-width="10" stroke-linecap="round"/><path d="M60 26L30 84H90Z" fill="#f8f3e6" stroke="#cfd3e2" stroke-width="3" stroke-linejoin="round"/>'},
 {l:'ㅇ',name:'목구멍',why:'ㅇ은 둥근 목구멍 모양을 본떴어요.',
  svg:'<path d="M34 8V92M86 8V92" stroke="#cfd3e2" stroke-width="4"/><circle cx="60" cy="50" r="19" fill="#3a1d2a" stroke="#ef7666" stroke-width="9"/>'}
];
var mSel=null,mDone=0;
function matchInit(){
  mSel=null;mDone=0;$('m-score').textContent='0 / 5';setMsg($('m-msg'),'');
  var L=$('m-letters'),O=$('m-organs');L.innerHTML='';O.innerHTML='';
  ORGANS.forEach(function(o){
    var b=document.createElement('button');
    b.type='button';b.className='letter';b.textContent=o.l;b.dataset.l=o.l;
    b.onclick=function(){
      if(b.classList.contains('done'))return;
      L.querySelectorAll('.letter').forEach(function(x){x.classList.remove('sel')});
      b.classList.add('sel');mSel=o.l;
      setMsg($('m-msg'),o.l+'을 골랐어요. 이제 그림을 눌러요.');
    };
    L.appendChild(b);
  });
  shuffle(ORGANS).forEach(function(o){
    var b=document.createElement('button');
    b.type='button';b.className='organ';b.dataset.l=o.l;
    b.innerHTML='<svg viewBox="0 0 120 100" aria-hidden="true">'+o.svg+'</svg><span>'+o.name+'</span>';
    b.onclick=function(){
      if(b.classList.contains('done'))return;
      if(!mSel){setMsg($('m-msg'),'먼저 위의 글자를 골라요.');return}
      if(mSel===o.l){
        b.classList.add('done');
        b.querySelector('span').textContent=o.l+' · '+o.name;
        var lb=L.querySelector('[data-l="'+o.l+'"]');
        lb.classList.remove('sel');lb.classList.add('done');
        mSel=null;mDone++;$('m-score').textContent=mDone+' / 5';
        setMsg($('m-msg'),mDone===5?'다 맞혔어요! '+o.why:'맞아요! '+o.why,'ok');
      }else{
        b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
        setMsg($('m-msg'),'다시 생각해 봐요. 소리 낼 때 어디가 움직이나요?','bad');
      }
    };
    O.appendChild(b);
  });
}
$('m-reset').onclick=matchInit;
matchInit();

/* ② 글자 만들기: 유니코드 공식 0xAC00 + (초성*21 + 중성)*28 + 종성 */
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
var JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
var JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
var VC={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'};
var JC={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
var JSPLIT={};Object.keys(JC).forEach(function(k){JSPLIT[JC[k]]=k.split('')});
function syll(c,v,j){return 0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+JONG.indexOf(j||'')}
function compose(list){
  var out=[],c='',v='',j='',last=null;
  function flush(){
    if(c&&v){var code=syll(c,v,j);out.push(String.fromCharCode(code));last={c:c,v:v,j:j,code:code}}
    else if(c||v)out.push(c||v);
    c='';v='';j='';
  }
  list.forEach(function(x){
    if(JUNG.indexOf(x)>=0){
      if(j){
        var parts=JSPLIT[j]||['',j];   /* 받침이 다음 글자의 첫소리로 넘어가요 */
        j=parts[0];flush();c=parts[1];v=x;
      }else if(v&&VC[v+x]){v=VC[v+x]}
      else if(c&&!v){v=x}
      else{flush();v=x}
    }else{
      if(c&&v){
        if(!j&&JONG.indexOf(x)>0){j=x}
        else if(j&&JC[j+x]){j=JC[j+x]}
        else{flush();c=x}
      }else{flush();c=x}
    }
  });
  flush();
  return {text:out.join(''),last:last};
}
var typed=[];
function typedRender(){
  var r=compose(typed);
  $('k-out').textContent=r.text||' ';
  $('k-seq').textContent=typed.join(' + ');
  if(r.last){
    var l=r.last;
    $('k-code').textContent='‘'+String.fromCharCode(l.code)+'’의 번호: 44032 + ('+CHO.indexOf(l.c)+' × 21 + '+JUNG.indexOf(l.v)+') × 28 + '+JONG.indexOf(l.j)+' = '+l.code;
  }else $('k-code').textContent='컴퓨터는 글자 번호를 공식으로 계산해요.';
}
function makeKeys(box,list,cls){
  list.forEach(function(x){
    var b=document.createElement('button');
    b.type='button';b.className='key-b'+cls;b.textContent=x;
    b.onclick=function(){if(typed.length<24){typed.push(x);typedRender()}};
    box.appendChild(b);
  });
}
makeKeys($('k-cons'),'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ'.split(''),'');
makeKeys($('k-vow'),'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅔㅒㅖ'.split(''),' v');
$('k-back').onclick=function(){typed.pop();typedRender()};
$('k-clear').onclick=function(){typed=[];typedRender()};
$('k-demo').onclick=function(){typed=['ㅅ','ㅔ','ㅈ','ㅗ','ㅇ'];typedRender()};

/* ③ 앙부일구: 위도 37.5도, 춘분·추분의 해 길을 계산해 그림자를 그려요 */
(function(){
  var svg=$('sun-svg'),CX=240,CY=205,R=165;
  var PHI=37.5*Math.PI/180,VA=68*Math.PI/180,sA=Math.sin(VA),cA=Math.cos(VA);
  var EPS=23.44*Math.PI/180;
  function sun(h,d){
    var H=(h-12)*15*Math.PI/180,cd=Math.cos(d),sd=Math.sin(d);
    return {x:-cd*Math.sin(H),
            y:Math.cos(PHI)*sd-Math.sin(PHI)*cd*Math.cos(H),
            z:Math.sin(PHI)*sd+Math.cos(PHI)*cd*Math.cos(H)};
  }
  function shadow(h,d){var s=sun(h,d);return {x:-s.x,y:-s.y,z:-s.z}}
  function proj(p){return [CX+R*p.x,CY-R*(p.y*sA+p.z*cA)]}
  function pathOf(pts){return pts.map(function(p,i){var q=proj(p);return (i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('')}
  var defs=el('defs',{},svg);
  var clip=el('clipPath',{id:'rimClip'},defs);
  el('ellipse',{cx:CX,cy:CY,rx:R,ry:R*sA},clip);
  var g=el('radialGradient',{id:'bowlG',cx:'50%',cy:'60%',r:'60%'},defs);
  el('stop',{offset:'0%','stop-color':'#e3cf9c'},g);
  el('stop',{offset:'100%','stop-color':'#a98a4f'},g);

  [[-.72,.86],[.72,.86]].forEach(function(p){
    var x=CX+R*p[0],y=CY+R*p[1];
    el('path',{d:'M'+(x-13)+' '+(y-30)+'L'+(x-18)+' '+(y+26)+'H'+(x+18)+'L'+(x+13)+' '+(y-30)+'Z',fill:'#4a3b28'},svg);
  });
  el('path',{d:'M'+(CX-R)+' '+CY+'A'+R+' '+R+' 0 0 0 '+(CX+R)+' '+CY+'Z',fill:'#5c4830'},svg);
  el('ellipse',{cx:CX,cy:CY,rx:R+7,ry:R*sA+7,fill:'#f2c14e'},svg);
  el('ellipse',{cx:CX,cy:CY,rx:R,ry:R*sA,fill:'url(#bowlG)'},svg);

  var grid=el('g',{'clip-path':'url(#rimClip)',fill:'none',stroke:'#5c4830'},svg);
  for(var i=0;i<13;i++){
    var lam=(-90+i*15)*Math.PI/180,d=Math.asin(Math.sin(EPS)*Math.sin(lam)),pts=[];
    for(var h=4;h<=20;h+=.25){var p=shadow(h,d);if(p.z<=0.005)pts.push(p)}
    el('path',{d:pathOf(pts),'stroke-width':i===6?2:1,opacity:i===6?.95:.55},grid);
  }
  var LINES=[6,8,10,12,14,16,18];
  LINES.forEach(function(h){
    var pts=[];
    for(var dd=-EPS;dd<=EPS+.001;dd+=EPS/8){var p=shadow(h,dd);if(p.z<=0.005)pts.push(p)}
    el('path',{d:pathOf(pts),'stroke-width':1.6},grid);
  });

  var gnoBase={x:0,y:-Math.cos(PHI),z:-Math.sin(PHI)};
  var shadowLine=el('path',{fill:'none',stroke:'#1a1420','stroke-width':6,'stroke-linecap':'round',opacity:.72,'clip-path':'url(#rimClip)'},svg);
  var gq=proj(gnoBase);
  el('line',{x1:gq[0],y1:gq[1],x2:CX,y2:CY,stroke:'#2a3566','stroke-width':5,'stroke-linecap':'round','clip-path':'url(#rimClip)'},svg);
  var tip=el('circle',{r:7,fill:'#c0392b',stroke:'#f8f3e6','stroke-width':2},svg);

  var ANIMALS=[['묘','卯','🐰','토끼'],['진','辰','🐲','용'],['사','巳','🐍','뱀'],['오','午','🐴','말'],['미','未','🐑','양'],['신','申','🐵','원숭이'],['유','酉','🐔','닭']];
  var labels=LINES.map(function(h,i){
    /* 시각선은 양 끝에서 촘촘하므로 그림은 그릇 아래쪽에 고르게 놓고 가는 선으로 이어요 */
    var a=(192+i*26)*Math.PI/180,px=CX+R*.8*Math.cos(a),py=CY-R*.8*sA*Math.sin(a);
    var end=proj(shadow(h,EPS*(h===6||h===18?.5:1)));
    el('line',{x1:end[0],y1:end[1],x2:px,y2:py,stroke:'#5c4830','stroke-width':1.2,'stroke-dasharray':'3 3'},svg);
    var gr=el('g',{transform:'translate('+px.toFixed(1)+' '+py.toFixed(1)+')'},svg);
    el('circle',{r:21,fill:'#1a1f3d',stroke:'#f2c14e','stroke-width':1.5},gr);
    var t=el('text',{'text-anchor':'middle',y:8,'font-size':23,fill:'#f8f3e6'},gr);
    t.textContent=ANIMALS[i][2];
    return {g:gr,t:t,ring:gr.firstChild};
  });

  var sunG=el('g',{},svg);
  el('circle',{r:21,fill:'#f2c14e',opacity:.3},sunG);
  el('circle',{r:14,fill:'#f2c14e'},sunG);
  var west=el('text',{x:10,y:CY+52,'font-size':22,fill:'#cfd3e2'},svg);west.textContent='서';
  var east=el('text',{x:470,y:CY+52,'text-anchor':'end','font-size':22,fill:'#cfd3e2'},svg);east.textContent='동';

  function fmt(h){
    var hh=Math.floor(h+1e-6),m=Math.round((h-hh)*60/6)*6;
    if(m===60){hh++;m=0}
    var pre=hh<12?'오전':(hh===12?'낮':'오후'),d=hh>12?hh-12:hh;
    return pre+' '+d+'시'+(m?' '+m+'분':'');
  }
  var useAni=true;
  function draw(h){
    var S=shadow(h,0),pts=[];
    var w=Math.acos(gnoBase.x*S.x+gnoBase.y*S.y+gnoBase.z*S.z),sw=Math.sin(w);
    for(var i=0;i<=24;i++){
      var t=i/24,a=Math.sin((1-t)*w)/sw,b=Math.sin(t*w)/sw;
      pts.push({x:a*gnoBase.x+b*S.x,y:a*gnoBase.y+b*S.y,z:a*gnoBase.z+b*S.z});
    }
    shadowLine.setAttribute('d',pathOf(pts));
    var q=proj(S);tip.setAttribute('cx',q[0]);tip.setAttribute('cy',q[1]);
    var s=sun(h,0);
    sunG.setAttribute('transform','translate('+(CX+s.x*212).toFixed(1)+' '+(CY-10-s.z*205).toFixed(1)+')');
    var idx=Math.max(0,Math.min(6,Math.floor((h-5)/2)));
    var a=ANIMALS[idx];
    labels.forEach(function(l,i){
      l.ring.setAttribute('fill',i===idx?'#c0392b':'#1a1f3d');
      l.ring.setAttribute('stroke-width',i===idx?3:1.5);
    });
    $('c-ani').textContent=useAni?a[2]:a[1];
    $('c-name').textContent=a[0]+'시 · '+a[3];
    var from=5+idx*2,to=from+2;
    function hr(x){return x<12?'오전 '+x+'시':(x===12?'낮 12시':(x===13?'오후 1시':'오후 '+(x-12)+'시'))}
    $('c-time').textContent='지금 '+fmt(h)+' · '+a[0]+'시는 '+hr(from)+'부터 '+hr(to)+'까지예요';
  }
  function labelMode(ani){
    useAni=ani;
    $('c-ani-on').setAttribute('aria-pressed',ani);
    $('c-txt-on').setAttribute('aria-pressed',!ani);
    labels.forEach(function(l,i){l.t.textContent=ani?ANIMALS[i][2]:ANIMALS[i][1]});
    draw(+$('c-range').value);
  }
  $('c-ani-on').onclick=function(){labelMode(true)};
  $('c-txt-on').onclick=function(){labelMode(false)};

  var playing=false,prev=0,cur=6;  /* 슬라이더는 0.1 단위로 잘리므로 시각을 따로 보관해요 */
  function setPlay(on){
    playing=on;$('c-play').textContent=on?'⏸ 멈춤':'▶ 하루 재생';
    if(on){prev=0;requestAnimationFrame(step)}
  }
  function step(t){
    if(!playing)return;
    if(prev){
      cur=Math.min(18,cur+Math.min(.1,(t-prev)/1000)*.7);
      $('c-range').value=cur;draw(cur);
      if(cur>=18){setPlay(false);return}
    }
    prev=t;requestAnimationFrame(step);
  }
  $('c-play').onclick=function(){
    if(!playing){
      cur=+$('c-range').value;
      if(cur>=18){cur=6;$('c-range').value=6;draw(6)}
    }
    setPlay(!playing);
  };
  $('c-range').oninput=function(){if(playing)setPlay(false);draw(+this.value)};
  draw(6);
})();

/* ④ 소리: Web Audio API */
var audio=null,soundOn=true;
function ac(){
  if(!soundOn)return null;
  var C=window.AudioContext||window.webkitAudioContext;
  if(!C)return null;
  if(!audio)audio=new C();
  if(audio.state==='suspended')audio.resume();
  return audio;
}
function tone(a,type,f,start,dur,vol,endF){
  var o=a.createOscillator(),g=a.createGain();
  o.type=type;o.frequency.setValueAtTime(f,start);
  if(endF)o.frequency.exponentialRampToValueAtTime(endF,start+dur);
  g.gain.setValueAtTime(.0001,start);
  g.gain.exponentialRampToValueAtTime(vol,start+.01);
  g.gain.exponentialRampToValueAtTime(.0001,start+dur);
  o.connect(g);g.connect(a.destination);o.start(start);o.stop(start+dur+.05);
}
/* 북채로 때리는 소리: 작은 스피커에서도 들리도록 짧은 잡음을 섞어요 */
function noise(a,start,dur,vol,freq){
  var n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);
  for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
  var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
  s.buffer=b;f.type='lowpass';f.frequency.value=freq;
  g.gain.setValueAtTime(vol,start);
  g.gain.exponentialRampToValueAtTime(.0001,start+dur);
  s.connect(f);f.connect(g);g.connect(a.destination);s.start(start);
}
var SOUNDS=[
  function(a,t){tone(a,'sine',520,t,1.9,.3);tone(a,'sine',1046,t,1.2,.13);tone(a,'sine',1570,t,.7,.06)},
  function(a,t){tone(a,'sine',230,t,.6,.42,110);tone(a,'triangle',340,t,.22,.32,150);noise(a,t,.14,.42,1800)},
  function(a,t){tone(a,'triangle',170,t,2.4,.3);tone(a,'sine',176,t,2.4,.2);tone(a,'sine',347,t,1.4,.09)}
];
function ring(i){var a=ac();if(a)SOUNDS[i](a,a.currentTime+.01)}

/* ④ 자격루 */
(function(){
  var END=11,T_WATER=5.2,T_LEVER=5.8,T_BALL=6.3,T_BALLEND=9.9;
  var HIT=[300,400,500],X0=250,X1=536;
  var t=0,playing=false,prev=0,hit=[false,false,false];
  var steps=[].slice.call($('j-steps').children);
  function clamp(x){return x<0?0:x>1?1:x}
  function ballX(tt){return X0+(X1-X0)*clamp((tt-T_BALL)/(T_BALLEND-T_BALL))}
  function ringAt(i){
    return T_BALL+(HIT[i]-X0)/(X1-X0)*(T_BALLEND-T_BALL);
  }
  function render(){
    var w=clamp(t/T_WATER);
    var jarTop=44+w*62;
    $('j-jar').setAttribute('y',jarTop);$('j-jar').setAttribute('height',138-jarTop);
    var level=345-w*145;
    $('j-water').setAttribute('y',level);$('j-water').setAttribute('height',370-level);
    $('j-rod').setAttribute('y',level-110);
    $('j-stream').setAttribute('y2',level);
    $('j-stream').setAttribute('opacity',t>0&&t<T_WATER?.9:0);
    var lv=clamp((t-T_WATER)/(T_LEVER-T_WATER));
    $('j-lever').setAttribute('transform','rotate('+(-9*lv)+' 224 98)');
    var x=ballX(t);
    $('j-ball').setAttribute('cx',x);
    $('j-ball').setAttribute('cy',100+(x-240)*.2013-12);
    for(var i=0;i<3;i++){
      var since=t-ringAt(i),on=since>=0&&since<1;
      var r=$('j-r'+i);
      r.setAttribute('opacity',on?(1-since).toFixed(2):0);
      var bx=[280,382,492][i],by=238;
      var sway=on?Math.sin(since*26)*(1-since)*5:0;
      $('j-i'+i).setAttribute('transform','rotate('+sway.toFixed(2)+' '+bx+' '+by+')');
    }
    var active=t<=0?-1:t<T_WATER*.25?0:t<T_BALL?1:t<ringAt(0)?2:t<ringAt(1)?3:t<ringAt(2)?4:5;
    if(t>=END)active=6;
    steps.forEach(function(li,i){
      li.classList.toggle('on',i===active);
      li.classList.toggle('past',i<active);
    });
  }
  var NAMES=['종이 울려요. 시를 알리는 소리예요.','북이 울려요. 경을 알리는 소리예요.','징이 울려요. 점을 알리는 소리예요.'];
  function setPlay(on){
    playing=on;
    $('j-play').textContent=on?'⏸ 멈춤':(t>0&&t<END?'▶ 계속':(t>=END?'▶ 다시 물 붓기':'▶ 물 붓기'));
    if(on){prev=0;requestAnimationFrame(step)}
  }
  function step(now){
    if(!playing)return;
    if(prev){
      t+=Math.min(.1,(now-prev)/1000);
      for(var i=0;i<3;i++){
        if(!hit[i]&&t>=ringAt(i)){hit[i]=true;ring(i);setMsg($('j-msg'),NAMES[i])}
      }
      if(t>=END){t=END;render();setMsg($('j-msg'),'사람의 손 없이 물의 힘만으로 소리가 났어요!','ok');setPlay(false);return}
      render();
    }
    prev=now;requestAnimationFrame(step);
  }
  function reset(){t=0;hit=[false,false,false];setMsg($('j-msg'),'');render()}
  $('j-play').onclick=function(){
    ac();
    if(t>=END)reset();
    if(!playing&&t===0)setMsg($('j-msg'),'위 항아리의 물이 아래 항아리로 흘러요.');
    setPlay(!playing);
  };
  $('j-reset').onclick=function(){playing=false;reset();setPlay(false)};
  $('j-sound').onclick=function(){
    soundOn=!soundOn;
    this.setAttribute('aria-pressed',soundOn);
    this.textContent=soundOn?'🔊 소리 켜짐':'🔇 소리 꺼짐';
  };
  render();
})();

/* ⑤ 측우기 */
(function(){
  var PX=20,BOTTOM=350;            /* 1치 = 20칸 */
  var ruler=$('r-ruler'),drops=[],dg=$('r-drops');
  el('rect',{x:226,y:38,width:56,height:312,fill:'#e8dcc0',rx:2},ruler);
  for(var i=0;i<=30;i++){
    var y=BOTTOM-i*10,major=i%2===0;
    el('line',{x1:226,y1:y,x2:major?246:236,y2:y,stroke:'#2a2318','stroke-width':major?2:1},ruler);
    if(major&&i>0){
      var tx=el('text',{x:276,y:y+6,'text-anchor':'end','font-size':17,fill:'#2a2318'},ruler);
      tx.textContent=i/2;
    }
  }
  var cap=el('text',{x:254,y:28,'text-anchor':'middle','font-size':16,fill:'#f8f3e6'},ruler);
  cap.textContent='주척(치)';
  for(var k=0;k<34;k++){
    var ln=el('line',{stroke:'#9ccbf0','stroke-width':2,opacity:0},dg);
    drops.push({n:ln,x:20+Math.random()*320,y:Math.random()*340,v:320+Math.random()*180});
  }
  var state='idle',amount=0,level=0,elapsed=0,prev=0,rainTime=3.6,count=0,right=0;
  function water(){
    var h=level*PX;
    $('r-water').setAttribute('y',BOTTOM-h);$('r-water').setAttribute('height',h);
  }
  function showDrops(on){drops.forEach(function(d){d.n.setAttribute('opacity',on?.7:0)})}
  function lock(on){
    $('r-chi').disabled=!on;$('r-pun').disabled=!on;$('r-check').disabled=!on;
  }
  function label(){
    $('r-play').textContent=state==='rain'?'⏸ 멈춤':(state==='pause'?'▶ 계속':'▶ 비 내리기');
    $('r-amt').disabled=state==='rain'||state==='pause';
  }
  function step(now){
    if(state!=='rain')return;
    if(prev){
      var dt=Math.min(.1,(now-prev)/1000);
      elapsed+=dt;
      level=amount*Math.min(1,elapsed/rainTime);
      water();
      drops.forEach(function(d){
        d.y+=d.v*dt;
        if(d.y>345){d.y=-20;d.x=20+Math.random()*320}
        d.n.setAttribute('x1',d.x);d.n.setAttribute('x2',d.x-2);
        d.n.setAttribute('y1',d.y);d.n.setAttribute('y2',d.y+14);
      });
      if(elapsed>=rainTime){
        level=amount;water();showDrops(false);state='done';label();lock(true);
        setMsg($('r-msg'),'비가 그쳤어요. 물 높이를 읽어 적어요.');
        $('r-chi').focus({preventScroll:true});
        return;
      }
    }
    prev=now;requestAnimationFrame(step);
  }
  function start(){
    var lv=+$('r-amt').value;
    amount=Math.min(14,lv*2+Math.floor(Math.random()*4)*.5);
    level=0;elapsed=0;water();
    $('r-chi').value='';$('r-pun').value='';
    lock(false);setMsg($('r-msg'),'비가 내려요.');
    run();
  }
  function run(){state='rain';prev=0;showDrops(true);label();requestAnimationFrame(step)}
  $('r-play').onclick=function(){
    if(state==='rain'){state='pause';label();setMsg($('r-msg'),'비를 잠시 멈췄어요.');return}
    if(state==='pause'){setMsg($('r-msg'),'비가 내려요.');run();return}
    start();
  };
  $('r-empty').onclick=function(){
    state='idle';level=0;amount=0;elapsed=0;water();showDrops(false);label();lock(false);
    $('r-chi').value='';$('r-pun').value='';
    setMsg($('r-msg'),'측우기를 비웠어요. 다시 비를 내려 봐요.');
  };
  function txt(v){
    var c=Math.floor(v+1e-6),p=Math.round((v-c)*10);
    return c+'치 '+p+'푼';
  }
  $('r-check').onclick=function(){
    var cs=$('r-chi').value,ps=$('r-pun').value;
    if(cs===''&&ps===''){setMsg($('r-msg'),'숫자를 적어 주세요.','bad');return}
    var mine=(+cs||0)+(+ps||0)/10;
    var okv=Math.abs(mine-amount)<.01;
    count++;if(okv)right++;
    var tb=$('r-log');tb.hidden=false;
    var tr=tb.tBodies[0].insertRow(0);
    [count,txt(mine),okv?txt(amount):'?',okv?'○ 정답':'✕ 다시'].forEach(function(v){tr.insertCell().textContent=v});
    if(okv){
      setMsg($('r-msg'),'정답이에요! '+txt(amount)+'을 기록했어요. 지금까지 '+right+'번 맞혔어요.','ok');
      lock(false);state='idle';label();
    }else{
      setMsg($('r-msg'),mine<amount?'실제 물은 그보다 많아요. 눈금을 다시 봐요.':'실제 물은 그보다 적어요. 눈금을 다시 봐요.','bad');
    }
  };
  label();
})();

/* ⑥ 뒤집는 카드 */
(function(){
  var CARDS=[
    ['글자','한자만 썼어요','백성 대부분은 글을 읽기 어려웠어요.','한글','배우기 쉬운 우리 글자가 생겨 글을 익힐 길이 열렸어요.'],
    ['시계','사람이 지켰어요','사람이 물시계를 지켜보며 시각을 알렸어요.','자격루','사람 대신 장치가 때를 맞춰 시각을 알렸어요.'],
    ['달력','중국 기준이었어요','중국을 기준으로 만든 역법을 썼어요.','칠정산','한양에서 본 하늘에 맞춘 역법을 갖게 되었어요.'],
    ['농사책','중국 책을 봤어요','우리 땅과 기후에 꼭 맞지 않았어요.','농사직설','우리 땅에서 쌓은 농부의 경험이 책이 되었어요.'],
    ['약','중국 약재에 기댔어요','구하기 어렵고 값이 비쌌어요.','향약집성방','우리 땅에서 나는 약재를 쓰는 의학책이 생겼어요.'],
    ['국경','북쪽이 불안했어요','여진족의 침입이 이어졌어요.','4군 6진','압록강과 두만강 쪽으로 나라의 터전을 넓혔어요.']
  ];
  var grid=$('f-grid');
  CARDS.forEach(function(c){
    var b=document.createElement('button');
    b.type='button';b.className='flip';b.setAttribute('aria-pressed','false');
    b.setAttribute('aria-label',c[0]+' 카드 뒤집기');
    b.innerHTML='<span class="inner"><span class="face f"><em>세종 전 · '+c[0]+'</em><b>'+c[1]+'</b><span>'+c[2]+'</span><i>눌러서 뒤집기</i></span>'+
      '<span class="face b"><em>세종 후 · '+c[0]+'</em><b>'+c[3]+'</b><span>'+c[4]+'</span><i>다시 누르면 앞면</i></span></span>';
    b.onclick=function(){
      b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
      syncAll();
    };
    grid.appendChild(b);
  });
  var cards=[].slice.call(grid.children);
  function allFlipped(){return cards.every(function(c){return c.getAttribute('aria-pressed')==='true'})}
  function syncAll(){$('f-all').textContent=allFlipped()?'모두 되돌리기':'모두 뒤집기'}
  $('f-all').onclick=function(){
    var to=!allFlipped();
    cards.forEach(function(c){c.setAttribute('aria-pressed',to)});
    syncAll();
  };
})();

/* ⑦ 공법 여론조사 */
(function(){
  var YES=98657,NO=74149,MAX=100000,DUR=2200,raf=0;
  function n(x){return Math.round(x).toLocaleString('ko-KR')+'명'}
  function count(){
    cancelAnimationFrame(raf);
    var start=0;
    function step(now){
      if(!start)start=now;
      var p=Math.min(1,(now-start)/DUR),e=1-Math.pow(1-p,3);
      $('v-yn').textContent=n(YES*e);$('v-nn').textContent=n(NO*e);
      $('v-yf').style.width=(YES/MAX*100*e)+'%';
      $('v-nf').style.width=(NO/MAX*100*e)+'%';
      if(p<1)raf=requestAnimationFrame(step);
      else{$('v-next').hidden=false;$('v-replay').hidden=false}
    }
    raf=requestAnimationFrame(step);
  }
  function vote(yes){
    setMsg($('v-msg'),(yes?'찬성을':'반대를')+' 골랐어요. 1430년 사람들은 어떻게 답했을까요?');
    count();
  }
  $('v-yes').onclick=function(){vote(true)};
  $('v-no').onclick=function(){vote(false)};
  $('v-replay').onclick=count;
  document.querySelectorAll('[data-king]').forEach(function(b){
    b.onclick=function(){
      var box=$('v-king');box.hidden=false;
      box.textContent=(b.dataset.king==='talk'?'세종과 같은 생각이에요! ':'그럴 수도 있어요. 하지만 세종은 다르게 했어요. ')+
        '찬성이 더 많았지만 남쪽의 경상도·전라도는 찬성이, 북쪽의 평안도·함길도는 반대가 많았어요. 땅이 기름진 곳과 땅이 거친 곳은 형편이 달랐거든요. 세종은 지역마다 의견이 갈린다며 바로 시행하지 않았어요.오랜 논의 끝에 1444년, 땅의 등급 6단계와 그해 농사 형편 9단계로 세금을 정했어요.';
    };
  });
})();

/* ⑧ 퀴즈 */
(function(){
  var Q=[
    {q:'세종 때 앙부일구는 글을 모르는 백성을 위해 시각을 어떻게 나타냈나요?',o:['동물 그림','숫자','색깔'],a:0,e:'12지신 동물 그림으로 나타내어 글을 몰라도 시각을 알 수 있었어요.'},
    {q:'『세종실록』에서 빗물의 양을 재는 연구를 한 사람은 누구인가요?',o:['장영실','세자(훗날 문종)','김종서'],a:1,e:'세자가 그릇에 빗물을 받아 양을 재 보았어요. 이 연구가 측우기로 이어졌어요.'},
    {q:'지금 남아 있는 자격루는 언제 다시 만든 것인가요?',o:['1434년 세종 때','1536년 중종 때','1910년대'],a:1,e:'처음 자격루는 1434년에 만들었고, 지금 남은 것은 1536년 중종 때 다시 만든 것의 일부예요.'},
    {q:'한글 자음 ㅁ은 무엇을 본떠 만들었나요?',o:['목구멍','이','입'],a:2,e:'ㅁ은 입 모양을 본떴어요.'},
    {q:'1430년 공법 의견 조사의 결과는 어땠나요?',o:['찬성이 더 많았어요','반대가 더 많았어요','똑같았어요'],a:0,e:'찬성 9만 8,657명, 반대 7만 4,149명이었어요. 그래도 세종은 더 의논했어요.'},
    {q:'『향약집성방』은 어떤 책인가요?',o:['농사 방법을 모은 책','우리 땅의 약재로 병을 고치는 책','달력을 계산하는 책'],a:1,e:'1433년에 펴낸 의학책이에요. 우리 땅에서 나는 약재를 다루었어요.'}
  ];
  var score=0,done=0;
  function update(){
    $('q-score').textContent=score+' / 6 맞혔어요';
    $('q-trophy').hidden=score!==6;
    var end=$('q-end');
    if(done===6){
      end.hidden=false;
      end.textContent=score===6?'🏆 만점이에요! 훌륭한 꼬마 역사학자예요.':'다 풀었어요! 틀린 문제의 해설을 다시 읽어 봐요.';
    }else end.hidden=true;
  }
  function init(){
    score=0;done=0;
    var list=$('q-list');list.innerHTML='';
    Q.forEach(function(item,i){
      var box=document.createElement('div');box.className='q';
      var p=document.createElement('p');p.className='qt';p.textContent=(i+1)+'. '+item.q;box.appendChild(p);
      var opts=document.createElement('div');opts.className='opts';box.appendChild(opts);
      var exp=document.createElement('p');exp.className='exp';exp.hidden=true;
      item.o.forEach(function(t,j){
        var b=document.createElement('button');b.type='button';b.className='opt';b.textContent=t;
        b.onclick=function(){
          var all=opts.querySelectorAll('.opt');
          all.forEach(function(x){x.disabled=true});
          all[item.a].classList.add('right');
          if(j===item.a)score++;else b.classList.add('wrong');
          done++;
          exp.hidden=false;
          exp.textContent=(j===item.a?'정답이에요! ':'아쉬워요. ')+item.e;
          update();
        };
        opts.appendChild(b);
      });
      box.appendChild(exp);list.appendChild(box);
    });
    update();
  }
  $('q-reset').onclick=init;
  init();
})();
})();
