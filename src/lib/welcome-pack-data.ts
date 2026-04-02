export interface WelcomePackInputs {
  studentName: string;
  schoolName: string;
  formClass: string;
  language: string;
}

export interface BilingualPhrase {
  english: string;
  translation: string;
}

export interface WelcomePackContent {
  language: string;
  greetings: BilingualPhrase[];
  essentialPhrases: BilingualPhrase[];
  schoolPhrases: BilingualPhrase[];
  classroomLanguage: BilingualPhrase[];
  feelings: BilingualPhrase[];
  daysOfWeek: BilingualPhrase[];
  numbers: BilingualPhrase[];
  colours: BilingualPhrase[];
  diningHall: BilingualPhrase[];
  subjects: BilingualPhrase[];
  welcomeMessage: string;
}

const TRANSLATIONS: Record<string, WelcomePackContent> = {
  Polish: {
    language: "Polish",
    welcomeMessage: "Witamy w naszej szkole!",
    greetings: [
      { english: "Hello", translation: "Cześć" },
      { english: "Goodbye", translation: "Do widzenia" },
      { english: "Please", translation: "Proszę" },
      { english: "Thank you", translation: "Dziękuję" },
      { english: "Yes", translation: "Tak" },
      { english: "No", translation: "Nie" },
      { english: "How are you?", translation: "Jak się masz?" },
      { english: "I'm fine, thank you", translation: "Dobrze, dziękuję" },
      { english: "My name is...", translation: "Mam na imię..." },
      { english: "Nice to meet you", translation: "Miło mi cię poznać" },
    ],
    essentialPhrases: [
      { english: "I don't understand", translation: "Nie rozumiem" },
      { english: "Can you repeat that?", translation: "Czy możesz powtórzyć?" },
      { english: "Can you help me?", translation: "Czy możesz mi pomóc?" },
      { english: "Where is the toilet?", translation: "Gdzie jest toaleta?" },
      { english: "I need help", translation: "Potrzebuję pomocy" },
      { english: "Can I have water?", translation: "Czy mogę prosić wodę?" },
      { english: "I'm sorry", translation: "Przepraszam" },
      { english: "Excuse me", translation: "Przepraszam" },
    ],
    schoolPhrases: [
      { english: "Sorry, I'm late", translation: "Przepraszam za spóźnienie" },
      { english: "I don't feel well", translation: "Nie czuję się dobrze" },
      { english: "Can I go to the toilet?", translation: "Czy mogę iść do toalety?" },
      { english: "I don't have my book", translation: "Nie mam mojej książki" },
      { english: "Can I borrow a pen?", translation: "Czy mogę pożyczyć długopis?" },
      { english: "What time is it?", translation: "Która jest godzina?" },
    ],
    classroomLanguage: [
      { english: "Sit down", translation: "Usiądź" },
      { english: "Stand up", translation: "Wstań" },
      { english: "Listen", translation: "Słuchaj" },
      { english: "Be quiet", translation: "Bądź cicho" },
      { english: "Open your books", translation: "Otwórzcie książki" },
      { english: "Close your books", translation: "Zamknijcie książki" },
      { english: "Put your hand up", translation: "Podnieś rękę" },
      { english: "Look at the board", translation: "Popatrz na tablicę" },
      { english: "Write the date", translation: "Napisz datę" },
      { english: "Come here", translation: "Chodź tutaj" },
    ],
    feelings: [
      { english: "Happy", translation: "Szczęśliwy" },
      { english: "Sad", translation: "Smutny" },
      { english: "Angry", translation: "Zły" },
      { english: "Scared", translation: "Przestraszony" },
      { english: "Tired", translation: "Zmęczony" },
      { english: "Hungry", translation: "Głodny" },
      { english: "Worried", translation: "Zmartwiony" },
      { english: "Excited", translation: "Podekscytowany" },
    ],
    daysOfWeek: [
      { english: "Monday", translation: "Poniedziałek" },
      { english: "Tuesday", translation: "Wtorek" },
      { english: "Wednesday", translation: "Środa" },
      { english: "Thursday", translation: "Czwartek" },
      { english: "Friday", translation: "Piątek" },
      { english: "Saturday", translation: "Sobota" },
      { english: "Sunday", translation: "Niedziela" },
    ],
    numbers: [
      { english: "One", translation: "Jeden" },
      { english: "Two", translation: "Dwa" },
      { english: "Three", translation: "Trzy" },
      { english: "Four", translation: "Cztery" },
      { english: "Five", translation: "Pięć" },
      { english: "Six", translation: "Sześć" },
      { english: "Seven", translation: "Siedem" },
      { english: "Eight", translation: "Osiem" },
      { english: "Nine", translation: "Dziewięć" },
      { english: "Ten", translation: "Dziesięć" },
    ],
    colours: [
      { english: "Red", translation: "Czerwony" },
      { english: "Blue", translation: "Niebieski" },
      { english: "Green", translation: "Zielony" },
      { english: "Yellow", translation: "Żółty" },
      { english: "Black", translation: "Czarny" },
      { english: "White", translation: "Biały" },
      { english: "Orange", translation: "Pomarańczowy" },
      { english: "Brown", translation: "Brązowy" },
    ],
    diningHall: [
      { english: "Water", translation: "Woda" },
      { english: "Sandwich", translation: "Kanapka" },
      { english: "Fruit", translation: "Owoc" },
      { english: "Rice", translation: "Ryż" },
      { english: "Chicken", translation: "Kurczak" },
      { english: "Pasta", translation: "Makaron" },
      { english: "Can I have...?", translation: "Czy mogę prosić...?" },
      { english: "How much is it?", translation: "Ile to kosztuje?" },
    ],
    subjects: [
      { english: "English", translation: "Angielski" },
      { english: "Maths", translation: "Matematyka" },
      { english: "Science", translation: "Nauki przyrodnicze" },
      { english: "History", translation: "Historia" },
      { english: "Geography", translation: "Geografia" },
      { english: "Art", translation: "Sztuka" },
      { english: "Music", translation: "Muzyka" },
      { english: "PE", translation: "WF" },
    ],
  },
  Romanian: {
    language: "Romanian",
    welcomeMessage: "Bine ați venit la școala noastră!",
    greetings: [
      { english: "Hello", translation: "Bună" },
      { english: "Goodbye", translation: "La revedere" },
      { english: "Please", translation: "Vă rog" },
      { english: "Thank you", translation: "Mulțumesc" },
      { english: "Yes", translation: "Da" },
      { english: "No", translation: "Nu" },
      { english: "How are you?", translation: "Ce faci?" },
      { english: "I'm fine, thank you", translation: "Bine, mulțumesc" },
      { english: "My name is...", translation: "Mă numesc..." },
      { english: "Nice to meet you", translation: "Încântat de cunoștință" },
    ],
    essentialPhrases: [
      { english: "I don't understand", translation: "Nu înțeleg" },
      { english: "Can you repeat that?", translation: "Puteți repeta?" },
      { english: "Can you help me?", translation: "Mă puteți ajuta?" },
      { english: "Where is the toilet?", translation: "Unde este toaleta?" },
      { english: "I need help", translation: "Am nevoie de ajutor" },
      { english: "Can I have water?", translation: "Pot avea apă?" },
      { english: "I'm sorry", translation: "Îmi pare rău" },
      { english: "Excuse me", translation: "Scuzați-mă" },
    ],
    schoolPhrases: [
      { english: "Sorry, I'm late", translation: "Scuzați, am întârziat" },
      { english: "I don't feel well", translation: "Nu mă simt bine" },
      { english: "Can I go to the toilet?", translation: "Pot merge la toaletă?" },
      { english: "I don't have my book", translation: "Nu am cartea mea" },
      { english: "Can I borrow a pen?", translation: "Pot împrumuta un pix?" },
      { english: "What time is it?", translation: "Cât e ceasul?" },
    ],
    classroomLanguage: [
      { english: "Sit down", translation: "Stai jos" },
      { english: "Stand up", translation: "Ridică-te" },
      { english: "Listen", translation: "Ascultă" },
      { english: "Be quiet", translation: "Fii liniștit" },
      { english: "Open your books", translation: "Deschideți cărțile" },
      { english: "Close your books", translation: "Închideți cărțile" },
      { english: "Put your hand up", translation: "Ridică mâna" },
      { english: "Look at the board", translation: "Uită-te la tablă" },
      { english: "Write the date", translation: "Scrie data" },
      { english: "Come here", translation: "Vino aici" },
    ],
    feelings: [
      { english: "Happy", translation: "Fericit" },
      { english: "Sad", translation: "Trist" },
      { english: "Angry", translation: "Supărat" },
      { english: "Scared", translation: "Speriat" },
      { english: "Tired", translation: "Obosit" },
      { english: "Hungry", translation: "Flămând" },
      { english: "Worried", translation: "Îngrijorat" },
      { english: "Excited", translation: "Entuziasmat" },
    ],
    daysOfWeek: [
      { english: "Monday", translation: "Luni" },
      { english: "Tuesday", translation: "Marți" },
      { english: "Wednesday", translation: "Miercuri" },
      { english: "Thursday", translation: "Joi" },
      { english: "Friday", translation: "Vineri" },
      { english: "Saturday", translation: "Sâmbătă" },
      { english: "Sunday", translation: "Duminică" },
    ],
    numbers: [
      { english: "One", translation: "Unu" }, { english: "Two", translation: "Doi" }, { english: "Three", translation: "Trei" },
      { english: "Four", translation: "Patru" }, { english: "Five", translation: "Cinci" }, { english: "Six", translation: "Șase" },
      { english: "Seven", translation: "Șapte" }, { english: "Eight", translation: "Opt" }, { english: "Nine", translation: "Nouă" },
      { english: "Ten", translation: "Zece" },
    ],
    colours: [
      { english: "Red", translation: "Roșu" }, { english: "Blue", translation: "Albastru" }, { english: "Green", translation: "Verde" },
      { english: "Yellow", translation: "Galben" }, { english: "Black", translation: "Negru" }, { english: "White", translation: "Alb" },
      { english: "Orange", translation: "Portocaliu" }, { english: "Brown", translation: "Maro" },
    ],
    diningHall: [
      { english: "Water", translation: "Apă" }, { english: "Sandwich", translation: "Sandviș" },
      { english: "Fruit", translation: "Fruct" }, { english: "Rice", translation: "Orez" },
      { english: "Chicken", translation: "Pui" }, { english: "Pasta", translation: "Paste" },
      { english: "Can I have...?", translation: "Pot avea...?" }, { english: "How much is it?", translation: "Cât costă?" },
    ],
    subjects: [
      { english: "English", translation: "Engleză" }, { english: "Maths", translation: "Matematică" },
      { english: "Science", translation: "Științe" }, { english: "History", translation: "Istorie" },
      { english: "Geography", translation: "Geografie" }, { english: "Art", translation: "Artă" },
      { english: "Music", translation: "Muzică" }, { english: "PE", translation: "Educație fizică" },
    ],
  },
  Arabic: {
    language: "Arabic",
    welcomeMessage: "!مرحباً بك في مدرستنا",
    greetings: [
      { english: "Hello", translation: "مرحبا" }, { english: "Goodbye", translation: "مع السلامة" },
      { english: "Please", translation: "من فضلك" }, { english: "Thank you", translation: "شكراً" },
      { english: "Yes", translation: "نعم" }, { english: "No", translation: "لا" },
      { english: "How are you?", translation: "كيف حالك؟" }, { english: "I'm fine, thank you", translation: "بخير، شكراً" },
      { english: "My name is...", translation: "...اسمي" }, { english: "Nice to meet you", translation: "تشرفت بمعرفتك" },
    ],
    essentialPhrases: [
      { english: "I don't understand", translation: "لا أفهم" }, { english: "Can you repeat that?", translation: "هل يمكنك تكرار ذلك؟" },
      { english: "Can you help me?", translation: "هل يمكنك مساعدتي؟" }, { english: "Where is the toilet?", translation: "أين الحمام؟" },
      { english: "I need help", translation: "أحتاج مساعدة" }, { english: "Can I have water?", translation: "هل يمكنني الحصول على ماء؟" },
      { english: "I'm sorry", translation: "أنا آسف" }, { english: "Excuse me", translation: "عذراً" },
    ],
    schoolPhrases: [
      { english: "Sorry, I'm late", translation: "آسف، تأخرت" }, { english: "I don't feel well", translation: "لا أشعر بأنني بخير" },
      { english: "Can I go to the toilet?", translation: "هل يمكنني الذهاب إلى الحمام؟" }, { english: "I don't have my book", translation: "ليس لدي كتابي" },
      { english: "Can I borrow a pen?", translation: "هل يمكنني استعارة قلم؟" }, { english: "What time is it?", translation: "كم الساعة؟" },
    ],
    classroomLanguage: [
      { english: "Sit down", translation: "اجلس" }, { english: "Stand up", translation: "قف" },
      { english: "Listen", translation: "استمع" }, { english: "Be quiet", translation: "كن هادئاً" },
      { english: "Open your books", translation: "افتحوا كتبكم" }, { english: "Close your books", translation: "أغلقوا كتبكم" },
      { english: "Put your hand up", translation: "ارفع يدك" }, { english: "Look at the board", translation: "انظر إلى السبورة" },
      { english: "Write the date", translation: "اكتب التاريخ" }, { english: "Come here", translation: "تعال هنا" },
    ],
    feelings: [
      { english: "Happy", translation: "سعيد" }, { english: "Sad", translation: "حزين" },
      { english: "Angry", translation: "غاضب" }, { english: "Scared", translation: "خائف" },
      { english: "Tired", translation: "متعب" }, { english: "Hungry", translation: "جائع" },
      { english: "Worried", translation: "قلق" }, { english: "Excited", translation: "متحمس" },
    ],
    daysOfWeek: [
      { english: "Monday", translation: "الاثنين" }, { english: "Tuesday", translation: "الثلاثاء" },
      { english: "Wednesday", translation: "الأربعاء" }, { english: "Thursday", translation: "الخميس" },
      { english: "Friday", translation: "الجمعة" }, { english: "Saturday", translation: "السبت" },
      { english: "Sunday", translation: "الأحد" },
    ],
    numbers: [
      { english: "One", translation: "واحد" }, { english: "Two", translation: "اثنان" }, { english: "Three", translation: "ثلاثة" },
      { english: "Four", translation: "أربعة" }, { english: "Five", translation: "خمسة" }, { english: "Six", translation: "ستة" },
      { english: "Seven", translation: "سبعة" }, { english: "Eight", translation: "ثمانية" }, { english: "Nine", translation: "تسعة" },
      { english: "Ten", translation: "عشرة" },
    ],
    colours: [
      { english: "Red", translation: "أحمر" }, { english: "Blue", translation: "أزرق" }, { english: "Green", translation: "أخضر" },
      { english: "Yellow", translation: "أصفر" }, { english: "Black", translation: "أسود" }, { english: "White", translation: "أبيض" },
      { english: "Orange", translation: "برتقالي" }, { english: "Brown", translation: "بني" },
    ],
    diningHall: [
      { english: "Water", translation: "ماء" }, { english: "Sandwich", translation: "شطيرة" },
      { english: "Fruit", translation: "فاكهة" }, { english: "Rice", translation: "أرز" },
      { english: "Chicken", translation: "دجاج" }, { english: "Pasta", translation: "معكرونة" },
      { english: "Can I have...?", translation: "هل يمكنني الحصول على...؟" }, { english: "How much is it?", translation: "كم سعره؟" },
    ],
    subjects: [
      { english: "English", translation: "إنجليزي" }, { english: "Maths", translation: "رياضيات" },
      { english: "Science", translation: "علوم" }, { english: "History", translation: "تاريخ" },
      { english: "Geography", translation: "جغرافيا" }, { english: "Art", translation: "فن" },
      { english: "Music", translation: "موسيقى" }, { english: "PE", translation: "تربية بدنية" },
    ],
  },
  Spanish: {
    language: "Spanish",
    welcomeMessage: "¡Bienvenido a nuestra escuela!",
    greetings: [
      { english: "Hello", translation: "Hola" }, { english: "Goodbye", translation: "Adiós" },
      { english: "Please", translation: "Por favor" }, { english: "Thank you", translation: "Gracias" },
      { english: "Yes", translation: "Sí" }, { english: "No", translation: "No" },
      { english: "How are you?", translation: "¿Cómo estás?" }, { english: "I'm fine, thank you", translation: "Bien, gracias" },
      { english: "My name is...", translation: "Me llamo..." }, { english: "Nice to meet you", translation: "Encantado de conocerte" },
    ],
    essentialPhrases: [
      { english: "I don't understand", translation: "No entiendo" }, { english: "Can you repeat that?", translation: "¿Puede repetir eso?" },
      { english: "Can you help me?", translation: "¿Puede ayudarme?" }, { english: "Where is the toilet?", translation: "¿Dónde está el baño?" },
      { english: "I need help", translation: "Necesito ayuda" }, { english: "Can I have water?", translation: "¿Puedo tener agua?" },
      { english: "I'm sorry", translation: "Lo siento" }, { english: "Excuse me", translation: "Disculpe" },
    ],
    schoolPhrases: [
      { english: "Sorry, I'm late", translation: "Perdón, llego tarde" }, { english: "I don't feel well", translation: "No me siento bien" },
      { english: "Can I go to the toilet?", translation: "¿Puedo ir al baño?" }, { english: "I don't have my book", translation: "No tengo mi libro" },
      { english: "Can I borrow a pen?", translation: "¿Puedo tomar prestado un bolígrafo?" }, { english: "What time is it?", translation: "¿Qué hora es?" },
    ],
    classroomLanguage: [
      { english: "Sit down", translation: "Siéntate" }, { english: "Stand up", translation: "Levántate" },
      { english: "Listen", translation: "Escucha" }, { english: "Be quiet", translation: "Silencio" },
      { english: "Open your books", translation: "Abrid vuestros libros" }, { english: "Close your books", translation: "Cerrad vuestros libros" },
      { english: "Put your hand up", translation: "Levanta la mano" }, { english: "Look at the board", translation: "Mira la pizarra" },
      { english: "Write the date", translation: "Escribe la fecha" }, { english: "Come here", translation: "Ven aquí" },
    ],
    feelings: [
      { english: "Happy", translation: "Feliz" }, { english: "Sad", translation: "Triste" },
      { english: "Angry", translation: "Enfadado" }, { english: "Scared", translation: "Asustado" },
      { english: "Tired", translation: "Cansado" }, { english: "Hungry", translation: "Hambriento" },
      { english: "Worried", translation: "Preocupado" }, { english: "Excited", translation: "Emocionado" },
    ],
    daysOfWeek: [
      { english: "Monday", translation: "Lunes" }, { english: "Tuesday", translation: "Martes" },
      { english: "Wednesday", translation: "Miércoles" }, { english: "Thursday", translation: "Jueves" },
      { english: "Friday", translation: "Viernes" }, { english: "Saturday", translation: "Sábado" },
      { english: "Sunday", translation: "Domingo" },
    ],
    numbers: [
      { english: "One", translation: "Uno" }, { english: "Two", translation: "Dos" }, { english: "Three", translation: "Tres" },
      { english: "Four", translation: "Cuatro" }, { english: "Five", translation: "Cinco" }, { english: "Six", translation: "Seis" },
      { english: "Seven", translation: "Siete" }, { english: "Eight", translation: "Ocho" }, { english: "Nine", translation: "Nueve" },
      { english: "Ten", translation: "Diez" },
    ],
    colours: [
      { english: "Red", translation: "Rojo" }, { english: "Blue", translation: "Azul" }, { english: "Green", translation: "Verde" },
      { english: "Yellow", translation: "Amarillo" }, { english: "Black", translation: "Negro" }, { english: "White", translation: "Blanco" },
      { english: "Orange", translation: "Naranja" }, { english: "Brown", translation: "Marrón" },
    ],
    diningHall: [
      { english: "Water", translation: "Agua" }, { english: "Sandwich", translation: "Sándwich" },
      { english: "Fruit", translation: "Fruta" }, { english: "Rice", translation: "Arroz" },
      { english: "Chicken", translation: "Pollo" }, { english: "Pasta", translation: "Pasta" },
      { english: "Can I have...?", translation: "¿Puedo tener...?" }, { english: "How much is it?", translation: "¿Cuánto cuesta?" },
    ],
    subjects: [
      { english: "English", translation: "Inglés" }, { english: "Maths", translation: "Matemáticas" },
      { english: "Science", translation: "Ciencias" }, { english: "History", translation: "Historia" },
      { english: "Geography", translation: "Geografía" }, { english: "Art", translation: "Arte" },
      { english: "Music", translation: "Música" }, { english: "PE", translation: "Educación física" },
    ],
  },
};

