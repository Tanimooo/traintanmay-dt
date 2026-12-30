(function(){
window.__pre=[].slice.call(document.querySelectorAll('svg [data-b][transform],svg [data-move][transform],svg [data-rot][transform],svg [data-scale][transform],svg [data-spin][transform],svg [data-hi][transform]')).map(function(e){return e.outerHTML.slice(0,110)});
var T=window.__TL,tl=gsap.timeline({paused:true});
var num=function(s){return s.split(',').map(Number)};
T.scenes.forEach(function(s,i){tl.fromTo('.prog',{scaleX:i/T.scenes.length},{scaleX:(i+1)/T.scenes.length,duration:.6,ease:'power2.out',immediateRender:!i},s.start)});
T.scenes.forEach(function(s){
 var root=document.getElementById(s.id),inn=root.querySelector('.inner');
 // beat reference: "2" or "2+0.6"; 0 = scene start
 var at=function(r){var p=String(r).split('+'),i=+p[0];var t=i<=0?s.start:(s.beats[i-1]===undefined?s.beats[s.beats.length-1]:s.beats[i-1]);return t+p.slice(1).reduce(function(a,x){return a+(+x||0)},0)};
 tl.fromTo(inn,{opacity:0,x:50},{opacity:1,x:0,duration:.5,ease:'power3.out'},s.start);
 tl.to(inn,{opacity:0,x:-40,duration:.3,ease:'power2.in'},s.end-.3);
 root.querySelectorAll('[data-b]').forEach(function(e){
  var t=at(e.dataset.b)+(e.dataset.b=='0'?.25:0),f=e.dataset.fx||'up';
  if(f=='draw'){e.querySelectorAll('path,line,polyline,circle,rect,ellipse').forEach(d);if(!e.children.length)d(e);
   function d(p){p.setAttribute('pathLength',1);p.style.strokeDasharray='1 1';tl.fromTo(p,{strokeDashoffset:1},{strokeDashoffset:0,duration:+e.dataset.dur||1.2,ease:'power1.inOut'},t)}
   tl.fromTo(e,{opacity:0},{opacity:1,duration:.05},t);return}
  var from={up:{y:26},left:{x:-40},right:{x:40},fade:{},pop:{scale:.7,transformOrigin:'50% 50%'}}[f],to={up:{y:0},left:{x:0},right:{x:0},fade:{},pop:{scale:1}}[f];
  tl.fromTo(e,Object.assign({opacity:0},from),Object.assign({opacity:1,duration:.5,ease:f=='pop'?'back.out(1.7)':'power3.out'},to),t)});
 root.querySelectorAll('[data-out]').forEach(function(e){tl.to(e,{opacity:0,duration:.35},at(e.dataset.out))});
 root.querySelectorAll('[data-hi]').forEach(function(e){e.dataset.hi.split(';').forEach(function(b){tl.to(e,{scale:1.07,transformOrigin:'50% 50%',duration:.3,yoyo:true,repeat:1,ease:'power2.out'},at(b)+.1)})});
 var each=function(k,fn){root.querySelectorAll('[data-'+k+']').forEach(function(e){e.dataset[k].split(';').forEach(function(p){var q=p.split(':');fn(e,at(q[0]),q[1])})})};
 each('move',function(e,t,v){v=num(v);tl.to(e,{x:v[0],y:v[1],duration:v[2]||1.2,ease:'power2.inOut'},t)});
 each('rot',function(e,t,v){v=num(v);tl.to(e,{rotation:v[0],svgOrigin:v[1]+' '+v[2],duration:v[3]||1.2,ease:'power2.inOut'},t)});
 each('scale',function(e,t,v){v=num(v);tl.to(e,{scaleX:v[0],scaleY:v[1],svgOrigin:v[2]+' '+v[3],duration:v[4]||1.2,ease:'power2.inOut'},t)});
 each('fill',function(e,t,v){tl.to(e,{fill:v,duration:.8},t)});
 each('morph',function(e,t,v){tl.to(e,{attr:{d:v},duration:1.4,ease:'power2.inOut'},t)});
 root.querySelectorAll('[data-spin]').forEach(function(e){var v=num(e.dataset.spin),d=s.end-s.start;tl.fromTo(e,{rotation:0,svgOrigin:v[1]+' '+v[2]},{rotation:v[0]*d,duration:d,ease:'none'},s.start)});
 root.querySelectorAll('[data-dash]').forEach(function(e){var d=s.end-s.start;tl.fromTo(e,{strokeDashoffset:0},{strokeDashoffset:-(+e.dataset.dash)*d,duration:d,ease:'none'},s.start)});
 if(s.think){var k=s.think,L=root.querySelector('.tlayer'),R=root.querySelector('.rg'),ns=root.querySelectorAll('.n');
  tl.fromTo(root.querySelector('.think'),{opacity:0},{opacity:1,duration:.4},k.start-.4);
  tl.fromTo(R,{strokeDashoffset:0},{strokeDashoffset:1,duration:k.dur,ease:'none'},k.start);
  ns.forEach(function(n,i){tl.set(n,{opacity:1},i?k.start+i:k.start-.4);if(i<ns.length-1)tl.set(n,{opacity:0},k.start+i+1)});
  tl.to(L,{opacity:0,duration:.3},k.start+k.dur)}
});
tl.set({},{},T.total);
window.__timelines=window.__timelines||{};window.__timelines.main=tl;
})();
