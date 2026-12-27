import { useState, useEffect } from "react";
import { X, Lock, Unlock, Copy, Printer, Download, BookOpen, Calendar, ShoppingBasket, SlidersHorizontal } from "lucide-react";

const PANTRY = {
  "Grains & Lentils": "Rice,Idli rice,Seeraga samba,Urad dal,Toor dal,Moong dal,Chana dal,Ragi flour,Parotta",
  "Spice Box": "Mustard,Cumin,Pepper,Fenugreek,Fennel,Turmeric,Chilli powder,Coriander powder,Dry chilli,Asafoetida,Garam masala",
  Produce: "Onion,Small onion,Tomato,Garlic,Ginger,Green chilli,Curry leaves,Coriander leaves,Potato,Brinjal,Keerai,Lemon,Coconut,Tamarind,Drumstick",
  "Dairy & Oils": "Curd,Milk,Ghee,Gingelly oil,Oil,Cashew,Peanut",
  Proteins: "Chicken,Mutton,Egg,Fish,Prawns,Crab",
};
const list = (s) => s.split(",");
const PROTEINS = list(PANTRY.Proteins);
const FRESH = [...PROTEINS, "Keerai", "Coriander leaves", "Curry leaves", "Curd", "Milk", "Parotta"];
const ALLERGY = { Dairy: "Curd,Milk,Ghee", Peanut: "Peanut", Cashew: "Cashew", Sesame: "Gingelly oil", Gluten: "Parotta,Asafoetida", Fish: "Fish", Shellfish: "Prawns,Crab" };

