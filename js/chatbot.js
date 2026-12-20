/* ============================================================
   BEADS N CHARMSS — Multilingual customer chatbot (pilot)
   ------------------------------------------------------------
   Default mode runs entirely in the customer's browser:
   - no account, no API key and no per-message cost;
   - no chat text leaves the browser in default mode;
   - products, prices and stock are read live from DB.getProds();
   - delivery and WhatsApp details are read from CONFIG.

   Languages built in: English, Urdu script and Roman Urdu.
   Built-in answers are fully templated in all three. Product
   names stay as they are in the catalogue. Free-text machine
   translation is NOT faked locally: arbitrary sentences need
   CHATBOT_CONFIG.translationEndpoint (a backend endpoint with
   the provider key stored server-side) or the browser's own
   Translator API where available.

   PILOT / ANOTHER BUSINESS
   Change CHATBOT_CONFIG below: businessName, ownerLanguage,
   supportedLanguages, deliveryTimelineText, aiEndpoint and
   translationEndpoint. The WhatsApp number still comes from
   CONFIG.WHATSAPP_NUMBER in js/config.js. Never put an AI or
   translation provider API key in this file.
   ============================================================ */

const CHATBOT_CONFIG = {
  businessName: 'Beads N Charmss',
  assistantName: 'Bead Assistant',
  ownerLanguage: 'en',
  defaultLanguage: 'en',
  supportedLanguages: [
    { code: 'en', label: 'English', speech: 'en-PK' },
    { code: 'ur', label: 'اردو', speech: 'ur-PK' },
    { code: 'roman', label: 'Roman Urdu', speech: 'ur-PK' }
  ],
  launcherLabel: 'Chat with us',
  proactiveDelayMs: 4500,
  proactiveDismissMs: 7000,

  /* IMPORTANT — confirm with the store owner before go-live.
     No delivery-day promise is invented here. Replace these
     three lines with the confirmed timeline when it is known. */
  deliveryTimelineText: {
    en: 'I do not want to promise an exact delivery date before your order is confirmed. After you order, we will confirm the delivery date personally on WhatsApp. Please tell me your city if you would like us to check it for you.',
    ur: 'میں آرڈر کی تصدیق سے پہلے ڈیلیوری کی پکی تاریخ کا وعدہ نہیں کرنا چاہتا۔ آرڈر کے بعد ہم واٹس ایپ پر آپ کو ڈیلیوری کی تاریخ ذاتی طور پر بتائیں گے۔ اگر آپ چاہیں تو اپنا شہر بتائیں، ہم معلوم کر کے بتاتے ہیں۔',
    roman: 'Main order confirm honay se pehle delivery ki pakki date ka wada nahi karna chahta. Order ke baad hum WhatsApp par aap ko delivery ki date personally confirm karenge. Agar aap chahein to apna sheher batayein, hum check kar ke batate hain.'
  },

  /* Optional future backends. Leave empty for local mode.
     aiEndpoint: POST {message, language, catalogue, store}
       -> {reply:"..."}
     translationEndpoint: POST {text, sourceLanguage,
       targetLanguage} -> {translatedText:"..."}
     Both must be your own server-side endpoints (for example
     Supabase Edge Functions) with provider keys on the server. */
  aiEndpoint: '',
  translationEndpoint: '',
  /* Optional future voice transcription backend for browsers
     without speech recognition (notably iPhone Safari):
     POST {audio, language} -> {transcript:"..."}. Must be your
     own server-side endpoint with the provider key on the
     server. Empty = keyboard dictation / WhatsApp voice note. */
  transcriptionEndpoint: '',
  aiTimeoutMs: 8000
};

