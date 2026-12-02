// Lesson 310 · Film on Trial (Derek · C1 · Cinema) · a courtroom debate
window.CLASE = {
 "id": "310",
 "titulo": "Film on Trial",
 "nivel": "C1",
 "color": "#1e3a8a",
 "icono": "film",
 "tema": "A famous film is accused of being overrated. You’re the lawyer: open the case, question the witnesses and win over the jury.",
 "objetivos": [
  "Build and deliver a formal argument: opening and closing statements",
  "Ask probing questions and cross-examine: Isn’t it true that…? Would you agree…?",
  "Courtroom language: objecting, conceding, and rebutting under pressure"
 ],
 "debate": {
  "motionsTitle": "Tonight’s cases",
  "hotText": "Pre-trial hearings. Guilty or not guilty? Thirty seconds to rule on each one, with one reason and one example.",
  "hot": [
   "Most sequels are guilty of existing only for the money.",
   "Three-hour films are guilty of self-indulgence.",
   "Trailers that show the whole plot should be illegal.",
   "Hollywood remakes of foreign films are guilty of laziness.",
   "The Oscars reward the wrong film most years.",
   "Superhero films killed the mid-budget drama.",
   "Streaming is guilty of making films disposable.",
   "Critics are too harsh on popular films.",
   "Directors who refuse to explain their endings are guilty of arrogance.",
   "Converting old films to 3D is a crime against cinema."
  ],
  "kitText": "Courtroom English. Keep these visible: you’ll need them all class.",
  "kit": [
   {
    "t": "Opening",
    "p": [
     "Members of the jury, …",
     "Today I will prove that…",
     "The evidence will show that…",
     "My opponent will tell you that…, but…"
    ]
   },
   {
    "t": "Questioning",
    "p": [
     "Isn’t it true that…?",
     "Would you agree that…?",
     "So you’re telling the court that…?",
     "Let me rephrase the question.",
     "No further questions."
    ]
   },
   {
    "t": "Objecting",
    "p": [
     "Objection, Your Honour! Leading the witness.",
     "Objection: speculation.",
     "Sustained. / Overruled.",
     "That’s hearsay."
    ]
   },
   {
    "t": "Closing",
    "p": [
     "Ladies and gentlemen of the jury, …",
     "Beyond reasonable doubt, …",
     "Ask yourselves this: …",
     "The only verdict that makes sense is…"
    ]
   }
  ],
  "kitTry": "Sixty seconds: open a case against a film you think is overrated. Start with “Members of the jury…”.",
  "rounds": [
   {
    "t": "Opening statements",
    "kind": "Courtroom",
    "min": 20,
    "blurb": "Three films on trial · choose a case and a side",
    "tabLabel": "Case",
    "motionLabel": "The charge",
    "sides": [
     "the prosecution",
     "the defence"
    ],
    "intro": "Choose the film on trial and your side. You have four minutes to prepare, then you open the case. Your teacher opens for the other side.",
    "steps": [
     [
      "Prepare",
      240,
      "both"
     ],
     [
      "Opening statement",
      150,
      "you"
     ],
     [
      "Opening statement",
      150,
      "teacher"
     ],
     [
      "Objections",
      60,
      "both"
     ]
    ],
    "motions": [
     {
      "m": "The People v. Forrest Gump (1994): charged with stealing Best Picture.",
      "ctx": "It beat Pulp Fiction and The Shawshank Redemption for the Oscar. It was a huge hit and audiences still love it, but many critics think the Academy chose the wrong film.",
      "for": [
       "Pulp Fiction changed how films are written; Forrest Gump changed nothing.",
       "Its sentimentality smooths over decades of painful American history.",
       "Shawshank found its audience later because it was the better film."
      ],
      "against": [
       "Its effects were groundbreaking: a fictional man placed inside real archive footage.",
       "A film that moves millions of people is doing exactly what cinema is for.",
       "Hindsight isn’t evidence: the Academy judged the films in front of it."
      ],
      "curve": "After the openings, ask: “Honestly, which would you rather watch tonight, Forrest Gump or Pulp Fiction?” Use his answer against him."
     },
     {
      "m": "The People v. Avatar (2009): charged with being a beautiful film with nothing to say.",
      "ctx": "It transformed 3D and visual effects and became one of the highest-grossing films ever made. Critics say its story is borrowed and its characters are thin.",
      "for": [
       "Ask people to name a character: most can’t.",
       "The outsider-joins-the-natives story is very familiar.",
       "Spectacle fades; the films we remember have ideas."
      ],
      "against": [
       "It brought audiences back to cinemas for something they couldn’t get at home.",
       "The world-building is enormous: a language, an ecosystem, a culture.",
       "A simple story is a choice, not a crime: myths are simple too."
      ],
      "curve": "Ask whether visual innovation alone can make a film great. Then ask about Jurassic Park."
     },
     {
      "m": "The People v. La La Land (2016): charged with being overrated.",
      "ctx": "It won six Oscars and was famously announced by mistake as Best Picture before the award went to Moonlight. Some see a love letter to cinema; others find it shallow.",
      "for": [
       "Its stars are charming, but they aren’t trained singers or dancers.",
       "It celebrates jazz while its hero lectures everyone about it.",
       "Nostalgia is doing most of the work."
      ],
      "against": [
       "The final ten minutes are among the best endings of the decade.",
       "It brought the original movie musical back to a mainstream audience.",
       "The imperfect voices are the point: these are ordinary dreamers."
      ],
      "curve": "Ask him whether an imperfect film can still be a great one. Make him name an example."
     }
    ]
   },
   {
    "t": "The witnesses",
    "kind": "Examination and cross-examination",
    "min": 30,
    "blurb": "Four witnesses · your teacher plays them all",
    "caseFrom": 0,
    "motions": [],
    "intro": "Call your witnesses. Your teacher plays all four. With your witnesses, ask open questions. With theirs, cross-examine: find the weak points and use them.",
    "steps": [
     [
      "Plan your questions",
      180,
      "you"
     ],
     [
      "Examine your witness",
      240,
      "you"
     ],
     [
      "Cross-examination",
      150,
      "teacher"
     ],
     [
      "Cross-examine their witness",
      240,
      "you"
     ],
     [
      "Objections and follow-up",
      120,
      "both"
     ]
    ],
    "witnesses": [
     {
      "name": "Vivian Cole",
      "role": "The film critic",
      "about": "Has reviewed films for thirty years. She panned it on release and says she has changed her mind… a little.",
      "ask": [
       "What exactly did you write in your review?",
       "What changed your mind?",
       "Isn’t it true that critics often get it wrong?"
      ],
      "play": "Snobbish but fair. Quote your own ‘old review’ dramatically. Help whichever side asks the sharpest question."
     },
     {
      "name": "Danny Ortega",
      "role": "The superfan",
      "about": "Has seen the film forty times and owns the poster, the soundtrack and a signed photo of the director.",
      "ask": [
       "How many times have you seen it, and why?",
       "What would you say to people who find it boring?",
       "Can you really be objective about it?"
      ],
      "play": "Passionate and emotional. Easy to break under cross-examination. If he asks leading questions, contradict yourself."
     },
     {
      "name": "Dr. Helen Marsh",
      "role": "The film professor",
      "about": "Teaches film history and wrote a book about the decade the film came out.",
      "ask": [
       "Where does this film sit in film history?",
       "Which films did it influence?",
       "Is influence the same thing as quality?"
      ],
      "play": "Precise and slow. Use academic vocabulary and make him ask you to clarify."
     },
     {
      "name": "Gary Pike",
      "role": "The box-office analyst",
      "about": "Tracks how much money films make, and why.",
      "ask": [
       "How much money did it make, and why does that matter?",
       "Does popularity prove quality?",
       "Who was the film made for?"
      ],
      "play": "Only cares about numbers. Answer every question with money and market data. Get irritated by questions about art."
     }
    ]
   },
   {
    "t": "Closing arguments",
    "kind": "Closing",
    "min": 12,
    "blurb": "Convince the jury",
    "caseFrom": 0,
    "motions": [],
    "intro": "No new evidence now. Bring together what the witnesses said, answer the other side’s best point, and tell the jury what to decide.",
    "steps": [
     [
      "Prepare",
      150,
      "you"
     ],
     [
      "Closing argument",
      180,
      "you"
     ],
     [
      "Closing argument",
      150,
      "teacher"
     ],
     [
      "Last word",
      45,
      "you"
     ]
    ]
   }
  ],
  "verdict": {
   "text": "The jury is out. Score yourself from 1 to 5, then your teacher gives the jury’s verdict on the case.",
   "criteria": [
    "Opening statement",
    "Questioning witnesses",
    "Closing argument",
    "Courtroom language"
   ],
   "hints": [
    "Was your case clear from the first minute?",
    "Did your questions get the answers you needed?",
    "Did you answer their best point, not just repeat yours?",
    "Did you use the toolkit, or the same three phrases?"
   ],
   "questions": [
    "The jury’s verdict: guilty or not guilty? Your teacher explains why.",
    "Which witness helped your side most? Which one hurt it?",
    "What was the other side’s strongest point, and did you answer it?",
    "Out of court: what do you really think of the film?"
   ]
  }
 },
 "plan": {
  "min": 90,
  "steps": [
   {
    "sec": "hot",
    "min": 10,
    "tip": "Quick rulings. Push back on every one."
   },
   {
    "sec": "kit",
    "min": 8,
    "tip": "Read the groups, then the 60-second opening. Teach Sustained / Overruled."
   },
   {
    "sec": "r1",
    "min": 20,
    "tip": "He chooses the case and the side. Use the curveball after the openings."
   },
   {
    "sec": "r2",
    "min": 30,
    "tip": "You play the four witnesses. Object when he leads his own witness."
   },
   {
    "sec": "r3",
    "min": 12,
    "tip": "He closes first; you close; he gets the last word."
   },
   {
    "sec": "verdict",
    "min": 7,
    "tip": "He scores himself, then you give the jury’s verdict and feedback."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 3,
    "tip": "Set homework and choose the next film to put on trial."
   }
  ],
  "homework": "Write the judge’s ruling in 250 words: summarise both sides, explain which witness was most convincing, and give the verdict. Then choose another film to put on trial next class."
 }
};