// name | meals | veg | minutes | ingredients (serves 4) | before you cook | steps (;) | thalippu & finish | watch out
const RAW = [
["Idli","T",1,30,"Idli rice:4 cups,Urad dal:1 cup,Fenugreek:1 tsp,Gingelly oil:1 tsp","Soak rice 6 h; urad with fenugreek 2 h. Grind urad fluffy, rice slightly grainy. Mix with 1½ tsp salt by hand; ferment 8–12 h until doubled.","Boil 2 cups water in the idli pot, high heat.;Grease plates; fill cups ¾ without beating the batter.;Steam on medium 10–12 min until a wet finger comes away clean.;Rest 3 min, then unmould with a wet spoon.","No tempering. Serve hot with sambar or chutney.","Flat idlis mean under-fermented or over-mixed batter."],
["Kal Dosa","TD",1,25,"Idli rice:3 cups,Urad dal:¾ cup,Fenugreek:1 tsp,Gingelly oil:3 tbsp","Soak 5 h, grind, salt and ferment 8 h (idli batter works too).","Heat cast-iron kal on medium until water drops sizzle.;Pour a ladle; spread only to a thick 15 cm round.;Drizzle oil, cover, cook 2 min until holes set.;Lift; flipping is optional.","Serve soft with chutney or salna.","A smoking pan makes the batter clump; sprinkle water to cool it."],
["Ven Pongal","T",1,35,"Rice:1 cup,Moong dal:½ cup,Pepper:1 tsp,Cumin:1 tsp,Ginger:1 tbsp,Curry leaves:1 sprig,Ghee:3 tbsp,Cashew:12,Asafoetida:¼ tsp","Dry-roast dal on low until fragrant. Wash with rice. Crush half the pepper.","Pressure cook with 5 cups water and salt: 5 whistles on medium.;Let pressure drop; mash well, adding hot water until flowing.","Heat ghee on low; brown cashews, add pepper, cumin, ginger, asafoetida, curry leaves 30 s; fold in.","It stiffens as it cools, so keep it loose."],
["Ragi Dosa","TD",1,25,"Ragi flour:1½ cups,Curd:½ cup,Onion:1,Green chilli:2,Mustard:½ tsp,Curry leaves:1 sprig,Oil:3 tbsp","Chop onion and chilli finely. Whisk flour, curd, salt and about 2 cups water to a thin batter; rest 10 min.","Heat pan on medium-high.;Stir batter; pour from a height, edges inward, leaving gaps.;Drizzle oil; cook 3 min until crisp; flip 1 min.","Splutter mustard and curry leaves in 1 tsp oil; stir into batter with onion and chilli.","Thick batter turns gummy."],
["Adai","TD",1,40,"Rice:1 cup,Toor dal:¼ cup,Chana dal:¼ cup,Urad dal:¼ cup,Dry chilli:4,Fennel:1 tsp,Small onion:10,Curry leaves:1 sprig,Gingelly oil:3 tbsp","Soak rice and dals 3 h. Grind coarse with chilli, fennel, salt. No fermenting. Chop onions.","Fold onion and curry leaves into batter.;Spread thick on a medium-hot pan; make a centre hole.;Add oil; cook 3–4 min, flip, 2 min more.","Serve with jaggery or avial.","High heat leaves the lentils raw inside."],
["Paniyaram","T",1,25,"Idli rice:2 cups,Urad dal:½ cup,Onion:1,Green chilli:2,Mustard:½ tsp,Chana dal:1 tsp,Curry leaves:1 sprig,Oil:3 tbsp","Use day-old fermented batter. Chop onion and chilli.","Heat paniyaram pan on medium; ½ tsp oil per hole.;Fill ¾; cover 2 min.;Turn with a skewer; cook 2 min until golden.","Fry mustard, chana dal, curry leaves, onion, chilli 2 min; mix into batter.","High flame browns the shell before the centre cooks."],
["Sambar Sadam","L",1,45,"Rice:1 cup,Toor dal:½ cup,Small onion:10,Tomato:2,Drumstick:1,Tamarind:lemon-size,Coriander powder:2 tsp,Chilli powder:1 tsp,Turmeric:¼ tsp,Mustard:½ tsp,Curry leaves:1 sprig,Ghee:2 tbsp","Wash rice and dal. Soak tamarind in 1 cup warm water; extract. Cut vegetables.","Pressure cook rice and dal with turmeric and 4½ cups water, 5 whistles.;Simmer onion, tomato, drumstick, tamarind water, powders and salt 12 min on medium.;Combine; mash lightly; simmer 5 min on low.","Splutter mustard and curry leaves in ghee; pour over.","Cook off the raw tamarind smell before mixing."],
["Mor Kuzhambu","L",1,30,"Curd:2 cups,Coconut:½ cup,Cumin:1 tsp,Green chilli:3,Chana dal:1 tbsp,Turmeric:¼ tsp,Mustard:½ tsp,Fenugreek:¼ tsp,Dry chilli:2,Curry leaves:1 sprig,Oil:1 tbsp","Soak chana dal 30 min. Grind with coconut, cumin, chilli. Whisk curd with ½ cup water.","Simmer paste with turmeric, salt and ½ cup water 6 min on medium.;Lower heat; stir in curd.;Warm until frothy at the edges; switch off.","Splutter mustard, fenugreek, dry chilli, curry leaves in oil; add.","Boiling after the curd goes in will split it."],
["Rasam & Urulai Roast","LD",1,45,"Rice:1½ cups,Toor dal:¼ cup,Tomato:2,Tamarind:small ball,Pepper:1 tsp,Cumin:1 tsp,Garlic:5,Potato:500 g,Chilli powder:1½ tsp,Turmeric:¼ tsp,Mustard:1 tsp,Curry leaves:2 sprigs,Oil:4 tbsp","Cook rice and dal separately. Crush pepper, cumin, garlic. Extract tamarind. Parboil cubed potato 80% done.","Simmer tamarind, tomato, turmeric, salt 8 min.;Add crushed spices, dal and 2 cups water; heat until it foams; stop.;Roast potato with chilli powder and salt in 3 tbsp oil, medium-low, 18 min, turning now and then.","Splutter mustard and curry leaves in oil; half for rasam, half for potatoes.","A rolling boil turns rasam bitter."],
["Lemon Rice","TL",1,20,"Rice:1½ cups,Lemon:2,Peanut:¼ cup,Mustard:1 tsp,Chana dal:1 tbsp,Urad dal:1 tsp,Green chilli:3,Turmeric:½ tsp,Curry leaves:1 sprig,Gingelly oil:3 tbsp","Cook rice with separate grains and cool. Juice lemons.","Heat oil on medium; fry peanuts 2 min.;Add mustard, dals, chilli, curry leaves; fry until golden.;Add turmeric and salt; switch off; add juice; toss with rice.","Rest 10 min before serving.","Cooking the lemon juice makes it bitter."],
["Curd Rice","LD",1,25,"Rice:1 cup,Curd:1½ cups,Milk:½ cup,Ginger:1 tsp,Green chilli:1,Mustard:½ tsp,Urad dal:1 tsp,Curry leaves:1 sprig,Oil:2 tsp","Cook rice very soft (1:3½ water). Chop ginger and chilli.","Mash warm rice with milk and salt.;Cool to lukewarm; fold in curd.","Splutter mustard, urad, chilli, ginger, curry leaves; pour over.","Curd added to hot rice turns sour. Add extra milk for a lunch box."],
["Keerai Kootu","L",1,30,"Keerai:1 bunch,Moong dal:½ cup,Coconut:¼ cup,Cumin:1 tsp,Green chilli:2,Turmeric:¼ tsp,Mustard:½ tsp,Urad dal:1 tsp,Oil:1 tbsp","Wash greens in 3 waters; chop. Grind coconut, cumin, chilli.","Boil dal with turmeric until soft, 20 min (or 3 whistles).;Add greens; cook open 6 min.;Add paste and salt; simmer 4 min.","Splutter mustard and urad in oil; stir in.","Covering the greens dulls their colour."],
["Kathirikkai Kuzhambu","L",1,40,"Brinjal:6 small,Small onion:12,Garlic:8,Tomato:1,Tamarind:lemon-size,Chilli powder:2 tsp,Coriander powder:1 tbsp,Mustard:½ tsp,Fenugreek:¼ tsp,Curry leaves:1 sprig,Gingelly oil:4 tbsp","Quarter brinjal, keeping stems; hold in salted water. Extract 2 cups tamarind water.","Sauté brinjal in 2 tbsp oil 5 min; set aside.;In remaining oil splutter mustard, fenugreek, curry leaves; fry onion, garlic, tomato.;Add powders, tamarind, salt; boil 10 min.;Add brinjal; simmer covered on low 10 min.","Done when oil floats on top.","Stir gently so the brinjal holds."],
["Parotta & Salna","D",1,35,"Parotta:8,Onion:2,Tomato:2,Potato:2,Coconut:½ cup,Cashew:8,Fennel:1 tsp,Ginger:1 tbsp,Garlic:6,Chilli powder:2 tsp,Coriander powder:1 tbsp,Garam masala:1 tsp,Oil:3 tbsp","Grind coconut, cashew, fennel smooth. Crush ginger and garlic. Chop vegetables.","Fry onion golden on medium; add ginger-garlic, tomato, powders.;Add potato, salt, 3 cups water; cook 12 min covered.;Add paste; simmer 8 min to a thin gravy.;Toast parottas on a hot pan; crush to open layers.","Finish with garam masala; rest 5 min.","Salna should stay thin."],
["Egg Dosa","TD",0,20,"Idli rice:3 cups,Urad dal:¾ cup,Egg:4,Pepper:1 tsp,Onion:1,Oil:3 tbsp","Ferment batter overnight. Chop onion; crack eggs one at a time.","Spread a thick dosa on a medium pan.;Break an egg on top; spread; add onion, pepper, salt.;Oil edges; cover 2 min; flip 1 min.","Serve with salna or chutney.","Cook until the egg is fully set."],
["Kari Dosa","D",0,60,"Idli rice:3 cups,Urad dal:¾ cup,Mutton:300 g minced,Egg:4,Onion:2,Ginger:1 tbsp,Garlic:6,Chilli powder:1 tsp,Garam masala:1 tsp,Pepper:1 tsp,Oil:4 tbsp","Ferment batter overnight. Chop onion; grind ginger-garlic.","Fry onion and paste; add mince, spices, salt.;Cover and cook on low 20–25 min until fully done and dry.;Pour a thick dosa; top with beaten egg, then mince; press.;Oil, cover 3 min, flip 2 min.","Dust with pepper.","Wet mince makes the dosa break."],
["Chettinad Chicken Kuzhambu","LD",0,50,"Chicken:750 g,Small onion:15,Tomato:2,Coconut:¼ cup,Pepper:2 tsp,Fennel:2 tsp,Cumin:1 tsp,Dry chilli:6,Coriander powder:1 tbsp,Ginger:1 tbsp,Garlic:8,Turmeric:½ tsp,Curry leaves:2 sprigs,Gingelly oil:3 tbsp","Marinate chicken with turmeric and salt 20 min. Dry-roast pepper, fennel, cumin, chilli, coconut; grind. Crush ginger-garlic.","Fry curry leaves and onion in oil until brown.;Add ginger-garlic, then tomato until soft.;Add chicken; sear 5 min on high.;Add masala, coriander, 2 cups water; cover, medium-low 25 min.","Rest 10 min until oil surfaces.","Burnt roasted masala tastes bitter."],
["Seeraga Samba Biryani","L",0,70,"Seeraga samba:2 cups,Chicken:750 g,Onion:2,Tomato:2,Curd:½ cup,Ginger:2 tbsp,Garlic:12,Green chilli:4,Chilli powder:1 tsp,Garam masala:2 tsp,Coriander leaves:1 cup,Lemon:1,Ghee:2 tbsp,Oil:3 tbsp","Marinate chicken with curd, chilli powder, salt 30 min. Soak rice 20 min. Grind ginger-garlic.","Fry onion deep golden in ghee and oil; add paste, chilli, tomato.;Cook chicken 10 min on medium.;Add 3 cups water; boil; add rice and lemon juice.;Cover; cook on low 15 min until tender.;Rest sealed 15 min.","Scatter coriander and garam masala; fluff from the sides.","Lifting the lid early leaves raw rice."],
["Mutton Chukka","LD",0,60,"Mutton:500 g,Small onion:20,Ginger:1 tbsp,Garlic:8,Pepper:2 tsp,Fennel:1 tsp,Chilli powder:1 tsp,Turmeric:½ tsp,Curry leaves:2 sprigs,Gingelly oil:4 tbsp","Grind ginger-garlic. Crush pepper and fennel.","Pressure cook mutton with turmeric, salt, half the paste, ½ cup water: 6 whistles.;Fry onion and curry leaves; add remaining paste and chilli.;Add mutton and stock; roast on medium 15–20 min until dark and dry.","Toss with pepper-fennel at the end.","Add a whistle or two if mutton is not tender before roasting."],
["Meen Kuzhambu","LD",0,45,"Fish:500 g,Tamarind:lemon-size,Small onion:15,Garlic:10,Tomato:2,Chilli powder:2 tsp,Coriander powder:1 tbsp,Turmeric:¼ tsp,Fenugreek:½ tsp,Mustard:½ tsp,Curry leaves:2 sprigs,Gingelly oil:4 tbsp","Clean fish with salt and turmeric. Extract 3 cups tamarind water; mix in powders.","Splutter mustard, fenugreek, curry leaves; fry onion, garlic, tomato.;Add tamarind mix and salt; boil 15 min until thick.;Slide in fish; simmer 6–8 min on low.","Rest at least 30 min.","Swirl the pot; a spoon breaks the fish."],
["Eral Thokku","LD",0,35,"Prawns:500 g,Onion:2,Tomato:3,Ginger:1 tbsp,Garlic:6,Chilli powder:2 tsp,Coriander powder:2 tsp,Turmeric:¼ tsp,Fennel:1 tsp,Curry leaves:1 sprig,Gingelly oil:3 tbsp","Devein prawns; rub with turmeric and salt. Crush ginger-garlic.","Fry fennel, curry leaves, onion until golden.;Add ginger-garlic, tomato, powders; cook 10 min to a paste.;Add prawns; cook 4–6 min until curled and opaque.","Finish with curry leaves.","Overcooked prawns turn rubbery."],
["Nandu Masala","LD",0,50,"Crab:1 kg,Onion:2,Tomato:2,Coconut:¼ cup,Pepper:2 tsp,Fennel:1 tsp,Ginger:1 tbsp,Garlic:8,Chilli powder:2 tsp,Turmeric:¼ tsp,Curry leaves:2 sprigs,Gingelly oil:3 tbsp","Clean crabs; crack claws. Grind coconut, pepper, fennel.","Fry curry leaves and onion; add ginger-garlic, tomato, powders.;Add crab and salt; coat 3 min.;Add 1 cup water; cover 10 min.;Add paste; cook 5–8 min until shells are bright and meat opaque.","Rest 5 min.","Cook crab the day you buy it."],
["Kothu Parotta","D",0,30,"Parotta:6,Egg:3,Chicken:250 g,Onion:2,Tomato:1,Green chilli:3,Garam masala:1 tsp,Pepper:1 tsp,Curry leaves:1 sprig,Oil:3 tbsp","Shred parotta. Cut chicken small. Chop vegetables.","Fry onion, chilli, curry leaves on high.;Add chicken and salt; cook 10 min until done.;Add tomato and masala; scramble in eggs until set.;Add parotta; chop and toss 5 min.","Finish with pepper.","Sprinkle gravy or water if it dries out."],
["Pepper Chicken","D",0,40,"Chicken:500 g,Onion:2,Pepper:1 tbsp,Fennel:1 tsp,Cumin:1 tsp,Ginger:1 tbsp,Garlic:8,Turmeric:¼ tsp,Curry leaves:2 sprigs,Gingelly oil:3 tbsp","Marinate with turmeric and salt 15 min. Coarse-grind pepper, fennel, cumin. Crush ginger-garlic.","Fry curry leaves and onion golden; add ginger-garlic.;Add chicken; sear 5 min.;Cover on low 20 min in its own juices.;Add ground spice; roast open on high 5 min.","Curry leaves on top.","Check no pink remains before roasting."],
];
const DISHES = RAW.map(([name, meals, veg, min, ing, prep, steps, temper, tip]) => ({ name, meals, veg: !!veg, min, ing: ing.split(",").map((x) => x.split(":")), prep, steps: steps.split(";"), temper, tip }));
const byName = Object.fromEntries(DISHES.map((d) => [d.name, d]));