const CHATBOT_I18N = {
  en: {
    welcome: () => 'Assalamualaikum, and welcome to ' + CHATBOT_CONFIG.businessName + '. I can help you choose a handmade piece, check prices and stock, explain delivery and discounts, or prepare a custom order. What are you looking for today?',
    proactive: 'Need help choosing a piece? Ask me about prices, delivery or a custom design.',
    quick: ['Help me choose', 'Prices', 'Delivery', 'Customise an item', 'Discounts', 'Track my order', 'Chat on WhatsApp'],
    empty: 'Please type a question, or choose one of these options.',
    whatsappIntro: 'Of course. You can speak to us directly on WhatsApp — tap below and your message will be ready to send.',
    whatsappBtn: 'Chat on WhatsApp',
    tracking: 'You can check your order on the Track Order page using your order number and the email used at checkout. If you cannot find the order number, message us on WhatsApp and we will help.',
    trackBtn: 'Track my order',
    delivery: (fee, free, timeline) => 'Delivery is ' + fee + ' anywhere in Pakistan, and delivery is free on orders above ' + free + '. Cash on Delivery is available, along with EasyPaisa and JazzCash.\n\n' + timeline,
    deliveryBtn: 'Ask delivery date on WhatsApp',
    discounts: lines => 'These codes can be entered in your bag or at checkout:\n\n' + lines + '\n\nOnly one code can be used per order, and the store confirms the final total at checkout.',
    discountOne: (code, desc) => code + ' gives ' + desc + '. Enter it in your bag or at checkout; only one code can be used per order.',
    payment: (fee, free) => 'You can pay by Cash on Delivery, EasyPaisa or JazzCash. Delivery is ' + fee + ', and it is free on orders above ' + free + '.',
    budget: max => 'Here are handmade pieces at or under ' + max + '. Tap a piece to see it, or add it straight to your bag.',
    budgetNone: max => 'I could not find an in-stock piece at or under ' + max + ' right now. A custom piece may still be possible within your budget.',
    help: 'These are lovely starting points. Tell me a category, colour, occasion or budget and I will narrow it down further.',
    sale: 'These pieces are currently on sale:',
    category: label => 'Here are our ' + label.toLowerCase() + ':',
    viewAll: label => 'View all ' + label,
    permanent: summary => 'Permanent jewellery is a delicate piece welded on so it can be worn every day without a clasp. ' + summary + ' Appointments and final details are confirmed personally.',
    permanentBtn: 'Start booking enquiry',
    priceRange: (low, high) => 'Current prices range from ' + low + ' to ' + high + '. Here are a few pieces to start with — ask for any product by name for its exact price and stock.',
    productOne: summary => summary + ' Tap below to view it or add it to your bag.',
    productMany: summary => 'Here are the matching pieces. The closest match is: ' + summary,
    thanks: 'You are very welcome. If you would like, I can help you choose a piece or prepare a custom request.',
    returns: 'For returns or exchanges, please read the Returns Policy first so the conditions are clear. If your piece arrived damaged or incorrect, message us on WhatsApp with your order number and a photo.',
    returnsBtn: 'Returns policy',
    fallback: 'Sorry, I did not fully understand that yet. I can help with products, prices, stock, delivery, discounts, custom orders and tracking — or you can send your question to us on WhatsApp.',
    cancel: 'No problem — I have cancelled that request. How else can I help?',
    customConfirm: 'Thank you. Your custom request is ready. Tap below to send it to us on WhatsApp. Nothing is sent until you press send in WhatsApp, and we will confirm design, price and timing personally.',
    permanentConfirm: 'Thank you. Your permanent jewellery enquiry is ready. Tap below to send it to us on WhatsApp. Nothing is sent until you press send in WhatsApp.',
    sendWhatsApp: 'Send request on WhatsApp',
    inStock: 'in stock', soldOut: 'currently sold out',
    productSummary: (name, now, was, percent, stock) => name + ' is ' + now + (was ? ' (was ' + was + ', ' + percent + '% off)' : '') + ' and is ' + stock + '.',
    voiceListening: 'Listening… speak now. Tap the mic again to stop.',
    voiceUnsupported: 'Voice typing is not supported in this browser, so I cannot listen here. You can tap the microphone on your phone keyboard inside the message box to dictate, or send us a WhatsApp voice note instead.',
    voiceWhatsAppBtn: 'Send a WhatsApp voice note',
    voiceDenied: 'Microphone permission was blocked. Please allow microphone access for this site in your browser settings, then tap the mic again — or type your question, or send us a WhatsApp voice note.',
    voiceNoSpeech: 'I did not hear anything. Please tap the mic and speak a little closer to the phone, or type your question.',
    voiceAudio: 'I could not access the microphone on this device. Please type your question, or send us a WhatsApp voice note.',
    voiceNetwork: 'Voice recognition needs an internet connection and it seems to have dropped. Please check your connection and try again, or type your question.',
    voiceError: 'Voice typing stopped unexpectedly. Please try again, or type your question.',
    languageChanged: 'Language changed to English. How can I help?'
  },
  ur: {
    welcome: () => 'السلام علیکم، اور ' + CHATBOT_CONFIG.businessName + ' میں خوش آمدید۔ میں آپ کو ہاتھ کی بنی چیز منتخب کرنے، قیمت اور اسٹاک جاننے، ڈیلیوری اور رعایت سمجھنے، یا کسٹم آرڈر تیار کرنے میں مدد کر سکتا ہوں۔ آج آپ کیا تلاش کر رہے ہیں؟',
    proactive: 'چیز منتخب کرنے میں مدد چاہیے؟ قیمت، ڈیلیوری یا کسٹم ڈیزائن کے بارے میں پوچھیں۔',
    quick: ['منتخب کرنے میں مدد کریں', 'قیمتیں', 'ڈیلیوری', 'کسٹم بنوائیں', 'رعایت', 'میرا آرڈر ٹریک کریں', 'واٹس ایپ پر بات کریں'],
    empty: 'براہ کرم اپنا سوال لکھیں، یا ان میں سے کوئی آپشن منتخب کریں۔',
    whatsappIntro: 'ضرور۔ آپ واٹس ایپ پر براہ راست ہم سے بات کر سکتے ہیں — نیچے دبائیں، آپ کا پیغام بھیجنے کے لیے تیار ہوگا۔',
    whatsappBtn: 'واٹس ایپ پر بات کریں',
    tracking: 'آپ ٹریک آرڈر والے صفحے پر اپنا آرڈر نمبر اور چیک آؤٹ میں استعمال ہونے والی ای میل لکھ کر آرڈر دیکھ سکتے ہیں۔ اگر آرڈر نمبر نہ ملے تو واٹس ایپ پر پیغام بھیجیں، ہم مدد کریں گے۔',
    trackBtn: 'میرا آرڈر ٹریک کریں',
    delivery: (fee, free, timeline) => 'پورے پاکستان میں ڈیلیوری ' + fee + ' ہے، اور ' + free + ' سے زیادہ کے آرڈر پر ڈیلیوری مفت ہے۔ کیش آن ڈیلیوری، ایزی پیسہ اور جاز کیش دستیاب ہیں۔\n\n' + timeline,
    deliveryBtn: 'واٹس ایپ پر ڈیلیوری کی تاریخ پوچھیں',
    discounts: lines => 'یہ کوڈ آپ اپنے بیگ یا چیک آؤٹ میں لکھ سکتے ہیں:\n\n' + lines + '\n\nایک آرڈر پر صرف ایک کوڈ استعمال ہو سکتا ہے، اور حتمی رقم چیک آؤٹ پر تصدیق ہوتی ہے۔',
    discountOne: (code, desc) => code + ' سے ' + desc + ' ملتی ہے۔ اسے بیگ یا چیک آؤٹ میں لکھیں؛ ایک آرڈر پر صرف ایک کوڈ استعمال ہو سکتا ہے۔',
    payment: (fee, free) => 'آپ کیش آن ڈیلیوری، ایزی پیسہ یا جاز کیش سے ادائیگی کر سکتے ہیں۔ ڈیلیوری ' + fee + ' ہے، اور ' + free + ' سے زیادہ کے آرڈر پر مفت ہے۔',
    budget: max => 'یہ ہاتھ کی بنی چیزیں ' + max + ' یا اس سے کم میں ہیں۔ دیکھنے کے لیے کسی چیز کو دبائیں، یا سیدھا بیگ میں شامل کریں۔',
    budgetNone: max => 'اس وقت ' + max + ' یا اس سے کم میں اسٹاک میں کوئی چیز نہیں ملی۔ آپ کے بجٹ میں کسٹم چیز پھر بھی ممکن ہو سکتی ہے۔',
    help: 'یہ اچھے انتخاب ہیں۔ مجھے قسم، رنگ، موقع یا بجٹ بتائیں، میں مزید مناسب چیزیں دکھاتا ہوں۔',
    sale: 'یہ چیزیں اس وقت سیل پر ہیں:',
    category: label => 'ہماری ' + label + ' یہ ہیں:',
    viewAll: label => 'تمام ' + label + ' دیکھیں',
    permanent: summary => 'پرمیننٹ جیولری ایک نازک چیز ہوتی ہے جو ویلڈ کر کے پہنائی جاتی ہے تاکہ بغیر کلپ کے روز پہنی جا سکے۔ ' + summary + ' ملاقات اور حتمی تفصیلات ذاتی طور پر تصدیق کی جاتی ہیں۔',
    permanentBtn: 'بکنگ کی درخواست شروع کریں',
    priceRange: (low, high) => 'موجودہ قیمتیں ' + low + ' سے ' + high + ' تک ہیں۔ شروع کرنے کے لیے یہ چند چیزیں ہیں — کسی بھی چیز کا نام لکھیں، میں اس کی پکی قیمت اور اسٹاک بتاتا ہوں۔',
    productOne: summary => summary + ' دیکھنے یا بیگ میں شامل کرنے کے لیے نیچے دبائیں۔',
    productMany: summary => 'مجھے یہ ملتی جلتی چیزیں ملیں۔ پہلی چیز: ' + summary,
    thanks: 'بہت شکریہ۔ اگر چاہیں تو میں چیز منتخب کرنے یا کسٹم درخواست تیار کرنے میں مدد کر سکتا ہوں۔',
    returns: 'واپسی یا تبدیلی کے لیے پہلے ریٹرنز پالیسی پڑھیں تاکہ شرائط واضح ہوں۔ اگر چیز خراب یا غلط پہنچی ہو تو آرڈر نمبر اور تصویر کے ساتھ واٹس ایپ پر پیغام بھیجیں۔',
    returnsBtn: 'ریٹرنز پالیسی',
    fallback: 'معذرت، میں یہ پوری طرح نہیں سمجھ سکا۔ میں چیزوں، قیمتوں، اسٹاک، ڈیلیوری، رعایت، کسٹم آرڈر اور ٹریکنگ میں مدد کر سکتا ہوں — یا آپ اپنا سوال واٹس ایپ پر بھیج سکتے ہیں۔',
    cancel: 'کوئی بات نہیں — میں نے یہ درخواست منسوخ کر دی ہے۔ اور کس طرح مدد کروں؟',
    customConfirm: 'شکریہ۔ آپ کی کسٹم درخواست تیار ہے۔ ہمیں واٹس ایپ پر بھیجنے کے لیے نیچے دبائیں۔ جب تک آپ واٹس ایپ میں بھیجنے کا بٹن نہیں دبائیں گے، کچھ نہیں بھیجا جائے گا۔ ڈیزائن، قیمت اور وقت ہم ذاتی طور پر تصدیق کریں گے۔',
    permanentConfirm: 'شکریہ۔ آپ کی پرمیننٹ جیولری کی درخواست تیار ہے۔ ہمیں واٹس ایپ پر بھیجنے کے لیے نیچے دبائیں۔ جب تک آپ واٹس ایپ میں بھیجنے کا بٹن نہیں دبائیں گے، کچھ نہیں بھیجا جائے گا۔',
    sendWhatsApp: 'واٹس ایپ پر درخواست بھیجیں',
    inStock: 'اسٹاک میں ہے', soldOut: 'اس وقت ختم ہو چکی ہے',
    productSummary: (name, now, was, percent, stock) => name + ' کی قیمت ' + now + ' ہے' + (was ? ' (پہلے ' + was + '، ' + percent + ' فیصد رعایت)' : '') + ' اور یہ ' + stock + '۔',
    voiceListening: 'سن رہا ہوں… اب بولیں۔ روکنے کے لیے مائیک دوبارہ دبائیں۔',
    voiceUnsupported: 'اس براؤزر میں آواز سے لکھنا دستیاب نہیں، اس لیے میں یہاں سن نہیں سکتا۔ آپ پیغام والے خانے میں اپنے فون کی بورڈ کا مائیک دبا کر بول سکتے ہیں، یا ہمیں واٹس ایپ پر وائس نوٹ بھیج سکتے ہیں۔',
    voiceWhatsAppBtn: 'واٹس ایپ وائس نوٹ بھیجیں',
    voiceDenied: 'مائیکروفون کی اجازت روک دی گئی ہے۔ براہ کرم براؤزر کی سیٹنگز میں اس سائٹ کے لیے مائیکروفون کی اجازت دیں، پھر مائیک دوبارہ دبائیں — یا اپنا سوال لکھیں، یا واٹس ایپ وائس نوٹ بھیجیں۔',
    voiceNoSpeech: 'مجھے کچھ سنائی نہیں دیا۔ براہ کرم مائیک دبا کر فون کے قریب بولیں، یا اپنا سوال لکھیں۔',
    voiceAudio: 'اس ڈیوائس پر مائیکروفون تک رسائی نہیں ہو سکی۔ براہ کرم اپنا سوال لکھیں، یا واٹس ایپ وائس نوٹ بھیجیں۔',
    voiceNetwork: 'آواز کی شناخت کے لیے انٹرنیٹ چاہیے اور لگتا ہے کنکشن ختم ہو گیا ہے۔ براہ کرم کنکشن دیکھ کر دوبارہ کوشش کریں، یا اپنا سوال لکھیں۔',
    voiceError: 'آواز سے لکھنا اچانک رک گیا۔ براہ کرم دوبارہ کوشش کریں، یا اپنا سوال لکھیں۔',
    languageChanged: 'زبان اردو میں تبدیل ہو گئی ہے۔ میں کس طرح مدد کروں؟'
  },
  roman: {
    welcome: () => 'Assalamualaikum, aur ' + CHATBOT_CONFIG.businessName + ' mein khush amdeed. Main aap ko handmade piece choose karne, price aur stock janne, delivery aur discounts samajhne, ya custom order tayyar karne mein madad kar sakta hoon. Aaj aap kya talash kar rahe hain?',
    proactive: 'Piece choose karne mein madad chahiye? Price, delivery ya custom design ke baare mein poochhein.',
    quick: ['Choose karne mein madad karein', 'Qeematein', 'Delivery', 'Custom banwayein', 'Discounts', 'Mera order track karein', 'WhatsApp par baat karein'],
    empty: 'Barah-e-karam apna sawal likhein, ya in mein se koi option choose karein.',
    whatsappIntro: 'Zaroor. Aap WhatsApp par direct hum se baat kar sakte hain — neeche dabayein, aap ka message bhejne ke liye tayyar hoga.',
    whatsappBtn: 'WhatsApp par baat karein',
    tracking: 'Aap Track Order page par apna order number aur checkout wali email likh kar order dekh sakte hain. Agar order number na mile to WhatsApp par message bhejein, hum madad karenge.',
    trackBtn: 'Mera order track karein',
    delivery: (fee, free, timeline) => 'Poore Pakistan mein delivery ' + fee + ' hai, aur ' + free + ' se zyada ke order par delivery free hai. Cash on Delivery, EasyPaisa aur JazzCash available hain.\n\n' + timeline,
    deliveryBtn: 'WhatsApp par delivery date poochhein',
    discounts: lines => 'Ye codes aap apne bag ya checkout mein likh sakte hain:\n\n' + lines + '\n\nEk order par sirf ek code use ho sakta hai, aur final total checkout par confirm hota hai.',
    discountOne: (code, desc) => code + ' se ' + desc + ' milti hai. Ise bag ya checkout mein likhein; ek order par sirf ek code use ho sakta hai.',
    payment: (fee, free) => 'Aap Cash on Delivery, EasyPaisa ya JazzCash se payment kar sakte hain. Delivery ' + fee + ' hai, aur ' + free + ' se zyada ke order par free hai.',
    budget: max => 'Ye handmade pieces ' + max + ' ya is se kam mein hain. Dekhne ke liye kisi piece ko dabayein, ya seedha bag mein add karein.',
    budgetNone: max => 'Is waqt ' + max + ' ya is se kam mein stock mein koi piece nahi mila. Aap ke budget mein custom piece phir bhi mumkin ho sakta hai.',
    help: 'Ye achhe options hain. Mujhe category, colour, occasion ya budget batayein, main aur suitable pieces dikhata hoon.',
    sale: 'Ye pieces is waqt sale par hain:',
    category: label => 'Hamari ' + label + ' ye hain:',
    viewAll: label => 'Tamam ' + label + ' dekhein',
    permanent: summary => 'Permanent jewellery ek delicate piece hota hai jo weld kar ke pehnaya jata hai taake baghair clasp ke roz pehna ja sake. ' + summary + ' Appointment aur final details personally confirm ki jati hain.',
    permanentBtn: 'Booking enquiry shuru karein',
    priceRange: (low, high) => 'Maujooda qeematein ' + low + ' se ' + high + ' tak hain. Shuru karne ke liye ye kuch pieces hain — kisi bhi piece ka naam likhein, main us ki pakki price aur stock batata hoon.',
    productOne: summary => summary + ' Dekhne ya bag mein add karne ke liye neeche dabayein.',
    productMany: summary => 'Mujhe ye milti julti pieces milein. Pehla piece: ' + summary,
    thanks: 'Bohat shukriya. Agar chahein to main piece choose karne ya custom request tayyar karne mein madad kar sakta hoon.',
    returns: 'Return ya exchange ke liye pehle Returns Policy parhein taake conditions wazeh hon. Agar piece kharab ya ghalat pahuncha ho to order number aur photo ke saath WhatsApp par message bhejein.',
    returnsBtn: 'Returns policy',
    fallback: 'Mazrat, main ye poori tarah nahi samajh saka. Main products, prices, stock, delivery, discounts, custom orders aur tracking mein madad kar sakta hoon — ya aap apna sawal WhatsApp par bhej sakte hain.',
    cancel: 'Koi baat nahi — maine ye request cancel kar di hai. Aur kis tarah madad karoon?',
    customConfirm: 'Shukriya. Aap ki custom request tayyar hai. Humein WhatsApp par bhejne ke liye neeche dabayein. Jab tak aap WhatsApp mein send nahi dabayenge, kuch nahi bheja jayega. Design, price aur timing hum personally confirm karenge.',
    permanentConfirm: 'Shukriya. Aap ki permanent jewellery enquiry tayyar hai. Humein WhatsApp par bhejne ke liye neeche dabayein. Jab tak aap WhatsApp mein send nahi dabayenge, kuch nahi bheja jayega.',
    sendWhatsApp: 'WhatsApp par request bhejein',
    inStock: 'stock mein hai', soldOut: 'is waqt sold out hai',
    productSummary: (name, now, was, percent, stock) => name + ' ki price ' + now + ' hai' + (was ? ' (pehle ' + was + ', ' + percent + '% off)' : '') + ' aur ye ' + stock + '.',
    voiceListening: 'Sun raha hoon… ab bolein. Rokne ke liye mic dobara dabayein.',
    voiceUnsupported: 'Is browser mein voice typing supported nahi hai, is liye main yahan sun nahi sakta. Aap message box mein apne phone keyboard ka mic daba kar bol sakte hain, ya humein WhatsApp voice note bhej sakte hain.',
    voiceWhatsAppBtn: 'WhatsApp voice note bhejein',
    voiceDenied: 'Microphone ki permission block ho gayi hai. Barah-e-karam browser settings mein is site ke liye microphone allow karein, phir mic dobara dabayein — ya apna sawal likhein, ya WhatsApp voice note bhejein.',
    voiceNoSpeech: 'Mujhe kuch sunai nahi diya. Barah-e-karam mic daba kar phone ke qareeb bolein, ya apna sawal likhein.',
    voiceAudio: 'Is device par microphone access nahi ho saka. Barah-e-karam apna sawal likhein, ya WhatsApp voice note bhejein.',
    voiceNetwork: 'Voice recognition ke liye internet chahiye aur lagta hai connection drop ho gaya hai. Barah-e-karam connection check kar ke dobara try karein, ya apna sawal likhein.',
    voiceError: 'Voice typing achanak ruk gayi. Barah-e-karam dobara try karein, ya apna sawal likhein.',
    languageChanged: 'Language Roman Urdu mein change ho gayi hai. Main kis tarah madad karoon?'
  }
};

