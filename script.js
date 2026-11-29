// Visual Talk App - PDF based category and visual communication system
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
  });
});

const img = n => `assets/images/pdf-options/img-${String(n).padStart(3,'0')}.png`;

// Every item below comes from the Visual Talk App PDF. The images are the
// original visual cards extracted from the PDF, so users see the same visuals.
const categoryData = {
  "Diet": {
    description: "Choose a food or feeding related need.",
    options: [
      [25,"I want water"],[26,"Restart the feeding"],[27,"I need ice chips"],[28,"I have heartburn"],
      [29,"I have no appetite"],[30,"Feeding is going too slowly"],[31,"I feel full"],[32,"I am thirsty"],
      [35,"I am hungry"],[36,"Can I eat?"],[37,"Can I drink water?"],[38,"I want juice"],
      [39,"Feeding is going too fast"],[40,"Stop the feeding"],[41,"My feeding tube is leaking"],
      [42,"Check my feeding tube"],[43,"My feeding tube is blocked"],[44,"My feeding tube hurts"],
      [45,"I feel hungry after feeding"],[46,"My stomach feels bloated"]
    ]
  },
  "Position & Comfort": {
    description: "Choose a position or comfort need.",
    options: [
      [48,"Reposition"],[49,"Move head of bed down"],[50,"Turn right"],[51,"Move head of bed up"],
      [52,"Turn me left"],[53,"Sit up"],[54,"Lie down"],[55,"Pillow"],[56,"Knee Pillow"],
      [58,"Sandbag"],[60,"Backrest"],[62,"Footdrop"],[64,"Eye Mask"],[65,"Extra Blanket"],
      [68,"Cover Blanket"],[69,"Remove blanket"],[70,"I feel sleepy"]
    ]
  },
  "Range of Motion Exercises": {
    description: "Choose an exercise group from the PDF.",
    options: [
      [74,"Lower Extremities"],[75,"Upper Extremities"],[76,"Head / Neck"]
    ]
  },
  "Elimination": {
    description: "Choose a toileting or elimination need.",
    options: [
      [78,"I need to urinate"],[79,"Constipation"],[80,"My catheter is leaking"],[81,"Change my bedsheet"],
      [82,"I feel bloated"],[83,"Diarrhea"],[84,"Change my diaper"],[85,"Clean me"],[86,"Wipe me"],
      [87,"My catheter is blocked"],[88,"I need to pass stool"],[89,"Empty my urine bag"],[90,"Check my catheter"],[91,"My catheter hurts"]
    ]
  },
  "Hygiene": {
    description: "Choose a personal hygiene or grooming need.",
    options: [
      [95,"Apply moisturizer"],[96,"Wash my face"],[97,"Suction my mouth"],[98,"My mouth is dry"],
      [99,"Moisten my mouth"],[100,"Sponge bath please"],[101,"Clean my eyes"],[104,"Brush my teeth"],
      [105,"Clean my mouth"],[106,"Apply lip balm"],[107,"Wash my hands"],[108,"Change my gown"],[109,"Comb my hair"]
    ]
  },
  "Safety": {
    description: "Choose a safety or equipment related need.",
    options: [
      [111,"My ventilator tube feels loose"],[112,"Raise side rails"],[115,"Lock the bed"],[116,"My catheter hurts"],
      [117,"Check IV line"],[118,"IV came out"],[119,"I need help now"],[120,"My tube is pulling"],
      [121,"My oxygen tube is loose"],[122,"Tracheostomy tube coming out"]
    ]
  },
  "Signs & Symptoms": {
    description: "Choose a symptom, feeling, or pain-related need.",
    options: [
      [124,"I feel weak"],[125,"I feel cold"],[126,"I have pain"],[127,"Headache"],[128,"My skin is itchy"],
      [129,"I am choking"],[130,"I am coughing"],[131,"I am dizzy"],[132,"I have a fever"],
      [133,"Difficult in breathing"],[134,"I am thirsty"],[135,"My mouth is dry"],[136,"Sweating"],
      [139,"I feel uncomfortable"],[140,"I cannot sleep"],[141,"I feel nauseated"],[142,"I need to vomit"],[143,"Muscle cramp"],
      [145,"Pain / Feeling Scale"],[149,"Select the area where the skin irritation is located"]
    ]
  },
  "Emotions": {
    description: "Choose how you are feeling.",
    options: [
      [151,"Good / I'm OK / Happy"],[153,"Worried"],[154,"Afraid"],[155,"Scared"],[156,"Lonely"],
      [157,"Bored"],[158,"Anxious"],[159,"Sad"],[160,"Happy"],[161,"Angry"],[162,"Hold My Hand"],[163,"Comfort Me"]
    ]
  },
  "Environment": {
    description: "Choose something you need around you.",
    options: [
      [167,"Call family"],[168,"I can't sleep"],[169,"Open curtain"],[170,"I can't hear"],[173,"Light on"],
      [174,"Quiet please"],[175,"Too noisy"],[176,"Light off"],[177,"Too hot"],[178,"Too cold"],[179,"Privacy"],
      [180,"Switch off Fan"],[181,"Switch on Fan"],[182,"Speak slowly"],[183,"Close curtain"],[184,"Open door"],[185,"Close door"]
    ]
  },
  "Recreations": {
    description: "Choose something you would like to do or enjoy.",
    options: [
      [187,"I want to sleep"],[188,"I want to read"],[189,"I want TV"],[190,"I want my phone"],[191,"Video call my family"],
      [192,"Talk with me"],[193,"Stay with me"],[194,"I want music"],[195,"Bring my glasses"],[196,"Bring newspaper"],
      [197,"I want to rest"],[198,"Tell me the time"],[199,"Tell me today's date"],[200,"Show me outside"],
      [201,"I am bored"],[202,"Play my songs"]
    ]
  },
  "Spiritual": {
    description: "Choose a spiritual or faith-related need.",
    options: [
      [206,"I want to recite Quran"],[207,"I want comfort (spiritual)"],[208,"I want to pray"],[209,"Chant Om"],
      [210,"I want my prayer beads"],[211,"I want to pray (to God)"],[212,"I want to meditate"],[215,"I want to read Holy book"],
      [216,"Read Holy Book by the Nurse"],[217,"Call priest"]
    ]
  },
  "Know About My Health": {
    description: "Choose the health information you want to know.",
    options: [
      [219,"What is my condition?"],[220,"Can you explain my treatment?"],[221,"Am I safe?"],[222,"What do my test results show?"],
      [223,"When can I go home?"],[226,"Am I getting better?"],[227,"What happened to me?"],[228,"What medicines am I receiving?"],
      [229,"Has the doctor seen me today?"],[230,"Can my family get an update?"],[231,"When will I have my next test or X-ray?"],
      [232,"Why do I have so many tubes and wires?"],[233,"When will the breathing tube be removed?"],[234,"How long will I need the ventilator?"],
      [235,"When can I leave the ICU?"],[236,"I understand."],[237,"I don't understand."],[238,"Please explain again."],
      [239,"When will I be shifted to a ward?"],[240,"What is my prognosis?"],[242,"ICU Patient - Doubts & Queries"]
    ]
  },
  "Others": {
    description: "Choose another way to communicate your need.",
    options: [
      [245,"Need Pen and Paper"]
    ]
  }
};


