"use strict";
/* Ramie BD — pure logic + source-labelled data. No network, no prices of its own,
   no chemical dosages/recipes, no medical claims. */
const FACTS = [
 {id:"identity",icon:"🌿",en:{t:"Ramie — a nettle-family bast fibre",b:"Ramie (রামি, Boehmeria nivea, nettle family Urticaceae) gives a bast fibre from the inner bark (phloem) of its vegetative stalks. It is native to eastern Asia and has been used for at least 6,000 years, making it one of the oldest fibre crops still in use.",s:"Ramie reference summary (encyclopaedic sources); family and bast origin as stated there."},
  bn:{t:"রামি — বিছুটি পরিবারের বাকল-আঁশ",b:"রামি (Boehmeria nivea, বিছুটি পরিবার Urticaceae) — এর আঁশ আসে কাণ্ডের ভেতরের বাকল (ফ্লোয়েম) থেকে, তাই এটি বাকল-আঁশ (bast fibre)। উৎপত্তি পূর্ব এশিয়ায়, ব্যবহার অন্তত ৬,০০০ বছর ধরে — আজও চলমান প্রাচীনতম আঁশ ফসলগুলোর একটি।",s:"রামি রেফারেন্স সারসংক্ষেপ (বিশ্বকোষীয় সূত্র); পরিবার ও বাকল-উৎস সেখানেই বলা।"}},
 {id:"world",icon:"🌏",en:{t:"World production: China dominates (2024)",b:"China is the main producer, about 95% of world ramie, with world production of 58,100 tonnes in 2024 (FAO figures as reported by textileschool). Other producing countries named there include Japan, Taiwan, the Philippines, Brazil and India.",s:"FAO 2024 figures via textileschool (China ~95%; world 58,100 t in 2024)."},
  bn:{t:"বিশ্ব উৎপাদন: চীনের আধিপত্য (২০২৪)",b:"চীন প্রধান উৎপাদক — বিশ্বের রামির প্রায় ৯৫%, আর ২০২৪ সালে বিশ্ব উৎপাদন ৫৮,১০০ টন (textileschool-এ উদ্ধৃত FAO হিসাব)। অন্য উৎপাদক দেশের মধ্যে জাপান, তাইওয়ান, ফিলিপাইন, ব্রাজিল ও ভারতের নাম আছে।",s:"textileschool হয়ে FAO 2024 হিসাব (চীন ~৯৫%; বিশ্ব ৫৮,১০০ টন, ২০২৪)।"}},
 {id:"bd",icon:"🇧🇩",en:{t:"Bangladesh: not an established field crop",b:"No current Bangladeshi ramie area or production series could be verified for this app. The Bangladesh Jute Research Institute (BJRI) remit is jute and allied fibres; ramie is not an established Bangladeshi field crop in the verified sources, and this app claims no BJRI ramie varieties. It is written for growers and mills evaluating whether ramie could fit — not as a report of an existing crop.",s:"BJRI remit (jute & allied fibres) via worldjute; absence of a verified BD ramie series noted plainly."},
  bn:{t:"বাংলাদেশ: প্রতিষ্ঠিত মাঠ-ফসল নয়",b:"বাংলাদেশে রামির বর্তমান জমি বা উৎপাদনের কোনো ধারাবাহিক হিসাব এই অ্যাপের জন্য যাচাই করা যায়নি। বাংলাদেশ পাট গবেষণা ইনস্টিটিউটের (BJRI) কাজের আওতা পাট ও সমগোত্রীয় আঁশ; যাচাইকৃত সূত্রে রামি বাংলাদেশের প্রতিষ্ঠিত মাঠ-ফসল নয়, এবং এই অ্যাপ BJRI-র কোনো রামি জাতের দাবি করে না। এটি লেখা হয়েছে রামি মানাবে কিনা ভাবছেন এমন চাষি ও মিলের জন্য — বিদ্যমান ফসলের প্রতিবেদন হিসেবে নয়।",s:"worldjute হয়ে BJRI-র আওতা (পাট ও সমগোত্রীয় আঁশ); যাচাইকৃত বাংলাদেশি রামি হিসাব না থাকা স্পষ্টভাবে বলা।"}},
 {id:"perennial",icon:"♻️",en:{t:"Perennial: rhizomes and cuttings, replant in 5–6 years",b:"Ramie is a perennial, propagated by rhizomes or cuttings rather than mainly by seed. Guidance from Assam/CRIJAF material says replanting is needed after about 5–6 years, as the root system becomes too dense for good stalk growth.",s:"Assam/CRIJAF guidance via yumpu document (propagation; replanting after ~5–6 years)."},
  bn:{t:"বহুবর্ষজীবী: রাইজোম ও কাটিং, ৫–৬ বছরে নতুন রোপণ",b:"রামি বহুবর্ষজীবী গাছ; মূলত বীজে নয়, রাইজোম (ভূগর্ভস্থ কাণ্ড) বা কাটিং দিয়ে বংশবৃদ্ধি করা হয়। আসাম/CRIJAF নির্দেশনা অনুযায়ী প্রায় ৫–৬ বছর পর নতুন করে রোপণ দরকার, কারণ শিকড় এত ঘন হয়ে যায় যে কাণ্ডের বাড় কমে।",s:"yumpu নথি হয়ে আসাম/CRIJAF নির্দেশনা (বংশবৃদ্ধি; ~৫–৬ বছরে নতুন রোপণ)।"}},
 {id:"harvest",icon:"✂️",en:{t:"Harvest: 2–3 cuts a year, at flowering",b:"Stalks are normally harvested 2–3 times a year, and up to 6 times under good conditions. Fibre yield is at its maximum when stems are cut at or just before flowering; stems are cut just above the lateral roots so the stool regrows.",s:"Ramie reference summary (harvest frequency, flowering timing, cutting height)."},
  bn:{t:"সংগ্রহ: বছরে ২–৩ বার কাটা, ফুলের সময়",b:"সাধারণত বছরে ২–৩ বার কাণ্ড কাটা হয়, ভালো অবস্থায় সর্বোচ্চ ৬ বার পর্যন্ত। ফুল আসার সময় বা ঠিক আগে কাটলে আঁশের ফলন সবচেয়ে বেশি হয়; কাণ্ড কাটা হয় পার্শ্বশিকড়ের ঠিক ওপরে, যাতে গোড়া থেকে আবার বাড়ে।",s:"রামি রেফারেন্স সারসংক্ষেপ (কাটার সংখ্যা, ফুলের সময়, কাটার উচ্চতা)।"}},
 {id:"process",icon:"🏭",en:{t:"Processing: retting does NOT degum ramie",b:"Bark is decorticated while the stalks are fresh — dry bark is hard to remove — and the bark ribbon is dried quickly to keep bacteria and fungi off it. Processing runs in three stages: decortication, scraping, then wash/dry/degum. Unlike jute, retting does not remove ramie's gum: chemical degumming (an alkaline boil in professional settings) is required. Gum is about 20–35% of raw ribbon weight, and degumming weight loss runs up to about 25%. This app gives no home degumming recipe.",s:"Ramie reference summary (decortication, three stages, retting limit); gum 20–35% via ordnur; degumming loss up to 25% as reported."},
  bn:{t:"প্রক্রিয়াকরণ: পচনে (retting) রামির গাম ওঠে না",b:"কাণ্ড টাটকা থাকতেই বাকল ছাড়াতে (decortication) হয় — শুকনো বাকল ছাড়ানো কঠিন — আর বাকলের ফিতা দ্রুত শুকাতে হয় যাতে ব্যাকটেরিয়া ও ছত্রাক না ধরে। প্রক্রিয়া তিন ধাপে: বাকল ছাড়ানো, চাঁছা (scraping), তারপর ধোয়া/শুকানো/গাম ছাড়ানো (degum)। পাটের উল্টো, পানিতে পচালে রামির গাম ওঠে না: রাসায়নিক ডিগামিং লাগে (পেশাদার ক্ষেত্রে ক্ষারীয় সেদ্ধ)। কাঁচা ফিতার ওজনের প্রায় ২০–৩৫% গাম, আর ডিগামিংয়ে ওজন কমে সর্বোচ্চ প্রায় ২৫%। এই অ্যাপ ঘরে ডিগামিংয়ের কোনো রেসিপি দেয় না।",s:"রামি রেফারেন্স সারসংক্ষেপ (বাকল ছাড়ানো, তিন ধাপ, পচনের সীমা); গাম ২০–৩৫% ordnur হয়ে; ডিগামিংয়ে ওজন হ্রাস সর্বোচ্চ ২৫% যেমন জানানো হয়েছে।"}},
 {id:"yield",icon:"⚖️",en:{t:"Yield bands — two sources, kept apart",b:"Dry stem yield is reported at 3.4–4.5 tonnes/ha/year; a 4.5 t/ha crop is reported to give about 1,600 kg/ha/year of dry undegummed fibre and about 1,200 kg/ha/year after degumming. Separately, Assam guidance gives annual fibre of 1,200–1,800 kg/ha. The planner scales the first set proportionally and labels it an estimate; it does not average the two.",s:"Stem/fibre figures via Wikipedia citing its source; 1,200–1,800 kg/ha from Assam guidance via yumpu document."},
  bn:{t:"ফলনের ব্যান্ড — দুই সূত্র, আলাদা রাখা",b:"শুকনো কাণ্ডের ফলন জানানো হয়েছে বছরে ৩.৪–৪.৫ টন/হেক্টর; ৪.৫ টন/হেক্টর ফসল থেকে বছরে প্রায় ১,৬০০ কেজি/হেক্টর শুকনো অ-ডিগামড আঁশ ও ডিগামিংয়ের পর প্রায় ১,২০০ কেজি/হেক্টর পাওয়া যায় বলে জানানো হয়েছে। আলাদাভাবে, আসাম নির্দেশনায় বার্ষিক আঁশ ১,২০০–১,৮০০ কেজি/হেক্টর। প্ল্যানার প্রথম হিসাবটি আনুপাতিকভাবে বাড়িয়ে অনুমান হিসেবে লেবেল করে; দুটির গড় করে না।",s:"কাণ্ড/আঁশের হিসাব Wikipedia হয়ে তার উদ্ধৃত সূত্র থেকে; ১,২০০–১,৮০০ কেজি/হেক্টর yumpu নথি হয়ে আসাম নির্দেশনা থেকে।"}},
 {id:"fibre",icon:"✨",en:{t:"Fibre: very strong, silky — stiff and brittle",b:"Ramie is one of the strongest natural fibres and is stronger when wet, with a silky lustre; it holds its shape and resists wrinkling. Against that, it is stiff and brittle with low elasticity, breaks if folded repeatedly in the same place, gives a hairy yarn surface, and is difficult and expensive to spin. Its ultimate cells run 40–250 mm long (jute: 2–2.5 mm) with lignin around 1% (jute: 11–26%).",s:"Ramie reference summary (strength, lustre, stiffness, spinning); cell length and lignin via textileschool."},
  bn:{t:"আঁশ: খুব শক্ত, রেশমি — আবার শক্ত ও ভঙ্গুর",b:"রামি সবচেয়ে শক্ত প্রাকৃতিক আঁশগুলোর একটি, ভেজা অবস্থায় আরও শক্ত, রেশমি চকচকে; আকার ধরে রাখে ও ভাঁজ কম পড়ে। উল্টোদিকে এটি শক্ত ও ভঙ্গুর, স্থিতিস্থাপকতা কম, একই জায়গায় বারবার ভাঁজ করলে ভেঙে যায়, সুতার গায়ে লোমশ ভাব থাকে, আর সুতা কাটা কঠিন ও ব্যয়বহুল। এর চূড়ান্ত কোষের দৈর্ঘ্য ৪০–২৫০ মিমি (পাটে ২–২.৫ মিমি), লিগনিন প্রায় ১% (পাটে ১১–২৬%)।",s:"রামি রেফারেন্স সারসংক্ষেপ (শক্তি, চকচকে ভাব, শক্তভাব, সুতা কাটা); কোষের দৈর্ঘ্য ও লিগনিন textileschool হয়ে।"}},
 {id:"climate",icon:"🌧️",en:{t:"Spacing and climate — trial reports, labelled",b:"A Hunan spacing trial used 0.5×0.5 m, i.e. 40,000 clumps/ha; a density study found the highest yield at 60,000 clumps/ha and the lowest at 30,000. Reports differ on optimum temperature — 20–25 °C in Maiti & Singh — with optimum rainfall of 700–1,000 mm on the plains in the same source. Standing water rots the roots (general guidance), so drainage matters: treat that as a caution for monsoon conditions, not as a Bangladeshi trial result.",s:"Spacing: Wu 2021 (Hunan) via mapmycrop; density, temperature, rainfall: Maiti & Singh via mapmycrop; standing-water caution: general guidance."},
  bn:{t:"দূরত্ব ও জলবায়ু — পরীক্ষার প্রতিবেদন, লেবেলসহ",b:"হুনানের এক দূরত্ব-পরীক্ষায় ০.৫×০.৫ মিটার, অর্থাৎ ৪০,০০০ ঝাড়/হেক্টর ব্যবহার হয়েছে; ঘনত্বের এক গবেষণায় সবচেয়ে বেশি ফলন ৬০,০০০ ঝাড়/হেক্টরে, সবচেয়ে কম ৩০,০০০-এ। উপযুক্ত তাপমাত্রা নিয়ে প্রতিবেদনে মতভেদ আছে — Maiti & Singh অনুযায়ী ২০–২৫ °C — একই সূত্রে সমভূমিতে উপযুক্ত বৃষ্টি ৭০০–১,০০০ মিমি। দাঁড়ানো পানিতে শিকড় পচে (সাধারণ নির্দেশনা), তাই নিষ্কাশন জরুরি: বর্ষার জন্য এটিকে সতর্কতা হিসেবে ধরুন, বাংলাদেশি পরীক্ষার ফল হিসেবে নয়।",s:"দূরত্ব: mapmycrop হয়ে Wu 2021 (হুনান); ঘনত্ব, তাপমাত্রা, বৃষ্টি: mapmycrop হয়ে Maiti & Singh; দাঁড়ানো পানির সতর্কতা: সাধারণ নির্দেশনা।"}}
];
const USES = [
 {id:"fabric",cat:"textile",icon:"👕",en:{t:"Fabric and grass cloth",b:"The classic use: woven ramie fabric ('grass cloth') valued for silky lustre, shape-holding and wrinkle resistance — balanced against stiffness and brittleness at fold lines."},bn:{t:"কাপড় ও ঘাস-কাপড় (grass cloth)",b:"চিরায়ত ব্যবহার: বোনা রামি কাপড় ('grass cloth') — রেশমি চকচকে ভাব, আকার ধরে রাখা ও ভাঁজ-প্রতিরোধের জন্য মূল্যবান; উল্টোদিকে ভাঁজের জায়গায় শক্ত ও ভঙ্গুর।"}},
 {id:"cottonblend",cat:"blend",icon:"🧶",en:{t:"Cotton blends",b:"Blended with cotton to add strength and lustre while cotton softens ramie's stiffness and hairy yarn surface. Use the planner's blend calculator for proportions."},bn:{t:"তুলার মিশ্রণ (blend)",b:"শক্তি ও চকচকে ভাব বাড়াতে তুলার সঙ্গে মেশানো হয়; তুলা রামির শক্তভাব ও লোমশ সুতা-পৃষ্ঠ নরম করে। অনুপাতের জন্য প্ল্যানারের ব্লেন্ড ক্যালকুলেটর ব্যবহার করুন।"}},
 {id:"silkwool",cat:"blend",icon:"🧣",en:{t:"Silk and wool blends",b:"Blends with silk or wool (and with polyester) are reported, pairing ramie's strength and lustre with the partner fibre's drape and elasticity."},bn:{t:"রেশম ও উলের মিশ্রণ",b:"রেশম বা উলের (এবং পলিয়েস্টারের) সঙ্গে মিশ্রণের কথা জানা যায় — রামির শক্তি ও চকচকে ভাবের সঙ্গে সঙ্গী আঁশের ঝুল ও স্থিতিস্থাপকতা মেলে।"}},
 {id:"thread",cat:"industrial",icon:"🪡",en:{t:"Industrial sewing thread",b:"High strength, including when wet, suits industrial sewing thread where seams must not fail."},bn:{t:"শিল্প সেলাই সুতা",b:"ভেজা অবস্থাসহ বেশি শক্তি শিল্প সেলাই সুতার জন্য উপযোগী, যেখানে সেলাই ছিঁড়লে চলবে না।"}},
 {id:"nets",cat:"industrial",icon:"🎣",en:{t:"Fishing nets",b:"Wet strength and durability put ramie into fishing nets, a traditional industrial use of the fibre."},bn:{t:"মাছ ধরার জাল",b:"ভেজা অবস্থায় শক্তি ও টেকসই ভাবের কারণে রামি মাছ ধরার জালে ব্যবহৃত হয় — আঁশটির ঐতিহ্যবাহী শিল্প ব্যবহার।"}},
 {id:"filter",cat:"industrial",icon:"🔬",en:{t:"Filter cloth",b:"Woven ramie serves as filter cloth in industrial settings that need a strong natural-fibre medium."},bn:{t:"ছাঁকনি কাপড় (filter cloth)",b:"শক্ত প্রাকৃতিক-আঁশের মাধ্যম দরকার এমন শিল্প ক্ষেত্রে বোনা রামি ছাঁকনি কাপড় হিসেবে কাজ করে।"}},
 {id:"canvas",cat:"industrial",icon:"⛵",en:{t:"Canvas, nets and packing",b:"Coarser grades go to canvas, netting and packing materials where strength matters more than softness."},bn:{t:"ক্যানভাস, জাল ও প্যাকিং",b:"মোটা গ্রেড ক্যানভাস, জাল ও প্যাকিং উপকরণে যায়, যেখানে নরম ভাবের চেয়ে শক্তি বেশি জরুরি।"}},
 {id:"ornamental",cat:"garden",icon:"🪴",en:{t:"Ornamental plant",b:"In East Asia ramie is also grown as an ornamental — a reminder that the plant is native to that region, not to Bangladesh."},bn:{t:"শোভাবর্ধক গাছ",b:"পূর্ব এশিয়ায় রামি শোভাবর্ধক গাছ হিসেবেও লাগানো হয় — মনে করিয়ে দেয় গাছটির উৎপত্তি ওই অঞ্চলে, বাংলাদেশে নয়।"}}
];
const PROCESS = [
 {id:"fresh",en:"Decorticate while stalks are fresh — dry bark is hard to remove.",bn:"কাণ্ড টাটকা থাকতেই বাকল ছাড়ান — শুকনো বাকল ছাড়ানো কঠিন।"},
 {id:"dryfast",en:"Dry the bark ribbon quickly so bacteria and fungi do not attack it.",bn:"বাকলের ফিতা দ্রুত শুকান, যাতে ব্যাকটেরিয়া ও ছত্রাক না ধরে।"},
 {id:"degum",en:"Degumming is a professional alkaline process: plan PPE and effluent handling with the mill — no home recipe is given here, and retting will not remove the gum.",bn:"ডিগামিং পেশাদার ক্ষারীয় প্রক্রিয়া: মিলের সঙ্গে PPE ও বর্জ্য-পানি ব্যবস্থাপনা পরিকল্পনা করুন — এখানে ঘরের রেসিপি দেওয়া হয় না, আর পচালে গাম উঠবে না।"},
 {id:"drainage",en:"Field drains freely — no standing water on the roots, especially through monsoon.",bn:"জমির পানি সরে যায় — শিকড়ে দাঁড়ানো পানি নয়, বিশেষ করে বর্ষায়।"},
 {id:"timing",en:"Cut at or just before flowering for maximum fibre; cut just above the lateral roots.",bn:"সর্বোচ্চ আঁশের জন্য ফুল আসার সময় বা ঠিক আগে কাটুন; পার্শ্বশিকড়ের ঠিক ওপরে কাটুন।"},
 {id:"replant",en:"Budget replanting after about 5–6 years as roots get too dense.",bn:"শিকড় বেশি ঘন হয়ে গেলে প্রায় ৫–৬ বছর পর নতুন রোপণের বাজেট রাখুন।"}
];
const QUIZ = [
 {q:{en:"Ramie (রামি, Boehmeria nivea) belongs to which family?",bn:"রামি (Boehmeria nivea) কোন পরিবারের গাছ?"},opts:[{en:"Urticaceae (nettle family)",bn:"Urticaceae (বিছুটি পরিবার)"},{en:"Malvaceae (jute family)",bn:"Malvaceae (পাটের পরিবার)"},{en:"Fabaceae (legume family)",bn:"Fabaceae (ডালজাতীয় পরিবার)"}],a:0,why:{en:"Ramie is a nettle-family bast fibre from the inner bark of its stalks.",bn:"রামি বিছুটি পরিবারের বাকল-আঁশ, আসে কাণ্ডের ভেতরের বাকল থেকে।"}},
 {q:{en:"Which country produced about 95% of world ramie (FAO 2024, via textileschool)?",bn:"বিশ্বের রামির প্রায় ৯৫% কোন দেশে হয় (FAO 2024, textileschool হয়ে)?"},opts:[{en:"Bangladesh",bn:"বাংলাদেশ"},{en:"China",bn:"চীন"},{en:"Brazil",bn:"ব্রাজিল"}],a:1,why:{en:"China ~95%; world production was 58,100 t in 2024.",bn:"চীন ~৯৫%; ২০২৪ সালে বিশ্ব উৎপাদন ছিল ৫৮,১০০ টন।"}},
 {q:{en:"How is ramie normally propagated?",bn:"রামির বংশবৃদ্ধি সাধারণত কীভাবে করা হয়?"},opts:[{en:"Mainly by seed",bn:"মূলত বীজে"},{en:"By rhizomes or cuttings",bn:"রাইজোম বা কাটিংয়ে"},{en:"By grafting onto jute",bn:"পাটের ওপর কলমে"}],a:1,why:{en:"A perennial from rhizomes/cuttings; replant after about 5–6 years as roots densify.",bn:"রাইজোম/কাটিং থেকে বহুবর্ষজীবী; শিকড় ঘন হলে প্রায় ৫–৬ বছরে নতুন রোপণ।"}},
 {q:{en:"When is fibre yield at its maximum?",bn:"কখন আঁশের ফলন সবচেয়ে বেশি হয়?"},opts:[{en:"Long after flowering, when stalks dry",bn:"ফুলের অনেক পরে, কাণ্ড শুকালে"},{en:"At or just before flowering",bn:"ফুল আসার সময় বা ঠিক আগে"},{en:"At 10 days old",bn:"১০ দিন বয়সে"}],a:1,why:{en:"Cut at/just before flowering, just above the lateral roots; 2–3 cuts a year normally, up to 6.",bn:"ফুলের সময় বা ঠিক আগে, পার্শ্বশিকড়ের ঠিক ওপরে কাটুন; সাধারণত বছরে ২–৩ বার, সর্বোচ্চ ৬ বার।"}},
 {q:{en:"Does retting (soaking, as for jute) remove ramie's gum?",bn:"পাটের মতো পানিতে পচালে (retting) কি রামির গাম ওঠে?"},opts:[{en:"Yes, exactly like jute",bn:"হ্যাঁ, হুবহু পাটের মতো"},{en:"No — chemical degumming is required",bn:"না — রাসায়নিক ডিগামিং লাগে"},{en:"Ramie has no gum",bn:"রামিতে গামই নেই"}],a:1,why:{en:"Unlike jute, retting does not degum ramie; professional alkaline degumming is needed.",bn:"পাটের উল্টো, পচালে রামির গাম ওঠে না; পেশাদার ক্ষারীয় ডিগামিং লাগে।"}},
 {q:{en:"Gum is about what share of raw ramie ribbon weight?",bn:"কাঁচা রামি ফিতার ওজনের কত অংশ গাম?"},opts:[{en:"1–2%",bn:"১–২%"},{en:"20–35%",bn:"২০–৩৫%"},{en:"80–90%",bn:"৮০–৯০%"}],a:1,why:{en:"About 20–35% (ordnur); degumming weight loss runs up to about 25%.",bn:"প্রায় ২০–৩৫% (ordnur); ডিগামিংয়ে ওজন হ্রাস সর্বোচ্চ প্রায় ২৫%।"}},
 {q:{en:"Ramie ultimate cell length vs jute?",bn:"পাটের তুলনায় রামির চূড়ান্ত কোষের দৈর্ঘ্য?"},opts:[{en:"40–250 mm vs jute 2–2.5 mm",bn:"৪০–২৫০ মিমি, পাটে ২–২.৫ মিমি"},{en:"Identical to jute",bn:"পাটের হুবহু সমান"},{en:"Shorter than jute",bn:"পাটের চেয়ে ছোট"}],a:0,why:{en:"Very long cells and ~1% lignin (jute 11–26%) — textileschool figures.",bn:"খুব লম্বা কোষ ও ~১% লিগনিন (পাটে ১১–২৬%) — textileschool-এর হিসাব।"}},
 {q:{en:"What is ramie's verified status in Bangladesh?",bn:"বাংলাদেশে রামির যাচাইকৃত অবস্থা কী?"},opts:[{en:"A major established field crop with BJRI varieties",bn:"BJRI জাতসহ বড় প্রতিষ্ঠিত মাঠ-ফসল"},{en:"No verified current area/production series; not an established field crop in verified sources",bn:"যাচাইকৃত বর্তমান জমি/উৎপাদনের হিসাব নেই; যাচাইকৃত সূত্রে প্রতিষ্ঠিত মাঠ-ফসল নয়"},{en:"Bangladesh produces 95% of world ramie",bn:"বিশ্বের রামির ৯৫% বাংলাদেশে হয়"}],a:1,why:{en:"BJRI's remit is jute and allied fibres; this app is for evaluating ramie, not reporting an existing crop.",bn:"BJRI-র আওতা পাট ও সমগোত্রীয় আঁশ; এই অ্যাপ রামি মূল্যায়নের জন্য, বিদ্যমান ফসলের প্রতিবেদন নয়।"}}
];
/* units: 1 hectare = 247.105 decimal; 1 acre = 100 decimal; 1 bigha = 33 decimal (BD convention used across factory apps) */
const HA_PER = {decimal:1/247.105, bigha:33/247.105, acre:100/247.105, hectare:1};
/* spacing presets in clumps/ha: 0.5x0.5 m = 40,000; 0.5x0.4 m = 50,000; custom band 30,000–60,000 (density study range) */
const SPACINGS = {"0.5x0.5":40000, "0.5x0.4":50000};
const STEM_T_HA = [3.4, 4.5];           /* dry stem t/ha/year */
const UNDEGUMMED_AT_MAX = 1600;          /* kg/ha/year dry undegummed fibre at 4.5 t/ha stem */
function plan(area,unit,clumpsPerHa,cuts,gumLossPct,pricePerKg){
  if(!(area>0)||area>1e6) throw new Error("area");
  if(!HA_PER[unit]) throw new Error("unit");
  if(!(clumpsPerHa>=30000&&clumpsPerHa<=60000)) throw new Error("density");
  if(!Number.isInteger(cuts)||cuts<2||cuts>6) throw new Error("cuts");
  const gum = gumLossPct==null?25:gumLossPct;
  if(!(gum>=0&&gum<=40)) throw new Error("gum");
  if(pricePerKg!=null&&(!(pricePerKg>=0)||pricePerKg>1e7)) throw new Error("price");
  const ha=area*HA_PER[unit];
  const dryStemT=[STEM_T_HA[0]*ha,STEM_T_HA[1]*ha];
  /* labelled estimate: undegummed fibre scales proportionally from 4.5 t stem -> 1,600 kg */
  const undegummedKg=dryStemT.map(t=>t/STEM_T_HA[1]*UNDEGUMMED_AT_MAX);
  const degummedKg=undegummedKg.map(k=>k*(1-gum/100));
  const out={ha,clumps:ha*clumpsPerHa,dryStemT,undegummedKg,degummedKg,
    perCutKg:degummedKg.map(k=>k/cuts),gumLossPct:gum,cuts};
  if(pricePerKg) out.value=degummedKg.map(k=>k*pricePerKg);
  return out;
}
function degum(rawKg,gumPct){
  if(!(rawKg>0)||rawKg>1e6) throw new Error("raw");
  if(!(gumPct>=0&&gumPct<=60)) throw new Error("gum");
  const gumKg=rawKg*gumPct/100;
  return {gumKg,degummedKg:rawKg-gumKg};
}
function blend(totalKg,ramiePct){
  if(!(totalKg>0)||totalKg>1e6) throw new Error("total");
  if(!(ramiePct>=0&&ramiePct<=100)) throw new Error("pct");
  const ramieKg=totalKg*ramiePct/100;
  return {ramieKg,otherKg:totalKg-ramieKg};
}
const LOG_KINDS=["plant","cut","decorticate","degum","sell"];
function validateLog(e,todayIso){
  if(!e||!LOG_KINDS.includes(e.kind)) throw new Error("kind");
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||isNaN(new Date(e.date+"T00:00:00Z"))) throw new Error("date");
  if(e.date>todayIso) throw new Error("future");
  if(!(e.kg>0)||e.kg>1e6) throw new Error("kg");
  return {date:e.date,kind:e.kind,kg:e.kg,note:String(e.note||"").slice(0,120)};
}
function logTotals(list){const t={};for(const k of LOG_KINDS)t[k]=0;for(const e of list)t[e.kind]+=e.kg;return t;}
function exportData(state){return JSON.stringify({app:"ramie-bd",version:1,log:state.log,favs:state.favs,process:state.process,best:state.best},null,2);}
function importData(text,todayIso){
  let o;try{o=JSON.parse(text);}catch{throw new Error("json");}
  if(!o||o.app!=="ramie-bd"||!Array.isArray(o.log)) throw new Error("shape");
  return{log:o.log.map(e=>validateLog(e,todayIso)),
    favs:Array.isArray(o.favs)?o.favs.filter(id=>USES.some(u=>u.id===id)):[],
    process:Array.isArray(o.process)?o.process.filter(id=>PROCESS.some(s=>s.id===id)):[],
    best:typeof o.best==="number"&&o.best>=0&&o.best<=QUIZ.length?o.best:0};
}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function fmt(n,lang,dec=1){const s=Number(n).toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec});return lang==="bn"?s.replace(/[0-9]/g,d=>BN_DIGITS[d]):s;}
if(typeof module!=="undefined")module.exports={FACTS,USES,PROCESS,QUIZ,HA_PER,SPACINGS,plan,degum,blend,LOG_KINDS,validateLog,logTotals,exportData,importData,fmt};
