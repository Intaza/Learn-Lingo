// server/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Lesson from "./models/Lesson.js";
import Quiz from "./models/Quiz.js";

dotenv.config();

async function run() {
  await mongoose.connect(process.env.MONGO_URI);

  // clear old lessons
  await Lesson.deleteMany({});

  // define lessons array (Lessons 1 to 20)
const lessons = [
  // ----------------- LESSON 1 -----------------
  {
    title: "Lesson 1: Greetings",
    level: "A1",
    items: [
      { mr: "नमस्कार", en: "Hello", hi: "नमस्ते" },
      { mr: "शुभ सकाळ", en: "Good Morning", hi: "सुप्रभात" },
      { mr: "शुभ संध्याकाळ", en: "Good Evening", hi: "शुभ संध्या" },
      { mr: "निरोप", en: "Goodbye", hi: "अलविदा" },
      { mr: "धन्यवाद", en: "Thank you", hi: "धन्यवाद" },
      { mr: "कृपया", en: "Please", hi: "कृपया" },
      { mr: "हो", en: "Yes", hi: "हाँ" },
      { mr: "नाही", en: "No", hi: "नहीं" },
      { mr: "कसा आहेस?", en: "How are you?", hi: "कैसे हो?" },
      { mr: "मी ठीक आहे", en: "I am fine", hi: "मैं ठीक हूँ" },
    ],
  },

  // ----------------- LESSON 2 -----------------
  {
    title: "Lesson 2: Numbers",
    level: "A1",
    items: [
      { mr: "एक", en: "One", hi: "एक" },
      { mr: "दोन", en: "Two", hi: "दो" },
      { mr: "तीन", en: "Three", hi: "तीन" },
      { mr: "चार", en: "Four", hi: "चार" },
      { mr: "पाच", en: "Five", hi: "पाँच" },
      { mr: "सहा", en: "Six", hi: "छह" },
      { mr: "सात", en: "Seven", hi: "सात" },
      { mr: "आठ", en: "Eight", hi: "आठ" },
      { mr: "नऊ", en: "Nine", hi: "नौ" },
      { mr: "दहा", en: "Ten", hi: "दस" },
    ],
  },

  // ----------------- LESSON 3 -----------------
  {
    title: "Lesson 3: Colors",
    level: "A1",
    items: [
      { mr: "लाल", en: "Red", hi: "लाल" },
      { mr: "निळा", en: "Blue", hi: "नीला" },
      { mr: "हिरवा", en: "Green", hi: "हरा" },
      { mr: "पिवळा", en: "Yellow", hi: "पीला" },
      { mr: "काळा", en: "Black", hi: "काला" },
      { mr: "पांढरा", en: "White", hi: "सफेद" },
      { mr: "जांभळा", en: "Purple", hi: "बैंगनी" },
      { mr: "नारिंगी", en: "Orange", hi: "नारंगी" },
      { mr: "तपकिरी", en: "Brown", hi: "भूरा" },
      { mr: "करडा", en: "Gray", hi: "स्लेटी" },
    ],
  },

  // ----------------- LESSON 4 -----------------
  {
    title: "Lesson 4: Family",
    level: "A1",
    items: [
      { mr: "आई", en: "Mother", hi: "माँ" },
      { mr: "वडील", en: "Father", hi: "पिता" },
      { mr: "भाऊ", en: "Brother", hi: "भाई" },
      { mr: "बहिण", en: "Sister", hi: "बहन" },
      { mr: "आजोबा", en: "Grandfather", hi: "दादा" },
      { mr: "आजी", en: "Grandmother", hi: "दादी" },
      { mr: "मुलगा", en: "Son", hi: "बेटा" },
      { mr: "मुलगी", en: "Daughter", hi: "बेटी" },
      { mr: "काका", en: "Uncle", hi: "चाचा" },
      { mr: "काकू", en: "Aunt", hi: "चाची" },
    ],
  },

  // ----------------- LESSON 5 -----------------
  {
    title: "Lesson 5: Basic Actions",
    level: "A1",
    items: [
      { mr: "खाणे", en: "Eat", hi: "खाना" },
      { mr: "पिणे", en: "Drink", hi: "पीना" },
      { mr: "झोपणे", en: "Sleep", hi: "सोना" },
      { mr: "बोलणे", en: "Speak", hi: "बोलना" },
      { mr: "पळणे", en: "Run", hi: "भागना" },
      { mr: "वाचणे", en: "Read", hi: "पढ़ना" },
      { mr: "लिहिणे", en: "Write", hi: "लिखना" },
      { mr: "ऐकणे", en: "Listen", hi: "सुनना" },
      { mr: "पाहणे", en: "See/Watch", hi: "देखना" },
      { mr: "काम करणे", en: "Work", hi: "काम करना" },
    ],
  },

  // ----------------- LESSON 6 -----------------
  {
    title: "Lesson 6: Food",
    level: "A1",
    items: [
      { mr: "भाकरी", en: "Flatbread", hi: "रोटी" },
      { mr: "भात", en: "Rice", hi: "चावल" },
      { mr: "डाळ", en: "Lentils", hi: "दाल" },
      { mr: "भाजी", en: "Vegetable", hi: "सब्ज़ी" },
      { mr: "फळे", en: "Fruits", hi: "फल" },
      { mr: "दूध", en: "Milk", hi: "दूध" },
      { mr: "पाणी", en: "Water", hi: "पानी" },
      { mr: "चहा", en: "Tea", hi: "चाय" },
      { mr: "कॉफी", en: "Coffee", hi: "कॉफ़ी" },
      { mr: "साखर", en: "Sugar", hi: "चीनी" },
    ],
  },

  // ----------------- LESSON 7 -----------------
  {
    title: "Lesson 7: Time & Days",
    level: "A1",
    items: [
      { mr: "आज", en: "Today", hi: "आज" },
      { mr: "उद्या", en: "Tomorrow", hi: "कल" },
      { mr: "काल", en: "Yesterday", hi: "बीता कल" },
      { mr: "आठवडा", en: "Week", hi: "हफ़्ता" },
      { mr: "सोमवार", en: "Monday", hi: "सोमवार" },
      { mr: "मंगळवार", en: "Tuesday", hi: "मंगलवार" },
      { mr: "बुधवार", en: "Wednesday", hi: "बुधवार" },
      { mr: "गुरुवार", en: "Thursday", hi: "गुरुवार" },
      { mr: "शुक्रवार", en: "Friday", hi: "शुक्रवार" },
      { mr: "शनिवार", en: "Saturday", hi: "शनिवार" },
    ],
  },

  // ----------------- LESSON 8 -----------------
  {
    title: "Lesson 8: Common Questions",
    level: "A1",
    items: [
      { mr: "तू कुठे जात आहेस?", en: "Where are you going?", hi: "तुम कहाँ जा रहे हो?" },
      { mr: "काय झाले?", en: "What happened?", hi: "क्या हुआ?" },
      { mr: "हे किती आहे?", en: "How much is this?", hi: "यह कितने का है?" },
      { mr: "तुझं नाव काय आहे?", en: "What is your name?", hi: "तुम्हारा नाम क्या है?" },
      { mr: "तुला मराठी येते का?", en: "Do you know Marathi?", hi: "क्या तुम्हें मराठी आती है?" },
      { mr: "किती वाजले?", en: "What time is it?", hi: "कितने बजे हैं?" },
      { mr: "कोठे?", en: "Where?", hi: "कहाँ?" },
      { mr: "का?", en: "Why?", hi: "क्यों?" },
      { mr: "कोण?", en: "Who?", hi: "कौन?" },
      { mr: "कधी?", en: "When?", hi: "कब?" },
    ],
  },

  // ----------------- LESSON 9 -----------------
  {
    title: "Lesson 9: Weather",
    level: "A1",
    items: [
      { mr: "पाऊस", en: "Rain", hi: "बारिश" },
      { mr: "सूर्य", en: "Sun", hi: "सूरज" },
      { mr: "ढग", en: "Cloud", hi: "बादल" },
      { mr: "थंडी", en: "Cold", hi: "ठंड" },
      { mr: "उष्ण", en: "Hot", hi: "गर्म" },
      { mr: "वादळ", en: "Storm", hi: "तूफ़ान" },
      { mr: "हवा", en: "Wind", hi: "हवा" },
      { mr: "आकाश", en: "Sky", hi: "आसमान" },
      { mr: "हिमवर्षाव", en: "Snow", hi: "बर्फबारी" },
      { mr: "ओलसर", en: "Wet", hi: "गीला" },
    ],
  },

  // ----------------- LESSON 10 -----------------
  {
    title: "Lesson 10: Places",
    level: "A1",
    items: [
      { mr: "शाळा", en: "School", hi: "स्कूल" },
      { mr: "रुग्णालय", en: "Hospital", hi: "अस्पताल" },
      { mr: "दुकान", en: "Shop", hi: "दुकान" },
      { mr: "मंदिर", en: "Temple", hi: "मंदिर" },
      { mr: "घर", en: "House", hi: "घर" },
      { mr: "ग्रंथालय", en: "Library", hi: "पुस्तकालय" },
      { mr: "उद्याना", en: "Park", hi: "बगीचा" },
      { mr: "हॉटेल", en: "Hotel", hi: "होटल" },
      { mr: "रेल्वे स्टेशन", en: "Railway Station", hi: "रेलवे स्टेशन" },
      { mr: "बाजार", en: "Market", hi: "बाज़ार" },
    ],
  },

  // ----------------- LESSON 11 -----------------
  {
    title: "Lesson 11: Directions",
    level: "A2",
    items: [
      { mr: "डावीकडे", en: "Left", hi: "बाएँ" },
      { mr: "उजवीकडे", en: "Right", hi: "दाएँ" },
      { mr: "सरळ", en: "Straight", hi: "सीधा" },
      { mr: "मागे", en: "Back", hi: "पीछे" },
      { mr: "पुढे", en: "Forward", hi: "आगे" },
      { mr: "उत्तर", en: "North", hi: "उत्तर" },
      { mr: "दक्षिण", en: "South", hi: "दक्षिण" },
      { mr: "पूर्व", en: "East", hi: "पूर्व" },
      { mr: "पश्चिम", en: "West", hi: "पश्चिम" },
      { mr: "इथे", en: "Here", hi: "यहाँ" },
    ],
  },

  // ----------------- LESSON 12 -----------------
  {
    title: "Lesson 12: Travel",
    level: "A2",
    items: [
      { mr: "बस", en: "Bus", hi: "बस" },
      { mr: "ट्रेन", en: "Train", hi: "रेलगाड़ी" },
      { mr: "टॅक्सी", en: "Taxi", hi: "टैक्सी" },
      { mr: "विमान", en: "Airplane", hi: "विमान" },
      { mr: "तिकीट", en: "Ticket", hi: "टिकट" },
      { mr: "प्रवास", en: "Journey", hi: "यात्रा" },
      { mr: "स्थानक", en: "Station", hi: "स्टेशन" },
      { mr: "मार्ग", en: "Route", hi: "मार्ग" },
      { mr: "बॅग", en: "Bag", hi: "बैग" },
      { mr: "नकाशा", en: "Map", hi: "नक्शा" },
    ],
  },

  // ----------------- LESSON 13 -----------------
  {
    title: "Lesson 13: Shopping",
    level: "A2",
    items: [
      { mr: "किंमत", en: "Price", hi: "कीमत" },
      { mr: "स्वस्त", en: "Cheap", hi: "सस्ता" },
      { mr: "महाग", en: "Expensive", hi: "महंगा" },
      { mr: "कपडे", en: "Clothes", hi: "कपड़े" },
      { mr: "बूट", en: "Shoes", hi: "जूते" },
      { mr: "पिशवी", en: "Bag", hi: "थैला" },
      { mr: "दागिने", en: "Jewelry", hi: "गहने" },
      { mr: "सवलत", en: "Discount", hi: "छूट" },
      { mr: "नगद", en: "Cash", hi: "नकद" },
      { mr: "क्रेडिट कार्ड", en: "Credit Card", hi: "क्रेडिट कार्ड" },
    ],
  },

  // ----------------- LESSON 14 -----------------
  {
    title: "Lesson 14: Daily Routine",
    level: "A2",
    items: [
      { mr: "उठणे", en: "Wake up", hi: "जागना" },
      { mr: "अंघोळ करणे", en: "Take a bath", hi: "नहाना" },
      { mr: "नाश्ता करणे", en: "Have breakfast", hi: "नाश्ता करना" },
      { mr: "शाळेत जाणे", en: "Go to school", hi: "स्कूल जाना" },
      { mr: "कामावर जाणे", en: "Go to work", hi: "काम पर जाना" },
      { mr: "जेवण करणे", en: "Have lunch/dinner", hi: "खाना खाना" },
      { mr: "खेळणे", en: "Play", hi: "खेलना" },
      { mr: "अभ्यास करणे", en: "Study", hi: "पढ़ाई करना" },
      { mr: "टीव्ही पाहणे", en: "Watch TV", hi: "टीवी देखना" },
      { mr: "झोपणे", en: "Sleep", hi: "सोना" },
    ],
  },

  // ----------------- LESSON 15 -----------------
  {
    title: "Lesson 15: Emotions",
    level: "A2",
    items: [
      { mr: "आनंदी", en: "Happy", hi: "खुश" },
      { mr: "दु:खी", en: "Sad", hi: "दुखी" },
      { mr: "रागावलेला", en: "Angry", hi: "गुस्से में" },
      { mr: "भुकेला", en: "Hungry", hi: "भूखा" },
      { mr: "थकलेला", en: "Tired", hi: "थका हुआ" },
      { mr: "आजारी", en: "Sick", hi: "बीमार" },
      { mr: "गोंधळलेला", en: "Confused", hi: "उलझन में" },
      { mr: "भीती", en: "Fear", hi: "डर" },
      { mr: "प्रेम", en: "Love", hi: "प्यार" },
      { mr: "तणावग्रस्त", en: "Stressed", hi: "तनावग्रस्त" },
    ],
  },
    // ----------------- LESSON 16 -----------------
  {
    title: "Lesson 16: Occupations",
    level: "A2",
    items: [
      { mr: "शिक्षक", en: "Teacher", hi: "अध्यापक" },
      { mr: "विद्यार्थी", en: "Student", hi: "विद्यार्थी" },
      { mr: "डॉक्टर", en: "Doctor", hi: "डॉक्टर" },
      { mr: "नर्स", en: "Nurse", hi: "नर्स" },
      { mr: "शेतकरी", en: "Farmer", hi: "किसान" },
      { mr: "पोलीस", en: "Police Officer", hi: "पुलिस" },
      { mr: "वकील", en: "Lawyer", hi: "वकील" },
      { mr: "अभियंता", en: "Engineer", hi: "इंजीनियर" },
      { mr: "गायक", en: "Singer", hi: "गायक" },
      { mr: "लेखक", en: "Writer", hi: "लेखक" },
    ],
  },

  // ----------------- LESSON 17 -----------------
  {
    title: "Lesson 17: Body Parts",
    level: "A2",
    items: [
      { mr: "डोके", en: "Head", hi: "सिर" },
      { mr: "केस", en: "Hair", hi: "बाल" },
      { mr: "डोळा", en: "Eye", hi: "आँख" },
      { mr: "नाक", en: "Nose", hi: "नाक" },
      { mr: "कान", en: "Ear", hi: "कान" },
      { mr: "तोंड", en: "Mouth", hi: "मुँह" },
      { mr: "हात", en: "Hand", hi: "हाथ" },
      { mr: "बोट", en: "Finger", hi: "उंगली" },
      { mr: "पाय", en: "Leg", hi: "पाँव" },
      { mr: "हृदय", en: "Heart", hi: "दिल" },
    ],
  },

  // ----------------- LESSON 18 -----------------
  {
    title: "Lesson 18: Nature",
    level: "A2",
    items: [
      { mr: "झाड", en: "Tree", hi: "पेड़" },
      { mr: "फुल", en: "Flower", hi: "फूल" },
      { mr: "गवत", en: "Grass", hi: "घास" },
      { mr: "नदी", en: "River", hi: "नदी" },
      { mr: "डोंगर", en: "Mountain", hi: "पहाड़" },
      { mr: "जंगल", en: "Forest", hi: "जंगल" },
      { mr: "सागर", en: "Sea", hi: "समुद्र" },
      { mr: "दगड", en: "Stone", hi: "पत्थर" },
      { mr: "पाने", en: "Leaves", hi: "पत्ते" },
      { mr: "फळ", en: "Fruit", hi: "फल" },
    ],
  },

  // ----------------- LESSON 19 -----------------
  {
    title: "Lesson 19: Technology",
    level: "A2",
    items: [
      { mr: "संगणक", en: "Computer", hi: "कंप्यूटर" },
      { mr: "मोबाइल", en: "Mobile Phone", hi: "मोबाइल" },
      { mr: "इंटरनेट", en: "Internet", hi: "इंटरनेट" },
      { mr: "कीबोर्ड", en: "Keyboard", hi: "कीबोर्ड" },
      { mr: "माऊस", en: "Mouse", hi: "माउस" },
      { mr: "टीव्ही", en: "Television", hi: "टीवी" },
      { mr: "रेडिओ", en: "Radio", hi: "रेडियो" },
      { mr: "कॅमेरा", en: "Camera", hi: "कैमरा" },
      { mr: "घड्याळ", en: "Clock/Watch", hi: "घड़ी" },
      { mr: "चार्जर", en: "Charger", hi: "चार्जर" },
    ],
  },

  // ----------------- LESSON 20 -----------------
  {
    title: "Lesson 20: Festivals & Culture",
    level: "A2",
    items: [
      { mr: "दिवाळी", en: "Diwali", hi: "दीवाली" },
      { mr: "होळी", en: "Holi", hi: "होली" },
      { mr: "गणेशोत्सव", en: "Ganesh Festival", hi: "गणेशोत्सव" },
      { mr: "रक्षाबंधन", en: "Raksha Bandhan", hi: "रक्षाबंधन" },
      { mr: "पोंगल", en: "Pongal", hi: "पोंगल" },
      { mr: "नवरात्री", en: "Navratri", hi: "नवरात्रि" },
      { mr: "ईद", en: "Eid", hi: "ईद" },
      { mr: "ख्रिसमस", en: "Christmas", hi: "क्रिसमस" },
      { mr: "सण", en: "Festival", hi: "त्योहार" },
      { mr: "संस्कृती", en: "Culture", hi: "संस्कृति" },
    ],
  },
];

  // insert into DB
  await Lesson.insertMany(lessons);

  console.log(`✅ Seeded ${lessons.length} lessons`);
 
 // --- Quiz Seeding ---
  await Quiz.deleteMany({});

  const quizzes = [
    {
      title: "Numbers Quiz",
      questions: [
        { question: "What is 'Three' in Marathi?", options: ["एक", "तीन", "चार", "दोन"], answer: "तीन" },
        { question: "What is 'Four' in Marathi?", options: ["पाच", "चार", "दहा", "नऊ"], answer: "चार" },
      ],
    },
    {
      title: "Greetings Quiz",
      questions: [
        { question: "How do you say 'Hello' in Marathi?", options: ["नमस्कार", "धन्यवाद", "हो", "नाही"], answer: "नमस्कार" },
        { question: "How do you say 'Good night' in Marathi?", options: ["शुभ सकाळ", "शुभ रात्री", "निरोप", "मी ठीक आहे"], answer: "शुभ रात्री" },
      ],
    },
    {
      title: "Food Quiz",
      questions: [
        { question: "What is 'Rice' in Marathi?", options: ["भात", "पाणी", "दूध", "पोळी"], answer: "भात" },
        { question: "What is 'Milk' in Marathi?", options: ["दूध", "पाणी", "भाकरी", "फळ"], answer: "दूध" },
      ],
    },
    {
      title: "Colors Quiz",
      questions: [
        { question: "What is 'Red' in Marathi?", options: ["लाल", "निळा", "हिरवा", "पिवळा"], answer: "लाल" },
        { question: "What is 'Green' in Marathi?", options: ["लाल", "हिरवा", "काळा", "पांढरा"], answer: "हिरवा" },
      ],
    },
    {
      title: "Family Quiz",
      questions: [
        { question: "What is 'Mother' in Marathi?", options: ["आई", "वडील", "भाऊ", "बहीण"], answer: "आई" },
        { question: "What is 'Father' in Marathi?", options: ["वडील", "आई", "मित्र", "आजोबा"], answer: "वडील" },
      ],
    },
    {
      title: "Daily Objects Quiz",
      questions: [
        { question: "What is 'Book' in Marathi?", options: ["पुस्तक", "खिडकी", "दार", "कपाट"], answer: "पुस्तक" },
        { question: "What is 'Chair' in Marathi?", options: ["खुर्ची", "टेबल", "खिडकी", "दार"], answer: "खुर्ची" },
      ],
    },
    {
      title: "Transport Quiz",
      questions: [
        { question: "What is 'Car' in Marathi?", options: ["गाडी", "बस", "रेल्वे", "सायकल"], answer: "गाडी" },
        { question: "What is 'Train' in Marathi?", options: ["रेल्वे", "बस", "गाडी", "जहाज"], answer: "रेल्वे" },
      ],
    },
    {
      title: "Animals Quiz",
      questions: [
        { question: "What is 'Dog' in Marathi?", options: ["कुत्रा", "मांजर", "गाय", "घोडा"], answer: "कुत्रा" },
        { question: "What is 'Cat' in Marathi?", options: ["मांजर", "कुत्रा", "गाय", "हत्ती"], answer: "मांजर" },
      ],
    },
    {
      title: "Body Parts Quiz",
      questions: [
        { question: "What is 'Hand' in Marathi?", options: ["हात", "डोळा", "पाय", "नाक"], answer: "हात" },
        { question: "What is 'Eye' in Marathi?", options: ["डोळा", "कान", "हात", "डोकं"], answer: "डोळा" },
      ],
    },
    {
      title: "School Quiz",
      questions: [
        { question: "What is 'School' in Marathi?", options: ["शाळा", "घर", "दुकान", "मंदिर"], answer: "शाळा" },
        { question: "What is 'Teacher' in Marathi?", options: ["शिक्षक", "विद्यार्थी", "पोलीस", "डॉक्टर"], answer: "शिक्षक" },
      ],
    },
    {
      title: "Time Quiz",
      questions: [
        { question: "What is 'Morning' in Marathi?", options: ["सकाळ", "दुपार", "रात्र", "संध्याकाळ"], answer: "सकाळ" },
        { question: "What is 'Night' in Marathi?", options: ["रात्र", "सकाळ", "दुपार", "संध्याकाळ"], answer: "रात्र" },
      ],
    },
    {
      title: "Professions Quiz",
      questions: [
        { question: "What is 'Doctor' in Marathi?", options: ["डॉक्टर", "शिक्षक", "पोलीस", "शेतकरी"], answer: "डॉक्टर" },
        { question: "What is 'Farmer' in Marathi?", options: ["शेतकरी", "शिक्षक", "डॉक्टर", "विद्यार्थी"], answer: "शेतकरी" },
      ],
    },
    {
      title: "Festivals Quiz",
      questions: [
        { question: "What is 'Diwali' in Marathi?", options: ["दिवाळी", "होळी", "गणेशोत्सव", "ईद"], answer: "दिवाळी" },
        { question: "What is 'Holi' in Marathi?", options: ["होळी", "दिवाळी", "ईद", "नवरात्री"], answer: "होळी" },
      ],
    },
    {
      title: "Nature Quiz",
      questions: [
        { question: "What is 'Tree' in Marathi?", options: ["झाड", "फूल", "फळ", "डोंगर"], answer: "झाड" },
        { question: "What is 'Flower' in Marathi?", options: ["फूल", "झाड", "डोंगर", "सागर"], answer: "फूल" },
      ],
    },
    {
      title: "General Quiz",
      questions: [
        { question: "How do you say 'Yes' in Marathi?", options: ["हो", "नाही", "कृपया", "धन्यवाद"], answer: "हो" },
        { question: "How do you say 'No' in Marathi?", options: ["नाही", "हो", "धन्यवाद", "नमस्कार"], answer: "नाही" },
      ],
    },
  ];

  await Quiz.insertMany(quizzes);
  console.log(`✅ Seeded ${quizzes.length} quizzes`);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