const SUBS = [["Small onion","Onion",95],["Onion","Small onion",95],["Gingelly oil","Oil",80],["Ghee","Oil",70],["Oil","Gingelly oil",85],["Lemon","Tamarind",60],["Curd","Lemon",40],["Seeraga samba","Rice",75],["Idli rice","Rice",85],["Milk","Curd",65],["Green chilli","Dry chilli",75],["Cashew","Peanut",70],["Tomato","Tamarind",65],["Coriander leaves","Curry leaves",55]].map(([need, use, fit]) => ({ need, use, fit, on: true }));
const DAYS = list("Mon,Tue,Wed,Thu,Fri,Sat,Sun");
const range = (n) => Array.from({ length: n }, (_, i) => i);
const SLOTS = [["T","Tiffin"],["L","Lunch"],["D","Dinner"]];
const START = { have: list("Rice,Idli rice,Urad dal,Toor dal,Moong dal,Mustard,Cumin,Pepper,Fenugreek,Turmeric,Chilli powder,Coriander powder,Dry chilli,Curry leaves,Onion,Tomato,Garlic,Ginger,Green chilli,Tamarind,Curd,Milk,Oil,Egg"), vegOnly: false, noEgg: false, noOnion: false, allergies: [], max: 90, subs: SUBS, days: 7, plan: {}, locks: {}, ticked: [] };

