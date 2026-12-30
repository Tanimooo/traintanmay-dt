// SVG helpers. All return strings. Colours: C.*
export const C={bg:'#0F172A',panel:'#16213A',panel2:'#1D2B4A',line:'#33476F',cyan:'#38BDF8',amber:'#F59E0B',green:'#34D399',red:'#FB7185',violet:'#A78BFA',ink:'#F1F5F9',mute:'#B4C2D9',steel:'#94A3B8',wood:'#C08A4E',dark:'#0B1222'};
export const esc=s=>String(s).replace(/&(?!\w+;|#)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export const shade=(hex,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(hex.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
const A=a=>a?' '+a:'';
/** full-width canvas is 1800x806; with `points` it is 1130x806 */
export const svg=(w,h,...c)=>`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${c.flat(9).join('')}</svg>`;
/** group; attr e.g. 'data-b="2"' */
export const g=(attr,...c)=>`<g${A(attr)}>${c.flat(9).join('')}</g>`;
/** text. s may contain \n for lines. o:{size,color,weight,anchor,attr,lh} */
export const text=(x,y,s,o={})=>{const z=o.size||28,l=String(s).split('\n'),lh=o.lh||z*1.25;return `<text x="${x}" y="${y}" font-size="${z}" font-weight="${o.weight||600}" text-anchor="${o.anchor||'middle'}" style="fill:${o.color||C.ink}"${A(o.attr)}>${l.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${esc(t)}</tspan>`).join('')}</text>`};
/** rounded box with centred text; the gate checks that text stays inside */
export const box=(x,y,w,h,s,o={})=>{const z=o.size||28,n=String(s).split('\n').length,lh=z*1.25;return `<g data-box${A(o.attr)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??14}" fill="${o.fill||C.panel2}" stroke="${o.stroke||C.cyan}" stroke-width="${o.sw??3}"/>${text(x+w/2,y+h/2-(n-1)*lh/2+z*.36,s,{...o,attr:''})}</g>`};
/** straight arrow */
export const arrow=(x1,y1,x2,y2,o={})=>{const a=Math.atan2(y2-y1,x2-x1),s=o.head||20,c=o.color||C.amber,p=d=>`${x2-s*Math.cos(a+d)},${y2-s*Math.sin(a+d)}`;return `<g${A(o.attr)}><line x1="${x1}" y1="${y1}" x2="${x2-s*.7*Math.cos(a)}" y2="${y2-s*.7*Math.sin(a)}" stroke="${c}" stroke-width="${o.w||6}"${o.dash?` stroke-dasharray="${o.dash}"`:''}/><polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="${c}"/></g>`};
/** callout: dot at (x,y), leader to (tx,ty), label there. side: 'l'|'r'|'t'|'b' = where the label sits relative to leader end */
export const label=(x,y,tx,ty,s,o={})=>{const z=o.size||26,sd=o.side||(tx>=x?'r':'l'),n=String(s).split('\n').length,lh=z*1.25;const X=sd=='r'?tx+10:sd=='l'?tx-10:tx,Y=sd=='t'?ty-12-(n-1)*lh:sd=='b'?ty+z+6:ty+z*.36-(n-1)*lh/2;return `<g${A(o.attr)} data-leader="${String(s).replace(/[\n"<>&]/g,' ').slice(0,40)}"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="${o.line||C.mute}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="${o.line||C.amber}"/>${text(X,Y,s,{...o,size:z,anchor:sd=='r'?'start':sd=='l'?'end':'middle',attr:''})}</g>`};
/** isometric projection of (x right-down, y left-down, z up) about origin ox,oy */
export const iso=(ox,oy,k=1)=>(x,y,z=0)=>[ox+(x-y)*.866*k,oy+(x+y)*.5*k-z*k];
const poly=(p,f,o)=>`<polygon points="${p.map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.sw??2}" stroke-linejoin="round"${o.op?` fill-opacity="${o.op}"`:''}/>`;
/** solid isometric cuboid. P=iso(ox,oy,k) ; at (x,y,z) size w(x) d(y) h(z) */
export const isoBox=(P,x,y,z,w,d,h,col=C.cyan,o={})=>`<g${A(o.attr)}>${poly([P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)],shade(col,.72),o)}${poly([P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)],shade(col,.5),o)}${poly([P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)],col,o)}</g>`;
/** upright shaded cylinder: centre cx, top y, radius r, height h */
export const cyl=(cx,y,r,h,col=C.steel,o={})=>{const e=o.e??r*.34;return `<g${A(o.attr)}><path d="M${cx-r},${y}V${y+h}A${r},${e} 0 0 0 ${cx+r},${y+h}V${y}Z" fill="${shade(col,.62)}" stroke="${C.dark}" stroke-width="2"/><path d="M${cx-r*.55},${y+e*.8}V${y+h+e*.8}" stroke="${shade(col,1.25)}" stroke-width="${r*.22}" opacity=".45"/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${e}" fill="${col}" stroke="${C.dark}" stroke-width="2"/></g>`};
/** shaded sphere */
export const ball=(x,y,r,col=C.cyan,attr='')=>`<g${A(attr)}><circle cx="${x}" cy="${y}" r="${r}" fill="${shade(col,.7)}"/><circle cx="${x-r*.12}" cy="${y-r*.14}" r="${r*.78}" fill="${col}"/><circle cx="${x-r*.34}" cy="${y-r*.36}" r="${r*.22}" fill="#fff" opacity=".7"/></g>`;
/** wavy polymer chain as beads from x1 to x2 at y */
export const chain=(x1,x2,y,o={})=>{let s='',p='';const st=o.step||38,am=o.amp??16;for(let x=x1,i=0;x<=x2;x+=st,i++){const yy=y+Math.sin(i*.9+(o.phase||0))*am;p+=(i?'L':'M')+x+','+yy;s+=ball(x,yy,o.r||12,o.color||C.cyan)}return `<g${A(o.attr)}><path d="${p}" fill="none" stroke="${shade(o.color||C.cyan,.6)}" stroke-width="7"/>${s}</g>`};
/** gear centred cx,cy */
export const gear=(cx,cy,r,n,col=C.steel,attr='')=>{let d='';for(let i=0;i<n;i++)for(const [f,R] of [[0,r],[.25,r],[.32,r*1.17],[.68,r*1.17],[.75,r]]){const a=(i+f)/n*6.28318;d+=(d?'L':'M')+(cx+R*Math.cos(a)).toFixed(1)+','+(cy+R*Math.sin(a)).toFixed(1)}return `<g${A(attr)}><path d="${d}Z" fill="${col}" stroke="${C.dark}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r*.28}" fill="${C.bg}"/></g>`};
/** diagonal-hatched cross-section fill: put hatch() once in the svg, then fill="url(#ID)" . IDs must be unique per scene */
export const hatch=(id,col=C.steel)=>`<defs><pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="${shade(col,.45)}"/><line x1="0" y1="0" x2="0" y2="16" stroke="${col}" stroke-width="5"/></pattern></defs>`;
/** axes for a graph; returns string. origin bottom-left x,y */
export const axes=(x,y,w,h,xl,yl,o={})=>g(o.attr,`<path d="M${x},${y-h}V${y}H${x+w}" fill="none" stroke="${C.ink}" stroke-width="5"/>`,text(x+w/2,y+44,xl,{size:o.size||26,color:C.mute}),`<text transform="translate(${x-26} ${y-h/2}) rotate(-90)" font-size="${o.size||26}" font-weight="600" text-anchor="middle" style="fill:${C.mute}">${esc(yl)}</text>`);
