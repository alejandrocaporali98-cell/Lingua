// Lesson 317 · The Lost Master Tapes (Erick · C1 · Music) · a mystery game
window.CLASE = {
 "id": "317",
 "titulo": "The Lost Master Tapes",
 "nivel": "C1",
 "color": "#78350f",
 "icono": "music",
 "tema": "Detroit, 1974. The night before a comeback album ships, the master tapes vanish. Five suspects, one vault, and a lot of lies.",
 "objetivos": [
  "Interrogate suspects and catch inconsistencies",
  "Deduce in the past: must have, can’t have, might have + past participle",
  "Report what people said: He claimed that…, She insisted she had…"
 ],
 "mystery": {
  "title": "The Lost Master Tapes",
  "kind": "A detective game",
  "culprit": "thief",
  "file": [
   [
    "When",
    "Friday, 8 March 1974, between 11:40 p.m. and 8:00 a.m."
   ],
   [
    "Where",
    "Velvet Room Studios, Detroit · the tape vault"
   ],
   [
    "What",
    "The master tapes of Midnight Velvet, Delilah Grace’s comeback album"
   ],
   [
    "Reported by",
    "Sol Becker, owner of Velvet Room Records, at 8:05 a.m."
   ]
  ],
  "story": [
   "Midnight Velvet was finished. After three years away, Delilah Grace was back, and the master tapes were going to the pressing plant on Saturday morning.",
   "At 8:00 a.m., Sol Becker, the owner of the label, arrived at the studio and found the back-door window smashed and the tape vault empty. Without the masters, there is no album.",
   "The police think it was a break-in. You’re not so sure. Five people knew where the tapes were, and all five had a reason to want them."
  ],
  "how": [
   "Read the case file, then interview the five suspects. Your teacher plays all of them.",
   "Open the evidence one piece at a time. After each one, say what must have happened, what can’t have happened and what might have happened.",
   "Put the night in order, then test your deductions.",
   "Make your accusation: who, why and how. Then the truth is revealed."
  ],
  "kit": [
   {
    "t": "Asking questions",
    "p": [
     "Where were you between midnight and two?",
     "Who can confirm that?",
     "Why didn’t you mention…?",
     "How do you explain…?"
    ]
   },
   {
    "t": "Reporting",
    "p": [
     "He claimed he had been at home.",
     "She insisted she’d never touched the key.",
     "According to the baker, …",
     "He admitted that…"
    ]
   },
   {
    "t": "Deducing",
    "p": [
     "Someone must have used a key.",
     "It can’t have been a real break-in.",
     "She might have planned it.",
     "That doesn’t add up."
    ]
   },
   {
    "t": "Accusing",
    "p": [
     "Let’s go back to the night of…",
     "Only one person had both the motive and the key.",
     "You thought nobody would notice that…",
     "The tapes never left your hands."
    ]
   }
  ],
  "suspects": [
   {
    "id": "delilah",
    "name": "Delilah Grace",
    "role": "The singer, 34",
    "about": "The voice of Midnight Velvet. Her contract says the label owns her masters, and she’s been fighting it for months.",
    "alibi": "I was at the after-party at the Flame Lounge all night. Half of Detroit saw me.",
    "ask": [
     "Who owns your recordings?",
     "What time did you leave the party?",
     "Have you spoken to a lawyer about your masters?",
     "When did you last see the tapes?"
    ],
    "secret": "You hired a lawyer to win back your masters, and you told friends you’d “take them back one way or another”. But you never left the Flame Lounge until 3 a.m. A newspaper photographer took pictures of you there. You’re proud and dramatic, and you hate Sol."
   },
   {
    "id": "leon",
    "name": "Leon “Sticks” Carter",
    "role": "The drummer, 41",
    "about": "Twenty years on the Detroit scene. Everybody knows he owes money to the wrong people.",
    "alibi": "I went home after the session and went straight to bed.",
    "ask": [
     "How much money do you owe?",
     "Did anyone offer you money for the tapes?",
     "Where exactly were you at eleven?",
     "Do you have a key to the studio?"
    ],
    "secret": "You lied about going home. At 11:00 you met a bootlegger at Rosie’s Diner who offered you $5,000 for the tapes. You said no and left at 12:30, ashamed. You don’t have a key to anything. Admit the diner only if he pushes about the money or the waitress."
   },
   {
    "id": "marcus",
    "name": "Marcus Reid",
    "role": "The producer, 38",
    "about": "He made Midnight Velvet sound the way it does. Last month Sol cut his royalties in half.",
    "alibi": "I finished the final mix with Nina, we locked the vault together at 11:40, and I drove home.",
    "ask": [
     "What did you say about Sol last week?",
     "Who saw you lock the vault?",
     "What did you do after you got home?",
     "Is there any other copy of the album?"
    ],
    "secret": "Last week you said, in front of everyone, “I’d burn those tapes before I let Sol make a cent.” You didn’t steal them. But you secretly made a full safety copy of the album, which is at your apartment, labelled “Do not tell Sol”. Only admit the copy if he asks directly about copies."
   },
   {
    "id": "nina",
    "name": "Nina Alvarez",
    "role": "The sound engineer, 29",
    "about": "The only person besides Sol with a key to the tape vault. Careful, quiet, and very nervous today.",
    "alibi": "Marcus and I locked the vault at 11:40. I went home, and my roommate saw me come in.",
    "ask": [
     "Who has a key to the vault?",
     "Where was your key all night?",
     "Did you leave the key anywhere?",
     "Did anything strange happen during the session?"
    ],
    "secret": "At 10:50 you left your key on your desk and went up to the roof for twenty minutes. You’re terrified someone used it. But at 11:40 you and Marcus locked the final reel in the vault together, so the tapes were still there. You got home at 12:10 with your key."
   },
   {
    "id": "sol",
    "name": "Sol Becker",
    "role": "Owner of Velvet Room Records, 56",
    "about": "He discovered the theft and called the police. He says this album was going to save his label.",
    "alibi": "I was at home with my wife all night. I came in at eight and found the window smashed.",
    "ask": [
     "How is the label doing financially?",
     "Who has keys to the vault?",
     "Are the tapes insured?",
     "What car do you drive?"
    ],
    "secret": "You are the thief. The label is bankrupt. Four weeks ago you insured the masters for $250,000. At 1:35 a.m. you drove your white Cadillac to the alley, opened the vault with your own key, carried the tapes out in a guitar case and broke the back-door window from the inside. The tapes are at your lake house. Stay calm and charming. Only break if he connects the glass, the key, the insurance and the car."
   }
  ],
  "evidence": [
   {
    "t": "The broken window",
    "text": "The glass from the back-door window is lying in the alley, outside the building. There is almost no glass on the floor inside.",
    "ask": "What does that tell you about the break-in?",
    "means": "The window was broken from the inside. The ‘break-in’ was staged by someone already in the building."
   },
   {
    "t": "The vault",
    "text": "The tape vault has a heavy steel door. There are no marks on the lock and nothing was forced. Only two keys exist: Nina’s and Sol’s.",
    "means": "Whoever took the tapes used a key."
   },
   {
    "t": "The mix notes",
    "text": "Marcus’s session notes, signed by both Marcus and Nina: “Final reel placed in vault. Vault locked. 11:40 p.m.”",
    "means": "The tapes were still in the vault at 11:40, so anything that happened before then doesn’t matter."
   },
   {
    "t": "The Flame Lounge photos",
    "text": "A newspaper photographer took pictures at the after-party, across town. Delilah is in a photo at 12:30 and in another at 1:45, singing on a table.",
    "means": "Delilah can’t have been at the studio at 1:35."
   },
   {
    "t": "Rosie’s Diner",
    "text": "A waitress remembers Leon sitting with a man known for selling bootleg records, from 11:00 to 12:30. She heard Leon say, “Forget it. I’m not a thief.” He left alone, on foot.",
    "means": "Leon lied about going home, but he refused the offer, and he has no key and no car."
   },
   {
    "t": "The baker",
    "text": "A baker who starts work at 1:30 a.m. next door saw a long white Cadillac park in the alley at 1:35. A man carried a guitar case to the trunk. She didn’t see his face.",
    "means": "Sol drives a white Cadillac. Marcus drives a green Volkswagen Beetle; Leon and Nina don’t have cars."
   },
   {
    "t": "Sol’s office",
    "text": "In Sol’s desk: an insurance policy dated four weeks ago, covering the Midnight Velvet master tapes for $250,000. Next to it, a bank statement: $3,200 left, and two unpaid bills from the pressing plant.",
    "means": "The motive: the label was broke, and the tapes were worth more stolen than released."
   },
   {
    "t": "A box in Marcus’s apartment",
    "text": "The police find a reel box at Marcus’s place: a full copy of Midnight Velvet, labelled “Safety copy · Do not tell Sol”.",
    "means": "Suspicious at first, but Marcus didn’t need to steal the masters: he had his own copy. And it means the album can still be saved."
   }
  ],
  "timeline": [
   "Nina leaves her vault key on her desk and goes up to the roof.",
   "Leon sits down with a bootlegger at Rosie’s Diner.",
   "Marcus and Nina lock the final reel in the vault.",
   "Nina gets home with her key.",
   "Delilah is photographed at the Flame Lounge.",
   "A white Cadillac parks in the alley behind the studio.",
   "The back-door window is broken from the inside.",
   "Sol Becker calls the police to report a break-in."
  ],
  "deduce": [
   {
    "s": "The thief ___ broken in through the back door.",
    "a": 2,
    "why": "The glass fell outside, so the window was broken from the inside."
   },
   {
    "s": "Whoever took the tapes ___ used a key.",
    "a": 0,
    "why": "The lock wasn’t forced, and only two keys exist."
   },
   {
    "s": "Nina ___ taken the tapes while she was on the roof.",
    "a": 2,
    "why": "The tapes were still in the vault at 11:40."
   },
   {
    "s": "Delilah ___ been at the studio at 1:35.",
    "a": 2,
    "why": "She was photographed across town at 12:30 and 1:45."
   },
   {
    "s": "Leon ___ been desperate for money.",
    "a": 0,
    "why": "He owes money to dangerous people and he met a bootlegger."
   },
   {
    "s": "Marcus ___ made the safety copy before the night of the theft.",
    "a": 0,
    "why": "The masters were gone by the morning, so the copy was made earlier."
   },
   {
    "s": "The man in the alley ___ been Sol.",
    "a": 1,
    "why": "The car matches, but the baker didn’t see his face. You need more evidence."
   },
   {
    "s": "Sol ___ known the tapes were insured.",
    "a": 0,
    "why": "The policy was in his own desk, dated four weeks earlier."
   }
  ],
  "options": {
   "who": [
    "Delilah Grace",
    "Leon Carter",
    "Marcus Reid",
    "Nina Alvarez",
    "Sol Becker"
   ],
   "why": [
    "She wanted to own her own music",
    "He needed money to pay his debts",
    "He was angry that his royalties were cut",
    "She was afraid of being blamed for leaving her key",
    "The label was broke and the tapes were insured for $250,000"
   ],
   "how": [
    "Used his own vault key, carried the tapes out in a guitar case and broke the window from the inside",
    "Took Nina’s key from her desk while she was on the roof",
    "Broke the back window from the alley and forced the vault open",
    "Hid in the studio after the session and walked out with the tapes in the morning"
   ]
  },
  "answer": {
   "who": 4,
   "why": 4,
   "how": 0
  },
  "solution": [
   "Sol Becker stole his own master tapes.",
   "Velvet Room Records was bankrupt. Four weeks earlier, Sol had insured the Midnight Velvet masters for $250,000: more than the album could ever earn him. At 1:35 a.m. he drove his white Cadillac into the alley, opened the vault with his own key, carried the tapes out in a guitar case, and smashed the back-door window from the inside to make it look like a break-in.",
   "In the morning he ‘discovered’ the theft and called the police himself. But the glass was in the alley, the lock hadn’t been forced, and only he and Nina had keys, and Nina had been at home since 12:10.",
   "Delilah wanted her music back, Leon needed money, and Marcus had said he’d burn the tapes. Everyone had a motive; only Sol had the key, the car and the insurance policy. And thanks to Marcus’s secret safety copy, Midnight Velvet will be released after all."
  ],
  "sections": [
   {
    "id": "case",
    "t": "The case",
    "min": 10,
    "blurb": "The case file, the rules and the detective’s phrasebook",
    "intro": "Detroit, 1974. A comeback album is finished, and its master tapes have vanished. You’re the detective.",
    "task": "Warm up",
    "talk": [
     "Why are master tapes so valuable? Who should own them: the artist or the label?",
     "Read the case file. What’s your first theory?"
    ],
    "push": [
     "Ask him to write down a first guess now. Compare at the end."
    ]
   },
   {
    "id": "suspects",
    "t": "The suspects",
    "min": 35,
    "blurb": "Five suspects to interrogate",
    "intro": "Interview each suspect. Your teacher plays all five. Ask, push and catch the lies. Mark how suspicious each one is, and take notes.",
    "task": "Interrogation",
    "talk": [
     "Interview each suspect for about five minutes.",
     "After each interview, report what they claimed: “She insisted that…”",
     "Who are you most suspicious of now, and why?"
    ],
    "timer": [
     [
      "Interview",
      300
     ],
     [
      "Follow-up",
      120
     ]
    ],
    "push": [
     "Give each suspect a voice: Delilah dramatic, Leon ashamed, Marcus arrogant, Nina nervous, Sol warm and helpful.",
     "Only reveal secrets when he asks the right question.",
     "After each interview, make him report it: “He claimed he had…”"
    ]
   },
   {
    "id": "evidence",
    "t": "The evidence",
    "min": 30,
    "blurb": "Eight pieces of evidence, one at a time",
    "intro": "Open the evidence one piece at a time. After each one, say what must have happened, what can’t have happened and what might have happened.",
    "task": "Think out loud",
    "talk": [
     "After each piece: one must have, one can’t have and one might have.",
     "Which suspects can you clear now? Why?",
     "Whose story has changed since the interviews?"
    ],
    "timer": [
     [
      "Think",
      60
     ]
    ],
    "push": [
     "Don’t confirm or deny his theories. Ask: “Are you sure? What else could explain it?”",
     "If he suspects Sol too early, defend him: “He called the police himself!”"
    ]
   },
   {
    "id": "timeline",
    "t": "The timeline",
    "min": 12,
    "blurb": "Put the night in order",
    "intro": "Put the events of the night in the right order. The times are all in the evidence.",
    "talk": [
     "Tell the story of the night: While Delilah was singing at the Flame Lounge, …",
     "By the time Sol called the police, what had already happened?"
    ],
    "push": [
     "Push past continuous and past perfect."
    ]
   },
   {
    "id": "deduce",
    "t": "Deductions",
    "min": 13,
    "blurb": "must have, can’t have or might have?",
    "intro": "Choose the right modal for each sentence.",
    "talk": [
     "Make three more deductions of your own about the case.",
     "Now report three things the suspects told you, and say which were lies."
    ],
    "push": [
     "Watch for “must have took” → “must have taken”."
    ]
   },
   {
    "id": "accuse",
    "t": "The accusation",
    "min": 15,
    "blurb": "Who, why and how",
    "intro": "Time to name the thief. Choose who, why and how. Then make your speech, like the detective in the last scene of a film.",
    "task": "The final speech",
    "talk": [
     "Gather everyone in the studio: explain what happened, step by step, and name the thief.",
     "Use the evidence: “It must have been… because…, and it can’t have been… because…”"
    ],
    "timer": [
     [
      "The speech",
      150
     ]
    ],
    "push": [
     "Play the accused: deny it, get angry, threaten to sue. Make him prove it with evidence before he reveals the truth."
    ]
   }
  ]
 },
 "plan": {
  "min": 120,
  "steps": [
   {
    "sec": "case",
    "min": 10,
    "tip": "Talk about who should own masters. He writes a first guess."
   },
   {
    "sec": "suspects",
    "min": 35,
    "tip": "You play the five suspects. Use the secrets."
   },
   {
    "sec": "evidence",
    "min": 30,
    "tip": "One piece at a time: must have / can’t have / might have."
   },
   {
    "sec": "timeline",
    "min": 12,
    "tip": "Past continuous and past perfect."
   },
   {
    "sec": "deduce",
    "min": 13,
    "tip": "Quick drill, then reported speech about the suspects."
   },
   {
    "sec": "accuse",
    "min": 15,
    "tip": "His final speech. Defend yourself as the accused."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 5,
    "tip": "Compare the result with his first guess. Then: who should own the masters now?"
   }
  ],
  "homework": "Write the newspaper story in 250 words: what happened that night, how the detective solved it, and what each suspect had been hiding. Report at least three things the suspects said."
 }
};
