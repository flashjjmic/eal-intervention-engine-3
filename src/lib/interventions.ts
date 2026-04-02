import {
  InterventionOutput,
  ProficiencyBand,
  SkillFocus,
  Subject,
  YearGroup,
  SUBJECT_LABELS,
  YEAR_GROUP_LABELS,
} from "./types";
import { BANDS } from "./proficiency-data";

interface InterventionTemplate {
  bands: ProficiencyBand[];
  skills: SkillFocus[];
  subjects: Subject[];
  generate: (
    band: ProficiencyBand,
    subject: Subject,
    yearGroup: YearGroup,
    challenge: string
  ) => InterventionOutput;
}

const templates: InterventionTemplate[] = [
  // WRITING + BAND A/B
  {
    bands: ["A", "B"],
    skills: ["writing"],
    subjects: [
      "english-language",
      "general",
      "history",
      "geography",
      "science",
      "maths",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
    ],
    generate: (band, subject, yearGroup) => ({
      title: `Scaffolded Writing Frame: ${SUBJECT_LABELS[subject]} Description`,
      overview: `A structured writing intervention for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}. This activity uses visual prompts and sentence starters to support EAL pupils in producing a short descriptive paragraph connected to their ${SUBJECT_LABELS[subject]} learning. The scaffold reduces cognitive load by providing key vocabulary and sentence frames while still requiring meaningful language production.`,
      bandContext: `This activity is designed for learners working at Band ${band} (${BANDS[band].name}). At this stage, learners ${band === "A" ? "may rely on single words and short phrases, and need heavy visual support and modelled sentences" : "are beginning to form simple sentences using basic tenses and connectives, but need structured support to extend their writing"}.`,
      vocabularyList: [
        { word: band === "A" ? "big" : "large", definition: "Of great size or extent", exampleSentence: band === "A" ? "The school is big." : "The building is large and has many rooms." },
        { word: band === "A" ? "good" : "important", definition: band === "A" ? "Of a high quality" : "Of great significance or value", exampleSentence: band === "A" ? "This is a good book." : "Water is important for all living things." },
        { word: band === "A" ? "have" : "because", definition: band === "A" ? "To possess or own" : "For the reason that", exampleSentence: band === "A" ? "I have a pen." : "Plants need sunlight because it helps them grow." },
        { word: band === "A" ? "like" : "however", definition: band === "A" ? "To enjoy or find pleasant" : "Used to introduce a contrasting statement", exampleSentence: band === "A" ? "I like school." : "The experiment worked. However, the results were surprising." },
        { word: band === "A" ? "this" : "describe", definition: band === "A" ? "Used to identify something" : "To give a detailed account of something", exampleSentence: band === "A" ? "This is my classroom." : "Can you describe what happened in the story?" },
        { word: band === "A" ? "and" : "also", definition: "Used to connect words or phrases", exampleSentence: band === "A" ? "I have a pen and a book." : "The river is long. It is also very deep." },
      ],
      sentenceScaffolds: band === "A"
        ? [
            "This is a ____.",
            "It is ____ (colour/size).",
            "I can see ____.",
            "____ and ____ are ____.",
          ]
        : [
            "The ____ is ____ because ____.",
            "First, ____ and then ____.",
            "I think ____ because ____.",
            "It is important because ____.",
            "For example, ____.",
          ],
      activitySteps: [
        "Display the visual prompt on the board (an image connected to current topic work).",
        "Introduce the target vocabulary using flashcards. Say each word, have pupils repeat, then match to the image.",
        band === "A"
          ? "Model completing the first sentence frame on the board using the vocabulary. Point to the image as you write."
          : "Model the first two sentence scaffolds on the board, thinking aloud about word choice.",
        "Give each pupil the writing frame worksheet with the sentence starters and a word bank.",
        band === "A"
          ? "Pupils complete each sentence frame, using the word bank and image for support. Encourage them to copy accurately and sound out any new words."
          : "Pupils complete each sentence frame independently, choosing appropriate vocabulary from the word bank. Encourage them to extend at least one sentence with a connective.",
        "Pair pupils to read their sentences aloud to a partner. Partner gives a thumbs up for each completed sentence.",
        "Collect work and display one strong example. Highlight correct vocabulary use.",
      ],
      differentiationNotes: band === "A"
        ? "For pre-literate learners, provide a tracing version of the sentence frames. Pair with a buddy who can read the sentence starters aloud. Allow drawing alongside written responses. For learners ready to stretch, remove one word from the word bank and encourage them to recall it from the flashcard activity."
        : "For learners closer to Band A, reduce the number of scaffolds to 3 and allow labelling of images instead of full sentences. For learners approaching Band C, provide an additional open-ended prompt: 'Write one sentence of your own about the topic without using a sentence starter.'",
      teacherGuidance: `This activity works best as a small group intervention of 15–20 minutes. Pre-teach the vocabulary before the writing task — ideally using FlashAcademy's multimodal flashcard approach (image, audio, written word). Keep the word bank visible throughout. When assessing, focus on whether pupils are selecting appropriate vocabulary and attempting the sentence structure, not on spelling accuracy at this stage.`,
      flashAcademyLinks: [
        { type: "module", label: `Beginner General Vocabulary`, description: `This vocabulary is practised in FlashAcademy's Beginner modules with multimodal flashcards.` },
        { type: "assessment", label: "EAL Proficiency Assessment", description: `To confirm whether your learners are working at Band ${band}, use the FlashAcademy Digital Proficiency Assessment.` },
        { type: "resource", label: "Sentence Construction Worksheet", description: "A printable resource from the FlashAcademy library that reinforces sentence building skills." },
      ],
      estimatedDuration: "15–20 minutes",
      groupSize: "Small group (3–6 pupils)",
    }),
  },

  // VOCABULARY + BAND B/C
  {
    bands: ["B", "C"],
    skills: ["vocabulary"],
    subjects: [
      "english-language",
      "general",
      "science",
      "geography",
      "history",
      "maths",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
    ],
    generate: (band, subject, yearGroup) => ({
      title: `Vocabulary Activation: Tier 2 Words for ${SUBJECT_LABELS[subject]}`,
      overview: `A vocabulary-building intervention for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}. Pupils engage with six high-utility Tier 2 words through a multi-sensory cycle: see, say, define, use in context. This approach builds the academic vocabulary that EAL pupils need to access ${SUBJECT_LABELS[subject]} content across the curriculum.`,
      bandContext: `Designed for Band ${band} (${BANDS[band].name}) learners. ${band === "B" ? "At this stage pupils have basic conversational English but lack the academic vocabulary to access curriculum content. They can understand simple definitions but need extensive contextual support." : "These learners can communicate in familiar contexts but need explicit teaching of Tier 2 vocabulary to bridge the gap between conversational and academic English."}`,
      vocabularyList: [
        { word: "investigate", definition: "To examine or study something carefully", exampleSentence: "We will investigate what happens when we heat water." },
        { word: "compare", definition: "To look at similarities and differences", exampleSentence: "Compare the two shapes — how are they different?" },
        { word: "structure", definition: "The way something is built or organised", exampleSentence: "The structure of the poem has three verses." },
        { word: "represent", definition: "To stand for or show something", exampleSentence: "The red colour on the map represents danger." },
        { word: "significant", definition: "Important or large enough to have an effect", exampleSentence: "This was a significant event in history." },
        { word: "approach", definition: "A way of dealing with something", exampleSentence: "We used a different approach to solve the problem." },
      ],
      sentenceScaffolds: band === "B"
        ? [
            "We can investigate ____ by ____.",
            "If you compare ____ and ____, you can see ____.",
            "The structure of ____ is ____.",
            "This represents ____.",
          ]
        : [
            "To investigate this, we need to ____ because ____.",
            "When we compare ____ with ____, a significant difference is ____.",
            "The structure is important because ____.",
            "This approach is effective because ____.",
            "A significant feature of ____ is ____, which suggests ____.",
          ],
      activitySteps: [
        "Display all six words on cards. Pupils try to sort them into 'I know this word', 'I've seen it' and 'New to me'.",
        "Teach each word explicitly: show the word, say it together, give a pupil-friendly definition, show an image or gesture.",
        "For each word, read the example sentence together. Pupils identify the target word and discuss what it means in context.",
        "Vocabulary sketch: Pupils fold a page into 6 sections. For each word, they write the word, the definition in their own words, and draw a quick sketch.",
        band === "B"
          ? "Using the sentence scaffolds, pupils write one sentence for each of four target words."
          : "Pupils write five sentences using the scaffolds, then choose one word and write an original sentence without a scaffold.",
        "Word wall: Add the words to a classroom display. Pupils place a sticker next to each word they use independently during the week.",
      ],
      differentiationNotes: band === "B"
        ? "Allow pupils to annotate in their home language alongside English. Reduce to 4 target words for pupils who need more time. Pair with a stronger English speaker for the sentence-writing phase."
        : "For learners approaching Band D, challenge them to find these words in their reading and record the sentences. For learners closer to Band B, provide the definitions already written and focus energy on the contextual sentences.",
      teacherGuidance: `Tier 2 vocabulary — words like 'investigate', 'compare' and 'significant' — appears across all subjects but is rarely taught explicitly. EAL pupils particularly benefit from this direct instruction because they cannot acquire these words incidentally as quickly as native speakers. Revisit these words across the week in different subject contexts. The FlashAcademy app's Wow Words modules cover many of these Tier 2 terms with audio in the pupil's home language.`,
      flashAcademyLinks: [
        { type: "module", label: `${band === "B" ? "Beginner" : "Intermediate"} Wow Words`, description: `These Tier 2 words are covered in FlashAcademy's Wow Words modules with home-language audio support.` },
        { type: "module", label: `${SUBJECT_LABELS[subject]} Curriculum Vocabulary`, description: `FlashAcademy's KS3 & KS4 curriculum modules cover subject-specific vocabulary for ${SUBJECT_LABELS[subject]}.` },
        { type: "assessment", label: "EAL Proficiency Assessment", description: "Use FlashAcademy's assessment to track how vocabulary development connects to overall proficiency progress." },
      ],
      estimatedDuration: "20–25 minutes",
      groupSize: "Small group (4–8 pupils) or whole class pre-teach",
    }),
  },

  // GRAMMAR + BAND B/C/D
  {
    bands: ["B", "C", "D"],
    skills: ["grammar"],
    subjects: [
      "english-language",
      "general",
      "science",
      "geography",
      "history",
      "maths",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
    ],
    generate: (band, subject, yearGroup) => {
      const grammarTopics: Record<ProficiencyBand, { topic: string; explanation: string }> = {
        A: { topic: "Articles", explanation: "using 'a', 'an' and 'the' correctly" },
        B: { topic: "Past Tense Verbs", explanation: "forming regular and irregular past tense" },
        C: { topic: "Complex Sentences", explanation: "using subordinate clauses to extend sentences" },
        D: { topic: "Passive Voice", explanation: "forming and using the passive voice in academic writing" },
        E: { topic: "Advanced Connectives", explanation: "using sophisticated discourse markers" },
      };
      const { topic, explanation } = grammarTopics[band];
      return {
        title: `Grammar in Context: ${topic} for ${SUBJECT_LABELS[subject]}`,
        overview: `A contextualised grammar intervention focusing on ${explanation} for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}. Rather than teaching grammar in isolation, this activity embeds ${topic.toLowerCase()} within authentic ${SUBJECT_LABELS[subject]} content, helping EAL pupils see how grammar structures function in real curriculum contexts.`,
        bandContext: `Targeted at Band ${band} (${BANDS[band].name}). ${BANDS[band].description}`,
        vocabularyList: [
          { word: "sentence", definition: "A set of words that makes a complete thought", exampleSentence: "Write a sentence about the experiment." },
          { word: "verb", definition: "A word that describes an action or state", exampleSentence: "The verb in this sentence is 'discovered'." },
          { word: band === "B" ? "past" : "clause", definition: band === "B" ? "A time before now" : "A group of words with a subject and verb", exampleSentence: band === "B" ? "In the past, people travelled by horse." : "The clause 'because it was raining' gives us more information." },
          { word: band === "B" ? "changed" : "although", definition: band === "B" ? "Made or became different" : "Despite the fact that", exampleSentence: band === "B" ? "The caterpillar changed into a butterfly." : "Although it was difficult, the pupils completed the task." },
          { word: band === "B" ? "happened" : "therefore", definition: band === "B" ? "Took place" : "For that reason; as a result", exampleSentence: band === "B" ? "What happened next in the story?" : "The evidence was clear; therefore, we changed our conclusion." },
          { word: band === "D" ? "whereas" : "because", definition: band === "D" ? "In contrast or comparison with the fact that" : "For the reason that", exampleSentence: band === "D" ? "The first method was fast, whereas the second was more accurate." : "The ice melted because the temperature rose." },
        ],
        sentenceScaffolds: band === "B"
          ? [
              "Yesterday, I ____ (past tense verb).",
              "The ____ ____ (past tense) because ____.",
              "First, ____ ____ (past tense). Then, ____ ____ (past tense).",
              "Last week, we ____ (past tense) in ____ lesson.",
            ]
          : band === "C"
          ? [
              "____ because ____.",
              "Although ____, the ____.",
              "The ____, which ____, was ____.",
              "While ____, the pupils ____.",
              "If ____, then ____ because ____.",
            ]
          : [
              "The ____ was ____ (past participle) by ____.",
              "It was discovered that ____.",
              "The results were analysed, and it was found that ____.",
              "Although ____ was expected, ____ was observed instead.",
              "The experiment, which was conducted by ____, demonstrated that ____.",
            ],
        activitySteps: [
          `Display three ${SUBJECT_LABELS[subject]} sentences on the board — two correct and one with a ${topic.toLowerCase()} error. Pupils identify the error.`,
          `Explicitly teach the ${topic.toLowerCase()} rule using clear examples. Use colour-coding to highlight the grammar structure.`,
          `Guided practice: Complete three gap-fill sentences together, discussing why the correct form is needed.`,
          `Independent practice: Pupils complete a set of six sentences using the sentence scaffolds and target vocabulary.`,
          band === "B"
            ? "Pupils sort a set of sentence cards into 'correct' and 'incorrect' piles, then fix the incorrect ones."
            : "Pupils rewrite three simple sentences to make them more complex, applying the target grammar structure.",
          `Plenary: Pupils write one original sentence using the grammar structure in a ${SUBJECT_LABELS[subject]} context. Share with the group.`,
        ],
        differentiationNotes: `For pupils working below this band, provide completed model sentences to copy and annotate rather than generating their own. For pupils working above, challenge them to find examples of ${topic.toLowerCase()} in a short ${SUBJECT_LABELS[subject]} text and explain why the author used that structure.`,
        teacherGuidance: `Contextualising grammar within subject content is crucial for EAL learners — it helps them see grammar as a tool for meaning-making, not just an abstract rule. After this session, look for opportunities to reinforce ${topic.toLowerCase()} during regular ${SUBJECT_LABELS[subject]} lessons. FlashAcademy's grammar modules provide additional independent practice with immediate feedback.`,
        flashAcademyLinks: [
          { type: "module", label: `${band === "B" ? "Beginner" : "Intermediate"} Grammar: ${topic}`, description: `FlashAcademy covers ${topic.toLowerCase()} in interactive grammar lessons with auto-marking and feedback.` },
          { type: "resource", label: "Grammar Activity Sheets", description: "Printable grammar worksheets from the FlashAcademy resource library for reinforcement." },
          { type: "assessment", label: "Writing Assessment", description: "FlashAcademy's writing assessment tasks evaluate grammar usage in context." },
        ],
        estimatedDuration: "20–25 minutes",
        groupSize: "Small group (3–6 pupils)",
      };
    },
  },

  // READING + BAND C/D
  {
    bands: ["C", "D"],
    skills: ["reading"],
    subjects: [
      "english-language",
      "general",
      "science",
      "geography",
      "history",
      "maths",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
    ],
    generate: (band, subject, yearGroup) => ({
      title: `Guided Reading Comprehension: ${SUBJECT_LABELS[subject]} Text`,
      overview: `A reading comprehension intervention for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}. Pupils work through a subject-linked text using a pre-reading vocabulary activation, guided reading with annotation, and structured comprehension questions that build from literal to inferential understanding.`,
      bandContext: `For Band ${band} (${BANDS[band].name}) learners. ${band === "C" ? "These pupils can decode most text but struggle with inference, Tier 2/3 vocabulary, and complex sentence structures. They need pre-teaching of key vocabulary and explicit comprehension strategies." : "These learners read with reasonable fluency but need support with academic register, implicit meaning, and evaluating texts critically."}`,
      vocabularyList: [
        { word: "evidence", definition: "Facts or information showing whether something is true", exampleSentence: "The evidence suggests that the population grew rapidly." },
        { word: "conclude", definition: "To reach a decision based on the information available", exampleSentence: "We can conclude that the experiment was successful." },
        { word: "purpose", definition: "The reason for which something is done", exampleSentence: "The purpose of the investigation was to test our hypothesis." },
        { word: "impact", definition: "A strong effect on something or someone", exampleSentence: "The war had a significant impact on the local population." },
        { word: "perspective", definition: "A particular way of thinking about something", exampleSentence: "From the scientist's perspective, the data was encouraging." },
        { word: "justify", definition: "To show or prove to be right or reasonable", exampleSentence: "Can you justify your answer using the text?" },
      ],
      sentenceScaffolds: [
        "The text tells us that ____.",
        "I think this means ____ because the text says ____.",
        "The author's purpose is to ____.",
        "The evidence for this is ____, which shows ____.",
        band === "D" ? "From ____ perspective, this could suggest ____ because ____." : "This is important because ____.",
        band === "D" ? "We can conclude that ____, although ____." : "I agree/disagree because ____.",
      ],
      activitySteps: [
        "Pre-reading: Display the six target vocabulary words. Pupils predict what the text will be about based on the vocabulary.",
        "Teacher reads the text aloud while pupils follow. Pause at each target word — pupils raise their hand when they hear one.",
        "Second reading: Pupils read in pairs, taking turns to read one paragraph each. They underline any words they don't understand.",
        "Vocabulary check: Discuss underlined words as a group. Add pupil-friendly definitions to the margin.",
        "Comprehension questions: Pupils answer 4 structured questions — 2 literal (find it in the text) and 2 inferential (think about what it means).",
        "Using the sentence scaffolds, pupils write a short response to the question: 'What was the most important idea in this text? How do you know?'",
      ],
      differentiationNotes: `For learners closer to Band ${band === "C" ? "B" : "C"}, provide a simplified version of the text with key phrases highlighted and reduce comprehension questions to 2 literal. For stronger readers, add an evaluative question: "Do you agree with the author's point of view? Why/why not?"`,
      teacherGuidance: `Reading comprehension is where many EAL learners face a significant barrier — they can decode the words but miss the meaning. Pre-teaching vocabulary before reading is essential, not optional. The annotation strategy (underlining unfamiliar words) builds learner independence. FlashAcademy's curriculum reading comprehension modules pair vocabulary learning with subject-specific texts.`,
      flashAcademyLinks: [
        { type: "module", label: `${SUBJECT_LABELS[subject]} Reading Comprehensions`, description: `FlashAcademy provides curriculum-aligned reading comprehension lessons for ${SUBJECT_LABELS[subject]} that pair vocabulary with texts.` },
        { type: "module", label: "Tier 2 Wow Words", description: "Pre-teach the academic vocabulary pupils will encounter using FlashAcademy's Wow Words modules." },
        { type: "assessment", label: "Reading Assessment", description: "FlashAcademy's reading assessment evaluates comprehension across different text types." },
      ],
      estimatedDuration: "25–30 minutes",
      groupSize: "Small group (4–6 pupils)",
    }),
  },

  // SPEAKING + ANY BAND
  {
    bands: ["A", "B", "C", "D", "E"],
    skills: ["speaking"],
    subjects: [
      "english-language",
      "general",
      "science",
      "geography",
      "history",
      "maths",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
    ],
    generate: (band, subject, yearGroup) => ({
      title: `Structured Speaking: Talk Frames for ${SUBJECT_LABELS[subject]}`,
      overview: `A speaking and listening intervention for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}. Pupils practise oral language using structured talk frames that scaffold increasingly complex speech. This develops confidence, fluency and academic vocabulary in a low-pressure, supportive group setting.`,
      bandContext: `For Band ${band} (${BANDS[band].name}) learners. ${band === "A" ? "These pupils may be in a 'silent period' or producing single words. Scaffolds allow safe participation without pressure for full sentences." : band === "B" ? "Pupils can produce simple sentences but need frames to extend their speech and use topic-specific vocabulary." : band === "C" ? "Learners can communicate in familiar contexts but need support to use academic language in subject discussions." : "Pupils communicate effectively but need to develop more formal academic register and reasoning language."}`,
      vocabularyList: [
        { word: band === "A" ? "yes" : "agree", definition: band === "A" ? "Used to give a positive response" : "To have the same opinion", exampleSentence: band === "A" ? "Yes, this is correct." : "I agree with your point about the experiment." },
        { word: band === "A" ? "no" : "disagree", definition: band === "A" ? "Used to give a negative response" : "To have a different opinion", exampleSentence: band === "A" ? "No, this is not right." : "I disagree because the evidence shows something different." },
        { word: band === "A" ? "help" : "explain", definition: band === "A" ? "To assist someone" : "To make something clear", exampleSentence: band === "A" ? "Can you help me?" : "Can you explain why you chose that answer?" },
        { word: band === "A" ? "please" : "reason", definition: band === "A" ? "Used to make a polite request" : "A cause, explanation, or justification", exampleSentence: band === "A" ? "Please can I have a pencil?" : "The reason I chose this is because the text says..." },
        { word: "think", definition: "To have an opinion or belief", exampleSentence: "I think the character made the right choice." },
        { word: band === "A" ? "look" : "furthermore", definition: band === "A" ? "To direct your eyes at something" : "In addition; moreover", exampleSentence: band === "A" ? "Look at the picture." : "Furthermore, the data suggests a clear pattern." },
      ],
      sentenceScaffolds: band === "A"
        ? [
            "I can see ____.",
            "This is ____.",
            "I think ____ (point to image to support).",
            "Yes / No (with thumbs up/down).",
          ]
        : band === "B"
        ? [
            "I think ____ because ____.",
            "I can see ____ and ____.",
            "The ____ is ____ because ____.",
            "I agree / disagree because ____.",
          ]
        : [
            "I think ____ because the evidence shows ____.",
            "I agree with ____ because ____. However, ____.",
            "The most significant point is ____ because ____.",
            "Building on what ____ said, I would add that ____.",
            "To summarise, ____ demonstrates that ____.",
          ],
      activitySteps: [
        band === "A"
          ? "Begin with a visual prompt. Allow pupils to point and name what they see. Model naming objects: 'This is a ____'."
          : "Display a topic image or question on the board. Give pupils 30 seconds of 'thinking time' before speaking.",
        "Introduce the talk frames on card strips. Read each one together and practise saying them with a partner.",
        band === "A"
          ? "Play 'Point and Say': Teacher points to items in the image, pupils say the word or short phrase. Accept single-word responses and model the full sentence back."
          : "Structured pair talk: Partner A uses a talk frame to express an idea. Partner B responds using a different frame. Swap roles.",
        band === "A" || band === "B"
          ? "Whole group: Each pupil shares one sentence using their talk frame. Celebrate every contribution."
          : "Group discussion: Pupils discuss the topic question, using at least two different talk frames each. Teacher notes strong examples.",
        "Reflection: Pupils choose which talk frame they found most useful and share why.",
        band !== "A" ? "Extension: Pupils write their best spoken sentence down, using the talk frame as a starting point for written work." : "Extension: Pupils draw a picture of what they talked about and label it with one word or phrase.",
      ],
      differentiationNotes: `${band === "A" ? "Accept non-verbal responses (pointing, nodding, gestures) alongside verbal attempts. Use home language where possible to build confidence before transitioning to English. Pair with a bilingual buddy if available." : `For pupils below Band ${band}, reduce talk frames to 2 simpler options. For pupils above, remove the frames and challenge them to speak for 30 seconds continuously on the topic.`}`,
      teacherGuidance: `Speaking is where EAL pupils often feel most vulnerable. The structured talk frames remove the anxiety of 'not knowing what to say' while still requiring genuine language production. Resist the temptation to correct grammar during speaking activities — focus on communication and confidence. Note any recurring errors and address them in a separate grammar session. FlashAcademy's speaking assessment provides a safe, digital space for pupils to practise speaking before doing so in front of peers.`,
      flashAcademyLinks: [
        { type: "assessment", label: "Speaking Assessment", description: "FlashAcademy's speaking assessment lets pupils record responses and receive feedback in a low-pressure digital environment." },
        { type: "module", label: `${band === "A" || band === "B" ? "Beginner" : "Intermediate"} Fluency Boost`, description: "FlashAcademy's Fluency Boost modules develop natural spoken English through collocations and common expressions." },
        { type: "resource", label: "Talk Frame Cards", description: "Printable talk frame resources from the FlashAcademy library for classroom display." },
      ],
      estimatedDuration: band === "A" ? "10–15 minutes" : "15–20 minutes",
      groupSize: "Small group (3–6 pupils)",
    }),
  },

  // FLUENCY + BAND C/D/E
  {
    bands: ["C", "D", "E"],
    skills: ["fluency"],
    subjects: [
      "english-language",
      "general",
      "science",
      "geography",
      "history",
      "maths",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
    ],
    generate: (band, subject, yearGroup) => ({
      title: `Fluency Builder: Collocations and Idioms in ${SUBJECT_LABELS[subject]}`,
      overview: `A fluency-focused intervention for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}. This activity targets the natural word combinations and expressions that distinguish competent English users from those who are technically accurate but sound 'foreign'. Pupils learn collocations, fixed expressions and subject-relevant idioms through contextual exposure and guided practice.`,
      bandContext: `For Band ${band} (${BANDS[band].name}) learners. ${band === "C" ? "These pupils form grammatically correct sentences but often combine words unnaturally (e.g. 'do a mistake' instead of 'make a mistake'). Explicit collocation teaching accelerates their fluency." : band === "D" ? "Learners communicate effectively but need to develop more natural, native-like expression. Idioms and advanced collocations are key to bridging this gap." : "Near-fluent learners who need to polish their academic register and understand nuanced, figurative language in context."}`,
      vocabularyList: [
        { word: "make a decision", definition: "To choose something after thinking about it", exampleSentence: "The government had to make a difficult decision." },
        { word: "carry out", definition: "To perform or complete a task", exampleSentence: "Scientists carry out experiments to test their hypotheses." },
        { word: "take into account", definition: "To consider something when making a decision", exampleSentence: "We need to take into account the weather conditions." },
        { word: band === "E" ? "shed light on" : "break down", definition: band === "E" ? "To make something clearer or easier to understand" : "To divide into smaller parts", exampleSentence: band === "E" ? "The study sheds light on how languages are acquired." : "Let's break down the problem into smaller steps." },
        { word: band === "E" ? "the tip of the iceberg" : "come up with", definition: band === "E" ? "A small, visible part of a much larger problem" : "To think of an idea or plan", exampleSentence: band === "E" ? "These results are just the tip of the iceberg." : "Can you come up with a solution to this problem?" },
        { word: "in terms of", definition: "With regard to; concerning", exampleSentence: "In terms of progress, the class has improved significantly." },
      ],
      sentenceScaffolds: [
        "We need to take into account ____ because ____.",
        "The scientists carried out ____ in order to ____.",
        "In terms of ____, the most important factor is ____.",
        band === "E" ? "This finding sheds light on ____, suggesting that ____." : "If we break down ____, we can see that ____.",
        "The team had to make a decision about ____ because ____.",
        band === "E" ? "This is just the tip of the iceberg — ____." : "They came up with ____ as a solution to ____.",
      ],
      activitySteps: [
        "Warm-up: Display six common mistakes (e.g. 'do a mistake', 'make homework'). Pupils try to correct them — discuss why these sound wrong.",
        "Introduce the target collocations/expressions. For each one, give the expression, its meaning, and an example in a subject context.",
        "Matching activity: Pupils match the first half of each collocation with the second half (e.g. 'carry' + 'out', 'take into' + 'account').",
        "Contextual reading: Read a short subject-linked paragraph that uses all six expressions. Pupils highlight each one and discuss its meaning in context.",
        "Gap-fill: Pupils complete six sentences using the target expressions, choosing the correct one for each context.",
        "Free production: Pupils write a short paragraph (4–6 sentences) about a topic from their current learning, using at least three of the target expressions.",
      ],
      differentiationNotes: `For pupils closer to Band ${band === "C" ? "B" : "C"}, focus on three collocations rather than six and provide the expressions on cards for physical matching. For advanced learners, add a 'collocation journal' task where they record new word combinations they encounter in their reading over the week.`,
      teacherGuidance: `Collocations are one of the hardest aspects of English for EAL learners because they can't be learned through grammar rules — they must be encountered and memorised. Regular, short collocation activities (5 minutes at the start of lessons) are more effective than one-off sessions. FlashAcademy's Fluency Boost modules specifically target these natural word combinations with spaced repetition.`,
      flashAcademyLinks: [
        { type: "module", label: `${band === "E" ? "Advanced" : "Intermediate"} Fluency Boost`, description: `FlashAcademy's Fluency Boost modules target common collocations with spaced repetition and contextual practice.` },
        { type: "module", label: "Idioms Modules", description: "Interactive idiom lessons that teach the figurative and literal meaning of common English idioms." },
        { type: "assessment", label: "Proficiency Tracking", description: "Track how fluency development connects to overall proficiency progression over time." },
      ],
      estimatedDuration: "20–25 minutes",
      groupSize: "Small group (4–8 pupils) or whole class",
    }),
  },

  // WRITING + BAND D/E (GCSE-focused)
  {
    bands: ["D", "E"],
    skills: ["writing"],
    subjects: [
      "english-language",
      "general",
      "science",
      "geography",
      "history",
      "the-arts",
      "design-technology",
      "citizenship",
      "ict",
      "pe",
      "maths",
    ],
    generate: (band, subject, yearGroup) => ({
      title: `Academic Writing: ${SUBJECT_LABELS[subject]} Extended Response (GCSE Preparation)`,
      overview: `An advanced writing intervention for ${BANDS[band].bellFoundation} learners in ${YEAR_GROUP_LABELS[yearGroup]}, focused on producing structured extended responses for ${SUBJECT_LABELS[subject]} GCSE-style questions. This activity teaches the academic writing conventions, discourse markers and paragraph structures that EAL pupils need to succeed in formal examinations.`,
      bandContext: `For Band ${band} (${BANDS[band].name}) learners. ${band === "D" ? "These pupils write competently but their academic writing often lacks the formal register, cohesion and evaluative language expected at GCSE level." : "Near-fluent learners whose writing may still contain subtle register shifts and who need to master the specific conventions of GCSE extended writing in this subject."}`,
      vocabularyList: [
        { word: "furthermore", definition: "In addition to what has already been stated", exampleSentence: "The results were clear. Furthermore, they supported our original hypothesis." },
        { word: "consequently", definition: "As a result; therefore", exampleSentence: "The temperature increased. Consequently, the rate of reaction also increased." },
        { word: "whereas", definition: "In contrast or comparison with the fact that", exampleSentence: "The first source argues X, whereas the second suggests Y." },
        { word: "evaluate", definition: "To judge or determine the significance or value of", exampleSentence: "Evaluate the effectiveness of the government's response." },
        { word: "to a certain extent", definition: "Partly, but not entirely", exampleSentence: "To a certain extent, the policy achieved its aims." },
        { word: "notwithstanding", definition: "In spite of; despite", exampleSentence: "Notwithstanding the challenges, the project was completed on time." },
      ],
      sentenceScaffolds: [
        "One key argument is that ____. This is supported by ____.",
        "Furthermore, ____ demonstrates that ____.",
        "Whereas ____, it could also be argued that ____.",
        "Consequently, this suggests that ____.",
        "To a certain extent, ____, however ____.",
        "In conclusion, the evidence indicates that ____, although ____.",
      ],
      activitySteps: [
        "Display a GCSE-style extended writing question. Discuss the command words (evaluate, analyse, compare, explain) and what they require.",
        "Model a PEEL paragraph structure: Point, Evidence, Explain, Link. Annotate a model paragraph on the board.",
        "Teach the discourse markers explicitly. Pupils sort them into categories: adding information, contrasting, concluding.",
        "Guided writing: Together, construct the opening paragraph using the PEEL structure and target discourse markers.",
        "Independent practice: Pupils write two further paragraphs using the scaffolds, incorporating at least four target vocabulary words.",
        "Peer assessment: Swap with a partner. Highlight discourse markers in one colour and subject vocabulary in another. Give one strength and one improvement target.",
      ],
      differentiationNotes: `For learners closer to Band C, provide a partially completed paragraph frame with some discourse markers already in place. For the most advanced writers, challenge them to write without scaffolds and then self-assess against a GCSE mark scheme.`,
      teacherGuidance: `Academic writing is the single biggest barrier for EAL pupils at GCSE. Even those who speak fluently often struggle with the formal register, evaluative language and cohesive paragraph structures expected in exams. Regular exposure to model answers and explicit teaching of discourse markers makes a significant difference. The FlashAcademy platform's curriculum vocabulary modules ensure pupils have the subject-specific terminology they need alongside these writing structures.`,
      flashAcademyLinks: [
        { type: "module", label: `KS4 ${SUBJECT_LABELS[subject]} Vocabulary`, description: `FlashAcademy's KS4 curriculum modules cover the GCSE-specific vocabulary for ${SUBJECT_LABELS[subject]}.` },
        { type: "module", label: "Advanced Wow Words", description: "Higher-level academic vocabulary (Tier 2) essential for extended writing at GCSE level." },
        { type: "assessment", label: "Writing Assessment", description: "FlashAcademy's writing assessment evaluates extended writing against proficiency band descriptors." },
      ],
      estimatedDuration: "30–40 minutes",
      groupSize: "Small group (4–6 pupils) or targeted whole-class intervention",
    }),
  },
];