const CUSTOM_QUESTIONS = {
  en: [
    { key: 'itemType', prompt: 'Lovely — let us design it together. What would you like customised: a bracelet, necklace, earrings, phone charm, keychain, or something else?', chips: ['Bracelet', 'Necklace', 'Earrings', 'Phone charm', 'Keychain'] },
    { key: 'colours', prompt: 'Which colours or bead style would you like? For example pearl and gold, lilac and berry, or colours from a photo you love.', chips: ['Pearl and gold', 'Lilac and berry', 'Pastel colours', 'I will share a photo'] },
    { key: 'size', prompt: 'What size should we make it? For a bracelet, your wrist size in inches or centimetres helps. If you are unsure, write "not sure".', chips: ['Not sure', 'Small', 'Medium', 'Large'] },
    { key: 'personalisation', prompt: 'Would you like a name, initial, date or special charm added? Write it exactly as it should appear, or write "none".', chips: ['None', 'Add a name', 'Add a date', 'Add a special charm'] },
    { key: 'budget', prompt: 'Finally, what budget should we keep in mind? For example PKR 800, PKR 1,500, or "flexible".', chips: ['Under PKR 800', 'PKR 800-1,500', 'Above PKR 1,500', 'Flexible'] }
  ],
  ur: [
    { key: 'itemType', prompt: 'بہت خوب — آئیے مل کر ڈیزائن بناتے ہیں۔ آپ کیا کسٹم بنوانا چاہتے ہیں: بریسلٹ، نیکلس، بالیاں، فون چارم، کی چین، یا کچھ اور؟', chips: ['بریسلٹ', 'نیکلس', 'بالیاں', 'فون چارم', 'کی چین'] },
    { key: 'colours', prompt: 'آپ کون سے رنگ یا موتیوں کا انداز چاہتے ہیں؟ مثال کے طور پر موتی اور سنہرا، ہلکا جامنی اور بیری، یا کسی پسندیدہ تصویر کے رنگ۔', chips: ['موتی اور سنہرا', 'ہلکا جامنی اور بیری', 'ہلکے رنگ', 'میں تصویر بھیجوں گا'] },
    { key: 'size', prompt: 'ہم اسے کس سائز میں بنائیں؟ بریسلٹ کے لیے کلائی کا سائز انچ یا سینٹی میٹر میں مددگار ہوگا۔ اگر یقین نہ ہو تو "معلوم نہیں" لکھیں۔', chips: ['معلوم نہیں', 'چھوٹا', 'درمیانہ', 'بڑا'] },
    { key: 'personalisation', prompt: 'کیا آپ نام، حرف، تاریخ یا خاص چارم شامل کرنا چاہتے ہیں؟ بالکل ویسا لکھیں جیسا نظر آنا چاہیے، یا "کوئی نہیں" لکھیں۔', chips: ['کوئی نہیں', 'نام شامل کریں', 'تاریخ شامل کریں', 'خاص چارم شامل کریں'] },
    { key: 'budget', prompt: 'آخر میں، ہمیں کتنا بجٹ ذہن میں رکھنا چاہیے؟ مثال کے طور پر PKR 800، PKR 1,500، یا "لچکدار"۔', chips: ['PKR 800 سے کم', 'PKR 800-1,500', 'PKR 1,500 سے زیادہ', 'لچکدار'] }
  ],
  roman: [
    { key: 'itemType', prompt: 'Bohat khoob — aaiye mil kar design banate hain. Aap kya custom banwana chahte hain: bracelet, necklace, earrings, phone charm, keychain, ya kuch aur?', chips: ['Bracelet', 'Necklace', 'Earrings', 'Phone charm', 'Keychain'] },
    { key: 'colours', prompt: 'Aap kon se colours ya bead style chahte hain? Misal ke tor par pearl aur gold, lilac aur berry, ya kisi pasandeeda photo ke colours.', chips: ['Pearl aur gold', 'Lilac aur berry', 'Pastel colours', 'Main photo bhejunga'] },
    { key: 'size', prompt: 'Hum ise kis size mein banayein? Bracelet ke liye wrist size inches ya centimetres mein madadgar hoga. Agar sure na hon to "maloom nahi" likhein.', chips: ['Maloom nahi', 'Small', 'Medium', 'Large'] },
    { key: 'personalisation', prompt: 'Kya aap naam, initial, date ya special charm add karna chahte hain? Bilkul waisa likhein jaisa nazar aana chahiye, ya "koi nahi" likhein.', chips: ['Koi nahi', 'Naam add karein', 'Date add karein', 'Special charm add karein'] },
    { key: 'budget', prompt: 'Aakhir mein, humein kitna budget zehen mein rakhna chahiye? Misal ke tor par PKR 800, PKR 1,500, ya "flexible".', chips: ['PKR 800 se kam', 'PKR 800-1,500', 'PKR 1,500 se zyada', 'Flexible'] }
  ]
};

const PERMANENT_QUESTIONS = {
  en: [
    { key: 'itemType', prompt: 'Permanent jewellery is welded on to be worn every day. Are you interested in a bracelet, anklet, necklace, or are you still deciding?', chips: ['Bracelet', 'Anklet', 'Necklace', 'Still deciding'] },
    { key: 'city', prompt: 'Which city are you in? We will confirm appointment options personally on WhatsApp.', chips: [] },
    { key: 'timing', prompt: 'When would you ideally like the appointment? A day or date range is enough.', chips: ['This week', 'Next week', 'Flexible'] },
    { key: 'notes', prompt: 'Anything else we should know — metal colour, matching with someone, or a design you have in mind? Write "none" if not.', chips: ['None', 'Gold colour', 'Matching pair'] }
  ],
  ur: [
    { key: 'itemType', prompt: 'پرمیننٹ جیولری ویلڈ کر کے پہنائی جاتی ہے تاکہ روز پہنی جا سکے۔ آپ بریسلٹ، پازیب، نیکلس میں دلچسپی رکھتے ہیں، یا ابھی فیصلہ کر رہے ہیں؟', chips: ['بریسلٹ', 'پازیب', 'نیکلس', 'ابھی فیصلہ کر رہا ہوں'] },
    { key: 'city', prompt: 'آپ کس شہر میں ہیں؟ ہم واٹس ایپ پر ملاقات کے اختیارات ذاتی طور پر تصدیق کریں گے۔', chips: [] },
    { key: 'timing', prompt: 'آپ ملاقات کب چاہتے ہیں؟ دن یا تاریخ کی حد کافی ہے۔', chips: ['اس ہفتے', 'اگلے ہفتے', 'لچکدار'] },
    { key: 'notes', prompt: 'اور کچھ بتانا چاہتے ہیں — دھات کا رنگ، کسی کے ساتھ میچنگ، یا کوئی ڈیزائن ذہن میں ہے؟ اگر نہیں تو "کوئی نہیں" لکھیں۔', chips: ['کوئی نہیں', 'سنہرا رنگ', 'میچنگ جوڑا'] }
  ],
  roman: [
    { key: 'itemType', prompt: 'Permanent jewellery weld kar ke pehnayi jati hai taake roz pehni ja sake. Aap bracelet, anklet, necklace mein interested hain, ya abhi decide kar rahe hain?', chips: ['Bracelet', 'Anklet', 'Necklace', 'Abhi decide kar raha hoon'] },
    { key: 'city', prompt: 'Aap kis sheher mein hain? Hum WhatsApp par appointment options personally confirm karenge.', chips: [] },
    { key: 'timing', prompt: 'Aap appointment kab chahte hain? Din ya date range kafi hai.', chips: ['Is hafte', 'Agle hafte', 'Flexible'] },
    { key: 'notes', prompt: 'Aur kuch batana chahte hain — metal colour, kisi ke saath matching, ya koi design zehen mein hai? Agar nahi to "koi nahi" likhein.', chips: ['Koi nahi', 'Gold colour', 'Matching pair'] }
  ]
};

const CHATBOT_DISCOUNTS = [
  { code: 'WELCOME10', description: { en: '10% off your order', ur: 'آپ کے آرڈر پر 10 فیصد رعایت', roman: 'aap ke order par 10% off' } },
  { code: 'SAVE200', description: { en: 'PKR 200 off orders of PKR 1,500 or more', ur: 'PKR 1,500 یا زیادہ کے آرڈر پر PKR 200 رعایت', roman: 'PKR 1,500 ya zyada ke order par PKR 200 off' } },
  { code: 'FREESHIP', description: { en: 'free delivery', ur: 'مفت ڈیلیوری', roman: 'free delivery' } },
  { code: 'BNC20', description: { en: '20% off orders of PKR 2,000 or more', ur: 'PKR 2,000 یا زیادہ کے آرڈر پر 20 فیصد رعایت', roman: 'PKR 2,000 ya zyada ke order par 20% off' } }
];

const CHATBOT_CATEGORY_SYNONYMS = [
  { ids: ['bracelets'], words: ['bracelet', 'bracelets', 'bangle', 'wrist', 'بریسلٹ'], label: { en: 'Bracelets', ur: 'بریسلٹ', roman: 'Bracelets' } },
  { ids: ['necklaces'], words: ['necklace', 'necklaces', 'chain', 'pendant', 'نیکلس'], label: { en: 'Necklaces', ur: 'نیکلس', roman: 'Necklaces' } },
  { ids: ['earrings'], words: ['earring', 'earrings', 'studs', 'drops', 'بالیاں'], label: { en: 'Earrings', ur: 'بالیاں', roman: 'Earrings' } },
  { ids: ['charms-phone', 'charms'], words: ['phone charm', 'phone charms', 'bag charm', 'mobile charm', 'فون چارم'], label: { en: 'Phone Charms', ur: 'فون چارم', roman: 'Phone Charms' } },
  { ids: ['keychains'], words: ['keychain', 'keychains', 'key chain', 'key ring', 'کی چین'], label: { en: 'Keychains', ur: 'کی چین', roman: 'Keychains' } },
  { ids: ['permanent'], words: ['permanent jewellery', 'permanent jewelry', 'permanent bracelet', 'welded', 'پرمیننٹ'], label: { en: 'Permanent Jewellery', ur: 'پرمیننٹ جیولری', roman: 'Permanent Jewellery' } }
];

/* Known chip / short-answer translations for the owner summary.
   Free-text sentences are preserved below the summary and are
   only machine-translated when a backend endpoint is set. */
