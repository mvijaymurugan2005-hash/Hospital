(() => {
const D = window.APP_DATA;
const TA = {
  "Home": "முகப்பு",
  "Diet": "உணவு",
  "Position & Comfort": "நிலை மற்றும் வசதி",
  "Range of Motion Exercises": "உடல் இயக்கப் பயிற்சிகள்",
  "Elimination": "வெளியேற்றம்",
  "Hygiene": "சுகாதாரம்",
  "Safety": "பாதுகாப்பு",
  "Emotions": "உணர்வுகள்",
  "Signs & Symptoms": "அறிகுறிகள் மற்றும் உடல் நிலைகள்",
  "Environment": "சுற்றுச்சூழல்",
  "Recreations": "பொழுதுபோக்கு",
  "Know About My Health": "என் உடல்நிலை பற்றி அறிந்துகொள்ள",
  "Others": "மற்றவை",
  "Spiritual": "ஆன்மீகம்",
  "I want water": "எனக்கு தண்ணீர் வேண்டும்",
  "Restart the feeding": "உணவு கொடுப்பதை மீண்டும் தொடங்குங்கள்",
  "I need ice chips": "எனக்கு ஐஸ் துண்டுகள் வேண்டும்",
  "I have heartburn": "எனக்கு நெஞ்செரிச்சல் உள்ளது",
  "I have no appetite": "எனக்கு பசி இல்லை",
  "Feeding is going too slowly": "உணவு மிகவும் மெதுவாக செல்கிறது",
  "I feel full": "எனக்கு வயிறு நிறைந்ததாக உணர்கிறேன்",
  "I am thirsty": "எனக்கு தாகமாக இருக்கிறது",
  "I am hungry": "எனக்கு பசிக்கிறது",
  "Can I eat?": "நான் சாப்பிடலாமா?",
  "Can I drink water?": "நான் தண்ணீர் குடிக்கலாமா?",
  "I want juice": "எனக்கு ஜூஸ் வேண்டும்",
  "Feeding is going too fast": "உணவு மிகவும் வேகமாக செல்கிறது",
  "Stop the feeding": "உணவு கொடுப்பதை நிறுத்துங்கள்",
  "My feeding tube is leaking": "என் உணவுக் குழாய் கசிகிறது",
  "Check my feeding tube": "என் உணவுக் குழாயைச் சரிபார்க்கவும்",
  "My feeding tube is blocked": "என் உணவுக் குழாய் அடைத்துள்ளது",
  "My feeding tube hurts": "என் உணவுக் குழாய் வலிக்கிறது",
  "I feel hungry after feeding": "உணவு கொடுத்த பிறகும் எனக்கு பசிக்கிறது",
  "My stomach feels bloated": "என் வயிறு உப்புசமாக உணர்கிறது",
  "Reposition": "நிலையை மாற்றுங்கள்",
  "Move head of bed down": "படுக்கையின் தலைப்பகுதியை கீழே இறக்குங்கள்",
  "Turn me right": "என்னை வலப்புறம் திருப்புங்கள்",
  "Move head of bed up": "படுக்கையின் தலைப்பகுதியை மேலே உயர்த்துங்கள்",
  "Turn me left": "என்னை இடப்புறம் திருப்புங்கள்",
  "Sit up": "என்னை உட்கார வையுங்கள்",
  "Lie down": "என்னை படுக்க வையுங்கள்",
  "Pillow": "தலையணை",
  "Knee Pillow": "முழங்கால் தலையணை",
  "Sandbag": "மணல் பை",
  "Backrest": "முதுகுத் தாங்கி",
  "Footdrop": "கால் பாதம் கீழே விழுகிறது",
  "Eye Mask": "கண் மூடி",
  "Extra Blanket": "கூடுதல் போர்வை",
  "Cover Blanket": "போர்வையால் மூடுங்கள்",
  "Remove blanket": "போர்வையை அகற்றுங்கள்",
  "I feel sleepy": "எனக்கு தூக்கம் வருகிறது",
  "I need to urinate": "எனக்கு சிறுநீர் கழிக்க வேண்டும்",
  "Constipation": "மலச்சிக்கல்",
  "My catheter is leaking": "என் கேத்தெட்டர் கசிகிறது",
  "Change my bedsheet": "என் படுக்கை விரிப்பை மாற்றுங்கள்",
  "I feel bloated": "எனக்கு வயிறு உப்புசமாக உணர்கிறது",
  "Diarrhea": "வயிற்றுப்போக்கு",
  "Change my diaper": "என் டயப்பரை மாற்றுங்கள்",
  "Clean me": "என்னை சுத்தம் செய்யுங்கள்",
  "Wipe me": "என்னைத் துடைக்கவும்",
  "My catheter is blocked": "என் கேத்தெட்டர் அடைத்துள்ளது",
  "I need to pass stool": "எனக்கு மலம் கழிக்க வேண்டும்",
  "Empty my urine bag": "என் சிறுநீர் பையை காலி செய்யுங்கள்",
  "Check my catheter": "என் கேத்தெட்டரைச் சரிபார்க்கவும்",
  "My catheter hurts": "என் கேத்தெட்டர் வலிக்கிறது",
  "Apply moisturizer": "மாய்ஸ்சரைசர் தடவுங்கள்",
  "Wash my face": "என் முகத்தை கழுவுங்கள்",
  "Suction my mouth": "என் வாயை சக்‌ஷன் செய்யுங்கள்",
  "My mouth is dry": "என் வாய் உலர்ந்துள்ளது",
  "Moisten my mouth": "என் வாயை ஈரப்படுத்துங்கள்",
  "Sponge bath please": "ஸ்பாஞ்ச் குளியல் வேண்டும்",
  "Clean my eyes": "என் கண்களை சுத்தம் செய்யுங்கள்",
  "Brush my teeth": "என் பற்களைத் துலக்குங்கள்",
  "Clean my mouth": "என் வாயை சுத்தம் செய்யுங்கள்",
  "Apply lip balm": "லிப் பாம் தடவுங்கள்",
  "Wash my hands": "என் கைகளை கழுவுங்கள்",
  "Change my gown": "என் கவுனை மாற்றுங்கள்",
  "Comb my hair": "என் தலைமுடியை சீவுங்கள்",
  "My ventilator tube feels loose": "என் வென்டிலேட்டர் குழாய் தளர்வாக உள்ளது",
  "Raise side rails": "படுக்கையின் பக்கக் கம்பிகளை உயர்த்துங்கள்",
  "Lock the bed": "படுக்கையை பூட்டுங்கள்",
  "Check IV line": "IV லைனைச் சரிபார்க்கவும்",
  "IV came out": "IV வெளியே வந்துவிட்டது",
  "I need help now": "எனக்கு இப்போது உதவி வேண்டும்",
  "My tube is pulling": "என் குழாய் இழுக்கப்படுகிறது",
  "My oxygen tube is loose": "என் ஆக்சிஜன் குழாய் தளர்வாக உள்ளது",
  "Tracheostomy Tube Coming Out": "டிராக்கியோஸ்டமி குழாய் வெளியே வருகிறது",
  "I feel weak": "எனக்கு பலவீனமாக உணர்கிறது",
  "I feel cold": "எனக்கு குளிராக இருக்கிறது",
  "I have pain": "எனக்கு வலி உள்ளது",
  "Headache": "தலைவலி",
  "My skin is itchy": "என் தோலில் அரிப்பு உள்ளது",
  "I am choking": "எனக்கு மூச்சுத்திணறல் ஏற்படுகிறது",
  "I am coughing": "எனக்கு இருமல் வருகிறது",
  "I am dizzy": "எனக்கு தலைச்சுற்றுகிறது",
  "I have a fever": "எனக்கு காய்ச்சல் உள்ளது",
  "Difficult in Breathing": "எனக்கு சுவாசிக்க சிரமமாக உள்ளது",
  "Sweating": "வியர்க்கிறது",
  "I feel uncomfortable": "எனக்கு அசௌகரியமாக உள்ளது",
  "I cannot sleep": "என்னால் தூங்க முடியவில்லை",
  "I Feel Nauseated": "எனக்கு குமட்டலாக இருக்கிறது",
  "I need to vomit": "எனக்கு வாந்தி வர வேண்டும்",
  "Muscle cramp": "தசைப்பிடிப்பு",
  "Good / Fm OK / Happy": "நான் நன்றாக இருக்கிறேன் / மகிழ்ச்சியாக இருக்கிறேன்",
  "Worried": "கவலையாக இருக்கிறது",
  "Afraid": "பயமாக இருக்கிறது",
  "Scared": "அச்சமாக இருக்கிறது",
  "Lonely": "தனிமையாக உணர்கிறேன்",
  "Bored": "சலிப்பாக இருக்கிறது",
  "Anxious": "பதற்றமாக இருக்கிறது",
  "Sad": "சோகமாக இருக்கிறது",
  "Happy": "மகிழ்ச்சியாக இருக்கிறது",
  "Angry": "கோபமாக இருக்கிறது",
  "Hold My Hand": "என் கையைப் பிடியுங்கள்",
  "Comfort Me": "என்னை ஆறுதல்படுத்துங்கள்",
  "Call family": "குடும்பத்தினரை அழைக்கவும்",
  "I can’t sleep": "என்னால் தூங்க முடியவில்லை",
  "Open curtain": "திரையைத் திறக்கவும்",
  "I can’t hear": "என்னால் கேட்க முடியவில்லை",
  "Light on": "விளக்கை ஏற்றுங்கள்",
  "Quiet please": "தயவுசெய்து அமைதியாக இருங்கள்",
  "Too noisy": "மிகவும் சத்தமாக உள்ளது",
  "Light off": "விளக்கை அணைக்கவும்",
  "Too hot": "மிகவும் சூடாக உள்ளது",
  "Too cold": "மிகவும் குளிராக உள்ளது",
  "Privacy": "தனியுரிமை வேண்டும்",
  "Switch off Fan": "விசிறியை அணைக்கவும்",
  "Switch on Fan": "விசிறியை இயக்கவும்",
  "Speak slowly": "மெதுவாகப் பேசுங்கள்",
  "Close curtain": "திரையை மூடவும்",
  "Open door": "கதவைத் திறக்கவும்",
  "Close door": "கதவை மூடவும்",
  "I want to sleep": "எனக்கு தூங்க வேண்டும்",
  "I want to read": "எனக்கு படிக்க வேண்டும்",
  "I want TV": "எனக்கு டிவி வேண்டும்",
  "I want my phone": "என் தொலைபேசி வேண்டும்",
  "Video call my family": "என் குடும்பத்தினருடன் வீடியோ கால் செய்யுங்கள்",
  "Talk with me": "என்னுடன் பேசுங்கள்",
  "Stay with me": "என்னுடன் இருங்கள்",
  "I want music": "எனக்கு இசை வேண்டும்",
  "Bring my glasses": "என் கண்ணாடியை கொண்டு வாருங்கள்",
  "Bring newspaper": "செய்தித்தாளை கொண்டு வாருங்கள்",
  "I want to rest": "எனக்கு ஓய்வு வேண்டும்",
  "Tell me the time": "நேரம் என்ன என்று சொல்லுங்கள்",
  "Tell me today’s date": "இன்றைய தேதி என்ன என்று சொல்லுங்கள்",
  "Show me outside": "வெளியே காட்டுங்கள்",
  "I am bored": "எனக்கு சலிப்பாக இருக்கிறது",
  "Play my favorite songs": "எனக்கு பிடித்த பாடல்களை ஒலிக்கச் செய்யுங்கள்",
  "I want to recite Quran": "எனக்கு குர்ஆன் ஓத வேண்டும்",
  "I want comfort (spiritual)": "எனக்கு ஆன்மீக ஆறுதல் வேண்டும்",
  "I want to pray": "எனக்கு பிரார்த்தனை செய்ய வேண்டும்",
  "Chant Om": "ஓம் ஜபிக்க வேண்டும்",
  "I want my prayer beads": "என் ஜெபமாலை வேண்டும்",
  "I want to pray (to God)": "நான் இறைவனை பிரார்த்திக்க வேண்டும்",
  "I want to meditate": "எனக்கு தியானம் செய்ய வேண்டும்",
  "I want to read Holy book": "எனக்கு புனித நூலைப் படிக்க வேண்டும்",
  "Read Holly Book by the Nurse": "செவிலியர் புனித நூலை வாசிக்க வேண்டும்",
  "Call priest": "மதகுருவை அழைக்கவும்",
  "What is my condition?": "என் உடல்நிலை என்ன?",
  "Can you explain my treatment?": "என் சிகிச்சையை விளக்க முடியுமா?",
  "Am I safe?": "நான் பாதுகாப்பாக இருக்கிறேனா?",
  "What do my test results show?": "என் பரிசோதனை முடிவுகள் என்ன காட்டுகின்றன?",
  "When can I go home?": "நான் எப்போது வீட்டிற்குச் செல்லலாம்?",
  "Am I getting better?": "நான் குணமடைந்து வருகிறேனா?",
  "What happened to me?": "எனக்கு என்ன நடந்தது?",
  "What medicines am I receiving?": "எனக்கு என்ன மருந்துகள் கொடுக்கப்படுகின்றன?",
  "Has the doctor seen me today?": "மருத்துவர் இன்று என்னைப் பார்த்தாரா?",
  "Can my family get an update?": "என் குடும்பத்தினருக்கு நிலைமையைத் தெரிவிக்க முடியுமா?",
  "When will I have my next test or X-ray?": "எனது அடுத்த பரிசோதனை அல்லது எக்ஸ்ரே எப்போது?",
  "Why do I have so many tubes and wires?": "எனக்கு ஏன் இத்தனை குழாய்களும் கம்பிகளும் உள்ளன?",
  "When will the breathing tube be removed?": "சுவாசக் குழாய் எப்போது அகற்றப்படும்?",
  "How long will I need the ventilator?": "எவ்வளவு காலம் எனக்கு வென்டிலேட்டர் தேவைப்படும்?",
  "When can I leave the ICU?": "நான் எப்போது ICU-வை விட்டு வெளியேறலாம்?",
  "I understand.": "எனக்கு புரிகிறது.",
  "I don’t understand.": "எனக்கு புரியவில்லை.",
  "Please explain again.": "தயவுசெய்து மீண்டும் விளக்குங்கள்.",
  "When will I be shifted to a ward?": "நான் எப்போது வார்டுக்கு மாற்றப்படுவேன்?",
  "What is my prognosis?": "எனது நோய் முன்னேற்றம் எப்படி இருக்கும்?",
  "ICU Patient — Doubts & Queries": "ICU நோயாளி — சந்தேகங்கள் மற்றும் கேள்விகள்",
  "Need Pen and Paper": "பேனாவும் காகிதமும் வேண்டும்",
  "Head / Neck — Turn": "தலை / கழுத்து — திருப்பவும்",
  "Head / Neck — Up": "தலை / கழுத்து — மேலே",
  "Head / Neck — Down": "தலை / கழுத்து — கீழே",
  "Head / Neck — Side": "தலை / கழுத்து — பக்கம்",
  "Head / Neck — Rotate": "தலை / கழுத்து — சுற்றவும்",
  "Upper Extremities — Raise": "மேல் கை உறுப்புகள் — உயர்த்தவும்",
  "Upper Extremities — Abduction": "மேல் கை உறுப்புகள் — பக்கமாக நகர்த்தவும்",
  "Upper Extremities — Flexion": "மேல் கை உறுப்புகள் — மடக்கவும்",
  "Upper Extremities — Extension": "மேல் கை உறுப்புகள் — நீட்டவும்",
  "Upper Extremities — Rotation": "மேல் கை உறுப்புகள் — சுற்றவும்",
  "Upper Extremities — Open": "மேல் கை உறுப்புகள் — திறக்கவும்",
  "Lower Extremities — Flexion": "கீழ் கால் உறுப்புகள் — மடக்கவும்",
  "Lower Extremities — Abduction": "கீழ் கால் உறுப்புகள் — பக்கமாக நகர்த்தவும்",
  "Lower Extremities — Adduction": "கீழ் கால் உறுப்புகள் — ஒன்றாகச் சேர்க்கவும்",
  "Lower Extremities — Extension": "கீழ் கால் உறுப்புகள் — நீட்டவும்",
  "Lower Extremities — Dorsiflexion": "கீழ் கால் உறுப்புகள் — பாதத்தை மேலே வளைக்கவும்",
  "Lower Extremities — Plantarflexion": "கீழ் கால் உறுப்புகள் — பாதத்தை கீழே வளைக்கவும்",
  "Pain Scale": "வலி அளவுகோல்",
  "Pain / Feelings": "வலி / உணர்வுகள்",
  "Identify where it hurts / body area": "வலி உள்ள உடல் பகுதியைச் சுட்டிக்காட்டவும்",
  "I need help": "எனக்கு உதவி வேண்டும்",
  "I am in pain": "எனக்கு வலி உள்ளது",
  "I need my caregiver": "என் பராமரிப்பாளர் வேண்டும்",
  "Please speak slowly": "தயவுசெய்து மெதுவாகப் பேசுங்கள்",
  "Call my caregiver": "என் பராமரிப்பாளரை அழைக்கவும்",
  "I am in severe pain": "எனக்கு கடுமையான வலி உள்ளது",
  "Please stay with me": "தயவுசெய்து என்னுடன் இருங்கள்"
};
const UI = {
  en:{hint:'Tap cards to build a message',tap:'🔊 Tap & Speak',tapOn:'🟢 Tap & Speak ON',undo:'↩️ Undo',clear:'🗑️ Clear',save:'⭐ Save',search:'Search this page...',favorites:'⭐ Favorites',recent:'🕘 Recent',history:'📜 History',searchAll:'🔍 Search',language:'🌐 Language',large:'🔠 Large Text',normal:'🔠 Normal Text'},
  ta:{hint:'அட்டைகளைத் தொட்டு செய்தியை உருவாக்குங்கள்',tap:'🔊 Tap & Speak',tapOn:'🟢 Tap & Speak இயக்கம்',undo:'↩️ பின்செல்',clear:'🗑️ அழிக்க',save:'⭐ சேமிக்க',search:'இந்தப் பக்கத்தில் தேடுங்கள்...',favorites:'⭐ பிடித்தவை',recent:'🕘 சமீபத்தியவை',history:'📜 வரலாறு',searchAll:'🔍 தேடல்',language:'🌐 Language',large:'🔠 பெரிய எழுத்து',normal:'🔠 சாதாரண எழுத்து'},
  hi:{hint:'संदेश बनाने के लिए कार्ड को छुएं',tap:'🔊 Tap & Speak',tapOn:'🟢 Tap & Speak चालू',undo:'↩️ पूर्ववत करें',clear:'🗑️ साफ़ करें',save:'⭐ सहेजें',search:'इस पेज में खोजें...',favorites:'⭐ पसंदीदा',recent:'🕘 हाल ही में',history:'📜 इतिहास',searchAll:'🔍 खोजें',language:'🌐 Language',large:'🔠 बड़ा टेक्स्ट',normal:'🔠 सामान्य टेक्स्ट'},
  te:{hint:'సందేశం తయారు చేయడానికి కార్డులను తాకండి',tap:'🔊 Tap & Speak',tapOn:'🟢 Tap & Speak ఆన్',undo:'↩️ వెనక్కి తీసుకోండి',clear:'🗑️ క్లియర్ చేయండి',save:'⭐ సేవ్ చేయండి',search:'ఈ పేజీలో శోధించండి...',favorites:'⭐ ఇష్టమైనవి',recent:'🕘 ఇటీవలివి',history:'📜 చరిత్ర',searchAll:'🔍 శోధించండి',language:'🌐 Language',large:'🔠 పెద్ద అక్షరాలు',normal:'🔠 సాధారణ అక్షరాలు'},
  kn:{hint:'ಸಂದೇಶ ರಚಿಸಲು ಕಾರ್ಡ್‌ಗಳನ್ನು ಸ್ಪರ್ಶಿಸಿ',tap:'🔊 Tap & Speak',tapOn:'🟢 Tap & Speak ಆನ್',undo:'↩️ ರದ್ದುಮಾಡಿ',clear:'🗑️ ಅಳಿಸಿ',save:'⭐ ಉಳಿಸಿ',search:'ಈ ಪುಟದಲ್ಲಿ ಹುಡುಕಿ...',favorites:'⭐ ಮೆಚ್ಚಿನವುಗಳು',recent:'🕘 ಇತ್ತೀಚಿನವು',history:'📜 ಇತಿಹಾಸ',searchAll:'🔍 ಹುಡುಕಿ',language:'🌐 Language',large:'🔠 ದೊಡ್ಡ ಅಕ್ಷರ',normal:'🔠 ಸಾಮಾನ್ಯ ಅಕ್ಷರ'},
  ml:{hint:'സന്ദേശം ഉണ്ടാക്കാൻ കാർഡുകൾ സ്പർശിക്കുക',tap:'🔊 Tap & Speak',tapOn:'🟢 Tap & Speak ഓൺ',undo:'↩️ പഴയപടിയാക്കുക',clear:'🗑️ മായ്ക്കുക',save:'⭐ സേവ് ചെയ്യുക',search:'ഈ പേജിൽ തിരയുക...',favorites:'⭐ പ്രിയപ്പെട്ടവ',recent:'🕘 സമീപകാലം',history:'📜 ചരിത്രം',searchAll:'🔍 തിരയുക',language:'🌐 Language',large:'🔠 വലിയ അക്ഷരം',normal:'🔠 സാധാരണ അക്ഷരം'}
};
const VT_LANGS=['en','ta','hi','te','kn','ml'];
function readStore(key, fallback){try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback;}catch(e){return fallback;}}
const state = {
  route: location.hash.slice(1) || 'home', sentence: readStore('vt2_sentence', []),
  favorites: readStore('vt2_favorites', []), recents: readStore('vt_recents', []),
  history: readStore('vt2_history', []), large: localStorage.getItem('vt_large') === '1',
  lang: (VT_LANGS.includes(localStorage.getItem('vt_lang')||localStorage.getItem('vt_language')) ? (localStorage.getItem('vt_lang')||localStorage.getItem('vt_language')) : 'en'), tapSpeak: localStorage.getItem('vt_tap_speak') === '1'
};
// Keep saved lists safe even if an older/corrupted localStorage value exists.
if(!Array.isArray(state.favorites)) state.favorites=[];
if(!Array.isArray(state.recents)) state.recents=[];
if(!Array.isArray(state.history)) state.history=[];
if(!Array.isArray(state.sentence)) state.sentence=[];
const $ = id => document.getElementById(id);
function writeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(e){console.warn('Storage unavailable for',key,e);return false;}}
const save = () => { writeStore('vt2_sentence',state.sentence); writeStore('vt2_favorites',state.favorites); writeStore('vt_recents',state.recents); writeStore('vt2_history',state.history); };
const allCards = () => Object.entries(D.categories).flatMap(([slug,cards]) => cards.map(c=>({...c,slug})));
function normalizeFavorites(){
  const cards=allCards();
  // Favorites must contain ONLY real communication cards. Older builds could
  // have stored a Home category tile (for example, the Diet tile) as a
  // favorite. Remove those stale category entries automatically.
  state.favorites=state.favorites.map(f=>{
    if(!f || !f.id) return null;
    const match=f.slug
      ? cards.find(c=>c.slug===f.slug && c.id===f.id)
      : cards.find(c=>c.id===f.id);
    return match ? {...match,time:f.time||Date.now(),favoriteKey:`${match.slug}::${match.id}`} : null;
  }).filter(Boolean);
  // Also remove duplicates using the category + card id key.
  const seen=new Set();
  state.favorites=state.favorites.filter(f=>{
    const key=favoriteKey(f);
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  save();
}
function labelFor(text){
  if(state.lang==='en') return text;
  if(state.lang==='ta') return TA[text] || text;
  const extra=window.VT_EXTRA_LANGS && window.VT_EXTRA_LANGS[state.lang];
  return (window.VTTranslateCard ? window.VTTranslateCard(text,state.lang) : ((extra && extra[text]) || text));
}
function speak(text){
  if(!text||text==='Your sentence will appear here.')return false;
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){return false;}
  try{
    const synth=window.speechSynthesis;
    synth.cancel();
    const u=new SpeechSynthesisUtterance(String(text));
    const speechLang=(window.VT_LANG_SPEECH && window.VT_LANG_SPEECH[state.lang]) || 'en-IN';
    u.lang=speechLang;
    u.rate=.86; u.pitch=1; u.volume=1;
    const voices=synth.getVoices();
    const wanted=state.lang==='en'?['en-IN','en-GB','en-US','en']:[speechLang,speechLang.split('-')[0]];
    const voice=voices.find(v=>wanted.includes(v.lang));
    if(voice)u.voice=voice;
    synth.speak(u);
    return true;
  }catch(err){ console.warn('Speech synthesis unavailable',err); return false; }
}
function addHistory(text){if(!text)return;state.history.unshift({text,time:Date.now()});state.history=state.history.slice(0,100);}
function addRecent(card){state.recents=[{...card,time:Date.now()},...state.recents.filter(x=>x.id!==card.id)].slice(0,30);}
function favoriteKey(card){return `${card.slug||''}::${card.id}`;}
function isFavorite(card){return state.favorites.some(x=>favoriteKey(x)===favoriteKey(card));}
async function toggleFavorite(card){
  if(!card || !card.id) return;
  const key=favoriteKey(card);
  const i=state.favorites.findIndex(x=>favoriteKey(x)===key);
  if(i>=0){
    state.favorites.splice(i,1);
    writeStore('vt2_favorites',state.favorites);
    render();
    showToast(state.lang==='ta'?'பிடித்தவையிலிருந்து நீக்கப்பட்டது':'Removed from Favorites');
    return;
  }
  const saved={...card,slug:card.slug||'',favoriteKey:key,time:Date.now()};
  state.favorites.unshift(saved);
  writeStore('vt2_favorites',state.favorites);
  render();
  showToast(state.lang==='ta'?'பிடித்தவைகளில் சேமிக்கப்பட்டது':'Saved to Favorites');
}
function addToSentence(card){
  const text=labelFor(card.label);
  addRecent(card);
  if(state.tapSpeak){
    state.sentence=[text];
    addHistory(text);
    speak(text);
  } else {
    state.sentence=[];
  }
  save();
  render();
}
function updateBuilder(){
  const bar=$('sentenceBar'), textEl=$('sentenceBarText');
  if(!bar||!textEl) return;
  const text=state.tapSpeak && state.sentence.length ? state.sentence[state.sentence.length-1] : '';
  textEl.textContent=text;
  bar.classList.toggle('hidden',!state.tapSpeak || !text);
}
function go(route){if(route==='home'){location.href='categories.html';return;}state.route=route;location.hash=route;render();window.scrollTo({top:0,behavior:'smooth'});}
function titleFor(route){if(route==='home')return labelFor('Home');const c=D.home.find(x=>x.slug===route);return c?labelFor(c.label):route;}
function cardHTML(c){
  const fav=isFavorite(c);
  return `<article class="card communication-card${fav?' is-favorite':''}" role="button" aria-label="${esc(labelFor(c.label))}" tabindex="0" data-id="${esc(c.id)}" data-slug="${esc(c.slug||'')}">
    <button class="fav" type="button" title="${fav?'Remove from favorites':'Select this image as a favorite'}" aria-label="${fav?'Remove from favorites':'Select this image as a favorite'}" aria-pressed="${fav?'true':'false'}">${fav?'⭐':'☆'}</button>
    <div class="image-wrap"><img src="${esc(c.image)}" alt="${esc(labelFor(c.label))}" loading="lazy">${fav?'<span class="selected-badge">✓ Selected</span>':''}</div>
    <div class="card-title"><span>${esc(labelFor(c.label))}</span>${state.lang!=='en'&&labelFor(c.label)!==c.label?`<small>${esc(c.label)}</small>`:''}</div>
  </article>`;
}

function getCardFromElement(el){
  if(!el) return null;
  const slug=el.dataset.slug, id=el.dataset.id;
  const found=(D.categories[slug]||[]).find(x=>x.id===id);
  return found ? {...found, slug} : null;
}
function showToast(message){
  let t=document.getElementById('vtToast');
  if(!t){t=document.createElement('div');t.id='vtToast';t.className='vt-toast';document.body.appendChild(t);}
  t.textContent=message;t.classList.add('show');clearTimeout(window.__vtToastTimer);window.__vtToastTimer=setTimeout(()=>t.classList.remove('show'),1400);
}
function bindCards(){
  const view=$('view');
  if(!view) return;
  // One delegated handler covers EVERY communication card in every category.
  // Only the star (.fav) button changes Favorites now; tapping the image or
  // title of a card builds the sentence, same as tapping anywhere else on it.
  view.onclick=(e)=>{
    const homeEl=e.target.closest('.home-card[data-home]');
    if(homeEl){
      // Home category tiles only navigate. They never save the whole category/folder.
      go(homeEl.dataset.home);
      return;
    }
    const el=e.target.closest('.card[data-id]');
    if(!el || !view.contains(el)) return;
    const c=getCardFromElement(el);
    if(!c) return;
    if(e.target.closest('.fav')){
      e.preventDefault(); e.stopPropagation();
      toggleFavorite(c);
      return;
    }
    addToSentence(c);
  };
  view.onkeydown=(e)=>{
    if(e.key!=='Enter'&&e.key!==' ') return;
    const el=e.target.closest('.home-card[data-home], .card[data-id]');
    if(!el) return;
    e.preventDefault();
    if(el.matches('.home-card[data-home]')) go(el.dataset.home);
    else { const c=getCardFromElement(el); if(c) addToSentence(c); }
  };
}

function homeHTML(){return `<section class="hero hero-home">
  <div class="hero-home-inner">
    <div class="hero-home-text">
      <span class="home-eyebrow">VISUAL COMMUNICATION</span>
      <h1>See it. Tap it. Say it.</h1>
      <p>${state.lang==='ta'?'பேசுவதற்கு சிரமமாக இருக்கும் நேரங்களில், எளிய பட அட்டைகள் மூலம் உங்கள் தேவைகள், உணர்வுகள் மற்றும் தினசரி விருப்பங்களைத் தெரிவிக்கலாம்.':'Communicate your needs, feelings and everyday choices with simple visual cards — clearly, calmly and confidently.'}</p>
      <div class="home-actions">
        <button class="home-primary" id="homeStartBtn">${state.lang==='ta'?'தொடங்குங்கள்':'Start Communicating'} <span>→</span></button>
        <button class="home-secondary" id="homeFavoritesBtn">⭐ ${state.lang==='ta'?'என் பிடித்தவை':'My Favourites'}</button>
      </div>
      <div class="home-trust"><span>✓ ${state.lang==='ta'?'தொட்டு பயன்படுத்தலாம்':'Touch friendly'}</span><span>✓ ${state.lang==='ta'?'ஆஃப்லைனிலும் இயங்கும்':'Works offline'}</span><span>✓ ${state.lang==='ta'?'தகவல் சாதனத்திலேயே சேமிக்கப்படும்':'Stored on this device'}</span></div>
    </div>
    <div class="hero-home-visual" aria-hidden="true">
      <div class="hero-decor hero-decor-one"></div><div class="hero-decor hero-decor-two"></div>
      <div class="hero-logo-orbit"></div>
      <img class="hero-logo" src="assets/visual-talk-logo.png" alt="Visual Talk App logo">
    </div>
  </div>
</section>

<section class="home-how" aria-labelledby="howTitle">
  <div class="section-heading home-section-heading">
    <div><span class="section-kicker">HOW IT WORKS</span><h2 id="howTitle">${state.lang==='ta'?'Visual Talk எப்படி வேலை செய்கிறது?':'How Visual Talk works'}</h2></div>
    <p>${state.lang==='ta'?'மூன்று எளிய படிகளில் தொடர்பு கொள்ளுங்கள்.':'Three simple steps to communicate.'}</p>
  </div>
  <div class="how-grid">
    <div class="how-card"><div class="how-number">01</div><div class="how-icon">👆</div><h3>${state.lang==='ta'?'படத்தைத் தேர்வு செய்யவும்':'Tap a picture'}</h3><p>${state.lang==='ta'?'உங்கள் செய்திக்கு பொருத்தமான படத்தைத் தேர்வு செய்யுங்கள்.':'Choose the visual card that matches what you want to say.'}</p></div>
    <div class="how-card"><div class="how-number">02</div><div class="how-icon">🔊</div><h3>${state.lang==='ta'?'பேசச் செய்யவும்':'Tap & Speak'}</h3><p>${state.lang==='ta'?'Tap & Speak இயக்கப்பட்டால் தேர்ந்தெடுத்த செய்தி ஒலியாகும்.':'Turn on Tap & Speak to hear the selected message aloud.'}</p></div>
    <div class="how-card"><div class="how-number">03</div><div class="how-icon">⭐</div><h3>${state.lang==='ta'?'பிடித்தவற்றை சேமிக்கவும்':'Save favourites'}</h3><p>${state.lang==='ta'?'அடிக்கடி பயன்படுத்தும் தொடர்புகளை விரைவாக அணுக சேமிக்கவும்.':'Save frequently used communication cards for quick access.'}</p></div>
  </div>
</section>

<section class="home-categories" aria-labelledby="categoryTitle">
  <div class="section-heading">
    <div><span class="section-kicker">EXPLORE</span><h2 id="categoryTitle">${state.lang==='ta'?'நீங்கள் என்ன சொல்ல விரும்புகிறீர்கள்?':'What would you like to say?'}</h2></div>
    <p>${state.lang==='ta'?'ஒரு வகையைத் தேர்ந்தெடுத்து தேவையான காட்சி செய்தியைத் தேடுங்கள்.':'Choose a category to find the visual message you need.'}</p>
  </div>
  <div class="grid home-grid">${D.home.map(c=>`<article class="card home-card" tabindex="0" data-home="${esc(c.slug)}">
    <div class="image-wrap"><img src="${esc(c.image)}" alt="${esc(c.label)}" loading="eager"></div>
    <div class="card-title">${esc(labelFor(c.label))}</div>
  </article>`).join('')}</div>
</section>

<section class="home-quick" aria-labelledby="quickTitle">
  <div class="section-heading home-section-heading">
    <div><span class="section-kicker">QUICK ACCESS</span><h2 id="quickTitle">${state.lang==='ta'?'வேகமாக அணுகவும்':'Quick Access'}</h2></div>
    <p>${state.lang==='ta'?'அடிக்கடி பயன்படுத்தும் பகுதிகளை உடனே திறக்கவும்.':'Jump straight to the tools you use most.'}</p>
  </div>
  <div class="quick-access-grid">
    <button class="quick-access-card" id="homeFavAccess"><span>⭐</span><strong>${state.lang==='ta'?'பிடித்தவை':'Favourites'}</strong><small>${state.lang==='ta'?'சேமித்த தொடர்புகள்':'Saved communication cards'}</small><b>→</b></button>
    <button class="quick-access-card" id="homeRecentAccess"><span>🕘</span><strong>${state.lang==='ta'?'சமீபத்தியவை':'Recent'}</strong><small>${state.lang==='ta'?'சமீபத்தில் தேர்ந்தெடுத்தவை':'Recently selected messages'}</small><b>→</b></button>
    <button class="quick-access-card" id="homeHistoryAccess"><span>📜</span><strong>${state.lang==='ta'?'வரலாறு':'History'}</strong><small>${state.lang==='ta'?'தொடர்பு பதிவுகள்':'Communication history'}</small><b>→</b></button>
  </div>
</section>

`;}

function bindHomeExtras(){
  if(state.route!=='home') return;
  $('homeStartBtn')?.addEventListener('click',()=>go('diet'));
  $('homeFavoritesBtn')?.addEventListener('click',()=>$('favoritesBtn').click());
  $('homeFavAccess')?.addEventListener('click',()=>$('favoritesBtn').click());
  $('homeRecentAccess')?.addEventListener('click',()=>$('recentBtn').click());
  $('homeHistoryAccess')?.addEventListener('click',()=>$('historyBtn').click());
}
function categoryHTML(route){const title=titleFor(route),cards=(D.categories[route]||[]).map(c=>c.slug?c:{...c,slug:route});return `<section class="hero"><h1>${esc(title)}</h1><p>${state.lang==='ta'?'படத்தைத் தொட்டு செய்தியைச் சேர்க்கவும். Tap & Speak இயக்கப்பட்டால் படம் பேசும்.':'Tap any picture to add its message. When Tap & Speak is ON, touching the card also speaks it.'}</p></section><div class="page-tools"><input id="pageSearch" placeholder="${esc(UI[state.lang].search)}" aria-label="Search this page"><button id="painBtn">❤️ ${state.lang==='ta'?'வலி அளவுகோல்':'Pain Scale'}</button><button id="emergencyBtn">🆘 ${state.lang==='ta'?'அவசர உதவி':'Emergency / Help'}</button></div><div class="grid" id="cardGrid">${cards.length?cards.map(cardHTML).join(''):'<div class="empty">No cards available.</div>'}</div>`;}
function render(){document.body.classList.toggle('large-text',state.large);document.body.classList.toggle('signs-page',state.route==='signs');$('pageTitle').textContent=titleFor(state.route);$('homeBtn').disabled=state.route==='home';const i=order.indexOf(state.route); const atHome=state.route==='home'; $('prevBtn').classList.toggle('hidden-control',atHome); $('nextBtn').classList.toggle('hidden-control',atHome); $('prevBtn').disabled=!atHome && i<=1; $('nextBtn').disabled=!atHome && i>=order.length-1;$('prevBtnBottom').classList.toggle('hidden-control',atHome);$('nextBtnBottom').classList.toggle('hidden-control',atHome);$('prevBtnBottom').disabled=!atHome && i<=1;$('nextBtnBottom').disabled=!atHome && i>=order.length-1;$('view').innerHTML=state.route==='home'?homeHTML():categoryHTML(state.route);document.querySelectorAll('[data-home]').forEach(el=>{el.addEventListener('click',()=>go(el.dataset.home));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});});bindHomeExtras();bindCards();$('accessBtn').textContent=state.large?UI[state.lang].normal:UI[state.lang].large;$('languageBtn').textContent=UI[state.lang].language;$('favoritesBtn').textContent=UI[state.lang].favorites;$('recentBtn').textContent=UI[state.lang].recent;$('historyBtn').textContent=UI[state.lang].history;$('searchBtn').textContent=UI[state.lang].searchAll;$('speakBtn')?.setAttribute('aria-pressed',state.tapSpeak?'true':'false');$('speakBtn')?.classList.toggle('tap-mode',state.tapSpeak);$('speakBtn')?.setAttribute('title',state.tapSpeak?(state.lang==='ta'?'இயக்கத்தில் உள்ளது: எந்த படத்தையும் தொட்டால் அது பேசும்.':'ON: touch any picture to speak it immediately.'):(state.lang==='ta'?'Tap & Speak இயக்கத் தொடவும்.':'Turn ON to speak a picture when tapped.')); $('homeBtn').title=state.lang==='ta'?'முகப்பு':'Home';
const navWords={en:{prev:'Previous',next:'Next'},ta:{prev:'முந்தைய',next:'அடுத்தது'},hi:{prev:'पिछला',next:'अगला'},te:{prev:'మునుపటి',next:'తదుపరి'},kn:{prev:'ಹಿಂದಿನ',next:'ಮುಂದಿನ'},ml:{prev:'മുമ്പത്തെ',next:'അടുത്തത്'}};
const nav=navWords[state.lang]||navWords.en;
$('prevBtn').textContent=nav.prev;
$('nextBtn').textContent=nav.next;
$('prevBtn').title=nav.prev;
$('nextBtn').title=nav.next;
$('prevBtnBottom').querySelector('.bb-label').textContent=nav.prev;
$('nextBtnBottom').querySelector('.bb-label').textContent=nav.next;$('speakBtn').classList.toggle('tap-mode',state.tapSpeak);updateBuilder();$('view').focus({preventScroll:true});$('pageSearch')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase().trim();document.querySelectorAll('#cardGrid .card').forEach(el=>el.style.display=el.textContent.toLowerCase().includes(q)?'':'none');});$('painBtn')?.addEventListener('click',painModal);$('emergencyBtn')?.addEventListener('click',emergencyModal);}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));}
function openModal(title,body){$('modalTitle').textContent=title;$('modalBody').innerHTML=body;$('modal').classList.remove('hidden');}
function closeModal(){$('modal').classList.add('hidden');}
function listModal(title,items,empty='Nothing saved yet.'){openModal(title,items.length?items.map(x=>`<div class="result saved-result" data-saved-id="${esc(x.id||'')}" data-saved-slug="${esc(x.slug||'')}" data-home-favorite="${x.homeFavorite?'1':'0'}" role="button" tabindex="0">${x.image?`<img src="${esc(x.image)}" alt="">`:''}<div><strong>${esc(labelFor(x.text||x.label))}</strong><div>${x.time?esc(new Date(x.time).toLocaleString()):''}</div></div></div>`).join(''):`<div class="empty">${empty}</div>`);document.querySelectorAll('.saved-result').forEach(el=>{const activate=()=>{if(el.dataset.homeFavorite==='1'){closeModal();go(el.dataset.savedSlug);return;}const c=(D.categories[el.dataset.savedSlug]||[]).find(x=>x.id===el.dataset.savedId);if(c){closeModal();go(el.dataset.savedSlug);setTimeout(()=>{addToSentence(c);},0);}};el.onclick=activate;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}};});}
function searchModal(){openModal('🔍 Search all cards','<input id="globalSearch" placeholder="Type to search..." style="width:100%;padding:12px;border:1px solid #c9ddda;border-radius:12px;font-size:1rem"><div id="results"></div>');const input=$('globalSearch'),res=$('results');const run=()=>{const q=input.value.toLowerCase().trim();const rows=allCards().filter(c=>!q||c.label.toLowerCase().includes(q)||labelFor(c.label).toLowerCase().includes(q));res.innerHTML=rows.slice(0,60).map(c=>`<div class="result" data-id="${esc(c.id)}" data-slug="${esc(c.slug)}"><img src="${esc(c.image)}" alt=""><div><strong>${esc(labelFor(c.label))}</strong><div>${esc(titleFor(c.slug))}</div></div></div>`).join('')||'<div class="empty">No matches.</div>';res.querySelectorAll('.result').forEach(el=>el.onclick=()=>{const c=(D.categories[el.dataset.slug]||[]).find(x=>x.id===el.dataset.id);if(c){closeModal();addToSentence(c);go(el.dataset.slug);}});};input.oninput=run;run();input.focus();}
function painModal(){const painImg=D.categories.pain?.[0]?.image,bodyImg=D.categories['body-pain']?.[0]?.image;openModal('❤️ '+(state.lang==='ta'?'வலி அளவுகோல்':'Pain Scale'),`<p>${state.lang==='ta'?'உங்கள் வலி அளவைத் தேர்ந்தெடுக்கவும்.':'Tap the level that best communicates your pain.'}</p>${painImg?`<img class="source-visual" src="${esc(painImg)}" alt="Pain scale">`:''}<div class="scale">${[0,1,2,3,4,5,6,7,8,9,10].map(n=>`<button data-pain="${n}">${n}</button>`).join('')}</div>${bodyImg?`<details class="body-pain-source"><summary>${state.lang==='ta'?'வலி உள்ள உடல் பகுதி':'Show body-area pain image'}</summary><img class="source-visual" src="${esc(bodyImg)}" alt="Body area pain image"></details>`:''}`);document.querySelectorAll('[data-pain]').forEach(b=>b.onclick=()=>{const n=b.dataset.pain;const text=state.lang==='ta'?(n==='0'?'எனக்கு வலி இல்லை':`எனது வலி 10-க்கு ${n} அளவு`):(n==='0'?'I have no pain':`My pain is ${n} out of 10`);if(state.tapSpeak){state.sentence=[text];addHistory(text);save();updateBuilder();speak(text);}closeModal();});}
function emergencyModal(){openModal('🆘 '+(state.lang==='ta'?'அவசர உதவி':'Emergency / Help'),`<div class="notice"><strong>${state.lang==='ta'?'அவசர தொடர்பு':'Emergency communication'}</strong><br>${state.lang==='ta'?'அவசர தேவையைத் தெரிவிக்க கீழே உள்ள செய்திகளைப் பயன்படுத்தவும்.':'Use these quick messages for urgent needs.'}</div><div class="builder-actions"><button data-q="I need help now">${labelFor('I need help now')}</button><button data-q="Call my caregiver">${labelFor('Call my caregiver')}</button><button data-q="I am in severe pain">${labelFor('I am in severe pain')}</button><button data-q="Please stay with me">${labelFor('Please stay with me')}</button></div>`);document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const t=labelFor(b.dataset.q);if(state.tapSpeak){state.sentence=[t];addHistory(t);save();updateBuilder();speak(t);}closeModal();});}
const order=['home','diet','position','range','elimination','hygiene','safety','emotions','signs','environment','recreations','health','others'];
const catIcons={diet:'🍽️',position:'🛏️',range:'🏃',elimination:'🚽',hygiene:'🧼',safety:'🛡️',emotions:'💗',signs:'🩺',environment:'🌳',recreations:'🎵',health:'❤️',others:'✳️'};
$('homeBtn').onclick=()=>{location.href='categories.html';};
$('allCatsBtn').onclick=openCatDrawer;
function openCatDrawer(){
  const list=$('catDrawerList');
  list.innerHTML=order.filter(r=>r!=='home').map(slug=>{
    const c=D.home.find(x=>x.slug===slug);
    const label=c?labelFor(c.label):slug;
    return `<button type="button" class="cat-drawer-item${state.route===slug?' active':''}" data-slug="${slug}"><span class="cdi-icon">${catIcons[slug]||'🔹'}</span><span>${label}</span></button>`;
  }).join('');
  list.querySelectorAll('.cat-drawer-item').forEach(b=>b.onclick=()=>{go(b.dataset.slug);closeCatDrawer();});
  $('catDrawer').classList.remove('hidden');
  $('catDrawerOverlay').classList.remove('hidden');
}
function closeCatDrawer(){$('catDrawer').classList.add('hidden');$('catDrawerOverlay').classList.add('hidden');}
$('catDrawerClose').onclick=closeCatDrawer;
$('catDrawerOverlay').onclick=closeCatDrawer;
function goPrev(){const i=order.indexOf(state.route);if(i<=0)return;go(i===1?'home':order[i-1]);}
function goNext(){const i=order.indexOf(state.route);if(i<0||i>=order.length-1)return;go(order[i+1]);}
$('prevBtn').onclick=goPrev;$('nextBtn').onclick=goNext;
$('prevBtnBottom').onclick=goPrev;$('nextBtnBottom').onclick=goNext;
window.addEventListener('scroll',()=>{document.querySelector('.topbar').classList.toggle('is-scrolled',window.scrollY>18);},{passive:true});
$('speakBtn')?.classList.add('tap-speak-header');
$('speakBtn')?.addEventListener('click',()=>{state.tapSpeak=!state.tapSpeak; if(!state.tapSpeak){try{window.speechSynthesis?.cancel();}catch(e){} state.sentence=[]; save();} localStorage.setItem('vt_tap_speak',state.tapSpeak?'1':'0');render();});