function banned(s) {
  return [...s.allergies.flatMap((a) => list(ALLERGY[a])), ...(s.noEgg ? ["Egg"] : []), ...(s.noOnion ? ["Onion","Small onion","Garlic"] : []), ...(s.vegOnly ? PROTEINS : [])];
}
function evaluate(d, s) {
  const no = banned(s);
  const rows = d.ing.map(([n, q]) => {
    if (s.have.includes(n)) return { n, q, state: "have" };
    const sw = s.subs.filter((x) => x.on && x.need === n && s.have.includes(x.use) && !no.includes(x.use)).sort((a, b) => b.fit - a.fit)[0];
    return sw ? { n, q, state: "swap", sw } : { n, q, state: "need" };
  });
  const need = rows.filter((r) => r.state === "need").length;
  const swaps = rows.filter((r) => r.state === "swap").length;
  const blocked = (s.vegOnly && !d.veg) || d.ing.some(([n]) => no.includes(n)) || d.min > s.max;
  return { rows, need, swaps, blocked, status: need ? "need" : swaps ? "swap" : "ready" };
}

// Weekly plan: fill slot by slot, cheapest first, back up if a slot has no legal dish
const cost = (d, s) => { const e = evaluate(d, s); return e.need * 10 + e.swaps * 2; };
const clash = (plan, day, name) => [day - 1, day, day + 1].some((x) => SLOTS.some(([k]) => plan[x + k] === name));
function autoPlan(s) {
  const plan = {};
  Object.keys(s.locks).forEach((k) => s.locks[k] && s.plan[k] && (plan[k] = s.plan[k]));
  const open = range(s.days).flatMap((i) => SLOTS.map(([k]) => [i, k])).filter(([i, k]) => !plan[i + k]);
  let budget = 3000;
  const options = (i, k) => DISHES.filter((d) => d.meals.includes(k) && !evaluate(d, s).blocked)
    .map((d) => [d.name, cost(d, s) + Object.values(plan).filter((n) => n === d.name).length * 6 + Math.random() * 5])
    .sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  const fill = (j) => {
    if (j >= open.length) return true;
    const [i, k] = open[j];
    for (const n of options(i, k)) {
      if (--budget < 0) return false;
      if (clash(plan, i, n)) continue;
      plan[i + k] = n;
      if (fill(j + 1)) return true;
      delete plan[i + k];
    }
    return false;
  };
  if (!fill(0)) open.forEach(([i, k]) => { const o = options(i, k); const n = o.find((x) => !clash(plan, i, x)) || o[0]; if (n) plan[i + k] = n; });
  return plan;
}
// Refine: local search, keep any change that lowers missing items
function refine(s) {
  const plan = { ...s.plan };
  for (let pass = 0; pass < 3; pass++) Object.keys(plan).forEach((key) => {
    if (s.locks[key]) return;
    const day = parseInt(key, 10), slot = key.slice(-1), cur = byName[plan[key]];
    const rest = { ...plan }; delete rest[key];
    const better = DISHES.filter((d) => d.meals.includes(slot) && !evaluate(d, s).blocked && !clash(rest, day, d.name) && cost(d, s) < cost(cur, s)).sort((a, b) => cost(a, s) - cost(b, s))[0];
    if (better) plan[key] = better.name;
  });
  return plan;
}