const CHATBOT_VALUE_TRANSLATIONS = {
  'بریسلٹ': 'Bracelet', 'نیکلس': 'Necklace', 'بالیاں': 'Earrings', 'فون چارم': 'Phone charm', 'کی چین': 'Keychain', 'پازیب': 'Anklet',
  'موتی اور سنہرا': 'Pearl and gold', 'ہلکا جامنی اور بیری': 'Lilac and berry', 'ہلکے رنگ': 'Pastel colours', 'میں تصویر بھیجوں گا': 'I will share a photo',
  'معلوم نہیں': 'Not sure', 'چھوٹا': 'Small', 'درمیانہ': 'Medium', 'بڑا': 'Large', 'کوئی نہیں': 'None',
  'نام شامل کریں': 'Add a name', 'تاریخ شامل کریں': 'Add a date', 'خاص چارم شامل کریں': 'Add a special charm',
  'لچکدار': 'Flexible', 'ابھی فیصلہ کر رہا ہوں': 'Still deciding', 'اس ہفتے': 'This week', 'اگلے ہفتے': 'Next week',
  'سنہرا رنگ': 'Gold colour', 'میچنگ جوڑا': 'Matching pair',
  'pearl aur gold': 'Pearl and gold', 'lilac aur berry': 'Lilac and berry', 'main photo bhejunga': 'I will share a photo',
  'maloom nahi': 'Not sure', 'koi nahi': 'None', 'naam add karein': 'Add a name', 'date add karein': 'Add a date',
  'special charm add karein': 'Add a special charm', 'abhi decide kar raha hoon': 'Still deciding',
  'is hafte': 'This week', 'agle hafte': 'Next week', 'matching pair': 'Matching pair'
};

/* Local phrasebook for the owner translator. Exact/common
   phrases only — arbitrary free text needs the backend. */
const CHATBOT_PHRASES = [
  { en: 'Assalamualaikum, thank you for your message.', ur: 'السلام علیکم، آپ کے پیغام کا شکریہ۔', roman: 'Assalamualaikum, aap ke message ka shukriya.' },
  { en: 'Your order is confirmed.', ur: 'آپ کا آرڈر تصدیق ہو گیا ہے۔', roman: 'Aap ka order confirm ho gaya hai.' },
  { en: 'We will confirm the delivery date on WhatsApp.', ur: 'ہم واٹس ایپ پر ڈیلیوری کی تاریخ تصدیق کریں گے۔', roman: 'Hum WhatsApp par delivery ki date confirm karenge.' },
  { en: 'Please share your city so we can check delivery.', ur: 'براہ کرم اپنا شہر بتائیں تاکہ ہم ڈیلیوری معلوم کر سکیں۔', roman: 'Barah-e-karam apna sheher batayein taake hum delivery check kar saken.' },
  { en: 'Yes, we can make this custom design for you.', ur: 'جی ہاں، ہم یہ کسٹم ڈیزائن آپ کے لیے بنا سکتے ہیں۔', roman: 'Ji haan, hum ye custom design aap ke liye bana sakte hain.' },
  { en: 'Please share a photo of the design you like.', ur: 'براہ کرم اپنی پسند کے ڈیزائن کی تصویر بھیجیں۔', roman: 'Barah-e-karam apni pasand ke design ki photo bhejein.' },
  { en: 'This item is currently sold out.', ur: 'یہ چیز اس وقت ختم ہو چکی ہے۔', roman: 'Ye item is waqt sold out hai.' },
  { en: 'Cash on Delivery is available.', ur: 'کیش آن ڈیلیوری دستیاب ہے۔', roman: 'Cash on Delivery available hai.' },
  { en: 'Thank you for shopping with us.', ur: 'ہمارے ساتھ خریداری کا شکریہ۔', roman: 'Hamare saath shopping ka shukriya.' }
];

let _chatFlow = null;
let _chatLastUserText = '';
let _chatLanguage = CHATBOT_CONFIG.defaultLanguage || 'en';

/* Bead robot logo — inline SVG so it stays crisp at launcher
   (25px) and header (44px) sizes with no extra image request.
   Cream face, multicolour bead crown in the store palette,
   heart antenna, bead headphones and a tiny bead necklace. */
function beadRobotSVG(className) {
  return '<svg class="' + (className || 'bnc-bead-robot') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
    '<path d="M32 14V8.5" stroke="#45225e" stroke-width="2.4" stroke-linecap="round"/><path d="M32 9.6C29.2 7 26.8 5.5 26.8 3.7 26.8 2.1 28 1 29.4 1c1.1 0 2.1.7 2.6 1.6C32.5 1.7 33.5 1 34.6 1 36 1 37.2 2.1 37.2 3.7c0 1.8-2.4 3.3-5.2 5.9Z" fill="#c2275e" stroke="#45225e" stroke-width="1.2" stroke-linejoin="round"/><circle cx="29.7" cy="3.2" r=".9" fill="#fff" opacity=".85"/><rect x="7" y="27" width="7.5" height="15" rx="3.75" fill="#7440b8" stroke="#45225e" stroke-width="1.6"/><rect x="49.5" y="27" width="7.5" height="15" rx="3.75" fill="#7440b8" stroke="#45225e" stroke-width="1.6"/><circle cx="10.75" cy="34.5" r="2.1" fill="#0e7c7b" stroke="#fff8ee" stroke-width="1"/><circle cx="53.25" cy="34.5" r="2.1" fill="#f2a900" stroke="#fff8ee" stroke-width="1"/><rect x="13" y="16" width="38" height="34" rx="13" fill="#fff8ee" stroke="#45225e" stroke-width="2.6"/><circle cx="16" cy="22" r="3.4" fill="#0e7c7b" stroke="#45225e" stroke-width="1.3"/><circle cx="14.9" cy="20.9" r=".95" fill="#fff" opacity=".9"/><circle cx="20.5" cy="17.5" r="3.4" fill="#f2a900" stroke="#45225e" stroke-width="1.3"/><circle cx="19.4" cy="16.4" r=".95" fill="#fff" opacity=".9"/><circle cx="26" cy="15" r="3.4" fill="#c2275e" stroke="#45225e" stroke-width="1.3"/><circle cx="24.9" cy="13.9" r=".95" fill="#fff" opacity=".9"/><circle cx="32" cy="14.2" r="3.4" fill="#7440b8" stroke="#45225e" stroke-width="1.3"/><circle cx="30.9" cy="13.1" r=".95" fill="#fff" opacity=".9"/><circle cx="38" cy="15" r="3.4" fill="#0e7c7b" stroke="#45225e" stroke-width="1.3"/><circle cx="36.9" cy="13.9" r=".95" fill="#fff" opacity=".9"/><circle cx="43.5" cy="17.5" r="3.4" fill="#f28bb4" stroke="#45225e" stroke-width="1.3"/><circle cx="42.4" cy="16.4" r=".95" fill="#fff" opacity=".9"/><circle cx="48" cy="22" r="3.4" fill="#f2a900" stroke="#45225e" stroke-width="1.3"/><circle cx="46.9" cy="20.9" r=".95" fill="#fff" opacity=".9"/><rect x="19" y="24" width="26" height="20" rx="9" fill="#fdf0f3"/><path d="M22.4 27.2q3.1-1.5 6.2 0M35.4 27.2q3.1-1.5 6.2 0" fill="none" stroke="#c2275e" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="25.5" cy="32" rx="2.7" ry="3.6" fill="#331743"/><ellipse cx="38.5" cy="32" rx="2.7" ry="3.6" fill="#331743"/><circle cx="24.6" cy="30.5" r="1" fill="#fff"/><circle cx="37.6" cy="30.5" r="1" fill="#fff"/><ellipse cx="20.6" cy="37.6" rx="3" ry="2" fill="#f7a8c4" opacity=".8"/><ellipse cx="43.4" cy="37.6" rx="3" ry="2" fill="#f7a8c4" opacity=".8"/><path d="M27.5 37.4q4.5 4.1 9 0" fill="none" stroke="#45225e" stroke-width="2" stroke-linecap="round"/><circle cx="23" cy="48.6" r="1.9" fill="#c2275e" stroke="#45225e" stroke-width=".9"/><circle cx="27" cy="50.4" r="1.9" fill="#0e7c7b" stroke="#45225e" stroke-width=".9"/><circle cx="37" cy="50.4" r="1.9" fill="#7440b8" stroke="#45225e" stroke-width=".9"/><circle cx="41" cy="48.6" r="1.9" fill="#f28bb4" stroke="#45225e" stroke-width=".9"/><path d="M32 54.6c-1.9-1.7-3.4-2.7-3.4-4 0-1 .8-1.7 1.7-1.7.7 0 1.3.4 1.7 1 .4-.6 1-1 1.7-1 .9 0 1.7.7 1.7 1.7 0 1.3-1.5 2.3-3.4 4Z" fill="#f2a900" stroke="#45225e" stroke-width="1" stroke-linejoin="round"/>' +
  '</svg>';
}