$('favoritesBtn').onclick=()=>listModal('⭐ '+(state.lang==='ta'?'பிடித்தவை':'Favorites'),state.favorites,'No favorites yet.');
$('recentBtn').onclick=()=>listModal('🕘 '+(state.lang==='ta'?'சமீபத்தியவை':'Recent Choices'),state.recents,'No recent choices yet.');$('historyBtn').onclick=()=>openModal('📜 '+(state.lang==='ta'?'தொடர்பு வரலாறு':'Communication History'),state.history.length?state.history.map(x=>`<div class="result"><div><strong>${esc(x.text)}</strong><div>${esc(new Date(x.time).toLocaleString())}</div></div></div>`).join(''):'<div class="empty">No history yet.</div>');
$('searchBtn').onclick=searchModal;$('languageBtn').onclick=languageModal;$('accessBtn').onclick=()=>{state.large=!state.large;localStorage.setItem('vt_large',state.large?'1':'0');render()};
function setAppLanguage(code){state.lang=VT_LANGS.includes(code)?code:'en';localStorage.setItem('vt_lang',state.lang);localStorage.setItem('vt_language',state.lang);render();}
function languageModal(){
  const names={en:'🇬🇧 English',ta:'🇮🇳 தமிழ்',hi:'🇮🇳 हिन्दी',te:'🇮🇳 తెలుగు',kn:'🇮🇳 ಕನ್ನಡ',ml:'🇮🇳 മലയാളം'};
  const showMore=!['en','ta'].includes(state.lang);
  openModal('🌐 '+(state.lang==='ta'?'மொழி':'Language'),
    `<p style="margin:0 0 14px;color:var(--muted)">${state.lang==='ta'?'உங்களுக்கு தேவையான மொழியைத் தேர்ந்தெடுக்கவும்.':'Choose the language you want to use across the app.'}</p>
     <div class="language-choices${showMore?' show-more':''}">
       ${['en','ta'].map(c=>`<button type="button" class="language-choice ${state.lang===c?'chosen':''}" data-language="${c}">${names[c]}</button>`).join('')}
       ${['hi','te','kn','ml'].map(c=>`<button type="button" class="language-choice lang-extra ${state.lang===c?'chosen':''}" data-language="${c}">${names[c]}</button>`).join('')}
       <button type="button" class="language-more-toggle">${showMore?'▾ Fewer languages':'▾ More languages (Hindi, Telugu, Kannada, Malayalam)'}</button>
     </div>`);
  const wrap=$('modalBody');
  const choicesEl=wrap.querySelector('.language-choices');
  const moreBtn=wrap.querySelector('.language-more-toggle');
  moreBtn.onclick=()=>{const shown=choicesEl.classList.toggle('show-more');moreBtn.textContent=shown?'▾ Fewer languages':'▾ More languages (Hindi, Telugu, Kannada, Malayalam)';};
  wrap.querySelectorAll('.language-choice').forEach(b=>b.onclick=()=>{setAppLanguage(b.dataset.language);closeModal();});
}
$('modalClose').onclick=closeModal;$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});document.querySelectorAll('[data-quick]').forEach(b=>b.onclick=()=>{if(!state.tapSpeak)return;const t=labelFor(b.dataset.quick);state.sentence=[t];addHistory(t);save();updateBuilder();speak(t)});window.addEventListener('hashchange',()=>{const r=location.hash.slice(1);if(!r||!D.categories[r]){location.href='categories.html';return;}state.route=r;render()});
normalizeFavorites();
if(!D.categories[state.route]){location.replace('categories.html');return;}
render();
})();
