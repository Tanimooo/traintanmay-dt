/* TrainTanmay Physics – extra key definitions (OCR A H556 / H156).
   Loaded after m6.js. Terms are appended to each topic's list, so they show up in Key terms, Flashcards, Search and #defs.
   Card ids are index-based (<topic>-t<i>): only ever add to the END of a list here, never reorder, or saved progress moves
   to the wrong card. Wording is our own, checked against the spec; the term list was cross-checked with the PMT sheets. */
(function(){
'use strict';
const SP=window.SPEC, by=Object.fromEntries(SP.topics.map(t=>[t.id,t]));
const add={
'1.1':[
 ['Fiducial marker','A thin fixed reference mark, such as a pin or splint, that shows exactly where to take a reading each time, e.g. when timing oscillations.'],
 ['Analogue instrument','An instrument read by eye against a scale, such as a ruler, a liquid-in-glass thermometer or a moving-coil ammeter.'],
 ['Digital instrument','An instrument that displays the measurement as a number, such as a digital voltmeter or electronic balance.'],
 ['Vernier scale','A second, sliding scale read against a fixed main scale, which lets calipers measure to a fraction of a main-scale division.']],
'2.1':[
 ['S.I. units','The internationally agreed system of units, built from base units such as the metre, kilogram, second, ampere, kelvin and mole.'],
 ['Prefix','A symbol placed in front of a unit to multiply it by a power of ten, e.g. k for 10³ or n for 10⁻⁹.']],
'2.2':[
 ['Gradient','Change in the y-value divided by change in the x-value. For a curve, it is the gradient of the tangent at that point.'],
 ['Significant figures','The digits in a value that carry information about its precision, counted from the first non-zero digit. Leading zeros do not count: 0.050 has two.']],
'2.3':[
 ['Triangle of forces','Forces drawn to scale tip to tail. For two forces, the closing side is the resultant; three forces in equilibrium form a closed triangle.']],
'3.1':[
 ['Reaction time','The time between noticing a stimulus and starting to respond to it. It is increased by tiredness, alcohol, drugs and distractions.'],
 ['Displacement–time graph','A graph whose gradient is the velocity. A straight line means constant velocity; a curve means the object is accelerating.'],
 ['Velocity–time graph','A graph whose gradient is the acceleration and whose area underneath is the displacement.']],
'3.2':[
 ['Equilibrium','The state of an object when the resultant force on it is zero and the resultant moment about any point is zero.'],
 ['Free-body diagram','A diagram of one object on its own with labelled arrows showing every force that acts on it.'],
 ['Friction','The force between two surfaces in contact that opposes their relative motion, or their tendency to slide.'],
 ['Normal contact force','The force a surface exerts on an object touching it, at right angles to the surface.'],
 ['Tension','The pulling force within a stretched object, such as a string, rope or cable.']],
'3.3':[
 ['Gravitational potential energy','The energy an object has because of its position in a gravitational field. In a uniform field the change is mgh.']],
'3.4':[
 ['Extension','The increase in length of an object: stretched length minus original length.'],
 ['Tensile deformation','A change in shape caused by forces pulling an object apart, usually making it longer.'],
 ['Compressive deformation','A change in shape caused by forces squashing an object, usually making it shorter.'],
 ['Force–extension graph','A graph whose gradient in the linear region is the force constant and whose area underneath is the work done on the material.'],
 ['Elastic potential energy','The energy stored in an object because it has been stretched or compressed elastically. For a Hookean spring it is ½Fx = ½kx².'],
 ['Polymeric material','A material made of long-chain molecules, such as rubber or polythene. It can often reach very large strains before breaking.']],
'4.1':[
 ['Conservation of charge','Electric charge cannot be created or destroyed, so the total charge in a closed system stays constant.'],
 ['Quantisation of charge','Charge only exists in whole-number multiples of the elementary charge e.'],
 ['Electron flow','The movement of electrons from the negative terminal to the positive terminal, opposite to conventional current.'],
 ['Conductor','A material with a very large number density of free charge carriers, so it carries current easily.'],
 ['Semiconductor','A material whose number density of charge carriers is between that of a conductor and an insulator, and usually rises with temperature.'],
 ['Insulator','A material with practically no free charge carriers, so almost no current can flow through it.'],
 ['Electrolyte','A liquid or solution that conducts because it contains positive and negative ions that are free to move.']],
'4.2':[
 ['I–V characteristic','A graph of current against potential difference that shows how a component behaves.'],
 ['Ohmic conductor','A conductor whose current is directly proportional to the p.d. across it at constant temperature, so its resistance is constant.'],
 ['Resistor','A component with a known resistance. At constant temperature a fixed resistor obeys Ohm’s law.'],
 ['Filament lamp','A non-ohmic component: as the current rises the metal filament gets hotter, its ions vibrate more and its resistance increases.'],
 ['Diode','A component that conducts in one direction only, once the p.d. passes its threshold (about 0.6 V for silicon).'],
 ['Electrical power','The rate at which a component transfers electrical energy, P = VI. Its unit is the watt.']],
'4.3':[
 ['Series circuit','A circuit with components connected end to end in one path, so the current is the same in each.'],
 ['Parallel circuit','A circuit with components on separate branches between the same two points, so the p.d. is the same across each.'],
 ['Resistors in series','The total resistance is the sum of the individual resistances.'],
 ['Resistors in parallel','The reciprocal of the total resistance is the sum of the reciprocals of the individual resistances.'],
 ['Sensor circuit','A potential divider containing an LDR or thermistor, so its output p.d. changes with light level or temperature.']],
'4.4':[
 ['Reflection','A wave returns into the same medium at a boundary, with the angle of incidence equal to the angle of reflection.'],
 ['Refraction','The change in speed of a wave when it enters a different medium, which changes its direction unless it meets the boundary along the normal.'],
 ['Polarisation','Restricting the oscillations of a transverse wave to one plane. Longitudinal waves cannot be polarised.'],
 ['Total internal reflection','All of the light is reflected back into the denser medium, because the angle of incidence is greater than the critical angle.'],
 ['Electromagnetic wave','A transverse wave of oscillating electric and magnetic fields at right angles to each other. It travels at c in a vacuum.'],
 ['Electromagnetic spectrum','The full range of electromagnetic waves. In order of decreasing wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.'],
 ['Interference','The superposition of coherent waves, producing a steady pattern of larger and smaller resultant amplitude.'],
 ['Constructive interference','Waves arrive in phase, with a path difference of nλ, so their displacements add to give a maximum.'],
 ['Destructive interference','Waves arrive in antiphase, with a path difference of (n + ½)λ, so their displacements cancel to give a minimum.'],
 ['Wave speed','The distance a wave travels per unit time, equal to frequency × wavelength.'],
 ['Young double-slit experiment','Coherent light passes through two narrow slits, diffracts and overlaps to form interference fringes: evidence that light is a wave.'],
 ['Oscilloscope','An instrument that displays p.d. against time, used to measure the period and amplitude of a signal.']],
'4.5':[
 ['Photon model','Electromagnetic radiation travels as discrete packets of energy called photons, each with energy proportional to its frequency.'],
 ['Planck constant','The constant that links photon energy to frequency in E = hf, equal to 6.63 × 10⁻³⁴ J s.'],
 ['Einstein’s photoelectric equation','Photon energy equals the work function plus the maximum kinetic energy of the emitted electron: hf = φ + KEmax.'],
 ['Electron diffraction','Electrons passing through thin graphite form rings, because their de Broglie wavelength is similar to the atomic spacing. This is evidence for wave behaviour.']],
'5.1':[
 ['Absolute temperature','Temperature measured in kelvin from absolute zero: T (K) ≈ θ (°C) + 273.'],
 ['Kelvin','The S.I. base unit of temperature. A change of 1 K is the same size as a change of 1 °C.'],
 ['Solid','A phase in which particles vibrate about fixed positions, held close together by strong forces.'],
 ['Liquid','A phase in which particles stay close together but can move past one another.'],
 ['Gas','A phase in which particles are far apart, move randomly at high speed and have negligible forces between them except in collisions.'],
 ['Change of phase','A change between solid, liquid and gas at constant temperature: the potential energy of the particles changes but their mean kinetic energy does not.'],
 ['Boyle’s law','The pressure of a fixed mass of gas is inversely proportional to its volume at constant temperature.'],
 ['Equation of state of an ideal gas','pV = nRT, linking pressure, volume, amount in moles and absolute temperature.']],
'5.2':[
 ['Frequency (circular motion)','The number of complete revolutions per unit time, f = 1/T.']],
'5.3':[
 ['Light damping','Damping in which the system keeps oscillating while its amplitude gradually falls. Also called underdamping.'],
 ['Heavy damping','Damping so strong that the system returns to equilibrium slowly without oscillating. Also called overdamping.']],
'5.4':[
 ['Gravitational field','A region around a mass in which another mass experiences an attractive force.'],
 ['Gravitational field lines','Lines showing the direction of the force on a mass. The closer together they are, the stronger the field.'],
 ['Gravitational potential energy (radial field)','The work done to bring a mass from infinity to a point in the field, −GMm/r. It equals mass × gravitational potential.'],
 ['Geostationary satellite','A satellite above the equator with a 24-hour period, moving in the direction of the Earth’s rotation so it stays over one point, about 36 000 km up.']],
'5.5':[
 ['Universe','Everything that exists: all of space, time, matter and energy.'],
 ['Solar system','A star, such as the Sun, together with the planets and smaller bodies that orbit it.'],
 ['Planetary satellite','A body in orbit around a planet. It may be natural (a moon) or artificial.'],
 ['Nebula','A giant cloud of dust and gas, mostly hydrogen, in which stars can form.'],
 ['Red giant','A star that has run out of hydrogen in its core: the core contracts and heats up while the outer layers expand and cool.'],
 ['White dwarf','The hot, dense core left by a low-mass star. No fusion takes place, and electron degeneracy pressure supports it against gravity.'],
 ['Hertzsprung–Russell diagram','A plot of the luminosity of stars against their surface temperature, with temperature increasing to the left.'],
 ['Continuous spectrum','A spectrum containing every wavelength over a range, with no gaps, such as that from a hot dense object.'],
 ['Emission line spectrum','Bright lines at specific wavelengths, produced when electrons in excited atoms drop to lower energy levels and emit photons.'],
 ['Absorption line spectrum','Dark lines across a continuous spectrum, where a cooler gas has absorbed photons that match its energy-level differences.'],
 ['Wien’s displacement law','The wavelength at which a black body emits most intensely is inversely proportional to its absolute temperature.'],
 ['Stefan’s law','The luminosity of a star is proportional to its surface area and to the fourth power of its absolute temperature: L = 4πr²σT⁴.'],
 ['Stellar parallax','The apparent shift of a nearby star against distant background stars as the Earth moves around the Sun.'],
 ['Doppler effect','The change in observed wavelength and frequency caused by relative motion of source and observer. Wavelength increases when they move apart.'],
 ['Big Bang theory','The universe began in an extremely hot, dense state about 13.7 billion years ago and has been expanding and cooling ever since.']],
'6.1':[
 ['Capacitor','A component of two conducting plates separated by an insulator. It stores energy by separating equal and opposite charges.'],
 ['Capacitors in parallel','The total capacitance is the sum of the individual capacitances.'],
 ['Capacitors in series','The reciprocal of the total capacitance is the sum of the reciprocals of the individual capacitances.'],
 ['Energy stored by a capacitor','Half the product of the charge and the p.d., ½QV: the area under a graph of p.d. against charge.']],
'6.2':[
 ['Electric field','A region around a charge in which another charge experiences a force.'],
 ['Electric field lines','Lines showing the direction of the force on a positive charge. The closer together they are, the stronger the field.'],
 ['Electric potential energy','The work done to bring a charge from infinity to a point in the field. For two point charges it is Qq/4πε₀r.'],
 ['Parallel plate capacitor','Two parallel conducting plates separated by a dielectric, with a uniform field between them away from the edges.']],
'6.3':[
 ['Magnetic field','A region in which a moving charge, a current-carrying wire or a magnetic material experiences a force.'],
 ['Magnetic field lines','Lines from north to south outside a magnet showing the direction of the force on a north pole. The closer they are, the stronger the field.'],
 ['Force on a current-carrying conductor','F = BIL sin θ, at right angles to both the current and the field. It is zero when the wire is parallel to the field.'],
 ['Force on a moving charge','F = BQv for a charge moving at right angles to a magnetic field. The force is always perpendicular to the velocity, so the path is circular.']],
'6.4':[
 ['Alpha-particle scattering','Most alpha particles passed straight through thin gold foil and a few bounced back, showing that atoms are mostly empty space with a tiny, dense, positive nucleus.'],
 ['Proton number','The number of protons in a nucleus. It determines which element the atom is.'],
 ['Proton','A positively charged hadron found in the nucleus, made of two up quarks and one down quark (uud).'],
 ['Neutron','An uncharged hadron found in the nucleus, made of one up quark and two down quarks (udd).'],
 ['Electron','A negatively charged fundamental particle. It is a lepton.'],
 ['Positron','The antiparticle of the electron: the same mass but a positive charge.'],
 ['Quark','A fundamental particle that combines with others to make hadrons and has a charge of ±⅓e or ±⅔e.'],
 ['Alpha particle','A helium nucleus of two protons and two neutrons. It is strongly ionising and is stopped by a few centimetres of air or by paper.'],
 ['Beta-minus decay','A neutron in the nucleus changes into a proton, emitting an electron and an electron antineutrino (d → u).'],
 ['Beta-plus decay','A proton in the nucleus changes into a neutron, emitting a positron and an electron neutrino (u → d).'],
 ['Gamma radiation','High-energy photons emitted by an excited nucleus. They are weakly ionising and very penetrating.'],
 ['Mass–energy equivalence','Mass and energy are equivalent, so a change in mass Δm corresponds to a change in energy ΔE = Δmc².'],
 ['Control rods','Rods of a neutron absorber, such as boron or cadmium, moved in or out of a reactor core to control the rate of fission.'],
 ['Radioactive dating','Finding the age of an object from the fraction of an isotope left in it and the half-life, such as carbon-14 for once-living material.']],
'6.5':[
 ['X-ray tube','An evacuated tube in which electrons from a heated cathode are accelerated by a high p.d. into a metal anode, producing X-rays.'],
 ['Simple scatter','A low-energy X-ray photon is deflected by an electron with no change in the photon’s energy.'],
 ['Photoelectric effect (X-rays)','An X-ray photon is completely absorbed by an electron, which uses the energy to escape from its atom.'],
 ['Gamma camera','A detector that forms an image of a tracer in the body, using a collimator, a scintillator and photomultiplier tubes.'],
 ['Ultrasound','Longitudinal sound waves with a frequency above 20 kHz, the upper limit of human hearing.'],
 ['A-scan','An ultrasound scan in one direction that uses the time delay of echoes to find the distance to a boundary.'],
 ['B-scan','Many ultrasound scans in different directions combined into a two-dimensional image, with echo strength shown as brightness.']]
};
Object.keys(add).forEach(id=>{ const t=by[id]; if(t) t.terms=(t.terms||[]).concat(add[id]); });

/* The Physics & Maths Tutor sheets, one per module. "fix" lists slips in the PDFs, so nobody learns them: [term, what is wrong, what is right]. */
const N='Notes/OCR-A/', D='/Definitions.pdf';
SP.defSheets=[
 {mods:[1,2],label:'Modules 1 and 2 definitions',url:SP.u(N+'1-Practical-Skills-in-Physics'+D),fix:[
  ['Significant figures','It says zeros straight after a decimal point count.','Leading zeros never count: 0.05 has one significant figure.']]},
 {mods:[3],label:'Module 3 definitions',url:SP.u(N+'3-Forces-and-Motion'+D),fix:[
  ['Efficiency','It divides by the total output.','Divide the useful output by the total input.']]},
 {mods:[4],label:'Module 4 definitions',url:SP.u(N+'4-Electrons-Waves-Photons'+D),fix:[
  ['NTC thermistor','The definition is missing.','Its resistance decreases as its temperature increases.']]},
 {mods:[5],label:'Module 5 definitions',url:SP.u(N+'5-Newtonian-World-and-Astrophysics'+D),fix:[
  ['Black hole','It prints Stefan’s law by mistake.','An object so dense that its escape velocity exceeds the speed of light.'],
  ['Kepler’s first law','It puts the Sun at the centre of the ellipse.','The Sun is at one focus.'],
  ['Forced oscillations','It says the amplitude is large at low frequencies.','The amplitude is largest when the driving frequency is close to the natural frequency.'],
  ['Red giant','It says the star’s temperature increases.','The core gets hotter, but the surface cools, which is why it looks red.'],
  ['Supernova','It gives 1.4 solar masses as the limit for the whole star.','That limit applies to the core left behind (the Chandrasekhar limit).']]},
 {mods:[6],label:'Module 6 definitions',url:SP.u(N+'6-Particles-and-Medical-Physics'+D),fix:[
  ['Beta decay','Beta-minus and beta-plus are swapped.','Beta-minus: neutron to proton. Beta-plus: proton to neutron.'],
  ['Energy stored by a capacitor','It multiplies charge by capacitance.','It is half of charge × p.d., ½QV.'],
  ['Moderator','It says slow neutrons are absorbed by “fissile neutrons”.','They are absorbed by fissile nuclei, such as uranium-235.']]}
];
})();