function chatT(lang) { return CHATBOT_I18N[lang] || CHATBOT_I18N.en; }
function chatLangName(code) {
  const found = CHATBOT_CONFIG.supportedLanguages.find(l => l.code === code);
  return found ? found.label : code;
}
function chatEsc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}
function chatConfig() {
  const c = (typeof CONFIG !== 'undefined' && CONFIG) ? CONFIG : {};
  return {
    whatsapp: String(c.WHATSAPP_NUMBER || '').replace(/\D/g, ''),
    deliveryFee: Number(c.DELIVERY_FEE == null ? 300 : c.DELIVERY_FEE),
    freeThreshold: Number(c.FREE_DELIVERY_THRESHOLD == null ? 2000 : c.FREE_DELIVERY_THRESHOLD)
  };
}
function chatPKR(value) {
  if (typeof formatPKR === 'function') return formatPKR(value);
  return 'PKR ' + Number(value || 0).toLocaleString('en-PK');
}
function chatSalePrice(product) {
  if (typeof salePrice === 'function') return salePrice(product);
  return product && product.on_sale && product.sale_percent > 0
    ? Math.round(product.price * (1 - product.sale_percent / 100))
    : Number(product && product.price || 0);
}
function chatProducts() {
  let products = [];
  try {
    if (typeof DB !== 'undefined' && DB && typeof DB.getProds === 'function') products = DB.getProds() || [];
  } catch (_) { products = []; }
  const seen = new Set();
  return products.filter(product => {
    if (!product || !product.name) return false;
    const key = String(product.name).trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function chatCategoryName(product) {
  try {
    if (typeof catName === 'function') return catName(product.category_id);
    if (typeof DB !== 'undefined' && DB && typeof DB.getCat === 'function') {
      const category = DB.getCat(product.category_id);
      if (category && category.name) return category.name;
    }
  } catch (_) { /* fall through */ }
  return product.category_id || 'Handmade jewellery';
}
function chatNormalise(text) {
  return String(text || '')
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function chatDetectLanguage(rawText) {
  const raw = String(rawText || '');
  if (/[\u0600-\u06FF]/.test(raw)) return 'ur';
  const text = chatNormalise(raw);
  const romanWords = ['assalamualaikum', 'kitna', 'kitne', 'qeemat', 'qeematein', 'hai', 'hain', 'chahiye', 'banwana', 'banwayein', 'karein', 'madad', 'mera', 'meri', 'aap', 'mujhe', 'kahan', 'kab', 'milega', 'shukriya', 'maloom', 'koi nahi', 'sheher'];
  const hits = romanWords.filter(word => (' ' + text + ' ').includes(' ' + word + ' ') || text.includes(word)).length;
  if (hits >= 2 || /^(qeematein|delivery|discounts)$/.test(text) && hits >= 1) return 'roman';
  if (chatHas(text, ['price kitna hai', 'delivery kitne din', 'custom banana hai', 'order kahan hai', 'choose karne mein madad karein', 'custom banwayein', 'mera order track karein', 'whatsapp par baat karein'])) return 'roman';
  return 'en';
}
function chatSetLanguage(code) {
  if (CHATBOT_CONFIG.supportedLanguages.some(l => l.code === code)) _chatLanguage = code;
  return _chatLanguage;
}
function chatHas(text, phrases) {
  const padded = ' ' + text + ' ';
  return phrases.some(phrase => padded.includes(' ' + phrase + ' ') || text.includes(phrase));
}
function chatWhatsAppLink(message) {
  const number = chatConfig().whatsapp;
  if (!number) return '#';
  return 'https://wa.me/' + number + (message ? '?text=' + encodeURIComponent(message) : '');
}
function chatWhatsAppAction(label, message) {
  return { type: 'link', label: label, href: chatWhatsAppLink(message), style: 'whatsapp' };
}
function chatResponse(text, options) {
  const o = options || {};
  return {
    text: text,
    language: o.language || _chatLanguage,
    products: o.products || [],
    chips: o.chips || chatT(o.language || _chatLanguage).quick,
    actions: o.actions || []
  };
}
function chatDeliveryTimeline(lang) {
  const value = CHATBOT_CONFIG.deliveryTimelineText;
  if (typeof value === 'string') return value;
  return value[lang] || value.en || '';
}
function chatProductSummary(product, lang) {
  const t = chatT(lang);
  const now = chatSalePrice(product);
  const sale = product.on_sale && now < Number(product.price);
  const inStock = product.in_stock && Number(product.stock_qty == null ? 1 : product.stock_qty) > 0;
  return t.productSummary(
    product.name, chatPKR(now),
    sale ? chatPKR(product.price) : null,
    product.sale_percent || 0,
    inStock ? t.inStock : t.soldOut
  );
}
function chatExactProduct(text) {
  const queryWords = new Set(text.split(' ').filter(Boolean));
  const exact = chatProducts().filter(product => {
    const name = chatNormalise(product.name);
    if (!name) return false;
    if (text === name || text.includes(name)) return true;
    const nameWords = name.split(' ').filter(word => word.length > 2);
    return nameWords.length >= 2 && nameWords.every(word => queryWords.has(word));
  });
  return exact.length === 1 ? exact[0] : null;
}
function chatFindProducts(text, limit) {
  const exact = chatExactProduct(text);
  if (exact) return [exact];
  const products = chatProducts();
  const stop = new Set(['the', 'a', 'an', 'i', 'me', 'my', 'show', 'want', 'looking', 'for', 'price', 'kitna', 'hai', 'please', 'product', 'products', 'item', 'items', 'buy', 'order', 'قیمت', 'کیا', 'ہے']);
  const words = text.split(' ').filter(word => word.length > 2 && !stop.has(word));
  return products.map(product => {
    const haystack = chatNormalise([
      product.name, chatCategoryName(product), product.description || '',
      Array.isArray(product.tags) ? product.tags.join(' ') : (product.tags || '')
    ].join(' '));
    let score = 0;
    const nameNorm = chatNormalise(product.name);
    if (text && nameNorm && text.includes(nameNorm)) score += 100;
    else if (text && haystack.includes(text)) score += 20;
    words.forEach(word => {
      if (haystack.split(' ').includes(word)) score += 4;
      else if (haystack.includes(word)) score += 2;
    });
    if (product.featured) score += 0.25;
    return { product, score };
  }).filter(item => item.score >= 4)
    .sort((a, b) => b.score - a.score || chatSalePrice(a.product) - chatSalePrice(b.product))
    .filter((item, index, items) => index === 0 || item.score >= items[0].score * 0.6)
    .slice(0, limit || 4).map(item => item.product);
}
function chatCategoryMatch(text) {
  return CHATBOT_CATEGORY_SYNONYMS.find(category =>
    category.words.some(word => text.includes(word))
  ) || null;
}
function chatBudgetFromText(text) {
  const cleaned = text.replace(/,/g, '');
  const match = cleaned.match(/(?:under|below|less than|upto|up to|max|budget|tak|andar|سے کم)\s*(?:pkr|rs\.?)?\s*(\d{3,6})/) ||
    cleaned.match(/(?:pkr|rs\.?)\s*(\d{3,6})/);
  return match ? Number(match[1]) : null;
}

function chatQuestions(flow) {
  const source = flow.type === 'permanent' ? PERMANENT_QUESTIONS : CUSTOM_QUESTIONS;
  return source[flow.language] || source.en;
}
function chatStartFlow(type, lang) {
  const language = lang || _chatLanguage;
  _chatFlow = { type: type, step: 0, answers: {}, language: language };
  const questions = chatQuestions(_chatFlow);
  const cancel = language === 'ur' ? 'منسوخ کریں' : language === 'roman' ? 'Cancel karein' : 'Cancel';
  return chatResponse(questions[0].prompt, { language: language, chips: questions[0].chips.concat([cancel]) });
}
function chatTranslateKnownValue(value) {
  const raw = String(value || '').trim();
  return CHATBOT_VALUE_TRANSLATIONS[raw] || CHATBOT_VALUE_TRANSLATIONS[chatNormalise(raw)] || raw;
}
function chatOwnerLabels(lang) {
  if (lang === 'ur') return { heading: 'مالک کے لیے خلاصہ', customerLanguage: 'گاہک کی زبان', original: 'گاہک کے اصل الفاظ', item: 'چیز', colours: 'رنگ / انداز', size: 'سائز', personalisation: 'نام / ذاتی تفصیل', budget: 'بجٹ', city: 'شہر', timing: 'پسندیدہ وقت', notes: 'نوٹس', freeTextNote: 'نوٹ: آزاد متن مقامی موڈ میں مشین سے ترجمہ نہیں ہوا؛ اصل الفاظ نیچے محفوظ ہیں۔' };
  if (lang === 'roman') return { heading: 'Owner ke liye summary', customerLanguage: 'Customer ki language', original: 'Customer ke asal alfaaz', item: 'Item', colours: 'Colours/style', size: 'Size', personalisation: 'Personalisation', budget: 'Budget', city: 'Sheher', timing: 'Preferred timing', notes: 'Notes', freeTextNote: 'Note: free text local mode mein machine-translate nahi hua; asal alfaaz neeche mehfooz hain.' };
  return { heading: 'Owner summary', customerLanguage: 'Customer language', original: 'Customer original wording', item: 'Item', colours: 'Colours/style', size: 'Size', personalisation: 'Personalisation', budget: 'Budget', city: 'City', timing: 'Preferred timing', notes: 'Notes', freeTextNote: 'Note: free-text wording is not machine-translated in local mode; the original is preserved below.' };
}
function chatOwnerSummary(flow) {
  const ownerLang = CHATBOT_CONFIG.ownerLanguage || 'en';
  const L = chatOwnerLabels(ownerLang);
  const a = flow.answers;
  const lines = [];
  if (flow.type === 'permanent') {
    lines.push('Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', permanent jewellery enquiry.');
    lines.push(L.item + ': ' + chatTranslateKnownValue(a.itemType));
    lines.push(L.city + ': ' + chatTranslateKnownValue(a.city));
    lines.push(L.timing + ': ' + chatTranslateKnownValue(a.timing));
    lines.push(L.notes + ': ' + chatTranslateKnownValue(a.notes));
  } else {
    lines.push('Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', custom handmade piece request.');
    lines.push(L.item + ': ' + chatTranslateKnownValue(a.itemType));
    lines.push(L.colours + ': ' + chatTranslateKnownValue(a.colours));
    lines.push(L.size + ': ' + chatTranslateKnownValue(a.size));
    lines.push(L.personalisation + ': ' + chatTranslateKnownValue(a.personalisation));
    lines.push(L.budget + ': ' + chatTranslateKnownValue(a.budget));
  }
  const original = Object.keys(a).map(key => key + ': ' + a[key]).join('\n');
  const hasFreeText = Object.values(a).some(value =>
    chatTranslateKnownValue(value) === value && chatDetectLanguage(value) !== ownerLang && String(value).trim().length > 2
  );
  return L.heading + ' (' + chatLangName(ownerLang) + ')\n' + lines.join('\n') +
    '\n' + L.customerLanguage + ': ' + chatLangName(flow.language) +
    (hasFreeText ? '\n' + L.freeTextNote : '') +
    '\n\n' + L.original + ':\n' + original;
}
function chatAdvanceFlow(rawText) {
  const text = String(rawText || '').trim();
  const normalised = chatNormalise(text);
  const lang = _chatFlow.language || _chatLanguage;
  const t = chatT(lang);
  if (['cancel', 'stop', 'exit', 'rehne do', 'cancel karein', 'منسوخ کریں'].includes(normalised) || normalised.includes('منسوخ')) {
    _chatFlow = null;
    return chatResponse(t.cancel, { language: lang });
  }
  const questions = chatQuestions(_chatFlow);
  const question = questions[_chatFlow.step];
  _chatFlow.answers[question.key] = text.slice(0, 300);
  _chatFlow.step += 1;
  if (_chatFlow.step < questions.length) {
    const next = questions[_chatFlow.step];
    const cancel = lang === 'ur' ? 'منسوخ کریں' : lang === 'roman' ? 'Cancel karein' : 'Cancel';
    return chatResponse(next.prompt, { language: lang, chips: next.chips.concat([cancel]) });
  }
  const finished = _chatFlow;
  _chatFlow = null;
  const summary = chatOwnerSummary(finished);
  const confirm = finished.type === 'permanent' ? t.permanentConfirm : t.customConfirm;
  return chatResponse(confirm + '\n\n' + summary, {
    language: lang,
    actions: [chatWhatsAppAction(t.sendWhatsApp, summary)],
    chips: t.quick
  });
}
function chatDeliveryAnswer(lang) {
  const t = chatT(lang);
  const c = chatConfig();
  const ownerNote = 'Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', please confirm the delivery date for my city.\nCustomer language: ' + chatLangName(lang);
  return chatResponse(t.delivery(chatPKR(c.deliveryFee), chatPKR(c.freeThreshold), chatDeliveryTimeline(lang)), {
    language: lang,
    actions: [chatWhatsAppAction(t.deliveryBtn, ownerNote)]
  });
}
function chatDiscountAnswer(lang) {
  const t = chatT(lang);
  const lines = CHATBOT_DISCOUNTS.map(d => d.code + ' — ' + (d.description[lang] || d.description.en)).join('\n');
  return chatResponse(t.discounts(lines), { language: lang });
}
function chatAnswer(rawText) {
  const original = String(rawText || '').trim();
  const text = chatNormalise(original);
  _chatLastUserText = original;
  if (_chatFlow) return chatAdvanceFlow(original);
  const detected = chatDetectLanguage(original);
  _chatLanguage = detected;
  const lang = detected;
  const t = chatT(lang);
  if (!text) return chatResponse(t.empty, { language: lang });

  if (chatHas(text, ['whatsapp', 'human', 'real person', 'agent se baat', 'baat karni hai', 'واٹس ایپ پر بات', 'whatsapp par baat karein'])) {
    const msg = 'Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', I need help with an order.\nCustomer language: ' + chatLangName(lang) + '\nCustomer original wording: ' + original;
    return chatResponse(t.whatsappIntro, { language: lang, actions: [chatWhatsAppAction(t.whatsappBtn, msg)] });
  }
  if (chatHas(text, ['track', 'tracking', 'order kahan hai', 'mera order', 'order status', 'parcel kahan', 'میرا آرڈر', 'آرڈر کہاں', 'ٹریک'])) {
    return chatResponse(t.tracking, {
      language: lang,
      actions: [
        { type: 'navigate', label: t.trackBtn, page: 'track' },
        chatWhatsAppAction(t.whatsappBtn, 'Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', please help me track my order.\nCustomer language: ' + chatLangName(lang))
      ]
    });
  }
  if (chatHas(text, ['customise', 'customize', 'custom', 'personalised', 'personalized', 'custom banana hai', 'custom banwayein', 'apni marzi', 'name likhna', 'کسٹم'])) {
    return chatStartFlow('custom', lang);
  }
  if (chatHas(text, ['permanent booking', 'permanent jewellery booking', 'permanent jewelry booking', 'book permanent', 'booking enquiry', 'appointment', 'welded bracelet booking', 'بکنگ'])) {
    return chatStartFlow('permanent', lang);
  }
  if (chatHas(text, ['delivery', 'deliver', 'shipping', 'ship', 'delivery kitne din', 'kab milega', 'kab ayega', 'delivery charges', 'delivery fee', 'ڈیلیوری'])) {
    return chatDeliveryAnswer(lang);
  }
  if (chatHas(text, ['discount', 'promo', 'coupon', 'code', 'offer', 'sale code', 'رعایت'])) {
    const mentioned = CHATBOT_DISCOUNTS.find(d => text.includes(d.code.toLowerCase()));
    if (mentioned) return chatResponse(t.discountOne(mentioned.code, mentioned.description[lang] || mentioned.description.en), { language: lang });
    return chatDiscountAnswer(lang);
  }
  if (chatHas(text, ['payment', 'pay', 'cod', 'cash on delivery', 'easypaisa', 'jazzcash', 'payment kaise', 'ادائیگی'])) {
    const c = chatConfig();
    return chatResponse(t.payment(chatPKR(c.deliveryFee), chatPKR(c.freeThreshold)), { language: lang });
  }
  const budget = chatBudgetFromText(text);
  if (budget || chatHas(text, ['gift', 'tohfa', 'sasta', 'cheap', 'affordable', 'تحفہ'])) {
    const max = budget || 1000;
    const matches = chatProducts()
      .filter(product => product.in_stock && chatSalePrice(product) <= max)
      .sort((a, b) => Number(b.featured) - Number(a.featured) || chatSalePrice(a) - chatSalePrice(b))
      .slice(0, 4);
    if (matches.length) return chatResponse(t.budget(chatPKR(max)), { language: lang, products: matches });
    return chatResponse(t.budgetNone(chatPKR(max)), { language: lang });
  }
  if (chatHas(text, ['best seller', 'bestseller', 'featured', 'popular', 'recommend', 'suggest', 'help me choose', 'choose', 'kya lun', 'konsa lun', 'منتخب کرنے میں مدد', 'choose karne mein madad'])) {
    const featured = chatProducts().filter(product => product.featured && product.in_stock).slice(0, 4);
    const products = featured.length ? featured : chatProducts().filter(product => product.in_stock).slice(0, 4);
    return chatResponse(t.help, { language: lang, products: products });
  }
  if (chatHas(text, ['sale', 'discounted', 'on sale', 'سیل'])) {
    const sale = chatProducts().filter(product => product.on_sale && chatSalePrice(product) < Number(product.price)).slice(0, 4);
    if (sale.length) return chatResponse(t.sale, { language: lang, products: sale });
  }
  const category = chatCategoryMatch(text);
  const productMatches = chatFindProducts(text, 4);
  const asksPrice = chatHas(text, ['price', 'prices', 'cost', 'kitna', 'kitne', 'rate', 'qeemat', 'qeematein', 'how much', 'قیمت', 'قیمتیں']);
  const asksStock = chatHas(text, ['stock', 'available', 'in stock', 'sold out', 'mil jayega', 'اسٹاک']);
  if (productMatches.length && (asksPrice || asksStock || productMatches.length === 1 || !category)) {
    const summary = chatProductSummary(productMatches[0], lang);
    return chatResponse(productMatches.length === 1 ? t.productOne(summary) : t.productMany(summary), {
      language: lang, products: productMatches
    });
  }
  if (category) {
    const products = chatProducts().filter(product => category.ids.includes(product.category_id)).slice(0, 4);
    const label = category.label[lang] || category.label.en;
    if (category.ids.includes('permanent')) {
      return chatResponse(t.permanent(products.length ? chatProductSummary(products[0], lang) : ''), {
        language: lang,
        products: products,
        actions: [{ type: 'flow', flow: 'permanent', label: t.permanentBtn }]
      });
    }
    if (products.length) {
      return chatResponse(t.category(label), {
        language: lang,
        products: products,
        actions: [{ type: 'navigate', label: t.viewAll(label), page: 'shop', data: category.ids[0] }]
      });
    }
  }
  if (asksPrice) {
    const products = chatProducts().slice().sort((a, b) => chatSalePrice(a) - chatSalePrice(b));
    if (products.length) {
      return chatResponse(t.priceRange(chatPKR(chatSalePrice(products[0])), chatPKR(chatSalePrice(products[products.length - 1]))), {
        language: lang, products: products.slice(0, 4)
      });
    }
  }
  if (chatHas(text, ['assalamualaikum', 'assalamu alaikum', 'salam', 'hello', 'hi', 'hey', 'good morning', 'good evening', 'السلام علیکم'])) {
    return chatResponse(t.welcome(), { language: lang });
  }
  if (chatHas(text, ['thank you', 'thanks', 'shukriya', 'jazakallah', 'شکریہ'])) {
    return chatResponse(t.thanks, { language: lang });
  }
  if (chatHas(text, ['return', 'refund', 'exchange', 'wapas', 'واپسی'])) {
    return chatResponse(t.returns, {
      language: lang,
      actions: [
        { type: 'navigate', label: t.returnsBtn, page: 'returns' },
        chatWhatsAppAction(t.whatsappBtn, 'Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', I need help with a return or exchange.\nCustomer language: ' + chatLangName(lang))
      ]
    });
  }
  const ownerMsg = 'Assalamualaikum ' + CHATBOT_CONFIG.businessName + ', customer question for the owner.\nCustomer language: ' +
    chatLangName(lang) + '\nCustomer original wording: "' + original.slice(0, 240) + '"\nPlease help this customer.';
  return chatResponse(t.fallback, {
    language: lang,
    actions: [chatWhatsAppAction(t.whatsappBtn, ownerMsg)]
  });
}

/* Voice input. Speech recognition is a browser feature:
   Android/desktop Chrome support it; iPhone Safari does not.
   Unsupported browsers get an honest explanation plus working
   alternatives — never a missing or silently dead mic button. */
function chatVoiceErrorMessage(code, lang) {
  const t = chatT(lang || _chatLanguage);
  if (code === 'not-allowed' || code === 'service-not-allowed') return t.voiceDenied;
  if (code === 'no-speech') return t.voiceNoSpeech;
  if (code === 'audio-capture') return t.voiceAudio;
  if (code === 'network') return t.voiceNetwork;
  if (code === 'language-not-supported') return t.voiceUnsupported;
  return t.voiceError;
}
function chatVoiceUnsupportedResponse(lang) {
  const language = lang || _chatLanguage;
  const t = chatT(language);
  const msg = 'Assalamualaikum ' + CHATBOT_CONFIG.businessName +
    ', I would like to send a voice note.\nCustomer language: ' + chatLangName(language);
  return chatResponse(t.voiceUnsupported, {
    language: language,
    actions: [chatWhatsAppAction(t.voiceWhatsAppBtn, msg)]
  });
}

/* Translation: local phrasebook first, then configured backend,
   then browser Translator API. Never fake arbitrary translation. */
function chatTranslateLocal(text, sourceLanguage, targetLanguage) {
  const source = sourceLanguage && sourceLanguage !== 'auto' ? sourceLanguage : chatDetectLanguage(text);
  const normalised = chatNormalise(text);
  const entry = CHATBOT_PHRASES.find(phrase =>
    chatNormalise(phrase[source] || '') === normalised ||
    Object.values(phrase).some(value => chatNormalise(value) === normalised)
  );
  if (entry && entry[targetLanguage]) return { ok: true, text: entry[targetLanguage], method: 'local phrasebook', sourceLanguage: source };
  const known = chatTranslateKnownValue(text);
  if (targetLanguage === 'en' && known !== text) return { ok: true, text: known, method: 'local known phrases', sourceLanguage: source };
  return { ok: false, text: '', method: 'none', sourceLanguage: source };
}
async function chatTranslateText(text, sourceLanguage, targetLanguage) {
  const local = chatTranslateLocal(text, sourceLanguage, targetLanguage);
  if (local.ok) return local;
  const endpoint = String(CHATBOT_CONFIG.translationEndpoint || '').trim();
  if (endpoint && typeof fetch === 'function') {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: String(text || ''), sourceLanguage: local.sourceLanguage, targetLanguage: targetLanguage })
      });
      if (response.ok) {
        const data = await response.json();
        const translated = data && (data.translatedText || data.translation || data.text);
        if (translated) return { ok: true, text: String(translated), method: 'translation endpoint', sourceLanguage: local.sourceLanguage };
      }
    } catch (_) { /* fall through */ }
  }
  try {
    if (typeof window !== 'undefined' && window.Translator && typeof window.Translator.create === 'function') {
      const source = local.sourceLanguage === 'roman' ? 'ur' : local.sourceLanguage;
      const target = targetLanguage === 'roman' ? 'ur' : targetLanguage;
      if (source !== target) {
        const translator = await window.Translator.create({ sourceLanguage: source, targetLanguage: target });
        const translated = await translator.translate(String(text || ''));
        if (translated) return { ok: true, text: String(translated), method: 'browser Translator API', sourceLanguage: local.sourceLanguage };
      }
    }
  } catch (_) { /* graceful fallback */ }
  return {
    ok: false,
    text: '',
    method: 'none',
    sourceLanguage: local.sourceLanguage,
    note: 'Free-text translation needs CHATBOT_CONFIG.translationEndpoint (backend, key server-side) or a browser with the Translator API. Common phrases work locally.'
  };
}
async function chatMaybeAI(rawText) {
  const endpoint = String(CHATBOT_CONFIG.aiEndpoint || '').trim();
  if (!endpoint || _chatFlow || typeof fetch !== 'function') return null;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), CHATBOT_CONFIG.aiTimeoutMs) : null;
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller ? controller.signal : undefined,
      body: JSON.stringify({
        message: String(rawText || ''),
        language: chatDetectLanguage(rawText),
        ownerLanguage: CHATBOT_CONFIG.ownerLanguage,
        businessName: CHATBOT_CONFIG.businessName,
        catalogue: chatProducts().map(product => ({
          id: product.id, name: product.name, category: chatCategoryName(product),
          price: chatSalePrice(product), regularPrice: Number(product.price),
          inStock: !!product.in_stock, featured: !!product.featured
        })),
        store: {
          deliveryFee: chatConfig().deliveryFee,
          freeDeliveryThreshold: chatConfig().freeThreshold,
          paymentMethods: ['Cash on Delivery', 'EasyPaisa', 'JazzCash'],
          deliveryTimelineText: chatDeliveryTimeline(chatDetectLanguage(rawText))
        }
      })
    });
    if (!response.ok) return null;
    const data = await response.json();
    const reply = data && (data.reply || data.text || data.message);
    return reply ? chatResponse(String(reply), { language: chatDetectLanguage(rawText) }) : null;
  } catch (_) {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/* ---------------- Browser UI ---------------- */

const CHAT_STORAGE_KEY = 'bnc_chat_v2';
let _chatMessages = [];
let _chatOpened = false;
let _chatBusy = false;
let _chatLastFocus = null;

function chatStore() {
  try {
    sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({
      messages: _chatMessages.slice(-40),
      flow: _chatFlow,
      opened: _chatOpened,
      language: _chatLanguage
    }));
  } catch (_) { /* private browsing etc. */ }
}
function chatRestore() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(CHAT_STORAGE_KEY) || 'null');
    if (!saved) return false;
    _chatMessages = Array.isArray(saved.messages) ? saved.messages : [];
    _chatFlow = saved.flow || null;
    _chatOpened = !!saved.opened;
    if (saved.language) chatSetLanguage(saved.language);
    return _chatMessages.length > 0;
  } catch (_) { return false; }
}
function chatProductCard(product) {
  const now = chatSalePrice(product);
  const sale = product.on_sale && now < Number(product.price);
  const inStock = product.in_stock && Number(product.stock_qty == null ? 1 : product.stock_qty) > 0;
  let art = '';
  try {
    if (typeof beadThumbHTML === 'function') art = beadThumbHTML(product);
    else if (typeof productArtHTML === 'function') art = productArtHTML(product);
  } catch (_) { art = ''; }
  return '<article class="bnc-chat-product">' +
    '<div class="bnc-chat-product-art" aria-hidden="true">' + art + '</div>' +
    '<div><h3>' + chatEsc(product.name) + '</h3>' +
    '<p><span class="bnc-chat-price">' + chatEsc(chatPKR(now)) + '</span>' +
    (sale ? '<span class="bnc-chat-was">' + chatEsc(chatPKR(product.price)) + '</span>' : '') +
    '<br>' + (inStock ? 'In stock' : 'Sold out') + ' · ' + chatEsc(chatCategoryName(product)) + '</p>' +
    '<div class="bnc-chat-product-actions">' +
      '<button type="button" class="secondary" data-chat-view="' + chatEsc(product.id) + '">View</button>' +
      '<button type="button" data-chat-add="' + chatEsc(product.id) + '"' + (inStock ? '' : ' disabled') + '>' +
        (inStock ? 'Add to Bag' : 'Sold Out') + '</button>' +
    '</div></div></article>';
}
function chatMessageHTML(message) {
  let inner = chatEsc(message.text);
  if (message.products && message.products.length) {
    const products = message.products
      .map(id => chatProducts().find(product => String(product.id) === String(id)))
      .filter(Boolean);
    if (products.length) inner += '<div class="bnc-chat-products">' + products.map(chatProductCard).join('') + '</div>';
  }
  if (message.actions && message.actions.length) {
    inner += '<div class="bnc-chat-actions">' + message.actions.map((action, index) => {
      if (action.type === 'link') {
        return '<a class="bnc-chat-action ' + chatEsc(action.style || '') + '" href="' + chatEsc(action.href) +
          '" target="_blank" rel="noopener">' + chatEsc(action.label) + '</a>';
      }
      return '<button type="button" class="bnc-chat-action secondary" data-chat-action="' + index + '">' +
        chatEsc(action.label) + '</button>';
    }).join('') + '</div>';
  }
  const dir = message.language === 'ur' ? ' dir="rtl" lang="ur"' : '';
  const avatar = message.role === 'user' ? '' :
    '<div class="bnc-chat-msg-avatar" aria-hidden="true">' + beadRobotSVG('bnc-bead-robot bnc-bead-robot-msg') + '</div>';
  return '<div class="bnc-chat-msg ' + (message.role === 'user' ? 'user' : 'assistant') + '">' + avatar +
    '<div class="bnc-chat-bubble"' + dir + '>' + inner + '</div></div>';
}
function chatRender() {
  const log = document.getElementById('bncChatLog');
  const chips = document.getElementById('bncChatChips');
  const select = document.getElementById('bncChatLanguage');
  if (select) select.value = _chatLanguage;
  if (!log || !chips) return;
  log.innerHTML = _chatMessages.map(chatMessageHTML).join('');
  const lastAssistant = [..._chatMessages].reverse().find(message => message.role !== 'user');
  const replyChips = (lastAssistant && lastAssistant.chips && lastAssistant.chips.length)
    ? lastAssistant.chips : chatT(_chatLanguage).quick;
  chips.innerHTML = replyChips.map(chip =>
    '<button type="button" class="bnc-chat-chip" data-chat-chip="' + chatEsc(chip) + '">' + chatEsc(chip) + '</button>'
  ).join('');
  log.scrollTop = log.scrollHeight;
}
function chatPush(role, responseOrText, language) {
  const response = typeof responseOrText === 'string' ? { text: responseOrText } : responseOrText;
  _chatMessages.push({
    role: role,
    text: response.text || '',
    language: response.language || language || _chatLanguage,
    products: (response.products || []).map(product => product.id),
    chips: response.chips || [],
    actions: response.actions || []
  });
  chatRender();
  chatStore();
}
async function chatSubmit(rawText) {
  const text = String(rawText || '').trim();
  if (!text || _chatBusy) return;
  _chatBusy = true;
  const send = document.getElementById('bncChatSend');
  if (send) send.disabled = true;
  chatPush('user', text, chatDetectLanguage(text));
  const log = document.getElementById('bncChatLog');
  const typing = document.createElement('div');
  typing.className = 'bnc-chat-msg assistant bnc-chat-typing';
  typing.innerHTML = '<div class="bnc-chat-msg-avatar" aria-hidden="true">' + beadRobotSVG('bnc-bead-robot bnc-bead-robot-msg') + '</div><div class="bnc-chat-bubble">Typing…</div>';
  if (log) { log.appendChild(typing); log.scrollTop = log.scrollHeight; }
  const aiResponse = await chatMaybeAI(text);
  typing.remove();
  chatPush('assistant', aiResponse || chatAnswer(text));
  _chatBusy = false;
  if (send) send.disabled = false;
  document.getElementById('bncChatInput')?.focus();
}
function chatOpen() {
  const panel = document.getElementById('bncChatPanel');
  const launcher = document.getElementById('bncChatLauncher');
  const nudge = document.getElementById('bncChatNudge');
  if (!panel || !launcher) return;
  _chatLastFocus = document.activeElement;
  _chatOpened = true;
  panel.hidden = false;
  launcher.hidden = true;
  if (nudge) nudge.hidden = true;
  const unread = launcher.querySelector('.bnc-chat-unread');
  if (unread) unread.hidden = true;
  if (!_chatMessages.length) chatPush('assistant', chatResponse(chatT(_chatLanguage).welcome(), { language: _chatLanguage }));
  else chatRender();
  chatStore();
  setTimeout(() => document.getElementById('bncChatInput')?.focus(), 30);
}
function chatClose() {
  const panel = document.getElementById('bncChatPanel');
  const launcher = document.getElementById('bncChatLauncher');
  if (!panel || !launcher) return;
  panel.hidden = true;
  launcher.hidden = false;
  chatStore();
  if (_chatLastFocus && _chatLastFocus.focus) _chatLastFocus.focus();
  else launcher.focus();
}
function chatOwnerHTML() {
  const options = CHATBOT_CONFIG.supportedLanguages.map(l =>
    '<option value="' + chatEsc(l.code) + '">' + chatEsc(l.label) + '</option>').join('');
  return '<section class="bnc-owner" id="bncOwner" hidden aria-label="Owner translator pilot demo">' +
    '<h3>Owner translator <span>Pilot demo</span></h3>' +
    '<p>WhatsApp replies cannot be intercepted or auto-translated by website code. Use this tool to understand a customer message and prepare a translated reply to copy into WhatsApp. Common phrases translate locally; free text needs a backend translation endpoint.</p>' +
    '<label>Customer message<textarea id="bncOwnerCustomer" rows="3" placeholder="Paste the customer message"></textarea></label>' +
    '<button type="button" class="bnc-chat-action secondary" id="bncOwnerToOwner">Translate for owner (' + chatEsc(chatLangName(CHATBOT_CONFIG.ownerLanguage)) + ')</button>' +
    '<div class="bnc-owner-output" id="bncOwnerCustomerOut" aria-live="polite"></div>' +
    '<label>Your reply<textarea id="bncOwnerReply" rows="3" placeholder="Type your reply in your language"></textarea></label>' +
    '<label>Customer language<select id="bncOwnerTarget">' + options + '</select></label>' +
    '<div class="bnc-owner-row">' +
      '<button type="button" class="bnc-chat-action" id="bncOwnerTranslateReply">Translate reply</button>' +
      '<button type="button" class="bnc-chat-action secondary" id="bncOwnerCopy" disabled>Copy</button>' +
      '<a class="bnc-chat-action whatsapp" id="bncOwnerWhatsApp" href="#" target="_blank" rel="noopener" aria-disabled="true">Open WhatsApp</a>' +
    '</div>' +
    '<div class="bnc-owner-output" id="bncOwnerReplyOut" aria-live="polite"></div>' +
  '</section>';
}
function chatPlaceholderText() {
  if (_chatLanguage === 'ur') return 'اپنا سوال لکھیں…';
  if (_chatLanguage === 'roman') return 'Apna sawal likhein…';
  return 'Ask a question…';
}