// Subcategories: each main category now opens one more level before the
// final visual communication cards. The item numbers/texts remain the PDF items.
const subcategoryData = {
  "Diet": [
    {name:"Drinks & Appetite", items:[[25,"I want water"],[27,"I need ice chips"],[29,"I have no appetite"],[31,"I feel full"],[32,"I am thirsty"],[35,"I am hungry"],[36,"Can I eat?"],[37,"Can I drink water?"],[38,"I want juice"]]},
    {name:"Feeding", items:[[26,"Restart the feeding"],[30,"Feeding is going too slowly"],[39,"Feeding is going too fast"],[40,"Stop the feeding"],[45,"I feel hungry after feeding"],[46,"My stomach feels bloated"],[28,"I have heartburn"]]},
    {name:"Feeding Tube", items:[[41,"My feeding tube is leaking"],[42,"Check my feeding tube"],[43,"My feeding tube is blocked"],[44,"My feeding tube hurts"]]}
  ],
  "Position & Comfort": [
    {name:"Bed Position", items:[[48,"Reposition"],[49,"Move head of bed down"],[50,"Turn right"],[51,"Move head of bed up"],[52,"Turn me left"],[53,"Sit up"],[54,"Lie down"]]},
    {name:"Pillows & Support", items:[[55,"Pillow"],[56,"Knee Pillow"],[58,"Sandbag"],[60,"Backrest"],[62,"Footdrop"]]},
    {name:"Comfort", items:[[64,"Eye Mask"],[65,"Extra Blanket"],[68,"Cover Blanket"],[69,"Remove blanket"],[70,"I feel sleepy"]]}
  ],
  "Range of Motion Exercises": [
    {name:"Lower Extremities", items:[[74,"Lower Extremities"]]},
    {name:"Upper Extremities", items:[[75,"Upper Extremities"]]},
    {name:"Head / Neck", items:[[76,"Head / Neck"]]}
  ],
  "Elimination": [
    {name:"Urination & Catheter", items:[[78,"I need to urinate"],[80,"My catheter is leaking"],[87,"My catheter is blocked"],[89,"Empty my urine bag"],[90,"Check my catheter"],[91,"My catheter hurts"]]},
    {name:"Bowel", items:[[79,"Constipation"],[82,"I feel bloated"],[83,"Diarrhea"],[88,"I need to pass stool"]]},
    {name:"Personal Care", items:[[81,"Change my bedsheet"],[84,"Change my diaper"],[85,"Clean me"],[86,"Wipe me"]]}
  ],
  "Hygiene": [
    {name:"Face & Mouth", items:[[96,"Wash my face"],[97,"Suction my mouth"],[98,"My mouth is dry"],[99,"Moisten my mouth"],[105,"Clean my mouth"],[106,"Apply lip balm"]]},
    {name:"Bath & Body", items:[[95,"Apply moisturizer"],[100,"Sponge bath please"],[101,"Clean my eyes"],[107,"Wash my hands"],[108,"Change my gown"]]},
    {name:"Grooming", items:[[104,"Brush my teeth"],[109,"Comb my hair"]]}
  ],
  "Safety": [
    {name:"Tubes & Lines", items:[[111,"My ventilator tube feels loose"],[117,"Check IV line"],[118,"IV came out"],[120,"My tube is pulling"],[121,"My oxygen tube is loose"],[122,"Tracheostomy tube coming out"]]},
    {name:"Bed Safety", items:[[112,"Raise side rails"],[115,"Lock the bed"]]},
    {name:"Help & Comfort", items:[[116,"My catheter hurts"],[119,"I need help now"]]}
  ],
  "Signs & Symptoms": [
    {name:"Pain & Body Symptoms", items:[[124,"I feel weak"],[125,"I feel cold"],[126,"I have pain"],[127,"Headache"],[128,"My skin is itchy"],[131,"I am dizzy"],[132,"I have a fever"],[133,"Difficult in breathing"],[136,"Sweating"],[139,"I feel uncomfortable"],[141,"I feel nauseated"],[142,"I need to vomit"],[143,"Muscle cramp"]]},
    {name:"Breathing & Throat", items:[[129,"I am choking"],[130,"I am coughing"]]},
    {name:"Thirst & Dry Mouth", items:[[134,"I am thirsty"],[135,"My mouth is dry"]]},
    {name:"Pain / Feeling Scale", items:[[145,"Pain / Feeling Scale"]]},
    {name:"Skin Irritation Area", items:[[149,"Select the area where the skin irritation is located"]]}
  ],
  "Emotions": [
    {name:"Feelings", items:[[151,"Good / I'm OK / Happy"],[153,"Worried"],[154,"Afraid"],[155,"Scared"],[156,"Lonely"],[157,"Bored"],[158,"Anxious"],[159,"Sad"],[160,"Happy"],[161,"Angry"]]},
    {name:"Comfort & Support", items:[[162,"Hold My Hand"],[163,"Comfort Me"]]}
  ],
  "Environment": [
    {name:"Light & Curtains", items:[[169,"Open curtain"],[173,"Light on"],[176,"Light off"],[183,"Close curtain"]]},
    {name:"Noise & Communication", items:[[170,"I can't hear"],[174,"Quiet please"],[175,"Too noisy"],[182,"Speak slowly"]]},
    {name:"Temperature & Fan", items:[[177,"Too hot"],[178,"Too cold"],[180,"Switch off Fan"],[181,"Switch on Fan"]]},
    {name:"Privacy & Room", items:[[179,"Privacy"],[184,"Open door"],[185,"Close door"]]},
    {name:"Family", items:[[167,"Call family"],[168,"I can't sleep"]]}
  ],
  "Recreations": [
    {name:"Sleep & Rest", items:[[187,"I want to sleep"],[197,"I want to rest"]]},
    {name:"Reading & Media", items:[[188,"I want to read"],[189,"I want TV"],[194,"I want music"],[196,"Bring newspaper"],[202,"Play my songs"]]},
    {name:"Phone & Family", items:[[190,"I want my phone"],[191,"Video call my family"]]},
    {name:"Company & Activities", items:[[192,"Talk with me"],[193,"Stay with me"],[195,"Bring my glasses"],[198,"Tell me the time"],[199,"Tell me today's date"],[200,"Show me outside"],[201,"I am bored"]]}
  ],
  "Spiritual": [
    {name:"Prayer", items:[[208,"I want to pray"],[211,"I want to pray (to God)"],[210,"I want my prayer beads"]]},
    {name:"Reading & Recitation", items:[[206,"I want to recite Quran"],[215,"I want to read Holy book"],[216,"Read Holy Book by the Nurse"]]},
    {name:"Meditation & Comfort", items:[[209,"Chant Om"],[212,"I want to meditate"],[207,"I want comfort (spiritual)"]]},
    {name:"Religious Support", items:[[217,"Call priest"]]}
  ],
  "Know About My Health": [
    {name:"My Condition & Progress", items:[[219,"What is my condition?"],[226,"Am I getting better?"],[227,"What happened to me?"],[240,"What is my prognosis?"]]},
    {name:"Treatment & Medicines", items:[[220,"Can you explain my treatment?"],[228,"What medicines am I receiving?"]]},
    {name:"Tests & Results", items:[[222,"What do my test results show?"],[231,"When will I have my next test or X-ray?"]]},
    {name:"Doctors & Family", items:[[229,"Has the doctor seen me today?"],[230,"Can my family get an update?"]]},
    {name:"ICU & Tubes", items:[[221,"Am I safe?"],[232,"Why do I have so many tubes and wires?"],[233,"When will the breathing tube be removed?"],[234,"How long will I need the ventilator?"],[235,"When can I leave the ICU?"]]},
    {name:"Going Home & Understanding", items:[[223,"When can I go home?"],[236,"I understand."],[237,"I don't understand."],[238,"Please explain again."],[239,"When will I be shifted to a ward?"],[242,"ICU Patient - Doubts & Queries"]]}
  ],
  "Others": [
    {name:"Writing", items:[[245,"Need Pen and Paper"]]}
  ]
};

window.VisualTalkCategoryData = categoryData;
const params = new URLSearchParams(window.location.search);
const categoryName = params.get("name") || params.get("category") || "";
const title = document.getElementById("title");
const description = document.getElementById("categoryDescription");
const choiceGrid = document.getElementById("choiceGrid");
const selectedMessage = document.getElementById("selectedMessage");
const selectedText = document.getElementById("selectedText");
const speakBtn = document.getElementById("speakBtn");
const clearBtn = document.getElementById("clearBtn");