// Saving: artifact storage if present, else localStorage (web / Android), else memory only
const KEY = "kitch-v1";
async function load() {
  try { if (window.storage) return JSON.parse((await window.storage.get(KEY)).value); return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
}
async function save(v) {
  try { if (window.storage) await window.storage.set(KEY, JSON.stringify(v)); else localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* memory only */ }
}

// ---------- Tamil ----------
const pairs = (s) => Object.fromEntries(s.split(",").map((x) => x.split("=")));
const TA = pairs("Cook=சமையல்,Plan=திட்டம்,List=பட்டியல்,Pantry=சரக்கறை,All=அனைத்தும்,Veg=சைவம்,Non-Veg=அசைவம்,Tiffin=டிபன்,Lunch=மதியம்,Dinner=இரவு,Ready only=தயாரானவை மட்டும்,Ready=தயார்,With swap=மாற்றுடன்,missing=இல்லை,min=நிமி,What shall we cook?=இன்று என்ன சமைக்கலாம்?,dishes ready to cook=உணவுகள் உடனே சமைக்கலாம்,No dish matches. Change a filter or add staples.=பொருந்தும் உணவு இல்லை. வடிகட்டியை மாற்றவும் அல்லது பொருட்களைச் சேர்க்கவும்.,This week=இந்த வாரம்,Auto-plan=தானாகத் திட்டமிடு,Refine=மேம்படுத்து,Add=சேர்,Swap=மாற்று,Lock=பூட்டு,Locked=பூட்டப்பட்டது,Empty=காலி,Breaks a kitchen rule=சமையல் விதிக்கு முரணானது,Grocery list=மளிகைப் பட்டியல்,Copy=நகலெடு,Print=அச்சிடு,Copied=நகலெடுக்கப்பட்டது,Copy is blocked here. Select the list and copy it.=இங்கே நகலெடுக்க முடியவில்லை. பட்டியலைத் தேர்ந்து நகலெடுக்கவும்.,Buy fresh for=புதிதாக வாங்கவும்:,cook the same day=அன்றே சமைக்கவும்,Your pantry covers the whole plan.=முழுத் திட்டத்துக்கும் பொருட்கள் உள்ளன.,Make a plan first.=முதலில் ஒரு திட்டம் உருவாக்கவும்.,Kitchen rules=சமையல் விதிகள்,Veg only=சைவம் மட்டும்,Egg-free=முட்டை வேண்டாம்,No onion or garlic=வெங்காயம் பூண்டு வேண்டாம்,Allergies=ஒவ்வாமை,Max time=அதிகபட்ச நேரம்,Swaps=மாற்றுப் பொருட்கள்,use=பயன்படுத்து,Need=தேவை,Serves 4=4 பேருக்கு,View preparation method=செய்முறையைக் காட்டு,Hide preparation method=செய்முறையை மறை,Ingredients=தேவையான பொருட்கள்,Salt and water as needed.=உப்பு, தண்ணீர் தேவைக்கேற்ப.,Before you cook=முன்னேற்பாடு,Cooking=சமைக்கும் முறை,Thalippu and serving=தாளிப்பு மற்றும் பரிமாறுதல்,Watch out=கவனிக்க,Close=மூடு,Method text is in English for now.=செய்முறை விளக்கம் தற்போது ஆங்கிலத்தில் உள்ளது.,Grains & Lentils=தானியம் & பருப்பு,Spice Box=அஞ்சறைப் பெட்டி,Produce=காய்கறிகள்,Dairy & Oils=பால் & எண்ணெய்,Proteins=இறைச்சி & முட்டை,Dairy=பால் பொருட்கள்,Sesame=எள்,Gluten=குளூட்டன்,Shellfish=ஓடுள்ள கடல் உணவு,Mon=திங்கள்,Tue=செவ்வாய்,Wed=புதன்,Thu=வியாழன்,Fri=வெள்ளி,Sat=சனி,Sun=ஞாயிறு");
Object.assign(TA, pairs("Rice=அரிசி,Idli rice=இட்லி அரிசி,Seeraga samba=சீரக சம்பா,Urad dal=உளுத்தம் பருப்பு,Toor dal=துவரம் பருப்பு,Moong dal=பாசிப் பருப்பு,Chana dal=கடலைப் பருப்பு,Ragi flour=கேழ்வரகு மாவு,Parotta=பரோட்டா,Mustard=கடுகு,Cumin=சீரகம்,Pepper=மிளகு,Fenugreek=வெந்தயம்,Fennel=சோம்பு,Turmeric=மஞ்சள் தூள்,Chilli powder=மிளகாய்த் தூள்,Coriander powder=மல்லித் தூள்,Dry chilli=காய்ந்த மிளகாய்,Asafoetida=பெருங்காயம்,Garam masala=கரம் மசாலா,Onion=பெரிய வெங்காயம்,Small onion=சின்ன வெங்காயம்,Tomato=தக்காளி,Garlic=பூண்டு,Ginger=இஞ்சி,Green chilli=பச்சை மிளகாய்,Curry leaves=கறிவேப்பிலை,Coriander leaves=கொத்தமல்லி,Potato=உருளைக்கிழங்கு,Brinjal=கத்தரிக்காய்,Keerai=கீரை,Lemon=எலுமிச்சை,Coconut=தேங்காய்,Tamarind=புளி,Drumstick=முருங்கைக்காய்,Curd=தயிர்,Milk=பால்,Ghee=நெய்,Gingelly oil=நல்லெண்ணெய்,Oil=எண்ணெய்,Cashew=முந்திரி,Peanut=வேர்க்கடலை,Chicken=கோழி,Mutton=ஆட்டிறைச்சி,Egg=முட்டை,Fish=மீன்,Prawns=இறால்,Crab=நண்டு"));
Object.assign(TA, pairs("Idli=இட்லி,Kal Dosa=கல் தோசை,Ven Pongal=வெண் பொங்கல்,Ragi Dosa=ராகி தோசை,Adai=அடை,Paniyaram=பணியாரம்,Sambar Sadam=சாம்பார் சாதம்,Mor Kuzhambu=மோர் குழம்பு,Rasam & Urulai Roast=ரசம் & உருளை வறுவல்,Lemon Rice=எலுமிச்சை சாதம்,Curd Rice=தயிர் சாதம்,Keerai Kootu=கீரைக் கூட்டு,Kathirikkai Kuzhambu=கத்தரிக்காய் குழம்பு,Parotta & Salna=பரோட்டா & சால்னா,Egg Dosa=முட்டை தோசை,Kari Dosa=கறி தோசை,Chettinad Chicken Kuzhambu=செட்டிநாடு கோழிக் குழம்பு,Seeraga Samba Biryani=சீரக சம்பா பிரியாணி,Mutton Chukka=மட்டன் சுக்கா,Meen Kuzhambu=மீன் குழம்பு,Eral Thokku=இறால் தொக்கு,Nandu Masala=நண்டு மசாலா,Kothu Parotta=கொத்து பரோட்டா,Pepper Chicken=மிளகுக் கோழி"));
Object.assign(TA, pairs("Your plan=உங்கள் திட்டம்,days=நாட்கள்,Fewer days=நாட்களைக் குறை,More days=நாட்களைக் கூட்டு,Download=பதிவிறக்கு,Press and hold the text below to copy it.=கீழே உள்ள உரையை அழுத்திப் பிடித்து நகலெடுக்கவும்."));
TA["If no print window opens, download the list and print that file."] = "அச்சுச் சாளரம் திறக்காவிட்டால் பட்டியலைப் பதிவிறக்கி அச்சிடவும்.";
const UNITS = pairs("cups=கப்,cup=கப்,tsp=தே.க,tbsp=மே.க,sprigs=கொத்து,sprig=கொத்து,bunch=கட்டு,small ball=சிறு உருண்டை,lemon-size=எலுமிச்சை அளவு,small=சிறியது,minced=கொத்துக்கறி,kg=கிலோ,g=கிராம்");
const qty = (q, ta) => (ta ? q.replace(/small ball|lemon-size|small|minced|cups|cup|tsp|tbsp|sprigs|sprig|bunch|\bkg\b|\bg\b/g, (m) => UNITS[m]) : q);

// ---------- Look ----------
const CSS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Plus+Jakarta+Sans:wght@400;600;700&family=Anek+Tamil:wght@400;600;800&display=swap');
.k{--ink:#1D1233;--plum:#3B1C71;--mango:#FFB21A;--mint:#087F55;--coral:#D92D55;--bg:#F4F2FB;background:var(--bg);color:var(--ink);font-family:'Plus Jakarta Sans','Anek Tamil',system-ui,sans-serif;min-height:100vh;padding-bottom:calc(96px + env(safe-area-inset-bottom))}
.k h1,.k h2,.k h3{font-family:'Bricolage Grotesque','Anek Tamil',sans-serif;font-weight:800;line-height:1.3}
.k button{min-height:44px;cursor:pointer}.k button:focus-visible{outline:3px solid var(--mango);outline-offset:2px}
.hero{background:var(--plum);color:#fff;border-radius:0 0 32px 32px;padding:calc(16px + env(safe-area-inset-top)) 20px 24px}
.chip{border-radius:14px;background:#fff;color:var(--ink);padding:0 14px;font-size:14px;font-weight:600;box-shadow:0 0 0 1px #DDD7EE inset;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.on{background:var(--mango);box-shadow:none}
.card{background:#fff;border-radius:24px;padding:16px;box-shadow:0 8px 24px rgba(59,28,113,.08)}
.dock{position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom));max-width:460px;margin:auto;background:var(--ink);border-radius:24px;padding:6px;display:flex;z-index:40}
.veil{position:fixed;inset:0;background:rgba(29,18,51,.55);z-index:50;display:flex;align-items:flex-end;justify-content:center}
.sheet{background:var(--bg);width:100%;max-width:640px;max-height:92vh;overflow-y:auto;border-radius:32px 32px 0 0;padding:20px}
@media print{.noprint{display:none!important}}`;

const TONE = { ready: "#087F55", swap: "#3B1C71", need: "#D92D55" };
const Dot = ({ veg, t }) => <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ color: veg ? "#087F55" : "#D92D55", background: veg ? "#DCF5EA" : "#FDE4EA" }}>{t(veg ? "Veg" : "Non-Veg")}</span>;
const Status = ({ e, t }) => <span className="text-sm font-bold" style={{ color: TONE[e.status] }}>● {e.status === "ready" ? t("Ready") : e.status === "swap" ? t("With swap") : `${e.need} ${t("missing")}`}</span>;
const Chip = ({ on, ...p }) => <button className={`chip ${on ? "on" : ""}`} aria-pressed={!!on} {...p} />;

export default function Kitch() {
  const [s, setS] = useState(START);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("cook");
  const [f, setF] = useState({ diet: "All", meal: null, ready: false });
  const [open, setOpen] = useState(null);
  const [method, setMethod] = useState(false);
  const [day, setDay] = useState(0);
  const [note, setNote] = useState("");
  const [manual, setManual] = useState("");
  useEffect(() => { load().then((v) => { if (v) setS({ ...START, ...v }); setLoaded(true); }); }, []);
  useEffect(() => { if (loaded) save(s); }, [s, loaded]);
  const ta = s.lang === "ta";
  const t = (x) => (ta ? TA[x] || x : x);
  const set = (p) => setS((o) => ({ ...o, ...p }));
  const flip = (arr, x) => (arr.includes(x) ? arr.filter((y) => y !== x) : [...arr, x]);
  const inspect = (n) => { setOpen(n); setMethod(false); };

  const shown = DISHES.filter((d) => !evaluate(d, s).blocked && (f.diet === "All" || d.veg === (f.diet === "Veg")) && (!f.meal || d.meals.includes(f.meal)) && (!f.ready || evaluate(d, s).status === "ready"));
  const readyCount = shown.filter((d) => evaluate(d, s).status !== "need").length;

  const grocery = {};
  range(s.days).forEach((i) => SLOTS.forEach(([k]) => {
    const d = byName[s.plan[i + k]];
    if (d) evaluate(d, s).rows.filter((r) => r.state === "need").forEach((r) => {
      grocery[r.n] = grocery[r.n] || { day: i, uses: [] };
      grocery[r.n].uses.push(`${qty(r.q, ta)} (${t(d.name)})`);
    });
  }));
  const dayName = (i) => t(DAYS[i % 7]) + (i > 6 ? " (2)" : "");
  const listText = () => Object.entries(grocery).map(([n, g]) => `☐ ${t(n)}: ${g.uses.join(", ")}`).join("\n");
  const copy = async () => {
    const text = listText();
    setManual("");
    try { await navigator.clipboard.writeText(text); setNote("Copied"); return; } catch { /* try the older way */ }
    const box = document.createElement("textarea");
    box.value = text; document.body.appendChild(box); box.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    box.remove();
    if (ok) setNote("Copied");
    else { setManual(text); setNote("Press and hold the text below to copy it."); }
  };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + listText()], { type: "text/plain;charset=utf-8" }));
    a.download = "kitch-grocery-list.txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const print = () => { setNote("If no print window opens, download the list and print that file."); window.print(); };
  const shownDay = Math.min(day, s.days - 1);

  const d = open && byName[open];
  const e = d && evaluate(d, s);
  const Head = ({ children }) => <h3 className="text-lg mt-5 mb-2">{t(children)}</h3>;

  return (
    <div className="k" lang={ta ? "ta" : "en"}>
      <style>{CSS}</style>
      <header className="hero noprint">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl">Kitch</h1>
            <button className="chip" onClick={() => set({ lang: ta ? "en" : "ta" })}>{ta ? "English" : "தமிழ்"}</button>
          </div>
          {tab === "cook" && <>
            <h2 className={`${ta ? "text-2xl" : "text-4xl"} mt-4`}>{t("What shall we cook?")}</h2>
            <p className="mt-2"><b className="text-2xl" style={{ color: "#FFB21A" }}>{readyCount}/{shown.length}</b> {t("dishes ready to cook")}</p>
          </>}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-4">
        {tab === "cook" && <>
          <div className="flex gap-2 overflow-x-auto pb-3">
            {["All","Veg","Non-Veg"].map((x) => <Chip key={x} on={f.diet === x} onClick={() => setF({ ...f, diet: x })}>{t(x)}</Chip>)}
            {SLOTS.map(([k, l]) => <Chip key={k} on={f.meal === k} onClick={() => setF({ ...f, meal: f.meal === k ? null : k })}>{t(l)}</Chip>)}
            <Chip on={f.ready} onClick={() => setF({ ...f, ready: !f.ready })}>{t("Ready only")}</Chip>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {shown.map((x) => <button key={x.name} onClick={() => inspect(x.name)} className="card text-left flex flex-col items-start gap-2">
              <Dot veg={x.veg} t={t} />
              <h3 className={`${ta ? "text-base" : "text-xl"} flex-1 break-words`}>{t(x.name)}</h3>
              <span className="text-sm" style={{ color: "#655C7D" }}>{x.min} {t("min")}</span>
              <Status e={evaluate(x, s)} t={t} />
            </button>)}
          </div>
          {!shown.length && <p className="card">{t("No dish matches. Change a filter or add staples.")}</p>}
        </>}

        {tab === "plan" && <>
          <h2 className="text-2xl mb-3">{t("Your plan")}</h2>
          <div className="flex items-center gap-3 mb-3">
            <Chip aria-label={t("Fewer days")} disabled={s.days <= 1} onClick={() => set({ days: s.days - 1 })}>−</Chip>
            <b>{s.days} {t("days")}</b>
            <Chip aria-label={t("More days")} disabled={s.days >= 14} onClick={() => set({ days: s.days + 1 })}>+</Chip>
          </div>
          <div className="flex gap-2 mb-3"><Chip on onClick={() => set({ plan: autoPlan(s) })}>{t("Auto-plan")}</Chip><Chip onClick={() => set({ plan: refine(s) })}>{t("Refine")}</Chip></div>
          <div className="flex gap-2 overflow-x-auto pb-3">{range(s.days).map((i) => <Chip key={i} on={shownDay === i} onClick={() => setDay(i)}>{dayName(i)}</Chip>)}</div>
          <div className="grid md:grid-cols-3 gap-3">{SLOTS.map(([k, l]) => {
            const key = shownDay + k, name = s.plan[key], x = byName[name];
            return <div key={key} className="card">
              <h3 className="text-sm" style={{ color: "#655C7D" }}>{t(l)}</h3>
              {x ? <><button className="text-left text-lg font-bold" onClick={() => inspect(name)}>{t(name)}</button>
                <div>{evaluate(x, s).blocked ? <b style={{ color: "#D92D55" }}>{t("Breaks a kitchen rule")}</b> : <Status e={evaluate(x, s)} t={t} />}</div></> : null}
              <div className="flex gap-2 mt-3">
                <select aria-label={t(x ? "Swap" : "Add")} className="chip flex-1 min-w-0 h-11" value={name || ""} onChange={(ev) => set({ plan: { ...s.plan, [key]: ev.target.value } })}>
                  <option value="">{t("Empty")}</option>{DISHES.filter((y) => y.meals.includes(k) && !evaluate(y, s).blocked).map((y) => <option key={y.name} value={y.name}>{t(y.name)}</option>)}
                </select>
                {x && <Chip on={s.locks[key]} onClick={() => set({ locks: { ...s.locks, [key]: !s.locks[key] } })}>{s.locks[key] ? <Lock size={16} /> : <Unlock size={16} />}{t(s.locks[key] ? "Locked" : "Lock")}</Chip>}
              </div>
            </div>;
          })}</div>
        </>}

        {tab === "list" && <>
          <h2 className="text-2xl mb-3">{t("Grocery list")}</h2>
          <div className="flex flex-wrap gap-2 noprint">{[["Copy", Copy, copy], ["Download", Download, download], ["Print", Printer, print]].map(([l, Icon, run]) => <button key={l} className="chip" disabled={!Object.keys(grocery).length} style={{ opacity: Object.keys(grocery).length ? 1 : 0.4 }} onClick={run}><Icon size={16} />{t(l)}</button>)}</div>
          <p className="text-sm py-2" role="status">{note && t(note)}</p>
          {manual && <textarea readOnly rows={8} className="w-full card mb-3 noprint" value={manual} onFocus={(ev) => ev.target.select()} />}
          <div className="grid md:grid-cols-2 gap-3">{Object.entries(grocery).map(([n, g]) => <label key={n} className="card flex gap-3">
            <input type="checkbox" className="w-6 h-6" checked={s.ticked.includes(n)} onChange={() => set({ ticked: flip(s.ticked, n) })} />
            <span style={{ textDecoration: s.ticked.includes(n) ? "line-through" : "none" }}><b>{t(n)}</b>
              <span className="block text-sm">{g.uses.join(", ")}</span>
              {FRESH.includes(n) && <span className="block text-sm" style={{ color: "#D92D55" }}>{t("Buy fresh for")} {dayName(g.day)}{PROTEINS.includes(n) && n !== "Egg" ? `, ${t("cook the same day")}` : ""}</span>}
            </span></label>)}</div>
          {!Object.keys(grocery).length && <p className="card">{t(Object.keys(s.plan).length ? "Your pantry covers the whole plan." : "Make a plan first.")}</p>}
        </>}

        {tab === "pantry" && <div className="grid md:grid-cols-2 gap-3">
          {Object.entries(PANTRY).map(([g, items]) => <section key={g} className="card">
            <h3 className="text-lg mb-2">{t(g)}</h3>
            <div className="flex flex-wrap gap-2">{list(items).map((x) => <Chip key={x} on={s.have.includes(x)} onClick={() => set({ have: flip(s.have, x) })}>{t(x)}</Chip>)}</div>
          </section>)}
          <section className="card">
            <h3 className="text-lg mb-2">{t("Kitchen rules")}</h3>
            <div className="flex flex-wrap gap-2">{[["vegOnly","Veg only"],["noEgg","Egg-free"],["noOnion","No onion or garlic"]].map(([k, l]) => <Chip key={k} on={s[k]} onClick={() => set({ [k]: !s[k] })}>{t(l)}</Chip>)}</div>
            <Head>Allergies</Head>
            <div className="flex flex-wrap gap-2">{Object.keys(ALLERGY).map((a) => <Chip key={a} on={s.allergies.includes(a)} onClick={() => set({ allergies: flip(s.allergies, a) })}>{t(a)}</Chip>)}</div>
            <label className="block mt-4">{t("Max time")}: {s.max} {t("min")}<input type="range" min="20" max="90" step="5" value={s.max} onChange={(ev) => set({ max: +ev.target.value })} className="w-full" /></label>
          </section>
          <section className="card">
            <h3 className="text-lg">{t("Swaps")}</h3>
            {s.subs.map((x, i) => {
              const edit = (p) => set({ subs: s.subs.map((y, j) => (j === i ? { ...y, ...p } : y)) });
              return <div key={i} className="flex items-center gap-2 py-1 text-sm">
                <input type="checkbox" aria-label={t(x.need)} checked={x.on} onChange={() => edit({ on: !x.on })} />
                <span className="flex-1">{t(x.need)} →</span>
                <select aria-label={t("use")} className="chip h-11 w-40" value={x.use} onChange={(ev) => edit({ use: ev.target.value, fit: 50 })}>{Object.values(PANTRY).flatMap(list).map((o) => <option key={o} value={o}>{t(o)}</option>)}</select>
              </div>;
            })}
          </section>
        </div>}
      </main>

      <nav className="dock noprint">
        {[["cook","Cook",BookOpen],["plan","Plan",Calendar],["list","List",ShoppingBasket],["pantry","Pantry",SlidersHorizontal]].map(([k, l, Icon]) =>
          <button key={k} onClick={() => { setTab(k); window.scrollTo(0, 0); }} className="flex-1 flex flex-col items-center py-1 text-xs font-bold rounded-2xl" style={tab === k ? { background: "#FFB21A", color: "#1D1233" } : { color: "#D5CCEB" }}><Icon size={20} />{t(l)}</button>)}
      </nav>

      {d && <div className="veil noprint" onClick={() => setOpen(null)}>
        <div className="sheet" role="dialog" aria-label={t(d.name)} onClick={(ev) => ev.stopPropagation()}>
          <div className="flex items-start gap-3"><h2 className="text-2xl flex-1">{t(d.name)}</h2><button className="chip" aria-label={t("Close")} onClick={() => setOpen(null)}><X size={20} /></button></div>
          <div className="flex flex-wrap gap-3 items-center mt-2 text-sm"><Dot veg={d.veg} t={t} /><span>{d.min} {t("min")}</span><span>{t("Serves 4")}</span><Status e={e} t={t} /></div>
          {e.blocked && <p className="mt-2" style={{ color: "#D92D55" }}>{t("Breaks a kitchen rule")}</p>}
          {e.rows.filter((r) => r.state !== "have").map((r) => <p key={r.n} className="card mt-2 text-sm">{r.state === "swap" ? `${t(r.n)} → ${t(r.sw.use)} (${r.sw.fit}%)` : `${t("Need")}: ${t(r.n)}`}</p>)}
          <button className="chip on w-full justify-center mt-4" aria-expanded={method} onClick={() => setMethod(!method)}>{t(method ? "Hide preparation method" : "View preparation method")}</button>
          {method && <div className="leading-relaxed">
            <Head>Ingredients</Head>
            <div className="card">{e.rows.map((r) => <div key={r.n} className="flex justify-between gap-3 py-1"><span>{t(r.n)}{r.sw ? ` → ${t(r.sw.use)}` : ""}</span><b className="text-right">{qty(r.q, ta)}</b></div>)}<p className="text-sm mt-2">{t("Salt and water as needed.")}</p></div>
            {ta && <p className="text-sm mt-3">{t("Method text is in English for now.")}</p>}
            <div lang="en">
              <Head>Before you cook</Head><p>{d.prep}</p>
              <Head>Cooking</Head><ol>{d.steps.map((x, i) => <li key={x} className="card mb-2 flex gap-3"><b style={{ color: "#3B1C71" }}>{i + 1}</b><span>{x}</span></li>)}</ol>
              <Head>Thalippu and serving</Head><p>{d.temper}</p>
              <Head>Watch out</Head><p className="card">{d.tip}</p>
            </div>
          </div>}
        </div>
      </div>}
    </div>
  );
}