export function findBestIntervention(
  band: ProficiencyBand,
  skill: SkillFocus,
  subject: Subject,
  yearGroup: YearGroup,
  challenge: string
): InterventionOutput {
  let bestMatch = templates.find(
    (t) =>
      t.bands.includes(band) &&
      t.skills.includes(skill) &&
      t.subjects.includes(subject)
  );

  if (!bestMatch) {
    bestMatch = templates.find(
      (t) => t.bands.includes(band) && t.skills.includes(skill)
    );
  }

  if (!bestMatch) {
    bestMatch = templates.find((t) => t.bands.includes(band));
  }

  if (!bestMatch) {
    bestMatch = templates[0];
  }

  return bestMatch.generate(band, subject, yearGroup, challenge);
}

export function getAlternateIntervention(
  band: ProficiencyBand,
  skill: SkillFocus,
  subject: Subject,
  yearGroup: YearGroup,
  challenge: string
): InterventionOutput {
  const allMatches = templates.filter(
    (t) => t.bands.includes(band) && t.subjects.includes(subject)
  );

  const nonPrimarySkill = allMatches.find((t) => !t.skills.includes(skill));
  if (nonPrimarySkill) {
    return nonPrimarySkill.generate(band, subject, yearGroup, challenge);
  }

  return findBestIntervention(band, skill, subject, yearGroup, challenge);
}