if (title && choiceGrid) {
  const aliases = {
    "Range of Motion Exercise":"Range of Motion Exercises",
    "Range of Motion Exercises":"Range of Motion Exercises",
    "Know about my health":"Know About My Health",
    "Know About My Health":"Know About My Health"
  };
  const requested = aliases[categoryName] || categoryName;
  const key = Object.keys(categoryData).find(k => k.toLowerCase() === requested.toLowerCase());
  const data = categoryData[key] || categoryData["Others"];
  const displayName = key || categoryName || "Visual Talk";
  // Each main category opens directly to ALL of its PDF visual options.
  // No extra subcategory/separation level is used.
  title.textContent = displayName;
  if (description) description.textContent = data.description || "Choose a visual communication option.";

  choiceGrid.classList.remove("subcategory-grid");
  const options = data.options || [];
  choiceGrid.innerHTML = options.map(([number, text], index) => `
    <div class="choice-button pdf-choice" role="button" tabindex="0" data-text="${escapeHTML(text)}" data-option="${escapeHTML(text)}" style="--card-delay:${Math.min(index * 0.055, 0.8)}s">
      <button type="button" class="card-favorite" aria-label="Add to favourites" title="Add to favourites">☆</button>
      <img class="pdf-option-image" src="${img(number)}" alt="${escapeHTML(text)}">
      <span class="choice-text">${escapeHTML(text)}</span>
      <span class="select-label">Select →</span>
    </div>
  `).join("");

    const buttons = choiceGrid.querySelectorAll(".choice-button");
    const favoriteStore = () => { try { return JSON.parse(localStorage.getItem('vt_favorites') || '[]'); } catch { return []; } };
    const saveFavorite = (text, card) => {
      const favs = favoriteStore();
      const index = favs.findIndex(x => (typeof x === 'string' ? x : x.text) === text);
      if (index >= 0) { favs.splice(index, 1); card.classList.remove('is-favorite'); }
      else { favs.unshift({text, type:'visual', time:new Date().toLocaleString()}); card.classList.add('is-favorite'); }
      localStorage.setItem('vt_favorites', JSON.stringify(favs.slice(0, 50)));
      const star = card.querySelector('.card-favorite');
      if (star) { star.textContent = card.classList.contains('is-favorite') ? '★' : '☆'; star.title = card.classList.contains('is-favorite') ? 'Remove from favourites' : 'Add to favourites'; }
    };
    buttons.forEach(button => {
      const existing = favoriteStore().some(x => (typeof x === 'string' ? x : x.text) === button.dataset.text);
      if (existing) { button.classList.add('is-favorite'); const star=button.querySelector('.card-favorite'); if(star)star.textContent='★'; }
      button.addEventListener('click', e => {
        if (e.target.closest('.card-favorite')) return;
        buttons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        const text = button.dataset.text;
        if (selectedText) selectedText.textContent = text;
        if (selectedMessage) {
          selectedMessage.classList.add('show');
          selectedMessage.scrollIntoView({behavior:"smooth", block:"nearest"});
        }
        speakText(text);
      });
      button.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); button.click(); }
      });
      button.querySelector('.card-favorite')?.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation(); saveFavorite(button.dataset.text, button);
      });
    });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
}

function speakText(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.9;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  }
}

if (speakBtn) speakBtn.addEventListener("click", () => {
  if (selectedText && selectedText.textContent.trim()) speakText(selectedText.textContent.trim());
});

if (clearBtn) clearBtn.addEventListener("click", () => {
  if (selectedMessage) selectedMessage.classList.remove("show");
  if (selectedText) selectedText.textContent = "";
  document.querySelectorAll(".choice-button").forEach(btn => btn.classList.remove("selected"));
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
});


/* ===== Language state (full translator below) ===== */
(function(){
  const saved=localStorage.getItem('vt_language');
  if(['en','ta','hi','te','kn','ml'].includes(saved)) document.documentElement.lang=saved;
  window.VisualTalkTranslate=window.VisualTalkTranslate||{tr:(s)=>s,apply:()=>{}};
})();