function generateGenericContent(language: string): WelcomePackContent {
  return {
    language,
    welcomeMessage: `Welcome to our school! (${language})`,
    greetings: [
      { english: "Hello", translation: `[${language}]` }, { english: "Goodbye", translation: `[${language}]` },
      { english: "Please", translation: `[${language}]` }, { english: "Thank you", translation: `[${language}]` },
      { english: "Yes", translation: `[${language}]` }, { english: "No", translation: `[${language}]` },
      { english: "How are you?", translation: `[${language}]` }, { english: "I'm fine, thank you", translation: `[${language}]` },
      { english: "My name is...", translation: `[${language}]` }, { english: "Nice to meet you", translation: `[${language}]` },
    ],
    essentialPhrases: [
      { english: "I don't understand", translation: `[${language}]` }, { english: "Can you repeat that?", translation: `[${language}]` },
      { english: "Can you help me?", translation: `[${language}]` }, { english: "Where is the toilet?", translation: `[${language}]` },
      { english: "I need help", translation: `[${language}]` }, { english: "Can I have water?", translation: `[${language}]` },
      { english: "I'm sorry", translation: `[${language}]` }, { english: "Excuse me", translation: `[${language}]` },
    ],
    schoolPhrases: [
      { english: "Sorry, I'm late", translation: `[${language}]` }, { english: "I don't feel well", translation: `[${language}]` },
      { english: "Can I go to the toilet?", translation: `[${language}]` }, { english: "I don't have my book", translation: `[${language}]` },
      { english: "Can I borrow a pen?", translation: `[${language}]` }, { english: "What time is it?", translation: `[${language}]` },
    ],
    classroomLanguage: [
      { english: "Sit down", translation: `[${language}]` }, { english: "Stand up", translation: `[${language}]` },
      { english: "Listen", translation: `[${language}]` }, { english: "Be quiet", translation: `[${language}]` },
      { english: "Open your books", translation: `[${language}]` }, { english: "Close your books", translation: `[${language}]` },
      { english: "Put your hand up", translation: `[${language}]` }, { english: "Look at the board", translation: `[${language}]` },
      { english: "Write the date", translation: `[${language}]` }, { english: "Come here", translation: `[${language}]` },
    ],
    feelings: [
      { english: "Happy", translation: `[${language}]` }, { english: "Sad", translation: `[${language}]` },
      { english: "Angry", translation: `[${language}]` }, { english: "Scared", translation: `[${language}]` },
      { english: "Tired", translation: `[${language}]` }, { english: "Hungry", translation: `[${language}]` },
      { english: "Worried", translation: `[${language}]` }, { english: "Excited", translation: `[${language}]` },
    ],
    daysOfWeek: [
      { english: "Monday", translation: `[${language}]` }, { english: "Tuesday", translation: `[${language}]` },
      { english: "Wednesday", translation: `[${language}]` }, { english: "Thursday", translation: `[${language}]` },
      { english: "Friday", translation: `[${language}]` }, { english: "Saturday", translation: `[${language}]` },
      { english: "Sunday", translation: `[${language}]` },
    ],
    numbers: [
      { english: "One", translation: `[${language}]` }, { english: "Two", translation: `[${language}]` }, { english: "Three", translation: `[${language}]` },
      { english: "Four", translation: `[${language}]` }, { english: "Five", translation: `[${language}]` }, { english: "Six", translation: `[${language}]` },
      { english: "Seven", translation: `[${language}]` }, { english: "Eight", translation: `[${language}]` }, { english: "Nine", translation: `[${language}]` },
      { english: "Ten", translation: `[${language}]` },
    ],
    colours: [
      { english: "Red", translation: `[${language}]` }, { english: "Blue", translation: `[${language}]` }, { english: "Green", translation: `[${language}]` },
      { english: "Yellow", translation: `[${language}]` }, { english: "Black", translation: `[${language}]` }, { english: "White", translation: `[${language}]` },
      { english: "Orange", translation: `[${language}]` }, { english: "Brown", translation: `[${language}]` },
    ],
    diningHall: [
      { english: "Water", translation: `[${language}]` }, { english: "Sandwich", translation: `[${language}]` },
      { english: "Fruit", translation: `[${language}]` }, { english: "Rice", translation: `[${language}]` },
      { english: "Chicken", translation: `[${language}]` }, { english: "Pasta", translation: `[${language}]` },
      { english: "Can I have...?", translation: `[${language}]` }, { english: "How much is it?", translation: `[${language}]` },
    ],
    subjects: [
      { english: "English", translation: `[${language}]` }, { english: "Maths", translation: `[${language}]` },
      { english: "Science", translation: `[${language}]` }, { english: "History", translation: `[${language}]` },
      { english: "Geography", translation: `[${language}]` }, { english: "Art", translation: `[${language}]` },
      { english: "Music", translation: `[${language}]` }, { english: "PE", translation: `[${language}]` },
    ],
  };
}

export function getWelcomePackContent(language: string): WelcomePackContent {
  return TRANSLATIONS[language] ?? generateGenericContent(language);
}

export const WELCOME_PACK_LANGUAGES = [
  "Polish", "Romanian", "Arabic", "Spanish", "Urdu", "Panjabi", "Bengali",
  "Somali", "Portuguese", "Mandarin", "Tamil", "Gujarati", "Turkish", "Pashto", "Lithuanian",
] as const;