/* Customer floats (chat + WhatsApp) must never appear in admin.
   The SPA router changes the path without a reload, so re-check on
   navigation events and on DOM mutations (class toggle only when the
   state actually changes, so the observer cannot loop). */
function chatSyncAdminVisibility() {
  if (typeof document === 'undefined' || !document.body) return;
  const path = (typeof location !== 'undefined' && location.pathname) || '';
  const inAdmin = path === '/admin' || path.indexOf('/admin/') === 0 ||
    !!document.querySelector('.admin-layout, .admin-login-wrap');
  if (document.body.classList.contains('admin-view') === inAdmin) return;
  document.body.classList.toggle('admin-view', inAdmin);
  if (inAdmin) {
    const panel = document.getElementById('bncChatPanel');
    const nudge = document.getElementById('bncChatNudge');
    if (panel) panel.hidden = true;
    if (nudge) nudge.hidden = true;
  }
}

function initChatbot() {
  if (typeof document === 'undefined' || document.getElementById('bncChatLauncher')) return;
  const restored = chatRestore();
  const languageOptions = CHATBOT_CONFIG.supportedLanguages.map(l =>
    '<option value="' + chatEsc(l.code) + '">' + chatEsc(l.label) + '</option>').join('');
  const root = document.createElement('div');
  root.innerHTML =
    '<div class="bnc-chat-nudge" id="bncChatNudge" hidden>' +
      chatEsc(chatT(_chatLanguage).proactive) +
      '<button type="button" id="bncChatNudgeClose" aria-label="Dismiss chat suggestion">×</button>' +
    '</div>' +
    '<button type="button" class="bnc-chat-launcher" id="bncChatLauncher" aria-haspopup="dialog" aria-controls="bncChatPanel" aria-label="Open chat with ' + chatEsc(CHATBOT_CONFIG.businessName) + '">' +
      beadRobotSVG('bnc-bead-robot bnc-bead-robot-launcher') +
      '<span>' + chatEsc(CHATBOT_CONFIG.launcherLabel) + '</span>' +
      '<span class="bnc-chat-unread" aria-hidden="true"></span>' +
    '</button>' +
    '<section class="bnc-chat-panel" id="bncChatPanel" role="dialog" aria-modal="false" aria-labelledby="bncChatTitle" hidden>' +
      '<header class="bnc-chat-head">' +
        '<div class="bnc-chat-avatar" aria-hidden="true">' + beadRobotSVG('bnc-bead-robot bnc-bead-robot-head') + '</div>' +
        '<div><h2 id="bncChatTitle">' + chatEsc(CHATBOT_CONFIG.assistantName) + '</h2>' +
        '<p>' + chatEsc(CHATBOT_CONFIG.businessName) + ' · English / اردو / Roman Urdu</p></div>' +
        '<button type="button" class="bnc-chat-close" id="bncChatClose" aria-label="Close chat">×</button>' +
      '</header>' +
      '<div class="bnc-chat-langbar">' +
        '<label for="bncChatLanguage">Language</label>' +
        '<select id="bncChatLanguage" aria-label="Chat language">' + languageOptions + '</select>' +
        '<button type="button" id="bncOwnerToggle" aria-expanded="false" aria-controls="bncOwner">Owner translator</button>' +
      '</div>' +
      chatOwnerHTML() +
      '<div class="bnc-chat-log" id="bncChatLog" role="log" aria-live="polite" aria-label="Chat messages"></div>' +
      '<div class="bnc-chat-chips" id="bncChatChips" aria-label="Suggested questions"></div>' +
      '<form class="bnc-chat-form" id="bncChatForm">' +
        '<label class="sr-only" for="bncChatInput">Type your message</label>' +
        '<textarea id="bncChatInput" rows="1" maxlength="600" placeholder="Ask a question…" autocomplete="off"></textarea>' +
        '<button type="button" class="bnc-chat-mic" id="bncChatMic" aria-label="Speak your message" aria-pressed="false">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>' +
        '</button>' +
        '<button type="submit" class="bnc-chat-send" id="bncChatSend" aria-label="Send message">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>' +
        '</button>' +
      '</form>' +
      '<div class="bnc-chat-note">Prices and stock come from the store catalogue. WhatsApp handover is inside the chat.</div>' +
    '</section>';
  document.body.appendChild(root);

  const launcher = document.getElementById('bncChatLauncher');
  const panel = document.getElementById('bncChatPanel');
  const input = document.getElementById('bncChatInput');
  const nudge = document.getElementById('bncChatNudge');
  const languageSelect = document.getElementById('bncChatLanguage');
  languageSelect.value = _chatLanguage;
  input.placeholder = chatPlaceholderText();
  document.getElementById('bncOwnerTarget').value = _chatLanguage;

  launcher.addEventListener('click', chatOpen);
  document.getElementById('bncChatClose').addEventListener('click', chatClose);
  let nudgeTimer = null;
  const dismissNudge = () => {
    nudge.hidden = true;
    if (nudgeTimer) { clearTimeout(nudgeTimer); nudgeTimer = null; }
    const unread = launcher.querySelector('.bnc-chat-unread');
    if (unread) unread.hidden = true;
    try { sessionStorage.setItem('bnc_chat_nudge_dismissed', '1'); } catch (_) { /* ignore */ }
    chatStore();
  };
  document.getElementById('bncChatNudgeClose').addEventListener('click', dismissNudge);
  window.addEventListener('scroll', () => { if (!nudge.hidden) dismissNudge(); },
    { passive: true });
  nudge.addEventListener('click', event => {
    if (!event.target.closest('button')) chatOpen();
  });
  languageSelect.addEventListener('change', () => {
    chatSetLanguage(languageSelect.value);
    input.placeholder = chatPlaceholderText();
    document.getElementById('bncOwnerTarget').value = _chatLanguage;
    chatPush('assistant', chatResponse(chatT(_chatLanguage).languageChanged, { language: _chatLanguage }));
    chatStore();
  });

  const owner = document.getElementById('bncOwner');
  const ownerToggle = document.getElementById('bncOwnerToggle');
  ownerToggle.addEventListener('click', () => {
    owner.hidden = !owner.hidden;
    ownerToggle.setAttribute('aria-expanded', String(!owner.hidden));
    if (!owner.hidden) document.getElementById('bncOwnerCustomer')?.focus();
  });
  document.getElementById('bncOwnerToOwner').addEventListener('click', async () => {
    const value = document.getElementById('bncOwnerCustomer').value.trim();
    const out = document.getElementById('bncOwnerCustomerOut');
    if (!value) { out.textContent = 'Paste a customer message first.'; return; }
    out.textContent = 'Translating…';
    const result = await chatTranslateText(value, 'auto', CHATBOT_CONFIG.ownerLanguage);
    out.textContent = result.ok
      ? result.text + '\n(' + result.method + '; customer language: ' + chatLangName(result.sourceLanguage) + ')'
      : 'Could not translate this free text locally. ' + result.note + '\nOriginal: ' + value;
  });
  let ownerTranslated = '';
  document.getElementById('bncOwnerTranslateReply').addEventListener('click', async () => {
    const value = document.getElementById('bncOwnerReply').value.trim();
    const target = document.getElementById('bncOwnerTarget').value;
    const out = document.getElementById('bncOwnerReplyOut');
    const copy = document.getElementById('bncOwnerCopy');
    const wa = document.getElementById('bncOwnerWhatsApp');
    if (!value) { out.textContent = 'Type your reply first.'; return; }
    out.textContent = 'Translating…';
    const result = await chatTranslateText(value, CHATBOT_CONFIG.ownerLanguage, target);
    if (result.ok) {
      ownerTranslated = result.text;
      out.textContent = result.text + '\n(' + result.method + ')';
      copy.disabled = false;
      wa.href = chatWhatsAppLink(result.text);
      wa.removeAttribute('aria-disabled');
    } else {
      ownerTranslated = '';
      out.textContent = 'Could not translate this free text locally. ' + result.note;
      copy.disabled = true;
      wa.href = '#';
      wa.setAttribute('aria-disabled', 'true');
    }
  });
  document.getElementById('bncOwnerCopy').addEventListener('click', async () => {
    if (!ownerTranslated) return;
    try { await navigator.clipboard.writeText(ownerTranslated); } catch (_) { /* clipboard may be blocked */ }
  });

  document.getElementById('bncChatForm').addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value;
    input.value = '';
    input.style.height = '';
    chatSubmit(value);
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      document.getElementById('bncChatForm').requestSubmit();
    }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 110) + 'px';
  });

  const SpeechRecognition = (typeof window !== 'undefined')
    ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
  const mic = document.getElementById('bncChatMic');
  let recognition = null;
  let listening = false;
  let finalTranscript = '';
  let voiceErrorShown = false;
  let voiceRetriedLang = false;
  function setListeningUI(on) {
    listening = on;
    if (!mic) return;
    mic.classList.toggle('listening', on);
    mic.setAttribute('aria-pressed', String(on));
    mic.setAttribute('aria-label', on ? chatT(_chatLanguage).voiceListening : 'Speak your message');
    input.placeholder = on ? chatT(_chatLanguage).voiceListening
      : chatPlaceholderText();
  }
  function stopVoice(submitHeard) {
    if (recognition) {
      try { recognition.stop(); } catch (_) { /* already stopped */ }
    }
    if (!submitHeard) finalTranscript = '';
  }
  if (mic) {
    mic.hidden = false;
    mic.addEventListener('click', () => {
      if (listening) { stopVoice(true); return; }
      if (!SpeechRecognition) {
        chatPush('assistant', chatVoiceUnsupportedResponse(_chatLanguage));
        return;
      }
      const language = CHATBOT_CONFIG.supportedLanguages.find(l => l.code === _chatLanguage);
      finalTranscript = '';
      voiceErrorShown = false;
      voiceRetriedLang = false;
      const startRecognition = langTag => {
        recognition = new SpeechRecognition();
        recognition.lang = langTag;
        recognition.interimResults = true;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = event => {
          let interim = '';
          for (let i = event.resultIndex || 0; i < event.results.length; i++) {
            const result = event.results[i];
            const transcript = result && result[0] ? result[0].transcript : '';
            if (result && result.isFinal) finalTranscript += transcript;
            else interim += transcript;
          }
          input.value = (finalTranscript + interim).trim();
          input.style.height = 'auto';
          input.style.height = Math.min(input.scrollHeight, 110) + 'px';
        };
        recognition.onerror = event => {
          const code = event && event.error ? event.error : 'unknown';
          if (code === 'aborted') return;
          if (code === 'language-not-supported' && !voiceRetriedLang) {
            voiceRetriedLang = true;
            try { startRecognition(_chatLanguage === 'en' ? 'en-US' : 'ur-PK'); return; }
            catch (_) { /* fall through to message */ }
          }
          voiceErrorShown = true;
          setListeningUI(false);
          const t = chatT(_chatLanguage);
          const actions = (code === 'not-allowed' || code === 'service-not-allowed' ||
            code === 'audio-capture' || code === 'language-not-supported')
            ? [chatWhatsAppAction(t.voiceWhatsAppBtn,
                'Assalamualaikum ' + CHATBOT_CONFIG.businessName +
                ', I would like to send a voice note.\nCustomer language: ' + chatLangName(_chatLanguage))]
            : [];
          chatPush('assistant', chatResponse(chatVoiceErrorMessage(code, _chatLanguage),
            { language: _chatLanguage, actions: actions }));
        };
        recognition.onend = () => {
          const heard = finalTranscript.trim();
          finalTranscript = '';
          setListeningUI(false);
          recognition = null;
          if (heard && !voiceErrorShown) {
            input.value = '';
            input.style.height = '';
            chatSubmit(heard);
          } else if (!voiceErrorShown) {
            input.focus();
          }
        };
        setListeningUI(true);
        recognition.start();
      };
      try {
        startRecognition(language ? language.speech : 'en-PK');
      } catch (_) {
        setListeningUI(false);
        chatPush('assistant', chatResponse(chatVoiceErrorMessage('unknown', _chatLanguage),
          { language: _chatLanguage }));
      }
    });
  }

  panel.addEventListener('click', event => {
    const chip = event.target.closest('[data-chat-chip]');
    if (chip) { chatSubmit(chip.getAttribute('data-chat-chip')); return; }
    const view = event.target.closest('[data-chat-view]');
    if (view) {
      chatClose();
      if (typeof navigate === 'function') navigate('product', view.getAttribute('data-chat-view'));
      return;
    }
    const add = event.target.closest('[data-chat-add]');
    if (add) {
      const id = add.getAttribute('data-chat-add');
      if (typeof handleAddToCart === 'function') handleAddToCart(id);
      else if (typeof addToCart === 'function') addToCart(id);
      return;
    }
    const actionButton = event.target.closest('[data-chat-action]');
    if (actionButton) {
      const messageEl = actionButton.closest('.bnc-chat-msg');
      const messageIndex = [...document.querySelectorAll('.bnc-chat-msg')].indexOf(messageEl);
      const action = _chatMessages[messageIndex]?.actions?.[Number(actionButton.getAttribute('data-chat-action'))];
      if (!action) return;
      if (action.type === 'navigate' && typeof navigate === 'function') {
        chatClose();
        navigate(action.page, action.data || null);
      } else if (action.type === 'flow') {
        chatPush('assistant', chatStartFlow(action.flow, _chatLanguage));
      }
    }
  });

  document.addEventListener('keydown', event => {
    if (panel.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); chatClose(); }
    if (event.key === 'Tab') {
      const focusable = [...panel.querySelectorAll('button:not([disabled]), a[href], textarea, input, select')]
        .filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  chatSyncAdminVisibility();
  window.addEventListener('popstate', chatSyncAdminVisibility);
  document.addEventListener('click', () => setTimeout(chatSyncAdminVisibility, 0), true);
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(chatSyncAdminVisibility)
      .observe(document.body, { childList: true, subtree: true });
  }

  if (restored) chatRender();
  let nudgeDismissed = false;
  try { nudgeDismissed = sessionStorage.getItem('bnc_chat_nudge_dismissed') === '1'; } catch (_) { /* ignore */ }
  if (!restored && !_chatOpened && !nudgeDismissed) {
    setTimeout(() => {
      if (!panel.hidden) return;
      nudge.hidden = false;
      nudgeTimer = setTimeout(dismissNudge, CHATBOT_CONFIG.proactiveDismissMs || 7000);
    }, CHATBOT_CONFIG.proactiveDelayMs);
  } else {
    const unread = launcher.querySelector('.bnc-chat-unread');
    if (unread) unread.hidden = true;
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChatbot);
  else initChatbot();
}

const BNCChatbot = {
  config: CHATBOT_CONFIG,
  robotLogo: beadRobotSVG,
  answer: chatAnswer,
  startFlow: chatStartFlow,
  whatsAppLink: chatWhatsAppLink,
  products: chatProducts,
  detectLanguage: chatDetectLanguage,
  setLanguage: chatSetLanguage,
  getLanguage: function () { return _chatLanguage; },
  translateLocal: chatTranslateLocal,
  findProducts: chatFindProducts,
  exactProduct: chatExactProduct,
  voiceErrorMessage: chatVoiceErrorMessage,
  placeholderText: chatPlaceholderText,
  syncAdminVisibility: chatSyncAdminVisibility,
  voiceUnsupportedResponse: chatVoiceUnsupportedResponse,
  translateText: chatTranslateText,
  ownerSummary: chatOwnerSummary,
  reset: function () { _chatFlow = null; _chatMessages = []; _chatLastUserText = ''; _chatLanguage = CHATBOT_CONFIG.defaultLanguage || 'en'; },
  open: chatOpen,
  close: chatClose
};

if (typeof window !== 'undefined') window.BNCChatbot = BNCChatbot;
if (typeof module !== 'undefined' && module.exports) module.exports = BNCChatbot;
