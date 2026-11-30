// Lesson 309 · Murder on Set (Derek · C1 · Cinema) · a murder mystery game
window.CLASE = {
 "id": "309",
 "titulo": "Murder on Set",
 "nivel": "C1",
 "color": "#57534e",
 "icono": "clapper",
 "tema": "Hollywood, 1955. The head of the studio is dead in the projection booth, and five people wanted him gone. Interrogate, deduce and name the killer.",
 "objetivos": [
  "Interrogate suspects: ask probing questions and catch the lies",
  "Deduce in the past: must have, can’t have, might have + past participle",
  "Tell a story in order: past continuous and past perfect"
 ],
 "mystery": {
  "title": "Murder at Meridian Studios",
  "file": [
   [
    "When",
    "Friday, 14 October 1955, 11:40 p.m."
   ],
   [
    "Where",
    "Meridian Studios, Los Angeles · Screening Room B"
   ],
   [
    "Victim",
    "Harold Vance, head of the studio, 61"
   ],
   [
    "Cause",
    "Poison in his glass of whisky"
   ]
  ],
  "story": [
   "Tonight, the studio screened the rough cut of its biggest film of the year, Midnight Harbor, for a small private audience. The screening ended at 10:30.",
   "At 11:40, the night guard found Harold Vance in the projection booth above Screening Room B. A glass of whisky was next to him, and the film was still on the projector. The doctor says he died between 11:00 and 11:30.",
   "Five people had a reason to hate him, and all five were still near the studio tonight. You have one night to find out who did it."
  ],
  "how": [
   "Read the case file, then interview the five suspects. Your teacher plays all of them.",
   "Open the evidence one piece at a time. After each one, say what must have happened and what can’t have happened.",
   "Put the night in the right order, then test your deductions.",
   "Make your accusation: who, why and how. Then the truth is revealed."
  ],
  "kit": [
   {
    "t": "Asking questions",
    "p": [
     "Where were you at eleven o’clock?",
     "Can anyone confirm that?",
     "Why did you lie about…?",
     "What exactly did you see?"
    ]
   },
   {
    "t": "Deducing",
    "p": [
     "She must have taken the key.",
     "He can’t have been in the booth.",
     "They might have planned it together.",
     "That doesn’t add up."
    ]
   },
   {
    "t": "Accusing",
    "p": [
     "It all comes down to…",
     "The only person who could have…",
     "You thought nobody would notice, but…",
     "Let me tell you what really happened."
    ]
   }
  ],
  "suspects": [
   {
    "id": "lila",
    "name": "Lila Monroe",
    "role": "The star, 29",
    "about": "The lead actress in Midnight Harbor. Everyone knows Vance was giving her next role to a younger actress, and he cut her best scene from the film.",
    "alibi": "I left right after the screening, at half past ten, and drove straight home.",
    "ask": [
     "What time did you leave the studio?",
     "Where was your car at eleven?",
     "How did you feel about the scene he cut?",
     "Did you see anyone near the projection booth?"
    ],
    "secret": "You’re lying about leaving at 10:30. You met Frank Delgado in your car in Lot C from 11:00 to 11:30 to plan leaving the studio together. You did NOT kill Vance. Admit the meeting only if he mentions the note or the doorman. You always wear bright red lipstick."
   },
   {
    "id": "frank",
    "name": "Frank Delgado",
    "role": "The director, 44",
    "about": "Vance re-cut Frank’s film without asking him, and threatened to fire him if he complained to the press.",
    "alibi": "I was in the editing room with Gus, my editor, until half past eleven.",
    "ask": [
     "Can Gus confirm the time?",
     "What did Vance do to your film?",
     "Did you go anywhere after the editing room?",
     "Do you know Lila well?"
    ],
    "secret": "Gus only stayed with you until 11:00. From 11:00 to 11:30 you were in Lila’s car in Lot C. You hated Vance, but you didn’t kill him. Be defensive. Admit the meeting only if he mentions the note or the doorman."
   },
   {
    "id": "ruth",
    "name": "Ruth Hale",
    "role": "Vance’s secretary, 52",
    "about": "Twenty years at Vance’s side. Loyal, quiet, efficient. She knows every secret at the studio.",
    "alibi": "I was typing letters in the office until midnight. The guard saw my light on.",
    "ask": [
     "What were you typing?",
     "Who has a key to the projection booth?",
     "How was your relationship with Mr Vance?",
     "Did anything unusual happen today?"
    ],
    "secret": "You are the killer. This afternoon Vance fired you after twenty years and said you wouldn’t get your pension. At 11:05 you took the spare booth key from your own drawer, put your sleeping pills in his whisky and returned the key at 11:25. You left the office light and the radio on. Stay calm and polite. Only break if he connects the key, the pills, the typewriter and the lipstick."
   },
   {
    "id": "eddie",
    "name": "Eddie Kowalski",
    "role": "The projectionist, 38",
    "about": "Twelve years in the booth. Vance owed him three months of overtime pay and laughed when he asked for it.",
    "alibi": "I finished at quarter to eleven and went to the canteen for dinner.",
    "ask": [
     "Who else has a key to your booth?",
     "What were you doing in the canteen?",
     "Why are your fingerprints in the booth?",
     "Do you take any medicine?"
    ],
    "secret": "You’re telling the truth. You played cards with the cook from 10:50 to 11:45. Your fingerprints are in the booth because it’s your job. You bought sleeping pills this month for your bad nights, and that makes you very nervous."
   },
   {
    "id": "arthur",
    "name": "Arthur Bell",
    "role": "The screenwriter, 35",
    "about": "He wrote Midnight Harbor, but Vance put another writer’s name on the credits.",
    "alibi": "I was at the Tip Top Bar across the street all night.",
    "ask": [
     "Did you leave the bar at any time?",
     "Who did you call tonight?",
     "How did you feel about the credits?",
     "When did you last see Vance?"
    ],
    "secret": "You left the bar at 11:00 for twenty minutes to call a newspaper from the phone booth outside: you were selling the story of the stolen credit. You’re embarrassed, so you didn’t mention it. You never went back to the studio."
   }
  ],
  "evidence": [
   {
    "t": "The glass",
    "text": "The whisky glass in the booth has a lipstick mark on the rim. It’s a pale coral colour, not red.",
    "ask": "Who could have drunk from it? Who can’t have?",
    "means": "Lila wears bright red. The coral points to someone else: Ruth (see evidence 6)."
   },
   {
    "t": "The booth key",
    "text": "The booth locks automatically. There are three keys: Eddie’s, Vance’s, and a spare kept in a drawer in the studio office. The guard’s book says the spare was taken at 11:05 and returned at 11:25. The signature is impossible to read.",
    "means": "Someone with access to the office took it. Ruth’s desk is in the office."
   },
   {
    "t": "The doctor’s report",
    "text": "Vance died between 11:00 and 11:30. The poison was a large dose of a common sleeping medicine, dissolved in the whisky.",
    "means": "Anyone with a solid alibi for 11:00 to 11:30 is cleared."
   },
   {
    "t": "A note in Frank’s jacket",
    "text": "“Lot C, 11 p.m. We have to talk about Vance. —L.” The doorman says Lila’s car was in Lot C until 11:30, with two people inside.",
    "means": "Lila and Frank lied, but they were together in the car from 11:00 to 11:30. They’re each other’s alibi."
   },
   {
    "t": "The pharmacy records",
    "text": "An empty bottle of sleeping pills was found in the bin next to the booth. The label is torn off. Sunset Pharmacy says three people from the studio bought that medicine this month: Lila Monroe, Eddie Kowalski and Ruth Hale.",
    "means": "Three suspects had access to the poison. The alibis clear two of them."
   },
   {
    "t": "Ruth’s desk",
    "text": "The guard is right: the office light was on until midnight, and the radio was playing. But the cover was on the typewriter, the paper tray was empty, and there was a coral lipstick called Coral Sunset in her bag.",
    "means": "She can’t have been typing all night, and her lipstick matches the glass."
   },
   {
    "t": "The canteen and the bar",
    "text": "The cook says Eddie played cards with him from 10:50 to 11:45 and never left. The bartender says Arthur left the Tip Top Bar at 11:00 and came back at 11:20. The phone company confirms a call from the phone booth outside the bar to a newspaper at 11:04.",
    "means": "Eddie is cleared. Arthur was across the street, on the phone, while the key was missing."
   },
   {
    "t": "A letter in Vance’s pocket",
    "text": "A letter dated today, signed by Vance: “After twenty years, your services are no longer required. Do not expect the pension we discussed.” It’s addressed to Ruth Hale.",
    "means": "The motive: Ruth was fired and lost her pension today."
   }
  ],
  "timeline": [
   "The screening of Midnight Harbor ends.",
   "Eddie finishes in the booth and goes to the canteen.",
   "Lila and Frank meet in her car in Lot C.",
   "Arthur calls a newspaper from the phone booth across the street.",
   "Someone takes the spare booth key from the office.",
   "Someone dissolves sleeping pills in Vance’s whisky in the booth.",
   "The spare key is returned to the office.",
   "The night guard finds Vance in the booth."
  ],
  "deduce": [
   {
    "s": "Lila ___ left the studio at 10:30.",
    "a": 2,
    "why": "Her car was in Lot C until 11:30, with two people inside."
   },
   {
    "s": "Frank and Lila ___ been together from 11:00 to 11:30.",
    "a": 0,
    "why": "The note and the doorman both say so."
   },
   {
    "s": "Eddie ___ poisoned the whisky.",
    "a": 2,
    "why": "He was playing cards in the canteen the whole time."
   },
   {
    "s": "Somebody ___ taken the spare key at 11:05.",
    "a": 0,
    "why": "The guard’s book shows it was signed out."
   },
   {
    "s": "Ruth ___ been typing until midnight.",
    "a": 2,
    "why": "The typewriter cover was on and the paper tray was empty."
   },
   {
    "s": "The killer ___ bought the pills at Sunset Pharmacy.",
    "a": 1,
    "why": "The label is torn off, so we can’t be sure where the bottle came from."
   },
   {
    "s": "Arthur ___ called the newspaper at 11:04.",
    "a": 0,
    "why": "The phone company confirms the call."
   },
   {
    "s": "Lila ___ seen someone going up to the booth, but she was busy talking.",
    "a": 1,
    "why": "It’s possible, but there’s no evidence either way."
   }
  ],
  "options": {
   "who": [
    "Lila Monroe",
    "Frank Delgado",
    "Ruth Hale",
    "Eddie Kowalski",
    "Arthur Bell"
   ],
   "why": [
    "He cut her best scene and gave her next role away",
    "He re-cut the film and threatened to fire him",
    "He fired her after twenty years and took away her pension",
    "He owed him three months of pay",
    "He stole his screen credit"
   ],
   "how": [
    "Sleeping pills in his whisky, using the spare key from the office",
    "Sleeping pills in his whisky, using the projectionist’s key",
    "Poison in his coffee during the screening",
    "Sleeping pills in his whisky, through an open booth door"
   ]
  },
  "answer": {
   "who": 2,
   "why": 2,
   "how": 0
  },
  "solution": [
   "Ruth Hale killed Harold Vance.",
   "That afternoon, after twenty years, Vance fired her and told her she would never see her pension. At 11:05 she took the spare booth key from her own drawer, climbed to the projection booth and dissolved her sleeping pills in his whisky. By 11:25 the key was back in the drawer.",
   "She left the office light and the radio on so the guard would think she was typing all night. But the typewriter cover was on, the paper tray was empty, and the lipstick on the glass was her coral, not Lila’s red.",
   "Lila and Frank lied to protect their secret meeting. Arthur was calling a newspaper. Eddie was playing cards. Everybody had something to hide; only Ruth had something to kill for."
  ],
  "sections": [
   {
    "id": "case",
    "t": "The case",
    "min": 8,
    "blurb": "The case file, the rules and the detective’s phrasebook",
    "intro": "Hollywood, 1955. A studio boss is dead, and you’re the detective.",
    "task": "Warm up",
    "talk": [
     "Who’s your favourite film detective, and what makes them good?",
     "Read the case file. What’s your first theory?"
    ],
    "push": [
     "Ask him to make a first guess now and write it down. Compare at the end."
    ]
   },
   {
    "id": "suspects",
    "t": "The suspects",
    "min": 25,
    "blurb": "Five suspects to interrogate",
    "intro": "Interview each suspect. Your teacher plays all five. Ask, push and catch the lies. Mark how suspicious each one is, and take notes.",
    "task": "Interrogation",
    "talk": [
     "Interview each suspect for about four minutes.",
     "After each interview, say what doesn’t add up.",
     "Who are you most suspicious of now, and why?"
    ],
    "timer": [
     [
      "Interview",
      240
     ],
     [
      "Follow-up",
      120
     ]
    ],
    "push": [
     "Give each suspect a different voice: Lila dramatic, Frank defensive, Ruth calm and polite, Eddie nervous, Arthur bitter.",
     "Only reveal secrets when he asks the right question."
    ]
   },
   {
    "id": "evidence",
    "t": "The evidence",
    "min": 20,
    "blurb": "Eight pieces of evidence, one at a time",
    "intro": "Open the evidence one piece at a time. After each one, say what must have happened, what can’t have happened and what might have happened.",
    "task": "Think out loud",
    "talk": [
     "After each piece: one must have, one can’t have and one might have.",
     "Which suspects can you clear now? Why?"
    ],
    "timer": [
     [
      "Think",
      60
     ]
    ],
    "push": [
     "Don’t confirm or deny his theories. Ask: “Are you sure? What else could explain it?”",
     "If he suspects Ruth too early, defend her: “She’s been loyal for twenty years.”"
    ]
   },
   {
    "id": "timeline",
    "t": "The timeline",
    "min": 10,
    "blurb": "Put the night in order",
    "intro": "Put the events of the night in the right order. The times are all in the evidence.",
    "talk": [
     "Tell the story of the night in order: While Lila and Frank were talking in the car, …",
     "By the time the guard found him, what had already happened?"
    ],
    "push": [
     "Push past continuous (while… was…) and past perfect (by the time… had…)."
    ]
   },
   {
    "id": "deduce",
    "t": "Deductions",
    "min": 10,
    "blurb": "must have, can’t have or might have?",
    "intro": "Choose the right modal for each sentence.",
    "talk": [
     "Make three more deductions of your own about the case."
    ],
    "push": [
     "Watch for “must have went” → “must have gone”."
    ]
   },
   {
    "id": "accuse",
    "t": "The accusation",
    "min": 14,
    "blurb": "Who, why and how",
    "intro": "Time to name the killer. Choose who, why and how. Then make your speech, like the detective in the last scene of a film.",
    "task": "The final speech",
    "talk": [
     "Gather everyone in the screening room: explain what happened, step by step, and name the killer.",
     "Use the evidence: “It must have been… because…, and it can’t have been… because…”"
    ],
    "timer": [
     [
      "The speech",
      120
     ]
    ],
    "push": [
     "Play the accused: deny it, cry, threaten. Make him prove it with evidence before he reveals the truth."
    ]
   }
  ]
 },
 "plan": {
  "min": 90,
  "steps": [
   {
    "sec": "case",
    "min": 8,
    "tip": "Read the file together. He writes down a first guess."
   },
   {
    "sec": "suspects",
    "min": 25,
    "tip": "You play the five suspects. Use the secrets."
   },
   {
    "sec": "evidence",
    "min": 20,
    "tip": "One piece at a time: must have / can’t have / might have."
   },
   {
    "sec": "timeline",
    "min": 10,
    "tip": "Past continuous and past perfect."
   },
   {
    "sec": "deduce",
    "min": 10,
    "tip": "Quick drill, then his own deductions."
   },
   {
    "sec": "accuse",
    "min": 14,
    "tip": "His final speech. Defend yourself as the accused."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 3,
    "tip": "Compare the result with his first guess."
   }
  ],
  "homework": "Write the newspaper story of the case in 200 words: what happened that night, how the detective solved it, and what each suspect had been hiding. Use must have / can’t have at least three times."
 }
};