/* Quick tools, sentence builder, favourites, recent/history, search and language UI */
(function(){
  const KEY={sentence:'vt_sentence',favorites:'vt_favorites',recent:'vt_recent',history:'vt_history',slow:'vt_slow'};
  const get=(k,fb=[])=>{try{const v=JSON.parse(localStorage.getItem(k));return v??fb}catch{return fb}};
  const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
  const VT_LANGS2=['en','ta','hi','te','kn','ml'];
  const lang=()=>VT_LANGS2.includes(document.documentElement.lang)?document.documentElement.lang:'en';
  const trText=t=>window.vtTranslateText?window.vtTranslateText(t):t;
  let sentence=get(KEY.sentence,[]), slow=localStorage.getItem(KEY.slow)==='1';
  const sentenceEl=document.getElementById('sentenceText');

  function renderSentence(){
    if(!sentenceEl)return;
    const empty=trText('Your sentence will appear here.');
    sentenceEl.textContent=sentence.length?sentence.map(trText).join(' '):empty;
    sentenceEl.classList.toggle('has-text',!!sentence.length);
    put(KEY.sentence,sentence);
  }
  function speak(text){
    if(!('speechSynthesis' in window)){modal('🔊 '+trText('Speech is not supported in this browser.'),'<p>'+trText('Speech is not supported in this browser.')+'</p>');return;}
    speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=slow?.62:.9;u.pitch=1;u.lang=(window.VT_LANG_SPEECH&&window.VT_LANG_SPEECH[lang()])||'en-IN';speechSynthesis.speak(u);
  }
  function addSentence(text){
    if(!text)return;
    const exists=sentence.includes(text);
    if(!exists) sentence.push(text);
    renderSentence();
    const recent=get(KEY.recent,[]).filter(x=>(x.en||x.text||x)!==text);
    recent.unshift({en:text,time:new Date().toLocaleString()});put(KEY.recent,recent.slice(0,30));
    const hist=get(KEY.history,[]);hist.unshift({en:text,time:new Date().toLocaleString()});put(KEY.history,hist.slice(0,100));
  }
  function modal(title,body){
    document.querySelector('.modal-backdrop')?.remove();
    const b=document.createElement('div');b.className='modal-backdrop';
    b.innerHTML=`<div class="tool-modal"><button class="modal-close" type="button">×</button><h3>${title}</h3>${body}</div>`;
    document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('show'));
    b.addEventListener('click',e=>{if(e.target===b)b.remove()});b.querySelector('.modal-close').onclick=()=>b.remove();
    return b;
  }
  function showList(title,items,empty='Nothing here yet.'){
    const html=items.length?`<div class="modal-list">${items.map(x=>{
      const raw=typeof x==='string'?x:(x.en||x.text||x.category||'');
      const time=typeof x==='object'&&x.time?`<span class="history-time">${escapeHTML(x.time)}</span>`:'';
      const category=typeof x==='object'&&x.type==='category'?`<small class="fav-category-label">${trText('Main category')}</small>`:'';
      return `<div class="${time?'history-row':'modal-item'}"><span class="history-text">${escapeHTML(trText(raw))}</span>${category}${time}</div>`;
    }).join('')}</div>`:`<p>${trText(empty)}</p>`;
    modal(trText(title),html);
  }

  // Sentence builder uses event delegation so it works for every dynamically-rendered visual card.
  document.addEventListener('click',e=>{
    const card=e.target.closest('.choice-button[data-text]');
    if(card && !e.target.closest('.card-favorite')) addSentence(card.dataset.text);
  });
  document.getElementById('tapSpeak')?.addEventListener('click',()=>{if(sentence.length)speak(sentence.map(trText).join(' '));});
  document.getElementById('undoSentence')?.addEventListener('click',()=>{sentence.pop();renderSentence();});
  document.getElementById('clearSentence')?.addEventListener('click',()=>{sentence=[];renderSentence();speechSynthesis?.cancel?.();document.querySelectorAll('.choice-button.selected').forEach(x=>x.classList.remove('selected'));});
  document.getElementById('saveSentence')?.addEventListener('click',()=>{
    if(!sentence.length)return;
    const f=get(KEY.favorites,[]);const text=sentence.join(' ');
    const idx=f.findIndex(x=>(x.en||x.text||x)===text);
    if(idx<0)f.unshift({en:text,type:'sentence',time:new Date().toLocaleString()});
    put(KEY.favorites,f.slice(0,100));modal('⭐ '+trText('Favourite saved'),`<p>${trText('Your sentence has been saved to Favourite Folder.')}</p>`);
  });

  // Main-category favourites and visual favourites.
  function toggleFavorite(item){
    const f=get(KEY.favorites,[]);const key=item.type+':'+item.en;
    const idx=f.findIndex(x=>(x.type||'sentence')+':'+(x.en||x.text||x)===key);
    if(idx>=0)f.splice(idx,1);else f.unshift({...item,time:new Date().toLocaleString()});
    put(KEY.favorites,f.slice(0,100));return idx<0;
  }
  document.addEventListener('click',e=>{
    const star=e.target.closest('.category-favorite');
    if(!star)return;e.preventDefault();e.stopPropagation();
    const card=star.closest('.category-card');const name=card?.querySelector('strong')?.dataset.en||card?.querySelector('strong')?.textContent.trim();
    if(!name)return;const added=toggleFavorite({en:name,type:'category',url:card.href});
    star.textContent=added?'★':'☆';star.classList.toggle('is-favorite',added);
    star.title=added?'Remove from favourites':'Add to favourites';
  });
  document.addEventListener('keydown',e=>{const star=e.target.closest('.category-favorite');if(star&&(e.key==='Enter'||e.key===' ')){e.preventDefault();star.click();}});
  function syncCategoryStars(){
    const f=get(KEY.favorites,[]);document.querySelectorAll('.category-card').forEach(card=>{
      const name=card.querySelector('strong')?.dataset.en||card.querySelector('strong')?.textContent.trim();
      const yes=f.some(x=>(x.type||'sentence')==='category'&&(x.en||x.text)===name);const star=card.querySelector('.category-favorite');
      if(star){star.textContent=yes?'★':'☆';star.classList.toggle('is-favorite',yes);}
    });
  }
  function syncVisualStars(){
    const f=get(KEY.favorites,[]);document.querySelectorAll('.choice-button[data-text]').forEach(card=>{
      const text=card.dataset.text;const yes=f.some(x=>(x.type||'sentence')==='visual'&&(x.en||x.text)===text);card.classList.toggle('is-favorite',yes);const s=card.querySelector('.card-favorite');if(s)s.textContent=yes?'★':'☆';
    });
  }
  document.addEventListener('click',e=>{
    const star=e.target.closest('.card-favorite');if(!star)return;e.preventDefault();e.stopPropagation();
    const card=star.closest('.choice-button');const text=card?.dataset.text;if(!text)return;
    const added=toggleFavorite({en:text,type:'visual'});card.classList.toggle('is-favorite',added);star.textContent=added?'★':'☆';star.title=added?'Remove from favourites':'Add to favourites';
  });
  syncCategoryStars();syncVisualStars();

  // Quick menu explanations.
  const descriptions={
    help:'Choose a category, select a visual card, build a sentence if needed, and use Speak to communicate.',
    pain:'Opens the pain and body-symptom visual choices.',
    caregiver:'A quick guide for a caregiver to understand and support the selected communication.',
    slowly:'Turns on a slower speech rate for clearer voice output.',
    favorites:'Shows every item you have marked with the star, including main categories and visual cards.',
    recent:'Shows your recently used communication choices.',
    history:'Shows your communication history with the exact date and time.',
    search:'Searches the available categories and visual communication choices.',
    language:'Choose English, தமிழ், हिन्दी, తెలుగు, ಕನ್ನಡ or മലയാളം. Your selection is applied across the app.'
  };
  const titles={help:'🆘 Help',pain:'💗 Pain',caregiver:'🧑‍🤝‍🧑 Caregiver Mode',slowly:'🐢 Slowly',favorites:'⭐ Favorites',recent:'🕘 Recent',history:'📜 History',search:'🔍 Search',language:'🌐 Language / மொழி'};
  const savedLarge=localStorage.getItem('vt_large')==='1';
  if(savedLarge)document.body.classList.add('large-text');
  document.querySelectorAll('.access-tool span').forEach(sp=>{sp.textContent=savedLarge?'Normal Text':'Large Text';});
  document.querySelectorAll('.access-tool').forEach(b=>b.classList.toggle('active',savedLarge));

  document.querySelectorAll('[data-tool]').forEach(btn=>btn.addEventListener('click',()=>{
    const tool=btn.dataset.tool;
    if(tool==='slowly'){slow=!slow;localStorage.setItem(KEY.slow,slow?'1':'0');btn.classList.toggle('active',slow);const sp=btn.querySelector('span');if(sp)sp.textContent=trText(slow?'Slowly ON':'Slowly');return;}
    if(tool==='help'||tool==='pain'||tool==='caregiver'){
      if(tool==='pain')return;
      modal(titles[tool],`<p>${trText(descriptions[tool])}</p><div class="modal-list"><div class="modal-item">🔊 ${trText('Tap & Speak')} — ${trText('speaks your sentence')}</div><div class="modal-item">↩️ ${trText('Undo')} — ${trText('removes the last card')}</div><div class="modal-item">⭐ ${trText('Save')} — ${trText('saves a sentence to favourites')}</div></div>`);return;
    }
    if(tool==='favorites'){
      const f=get(KEY.favorites,[]);showList('⭐ Favourite Folder',f,'Nothing here yet. Tap a star on a category or visual card to save it.');return;
    }
    if(tool==='largeText'){
      const on=document.body.classList.toggle('large-text');
      localStorage.setItem('vt_large',on?'1':'0');
      document.querySelectorAll('.access-tool').forEach(b=>{b.classList.toggle('active',on);const sp=b.querySelector('span');if(sp)sp.textContent=trText(on?'Normal Text':'Large Text');});
      return;
    }
    if(tool==='recent')return showList('🕘 Recent',get(KEY.recent,[]));
    if(tool==='history')return showList('📜 History',get(KEY.history,[]));
    if(tool==='language'){
      const current=lang();
      const showMore=!['en','ta'].includes(current);
      const b=modal('🌐 Language / மொழி',`<p class="language-help">${current==='ta'?'உங்களுக்கு தேவையான மொழியைத் தேர்ந்தெடுக்கவும்.':'Choose the language you want to use.'}</p><div class="language-choices${showMore?' show-more':''}">
        <button type="button" class="language-choice ${current==='en'?'chosen':''}" data-language="en">🇬🇧 English</button>
        <button type="button" class="language-choice ${current==='ta'?'chosen':''}" data-language="ta">🇮🇳 தமிழ்</button>
        <button type="button" class="language-choice lang-extra ${current==='hi'?'chosen':''}" data-language="hi">🇮🇳 हिन्दी</button>
        <button type="button" class="language-choice lang-extra ${current==='te'?'chosen':''}" data-language="te">🇮🇳 తెలుగు</button>
        <button type="button" class="language-choice lang-extra ${current==='kn'?'chosen':''}" data-language="kn">🇮🇳 ಕನ್ನಡ</button>
        <button type="button" class="language-choice lang-extra ${current==='ml'?'chosen':''}" data-language="ml">🇮🇳 മലയാളം</button>
        <button type="button" class="language-more-toggle">${showMore?'▾ Fewer languages':'▾ More languages (Hindi, Telugu, Kannada, Malayalam)'}</button>
      </div>`);
      const choicesEl=b.querySelector('.language-choices');
      const moreBtn=b.querySelector('.language-more-toggle');
      moreBtn.addEventListener('click',()=>{
        const nowShown=choicesEl.classList.toggle('show-more');
        moreBtn.textContent=nowShown?'▾ Fewer languages':'▾ More languages (Hindi, Telugu, Kannada, Malayalam)';
      });
      b.querySelectorAll('.language-choice').forEach(c=>c.addEventListener('click',()=>{
        window.setLanguage(c.dataset.language);
        b.querySelectorAll('.language-choice').forEach(x=>x.classList.toggle('chosen',x===c));
        const h=b.querySelector('.language-help');
        if(h)h.textContent=c.dataset.language==='ta'?'தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது.':(c.dataset.language==='en'?'English language selected.':((window.VT_LANG_NAMES&&window.VT_LANG_NAMES[c.dataset.language])||'')+' selected.');
        renderSentence();syncCategoryStars();syncVisualStars();
      }));
      return;
    }
    if(tool==='search'){
      const all=[];Object.entries(window.VisualTalkCategoryData||{}).forEach(([cat,d])=>(d.options||[]).forEach(x=>all.push({cat,text:x[1]})));
      modal('🔍 Search',`<input id="toolSearch" class="search-box" placeholder="${trText('Search a need or category...')}"><div id="searchResults" class="search-results"></div>`);
      const input=document.getElementById('toolSearch'),out=document.getElementById('searchResults');
      const draw=()=>{const q=input.value.toLowerCase().trim();const r=all.filter(x=>(trText(x.text)+' '+trText(x.cat)).toLowerCase().includes(q)).slice(0,50);out.innerHTML=r.length?r.map(x=>`<div class="modal-item">${escapeHTML(trText(x.text))}<small style="display:block;color:#7a8790;margin-top:3px">${escapeHTML(trText(x.cat))}</small></div>`).join(''):`<p>${trText('No matching visual choices found.')}</p>`};input.addEventListener('input',draw);draw();input.focus();
    }
  }));
  btn=>{};
  document.querySelector('.slowly-tool')?.classList.toggle('active',slow);renderSentence();
})();
/* ===== FULL ENGLISH <-> TAMIL SWITCH =====
   All visible application text switches together. Visual PDF images are kept unchanged. */
