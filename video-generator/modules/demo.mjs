import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,ball,chain,gear,hatch,axes} from '../lib/draw.mjs';
const P=iso(900,420,1);
export default {num:0,title:'Template demo',chips:['Scenes','Diagrams','Questions'],intro:'This is the template demo. It shows every scene type.',scenes:[
{type:'section',ref:'1.3',title:'Polymers',sub:'Thermoplastics, thermosets and elastomers',say:'Polymers come in three families.'},
{type:'diagram',kicker:'1.3 Polymers',title:'Why thermoplastics can be reshaped',svg:svg(1130,806,
 g('data-b="1"',[0,1,2,3].map(i=>g(`data-move="2:${i%2?70:-50},0,1.6"`,chain(170,930,200+i*110,{phase:i}))).join('')),
 g('data-b="1"',text(565,100,'Long chains, weak forces between them',{size:32})),
 g('data-b="2"',arrow(120,650,120,570),arrow(1010,650,1010,570),text(565,690,'Heat: chains slide past each other',{size:34,color:C.amber}))),
 points:[{h:'Linear chains',t:'Held by weak **secondary forces**, with no cross-links.'},{h:'Heat softens them',t:'The chains slide, so the polymer can be moulded again and again.'}],
 say:['Thermoplastics are long tangled chains, held together only by weak forces.','Heat them and the chains slide, so you can reshape and recycle them.']},
{type:'diagram',kicker:'3D',title:'Isometric plywood build up',svg:svg(1800,806,[0,1,2,3,4].map(i=>g(`data-b="${i<3?1:2}" data-fx="up"`,isoBox(P,-170,-170,i*62-60,340,340,34,i%2?C.wood:'#E0B27A'))),label(1190,420,1330,360,'Grain at 90° each layer',{attr:'data-b="2"'}),g('data-spin="40,300,400"',gear(300,400,120,14)),cyl(300,600,80,120)),say:['Plywood starts as thin veneers.','Each layer is glued at ninety degrees to the last, so it is strong in both directions.']},
{type:'cards',kicker:'Cards',title:'Three families',cards:[{h:'Thermoplastic',t:'Softens on heating.',eg:'ABS: phone cases'},{h:'Thermoset',t:'Sets permanently.',eg:'UF: plug sockets'},{h:'Elastomer',t:'Stretches and returns.',eg:'Rubber: tyres'}],say:['Thermoplastics soften.','Thermosets set for good.','Elastomers spring back.']},
{type:'table',kicker:'Table',title:'Compare them',head:['Material','Property','Use'],rows:[['Acrylic','Clear, stiff, scratches','Signs'],['PP','Fatigue resistant','Hinged boxes']],say:['Acrylic is clear and stiff.','Polypropylene survives repeated bending.']},
{type:'flow',kicker:'Flow',title:'Injection moulding',steps:[{h:'Feed',t:'Granules drop from the hopper.'},{h:'Melt',t:'Screw and heaters melt them.'},{h:'Inject',t:'Ram forces melt into the mould.'},{h:'Eject',t:'Cool, open, eject.'}],say:['Feed the granules.','Melt them.','Inject under pressure.','Cool and eject.']},
{type:'question',command:'Explain',marks:3,q:'Explain **one** reason why urea formaldehyde is suitable for an electrical plug.',model:[{t:'It is an excellent electrical insulator',mark:'1'},{t:'so current cannot pass from the pins to the user',mark:'1'},{t:'which prevents electric shock when the plug is handled.',mark:'1'}],tip:'Point, because, so what.'},
{type:'question',command:'Multiple choice',marks:1,q:'Which polymer is a thermoset?',options:['ABS','PET','Epoxy resin','Acrylic'],model:[{t:'**C**: epoxy resin. It cross-links as it cures.',mark:'1',say:'C. Epoxy resin. It cross-links as it cures.'}]},
]};
