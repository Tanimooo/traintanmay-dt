// voice test: the injection moulding scene from m03a with a conversational script, spoken as whole paragraphs
import base from './m03a.mjs';
const pick=t=>base.scenes.find(s=>s.title==t);
export const make=flow=>({...base,flow,intro:'Topic 3, part 1. Processes and techniques.',scenes:[
 {...pick('Moulding polymers'),say:["Okay, let's move on to moulding polymers. There are five processes here, and we'll start with the big one."]},
 {...pick('Injection moulding'),say:[
  "So, have a look at the hopper on the left. That's where the plastic granules go in, and as the screw turns, it drags them along the barrel.",
  "They're heated on the way, and they're rubbing against each other too. So by the time they reach the end, they've melted, and all that melt collects in front of the screw.",
  "Now, here's the clever bit. The screw stops acting like a conveyor, and becomes a ram. It pushes forward, and forces the melt into the mould at really high pressure.",
  "Water running through the mould cools the part down, while the pressure's still on. Then the mould opens, and those ejector pins push it out.",
  "This is how LEGO bricks are made, from A B S. The steel moulds cost a fortune. But spread that over billions of bricks, and it's hardly anything on each one."]}]});
export default make({voice:'bf_emma',speed:1});