(function(){
  const TA = {
    // Main UI / content
    'Visual Talk App':'விஷுவல் டாக் ஆப்','Visual Talk':'விஷுவல் டாக்','Home':'முகப்பு','About':'எங்களைப் பற்றி','How It Works':'எப்படி செயல்படுகிறது','Categories':'வகைகள்','Get Started':'தொடங்குங்கள்','Back':'பின்','← Back':'← பின்','Explore Visual Talk':'விஷுவல் டாக் பார்க்கவும்','Learn more':'மேலும் அறிய','CARE • CONNECT • COMFORT':'அக்கறை • இணைப்பு • ஆறுதல்',
    'Communicate':'தொடர்பு கொள்ளுங்கள்','without words.':'வார்த்தைகள் இல்லாமல்.','Visual Talk App makes everyday communication simple through clear, visual choices.':'தெளிவான காட்சி விருப்பங்கள் மூலம் அன்றாட தொடர்பை எளிதாகச் செய்ய விஷுவல் டாக் ஆப் உதவுகிறது.',
    'ABOUT':'எங்களைப் பற்றி','A gentle way to express what you need.':'உங்களுக்கு தேவையானதை எளிதாக தெரிவிக்கும் மென்மையான வழி.','Visual Talk is designed to make communication feel simple, calm, and comfortable. Instead of searching for words, you can look at familiar pictures, choose what matches your need, and share it clearly.':'விஷுவல் டாக் தொடர்பை எளிமையாகவும் அமைதியாகவும் வசதியாகவும் மாற்றும் வகையில் வடிவமைக்கப்பட்டுள்ளது. வார்த்தைகளைத் தேடுவதற்குப் பதிலாக, பழக்கமான படங்களைப் பார்த்து, உங்கள் தேவைக்கு பொருந்துவதைத் தேர்ந்தெடுத்து தெளிவாக தெரிவிக்கலாம்.',
    'Main category':'முக்கிய வகை','speaks your sentence':'உங்கள் வாக்கியத்தைப் பேசும்','removes the last card':'கடைசி கார்டை நீக்கும்','saves a sentence to favourites':'வாக்கியத்தை பிடித்தவைகளில் சேமிக்கும்','Tap a star on a category or visual card to save it.':'ஒரு வகை அல்லது காட்சி கார்டில் உள்ள நட்சத்திரத்தைத் தொட்டு சேமிக்கவும்.','I cannot sleep':'என்னால் தூங்க முடியவில்லை',"I can't sleep":'என்னால் தூங்க முடியவில்லை',"I can't hear":'என்னால் கேட்க முடியவில்லை',"Tell me today's date":'இன்றைய தேதியை சொல்லுங்கள்',"I don't understand.":'எனக்கு புரியவில்லை.',"Good / I'm OK / Happy":'நான் நன்றாக இருக்கிறேன் / மகிழ்ச்சியாக இருக்கிறேன்','Easy to understand':'புரிந்துகொள்ள எளிதானது','Clear visual choices help you communicate without having to explain everything in words.':'தெளிவான காட்சி விருப்பங்கள் மூலம் அனைத்தையும் வார்த்தைகளில் விளக்க வேண்டிய அவசியமின்றி தொடர்பு கொள்ளலாம்.','Comfortable to use':'பயன்படுத்த வசதியானது','Choose at your own pace and let the visual option speak for you.':'உங்கள் விருப்பமான வேகத்தில் தேர்ந்தெடுத்து, காட்சி விருப்பம் உங்கள் தேவையை தெரிவிக்கட்டும்.','Made for connection':'இணைப்புக்காக உருவாக்கப்பட்டது','Every selection helps make your need easier for another person to understand.':'நீங்கள் செய்யும் ஒவ்வொரு தேர்வும் உங்கள் தேவையை மற்றொருவர் எளிதாக புரிந்துகொள்ள உதவுகிறது.',
    'HOW IT WORKS':'எப்படி செயல்படுகிறது','Three simple steps to communicate.':'தொடர்பு கொள்ள மூன்று எளிய படிகள்.','There is no complicated process. Follow the visual path, choose what feels right, and communicate your need with confidence.':'சிக்கலான செயல்முறை எதுவும் இல்லை. காட்சி வழியைப் பின்பற்றி, சரியாகத் தோன்றும் விருப்பத்தைத் தேர்ந்தெடுத்து, உங்கள் தேவையை நம்பிக்கையுடன் தெரிவிக்கவும்.','Choose':'தேர்வு செய்யவும்','Start with a category that matches what you want to say.':'நீங்கள் சொல்ல விரும்புவதற்கு பொருந்தும் வகையை முதலில் தேர்ந்தெடுக்கவும்.','See':'பார்க்கவும்','Explore the visual choices inside the category.':'வகைக்குள் உள்ள காட்சி விருப்பங்களைப் பார்க்கவும்.','Communicate':'தொடர்பு கொள்ளவும்','Tap your choice and let it clearly express your need.':'உங்கள் விருப்பத்தைத் தொட்டு, உங்கள் தேவையை தெளிவாக தெரிவிக்கவும்.',
    'What would you like':'நீங்கள் என்ன','to communicate?':'தெரிவிக்க விரும்புகிறீர்கள்?','Choose a category to continue.':'தொடர ஒரு வகையைத் தேர்ந்தெடுக்கவும்.','Select an option below to communicate your need.':'உங்கள் தேவையை தெரிவிக்க கீழே உள்ள விருப்பத்தைத் தேர்ந்தெடுக்கவும்.','VISUAL TALK':'விஷுவல் டாக்','YOUR SELECTION':'உங்கள் தேர்வு','Select →':'தேர்வு →','Speak':'🔊 பேசு','Clear':'அழி','© 2026 Visual Talk App':'© 2026 விஷுவல் டாக் ஆப்',
    'Food & drinks':'உணவு & பானங்கள்','Comfort needs':'வசதி தேவைகள்','Range of motion':'இயக்கப் பயிற்சிகள்','Personal needs':'தனிப்பட்ட தேவைகள்','Personal care':'தனிப்பட்ட பராமரிப்பு','Safety needs':'பாதுகாப்பு தேவைகள்','Feelings':'உணர்வுகள்','How I feel':'நான் எப்படி உணர்கிறேன்','My surroundings':'என் சுற்றுப்புறம்','Things I enjoy':'நான் விரும்பும் விஷயங்கள்','Health information':'உடல்நல தகவல்','More options':'மேலும் விருப்பங்கள்',
    // Category names
    'Diet':'உணவு','Position & Comfort':'நிலை & வசதி','Range of Motion Exercises':'இயக்கப் பயிற்சிகள்','Exercises':'பயிற்சிகள்','Elimination':'வெளியேற்றம்','Hygiene':'சுகாதாரம்','Safety':'பாதுகாப்பு','Emotions':'உணர்வுகள்','Signs & Symptoms':'அறிகுறிகள் & உடல் நிலைகள்','Environment':'சுற்றுப்புறம்','Recreations':'பொழுதுபோக்கு','Know About My Health':'என் உடல்நலம் பற்றி அறிய','Others':'மற்றவை','Spiritual':'ஆன்மீகம்',
    // Quick tools
    'Help':'உதவி','Pain':'வலி','Caregiver':'பராமரிப்பாளர்','Slowly':'மெதுவாக','Slowly ON':'மெதுவாக இயக்கத்தில்','Favorites':'பிடித்தவை','Favourite Folder':'பிடித்த கோப்புறை','Recent':'சமீபத்தியவை','History':'வரலாறு','Search':'தேடல்','English / தமிழ்':'English / தமிழ்','தமிழ் / English':'தமிழ் / English',
    'Language / மொழி':'மொழி','🌐 Language / மொழி':'🌐 மொழி','Choose the language you want to use.':'நீங்கள் பயன்படுத்த விரும்பும் மொழியைத் தேர்ந்தெடுக்கவும்.','English language selected.':'ஆங்கில மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது.','தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது.':'தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது.',
    // Sentence builder
    'Sentence Builder':'வாக்கிய அமைப்பு','Tap cards to build a message':'செய்தியை உருவாக்க கார்டுகளைத் தொடவும்','Your sentence will appear here.':'உங்கள் வாக்கியம் இங்கே தோன்றும்.','Tap & Speak':'தொட்டு பேசு','Undo':'பின்செல்','Save':'சேமி',
    // Category descriptions
    'Choose a food or feeding related need.':'உணவு அல்லது உணவு வழங்குதல் தொடர்பான தேவையைத் தேர்ந்தெடுக்கவும்.','Choose a position or comfort need.':'உடல் நிலை அல்லது வசதி தேவையைத் தேர்ந்தெடுக்கவும்.','Choose an exercise group from the PDF.':'PDF-ல் உள்ள உடற்பயிற்சி குழுவைத் தேர்ந்தெடுக்கவும்.','Choose a toileting or elimination need.':'கழிப்பறை அல்லது வெளியேற்றம் தொடர்பான தேவையைத் தேர்ந்தெடுக்கவும்.','Choose a personal hygiene or grooming need.':'தனிப்பட்ட சுகாதாரம் அல்லது பராமரிப்பு தேவையைத் தேர்ந்தெடுக்கவும்.','Choose a safety or equipment related need.':'பாதுகாப்பு அல்லது உபகரணம் தொடர்பான தேவையைத் தேர்ந்தெடுக்கவும்.','Choose a symptom, feeling, or pain-related need.':'அறிகுறி, உணர்வு அல்லது வலி தொடர்பான தேவையைத் தேர்ந்தெடுக்கவும்.','Choose how you are feeling.':'நீங்கள் எப்படி உணர்கிறீர்கள் என்பதைத் தேர்ந்தெடுக்கவும்.','Choose something you need around you.':'உங்களைச் சுற்றி தேவையான ஒன்றைத் தேர்ந்தெடுக்கவும்.','Choose something you would like to do or enjoy.':'நீங்கள் செய்ய அல்லது அனுபவிக்க விரும்பும் ஒன்றைத் தேர்ந்தெடுக்கவும்.','Choose a spiritual or faith-related need.':'ஆன்மீகம் அல்லது நம்பிக்கை தொடர்பான தேவையைத் தேர்ந்தெடுக்கவும்.','Choose the health information you want to know.':'நீங்கள் அறிய விரும்பும் உடல்நல தகவலைத் தேர்ந்தெடுக்கவும்.','Choose another way to communicate your need.':'உங்கள் தேவையை தெரிவிக்க மற்றொரு வழியைத் தேர்ந்தெடுக்கவும்.',
    // Subcategory labels, retained for any older data/view
    'Drinks & Appetite':'பானங்கள் & பசி','Feeding':'உணவு வழங்குதல்','Feeding Tube':'உணவுக் குழாய்','Bed Position':'படுக்கை நிலை','Pillows & Support':'தலையணைகள் & ஆதரவு','Comfort':'வசதி','Urination & Catheter':'சிறுநீர் & வடிகுழாய்','Bowel':'குடல் இயக்கம்','Personal Care':'தனிப்பட்ட பராமரிப்பு','Face & Mouth':'முகம் & வாய்','Bath & Body':'குளியல் & உடல் பராமரிப்பு','Grooming':'தோற்றப் பராமரிப்பு','Tubes & Lines':'குழாய்கள் & லைன்கள்','Bed Safety':'படுக்கை பாதுகாப்பு','Help & Comfort':'உதவி & வசதி','Pain & Body Symptoms':'வலி & உடல் அறிகுறிகள்','Breathing & Throat':'சுவாசம் & தொண்டை','Thirst & Dry Mouth':'தாகம் & வாய் உலர்வு','Skin Irritation Area':'தோல் எரிச்சல் பகுதி',
    // All PDF visual options
    'I want water':'எனக்கு தண்ணீர் வேண்டும்','Restart the feeding':'உணவு வழங்குவதை மீண்டும் தொடங்கவும்','I need ice chips':'எனக்கு ஐஸ் துண்டுகள் வேண்டும்','I have heartburn':'எனக்கு நெஞ்செரிச்சல் உள்ளது','I have no appetite':'எனக்கு பசி இல்லை','Feeding is going too slowly':'உணவு வழங்குவது மிகவும் மெதுவாக உள்ளது','I feel full':'எனக்கு வயிறு நிறைந்துள்ளது','I am thirsty':'எனக்கு தாகமாக உள்ளது','I am hungry':'எனக்கு பசிக்கிறது','Can I eat?':'நான் சாப்பிடலாமா?','Can I drink water?':'நான் தண்ணீர் குடிக்கலாமா?','I want juice':'எனக்கு ஜூஸ் வேண்டும்','Feeding is going too fast':'உணவு வழங்குவது மிகவும் வேகமாக உள்ளது','Stop the feeding':'உணவு வழங்குவதை நிறுத்தவும்','My feeding tube is leaking':'என் உணவுக் குழாயில் கசிவு உள்ளது','Check my feeding tube':'என் உணவுக் குழாயைச் சரிபார்க்கவும்','My feeding tube is blocked':'என் உணவுக் குழாய் அடைந்துள்ளது','My feeding tube hurts':'என் உணவுக் குழாய் வலிக்கிறது','I feel hungry after feeding':'உணவு வழங்கிய பிறகும் எனக்கு பசிக்கிறது','My stomach feels bloated':'என் வயிறு உப்புசமாக உள்ளது',
    'Reposition':'என் நிலையை மாற்றவும்','Move head of bed down':'படுக்கையின் தலைப்பகுதியை கீழே இறக்கவும்','Turn right':'வலப்புறம் திருப்பவும்','Move head of bed up':'படுக்கையின் தலைப்பகுதியை மேலே உயர்த்தவும்','Turn me left':'என்னை இடப்புறம் திருப்பவும்','Sit up':'உட்கார வைக்கவும்','Lie down':'படுத்துக்கொள்ளவும்','Pillow':'தலையணை','Knee Pillow':'முழங்கால் தலையணை','Sandbag':'மணல் பை','Backrest':'முதுகு ஆதரவு','Footdrop':'பாத ஆதரவு','Eye Mask':'கண் மூடி','Extra Blanket':'கூடுதல் போர்வை','Cover Blanket':'போர்வையால் மூடவும்','Remove blanket':'போர்வையை அகற்றவும்','I feel sleepy':'எனக்கு தூக்கம் வருகிறது',
    'Lower Extremities':'கீழ் உறுப்புகள்','Upper Extremities':'மேல் உறுப்புகள்','Head / Neck':'தலை / கழுத்து',
    'I need to urinate':'எனக்கு சிறுநீர் கழிக்க வேண்டும்','Constipation':'மலச்சிக்கல்','My catheter is leaking':'என் வடிகுழாயில் கசிவு உள்ளது','Change my bedsheet':'என் படுக்கை விரிப்பை மாற்றவும்','I feel bloated':'எனக்கு வயிறு உப்புசமாக உள்ளது','Diarrhea':'வயிற்றுப்போக்கு','Change my diaper':'என் டயப்பரை மாற்றவும்','Clean me':'என்னை சுத்தம் செய்யவும்','Wipe me':'என்னைத் துடைக்கவும்','My catheter is blocked':'என் வடிகுழாய் அடைந்துள்ளது','I need to pass stool':'எனக்கு மலம் கழிக்க வேண்டும்','Empty my urine bag':'என் சிறுநீர் பையை காலி செய்யவும்','Check my catheter':'என் வடிகுழாயைச் சரிபார்க்கவும்','My catheter hurts':'என் வடிகுழாய் வலிக்கிறது',
    'Apply moisturizer':'மாய்ஸ்சரைசர் தடவவும்','Wash my face':'என் முகத்தை கழுவவும்','Suction my mouth':'என் வாயை சக்‌ஷன் செய்யவும்','My mouth is dry':'என் வாய் உலர்ந்துள்ளது','Moisten my mouth':'என் வாயை ஈரமாக்கவும்','Sponge bath please':'ஸ்பாஞ்ச் குளியல் செய்யவும்','Clean my eyes':'என் கண்களை சுத்தம் செய்யவும்','Brush my teeth':'என் பற்களைத் துலக்கவும்','Clean my mouth':'என் வாயை சுத்தம் செய்யவும்','Apply lip balm':'லிப் பாம் தடவவும்','Wash my hands':'என் கைகளை கழுவவும்','Change my gown':'என் கவுனை மாற்றவும்','Comb my hair':'என் தலைமுடியை சீவவும்',
    'My ventilator tube feels loose':'என் வென்டிலேட்டர் குழாய் தளர்வாக உள்ளது','Raise side rails':'படுக்கையின் பக்கக் கம்பிகளை உயர்த்தவும்','Lock the bed':'படுக்கையை பூட்டவும்','Check IV line':'IV லைனைச் சரிபார்க்கவும்','IV came out':'IV வெளியே வந்துவிட்டது','I need help now':'எனக்கு இப்போது உதவி வேண்டும்','My tube is pulling':'என் குழாய் இழுக்கப்படுகிறது','My oxygen tube is loose':'என் ஆக்சிஜன் குழாய் தளர்வாக உள்ளது','Tracheostomy tube coming out':'டிராக்கியோஸ்டமி குழாய் வெளியே வருகிறது',
    'I feel weak':'எனக்கு பலவீனமாக உள்ளது','I feel cold':'எனக்கு குளிராக உள்ளது','I have pain':'எனக்கு வலி உள்ளது','Headache':'தலைவலி','My skin is itchy':'என் தோல் அரிக்கிறது','I am choking':'எனக்கு மூச்சுத் திணறுகிறது','I am coughing':'எனக்கு இருமல் வருகிறது','I am dizzy':'எனக்கு தலைசுற்றுகிறது','I have a fever':'எனக்கு காய்ச்சல் உள்ளது','Difficult in breathing':'சுவாசிக்க சிரமமாக உள்ளது','Sweating':'வியர்க்கிறது','I feel uncomfortable':'எனக்கு அசௌகரியமாக உள்ளது','I cannot sleep':'என்னால் தூங்க முடியவில்லை','I feel nauseated':'எனக்கு குமட்டல் உள்ளது','I need to vomit':'எனக்கு வாந்தி வர வேண்டும்','Muscle cramp':'தசைப்பிடிப்பு','Pain / Feeling Scale':'வலி / உணர்வு அளவுகோல்','Select the area where the skin irritation is located':'தோல் எரிச்சல் உள்ள பகுதியைத் தேர்ந்தெடுக்கவும்',
    'Good / I\'m OK / Happy':'நன்றாக இருக்கிறேன் / நான் சரியாக இருக்கிறேன் / மகிழ்ச்சி','Worried':'கவலையாக உள்ளது','Afraid':'பயமாக உள்ளது','Scared':'பயமாக உள்ளது','Lonely':'தனிமையாக உள்ளது','Bored':'சலிப்பாக உள்ளது','Anxious':'பதற்றமாக உள்ளது','Sad':'சோகமாக உள்ளது','Happy':'மகிழ்ச்சியாக உள்ளது','Angry':'கோபமாக உள்ளது','Hold My Hand':'என் கையைப் பிடிக்கவும்','Comfort Me':'என்னை ஆறுதல்படுத்தவும்',
    'Call family':'குடும்பத்தினரை அழைக்கவும்','I can\'t sleep':'என்னால் தூங்க முடியவில்லை','Open curtain':'திரையைத் திறக்கவும்','I can\'t hear':'என்னால் கேட்க முடியவில்லை','Light on':'விளக்கை ஏற்றவும்','Quiet please':'தயவு செய்து அமைதியாக இருக்கவும்','Too noisy':'மிகவும் சத்தமாக உள்ளது','Light off':'விளக்கை அணைக்கவும்','Too hot':'மிகவும் சூடாக உள்ளது','Too cold':'மிகவும் குளிராக உள்ளது','Privacy':'தனியுரிமை','Switch off Fan':'விசிறியை அணைக்கவும்','Switch on Fan':'விசிறியை இயக்கவும்','Speak slowly':'மெதுவாக பேசவும்','Close curtain':'திரையை மூடவும்','Open door':'கதவைத் திறக்கவும்','Close door':'கதவை மூடவும்',
    'I want to sleep':'எனக்கு தூங்க வேண்டும்','I want to read':'எனக்கு படிக்க வேண்டும்','I want TV':'எனக்கு டிவி வேண்டும்','I want my phone':'என் தொலைபேசி வேண்டும்','Video call my family':'என் குடும்பத்தினருடன் வீடியோ அழைப்பு செய்யவும்','Talk with me':'என்னுடன் பேசுங்கள்','Stay with me':'என்னுடன் இருங்கள்','I want music':'எனக்கு இசை வேண்டும்','Bring my glasses':'என் கண்ணாடியை கொண்டு வாருங்கள்','Bring newspaper':'செய்தித்தாளை கொண்டு வாருங்கள்','I want to rest':'எனக்கு ஓய்வு வேண்டும்','Tell me the time':'நேரத்தைச் சொல்லுங்கள்','Tell me today\'s date':'இன்றைய தேதியைச் சொல்லுங்கள்','Show me outside':'வெளியே இருப்பதை காட்டுங்கள்','I am bored':'எனக்கு சலிப்பாக உள்ளது','Play my songs':'என் பாடல்களை இயக்கவும்',
    'I want to recite Quran':'எனக்கு குர்ஆன் ஓத வேண்டும்','I want comfort (spiritual)':'எனக்கு ஆன்மீக ஆறுதல் வேண்டும்','I want to pray':'எனக்கு பிரார்த்தனை செய்ய வேண்டும்','Chant Om':'ஓம் ஜபிக்க வேண்டும்','I want my prayer beads':'என் ஜெபமாலையை வேண்டும்','I want to pray (to God)':'கடவுளிடம் பிரார்த்தனை செய்ய வேண்டும்','I want to meditate':'எனக்கு தியானம் செய்ய வேண்டும்','I want to read Holy book':'எனக்கு புனித நூலை படிக்க வேண்டும்','Read Holy Book by the Nurse':'செவிலியர் புனித நூலை வாசிக்க வேண்டும்','Call priest':'பாதிரியாரை அழைக்கவும்',
    'What is my condition?':'என் உடல்நிலை என்ன?','Can you explain my treatment?':'என் சிகிச்சையை விளக்க முடியுமா?','Am I safe?':'நான் பாதுகாப்பாக இருக்கிறேனா?','What do my test results show?':'என் பரிசோதனை முடிவுகள் என்ன காட்டுகின்றன?','When can I go home?':'நான் எப்போது வீட்டிற்கு செல்லலாம்?','Am I getting better?':'நான் குணமடைந்து வருகிறேனா?','What happened to me?':'எனக்கு என்ன நடந்தது?','What medicines am I receiving?':'நான் எந்த மருந்துகளைப் பெறுகிறேன்?','Has the doctor seen me today?':'மருத்துவர் இன்று என்னைப் பார்த்தாரா?','Can my family get an update?':'என் குடும்பத்தினருக்கு தகவல் தெரிவிக்க முடியுமா?','When will I have my next test or X-ray?':'எனது அடுத்த பரிசோதனை அல்லது எக்ஸ்-ரே எப்போது?','Why do I have so many tubes and wires?':'எனக்கு ஏன் இத்தனை குழாய்கள் மற்றும் கம்பிகள் உள்ளன?','When will the breathing tube be removed?':'சுவாசக் குழாய் எப்போது அகற்றப்படும்?','How long will I need the ventilator?':'எனக்கு எவ்வளவு காலம் வென்டிலேட்டர் தேவைப்படும்?','When can I leave the ICU?':'நான் எப்போது ICU-வை விட்டு செல்லலாம்?','I understand.':'எனக்கு புரிகிறது.','I don\'t understand.':'எனக்கு புரியவில்லை.','Please explain again.':'தயவு செய்து மீண்டும் விளக்கவும்.','When will I be shifted to a ward?':'நான் எப்போது வார்டுக்கு மாற்றப்படுவேன்?','What is my prognosis?':'எனது எதிர்பார்க்கப்படும் உடல்நிலை நிலை என்ன?','ICU Patient - Doubts & Queries':'ICU நோயாளி - சந்தேகங்கள் & கேள்விகள்','Need Pen and Paper':'பேனா மற்றும் காகிதம் வேண்டும்',
    // Modal/status messages
    'Nothing here yet.':'இங்கே இன்னும் எதுவும் இல்லை.','Favourite saved':'பிடித்தது சேமிக்கப்பட்டது','Your sentence has been saved to Favourite Folder.':'உங்கள் வாக்கியம் பிடித்த கோப்புறையில் சேமிக்கப்பட்டது.','Speech is not supported in this browser.':'இந்த உலாவியில் பேச்சு வசதி ஆதரிக்கப்படவில்லை.','No matching visual choices found.':'பொருந்தும் காட்சி விருப்பங்கள் எதுவும் கிடைக்கவில்லை.','Search a need or category...':'தேவை அல்லது வகையைத் தேடவும்...','English language selected.':'ஆங்கில மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது.','தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது. தலைப்புகள், பொத்தான்கள் மற்றும் வகை பெயர்கள் தமிழில் காட்டப்படும்.':'தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டுள்ளது. அனைத்து பயன்பாட்டு உள்ளடக்கமும் தமிழில் காட்டப்படும்.',
    'Use this quick view to support the person communicating. Listen to the spoken message, confirm the selection, and give the requested assistance.':'தொடர்பு கொள்ளும் நபருக்கு உதவ இந்த விரைவுப் பார்வையைப் பயன்படுத்தவும். பேசப்படும் செய்தியைக் கேட்டு, தேர்வை உறுதிப்படுத்தி, தேவையான உதவியை வழங்கவும்.',
    'Choose a category, open an inside category, then tap a visual card. Your selected cards can be combined in Sentence Builder and spoken aloud.':'ஒரு வகையைத் தேர்ந்தெடுத்து, அதற்குள் சென்று, பின்னர் காட்சி கார்டைத் தொடவும். தேர்ந்தெடுத்த கார்டுகளை வாக்கிய அமைப்பில் சேர்த்து சத்தமாகப் பேசலாம்.'
  };

  const VT_LANGS=['en','ta','hi','te','kn','ml'];
  function curLang(){ const l=document.documentElement.lang; return VT_LANGS.includes(l)?l:'en'; }
  function tr(s){
    const l=curLang();
    if(l==='en') return s;
    if(l==='ta') return TA[s]||s;
    const extra=window.VT_EXTRA_LANGS&&window.VT_EXTRA_LANGS[l];
    return window.VTTranslateCard ? window.VTTranslateCard(s,l) : ((extra&&extra[s])||s);
  }
  window.VisualTalkFullTranslate = {TA,tr};
  window.VT_curLang = curLang;

  // Keep the original English for every text node. This prevents a second
  // language switch from treating already-translated Tamil as English.
  const canonicalText = new WeakMap();
  function translateNodeText(root){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[]; let n;
    while(n=walker.nextNode()) nodes.push(n);
    nodes.forEach(node=>{
      const parent=node.parentElement;
      if(!parent || ['SCRIPT','STYLE'].includes(parent.tagName)) return;
      const raw=node.nodeValue;
      if(!raw.trim()) return;
      if(!canonicalText.has(node)) canonicalText.set(node, raw);
      const original=canonicalText.get(node);
      const leading=(original.match(/^\s*/) || [''])[0];
      const trailing=(original.match(/\s*$/) || [''])[0];
      const core=original.trim();
      node.nodeValue=leading+tr(core)+trailing;
    });
  }

  function applyFull(){
    const l=curLang();
    document.body.classList.toggle('lang-ta',l==='ta');
    document.body.dataset.lang=l;
    // Static HTML text
    translateNodeText(document.body);
    // Preserve canonical English in data-en for dynamic elements.
    document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=tr(el.dataset.en);});
    // Categories and options generated dynamically.
    document.querySelectorAll('.category-card strong,.choice-text').forEach(el=>{
      const en=el.dataset.en||el.textContent.trim(); el.dataset.en=en; el.textContent=tr(en);
    });
    document.querySelectorAll('.category-card span').forEach(el=>{
      const en=el.dataset.en||el.textContent.trim(); el.dataset.en=en; el.textContent=tr(en);
    });
    const title=document.getElementById('title');
    if(title){const en=title.dataset.en||title.textContent.trim();title.dataset.en=en;title.textContent=tr(en);}
    const desc=document.getElementById('categoryDescription');
    if(desc){const en=desc.dataset.en||desc.textContent.trim();desc.dataset.en=en;desc.textContent=tr(en);}
    document.querySelectorAll('.select-label').forEach(el=>el.textContent=tr('Select →'));
    const sel=document.querySelector('.selected-content small'); if(sel)sel.textContent=tr('YOUR SELECTION');
    const categorySpeak=document.getElementById('speakBtn'); if(categorySpeak)categorySpeak.textContent=tr('Speak');
    const categoryClear=document.getElementById('clearBtn'); if(categoryClear)categoryClear.textContent=tr('Clear');
    const sb=document.querySelector('.builder-head strong'); if(sb){sb.textContent='🛠️ '+tr('Sentence Builder');}
    const hint=document.querySelector('.builder-head span'); if(hint)hint.textContent=tr('Tap cards to build a message');
    const empty=document.getElementById('sentenceText'); if(empty && !empty.classList.contains('has-text'))empty.textContent=tr('Your sentence will appear here.');
    const ids={tapSpeak:'Tap & Speak',undoSentence:'Undo',clearSentence:'Clear',saveSentence:'Save'};
    Object.entries(ids).forEach(([id,k])=>{const e=document.getElementById(id);if(e){const s=e.querySelector('span');if(s)s.textContent=tr(k);}});
    const langSpan=document.querySelector('.language-tool span'); if(langSpan)langSpan.textContent='Language';
  }

  // Keep canonical English in localStorage-backed sentence/history/favorites.
  window.vtTranslateText = tr;
  window.vtTamilMap = TA;
  window.vtApplyFullTranslation = applyFull;

  const oldSetLanguage=window.setLanguage;
  window.setLanguage=function(lang){document.documentElement.lang=lang;localStorage.setItem('vt_language',lang);applyFull();};
  const saved=localStorage.getItem('vt_language');
  if(['en','ta','hi','te','kn','ml'].includes(saved)) document.documentElement.lang=saved;
  document.addEventListener('DOMContentLoaded',applyFull);
  applyFull();
})();

/* Translate newly-created modals/status content too, so switching language updates the whole UI. */
(function(){
  function refresh(){ if(window.vtApplyFullTranslation) window.vtApplyFullTranslation(); }
  if(document.body && window.MutationObserver){
    const ob=new MutationObserver(muts=>{
      if(muts.some(m=>[...m.addedNodes].some(n=>n.nodeType===1 && (n.classList?.contains('modal-backdrop')||n.querySelector?.('.modal-backdrop'))))) refresh();
    });
    ob.observe(document.body,{childList:true,subtree:true});
  }
})();

/* ===== Header shrinks on scroll + floating Tap & Speak icon ===== */
(function(){
  const nav=document.querySelector('.navbar');
  if(nav){
    const onScroll=()=>nav.classList.toggle('is-scrolled', window.scrollY>18);
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }
  const tapSpeak=document.getElementById('tapSpeak');
  if(tapSpeak) tapSpeak.classList.add('fab-tap-speak');
})();
