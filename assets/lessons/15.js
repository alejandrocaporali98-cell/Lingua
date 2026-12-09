// Lesson 15 · Who Stole the Trophy? (Emiliano · A2 · Racing) · a detective game
window.CLASE = {
 "id": "15",
 "titulo": "Who Stole the Trophy?",
 "nivel": "A2",
 "color": "#b45309",
 "icono": "flag",
 "tema": "Monaco, Sunday night. The winner’s golden trophy disappears from the motorhome. Ask questions, find the clues and catch the thief.",
 "objetivos": [
  "Ask and answer about the past: Where were you? What were you doing?",
  "Past simple and was / were: I went…, I saw…, I was…",
  "Give reasons: I think it was… because…"
 ],
 "mystery": {
  "title": "Who Stole the Trophy?",
  "kind": "A detective game",
  "culprit": "thief",
  "ddOpts": [
   "True",
   "Maybe",
   "False"
  ],
  "ddRule": "True = the clues prove it. False = the clues prove it didn’t happen. Maybe = it’s possible, but we don’t know.",
  "evAsk": "What does this clue tell you? Who is it good or bad for?",
  "file": [
   [
    "When",
    "Sunday night, after the Monaco Grand Prix"
   ],
   [
    "Where",
    "The Rossa Corse motorhome, in the paddock"
   ],
   [
    "What",
    "The golden winner’s trophy"
   ],
   [
    "Last seen",
    "6:00 p.m., in a glass box"
   ]
  ],
  "story": [
   "Today Luca Bianchi won the Monaco Grand Prix for the Rossa Corse team. At six o’clock, the team put his golden trophy in a glass box in the motorhome.",
   "At ten o’clock, the team boss opened the door. The glass box was empty! The trophy wasn’t there.",
   "Four people were near the motorhome tonight. One of them is the thief. You’re the detective!"
  ],
  "how": [
   "Read the case file. Then ask the four suspects questions. Your teacher plays them all.",
   "Open the clues one by one. Say what each clue tells you.",
   "Put the night in order, then say True, Maybe or False.",
   "Say who took the trophy, why and how. Then see the truth!"
  ],
  "kit": [
   {
    "t": "Asking",
    "p": [
     "Where were you at nine o’clock?",
     "What were you doing?",
     "Who were you with?",
     "Did you see the trophy?"
    ]
   },
   {
    "t": "Answering",
    "p": [
     "I was at…",
     "I wasn’t in…",
     "I went to…",
     "I saw…"
    ]
   },
   {
    "t": "Thinking",
    "p": [
     "I think it was… because…",
     "It wasn’t… because…",
     "Maybe…",
     "That’s strange!"
    ]
   },
   {
    "t": "Accusing",
    "p": [
     "It was you!",
     "You took the trophy because…",
     "First you…, then you…"
    ]
   }
  ],
  "suspects": [
   {
    "id": "luca",
    "name": "Luca Bianchi",
    "role": "The winner, 24",
    "about": "He won the race today. He’s happy, famous and very busy. People say he never says thank you to his mechanics.",
    "alibi": "I went to a party on a yacht at half past eight. I was there all night!",
    "ask": [
     "Where was the party?",
     "Who was with you?",
     "When did you last see the trophy?",
     "Do you say thank you to your mechanics?"
    ],
    "secret": "You’re innocent. You were at the yacht party from 8:30 until midnight, and there are lots of photos. You love the trophy and you’re very angry. If he asks about the mechanics, say: “Thank you? They’re paid to work!”"
   },
   {
    "id": "mia",
    "name": "Mia Torres",
    "role": "Team boss of Apex Racing, 45",
    "about": "Her driver crashed on lap 30. She was very angry with Luca after the race.",
    "alibi": "I was in my office. I was on the phone for a long time.",
    "ask": [
     "Who were you talking to?",
     "Why were you angry with Luca?",
     "Did you go to the Rossa Corse motorhome?",
     "What time did the call finish?"
    ],
    "secret": "You’re innocent. From 9:05 to 9:45 you were on the phone with a journalist, complaining about the crash. You don’t like Luca at all, so you’re a bit rude to the detective."
   },
   {
    "id": "sam",
    "name": "Sam Walker",
    "role": "Rossa Corse mechanic, 31",
    "about": "Ten years with the team. He worked all weekend on Luca’s car.",
    "alibi": "I was in the garage. I was cleaning the tools.",
    "ask": [
     "Did you go to the yacht party?",
     "Can you turn off the cameras?",
     "What were you doing at 9:20?",
     "How do you feel about Luca?"
    ],
    "secret": "You’re the thief! Luca never says thank you, and he didn’t invite the mechanics to the party. At 9:15 you turned off the camera (you know the password), took the trophy, put it inside a big tyre and carried it to the garage at 9:20. You only wanted Luca to look for it. Be nervous. Only confess if he connects the camera, the oil, the video and the note."
   },
   {
    "id": "nina",
    "name": "Nina Park",
    "role": "TV reporter, 28",
    "about": "She wants a big story for the news. She was in the paddock all evening.",
    "alibi": "I was in the pit lane. I was filming an interview.",
    "ask": [
     "Who did you interview?",
     "What time did you finish?",
     "Did you see anything strange?",
     "Can I see your video?"
    ],
    "secret": "You’re innocent. You filmed an interview from 9:00 to 9:40. You didn’t notice it, but at 9:20 your video shows Sam carrying a big tyre behind you. Only show the video if he asks to see it."
   }
  ],
  "evidence": [
   {
    "t": "The glass box",
    "text": "The glass box isn’t broken. Someone opened it. There’s black oil on the glass.",
    "means": "Who has oil on their hands? Mechanics!"
   },
   {
    "t": "The camera",
    "text": "The camera in the motorhome stopped at 9:15. Someone turned it off. Only people from the Rossa Corse team know the password.",
    "means": "The thief is from the team: Luca or Sam. Mia and Nina don’t know the password."
   },
   {
    "t": "Party photos",
    "text": "Photos from the yacht party show Luca at 9:00, at 9:30 and at 10:00. The yacht is far from the paddock.",
    "means": "Luca was at the party. He didn’t take it."
   },
   {
    "t": "Mia’s phone",
    "text": "Mia’s phone shows a call with a journalist from 9:05 to 9:45.",
    "means": "Mia was on the phone in her office. Her story is true."
   },
   {
    "t": "Nina’s video",
    "text": "Nina’s interview video is from 9:00 to 9:40. At 9:20, behind her, a man in a Rossa Corse shirt is carrying a big tyre.",
    "means": "Why is a mechanic carrying a tyre at night? The race is finished! It’s Sam."
   },
   {
    "t": "A note in a locker",
    "text": "In Sam’s locker: “Luca never says thank you. And no party for the mechanics! Tonight he can look for his trophy.”",
    "means": "The reason: Sam was angry with Luca."
   },
   {
    "t": "The heavy tyre",
    "text": "In the garage, there’s one tyre that is very, very heavy. Someone put tape on it.",
    "means": "The trophy is inside the tyre!"
   }
  ],
  "timeline": [
   "The race finished and Luca won.",
   "The team put the trophy in a glass box.",
   "Luca went to a party on a yacht.",
   "Nina started her interview in the pit lane.",
   "Mia started a long phone call.",
   "Someone turned off the camera.",
   "A man carried a big tyre through the pit lane.",
   "The team boss saw the empty glass box."
  ],
  "deduce": [
   {
    "s": "Luca was on the yacht at 9:30.",
    "a": 0,
    "why": "The party photos show him there."
   },
   {
    "s": "Mia was on the phone at 9:15.",
    "a": 0,
    "why": "Her call was from 9:05 to 9:45."
   },
   {
    "s": "Nina took the trophy.",
    "a": 2,
    "why": "She was filming her interview, and she doesn’t know the camera password."
   },
   {
    "s": "Someone from the team turned off the camera.",
    "a": 0,
    "why": "Only the team knows the password."
   },
   {
    "s": "Mia wanted Luca to lose the trophy.",
    "a": 1,
    "why": "She was angry, but we don’t know that."
   },
   {
    "s": "Luca took his own trophy.",
    "a": 2,
    "why": "He was at the party all night."
   },
   {
    "s": "Sam was in the pit lane at 9:20.",
    "a": 0,
    "why": "Nina’s video shows him with the tyre."
   },
   {
    "s": "Sam was happy with Luca.",
    "a": 2,
    "why": "His note says Luca never says thank you."
   }
  ],
  "options": {
   "who": [
    "Luca Bianchi",
    "Mia Torres",
    "Sam Walker",
    "Nina Park"
   ],
   "why": [
    "He wanted to sell it",
    "She was angry because her driver crashed",
    "He was angry because Luca never says thank you",
    "She wanted a big story for TV"
   ],
   "how": [
    "He turned off the camera and hid the trophy in a tyre",
    "She broke the glass box and ran to her car",
    "He took it to the yacht in a bag",
    "She hid it in her TV camera"
   ]
  },
  "answer": {
   "who": 2,
   "why": 2,
   "how": 0
  },
  "solution": [
   "Sam Walker, the mechanic, took the trophy.",
   "Luca never said thank you to the mechanics, and he didn’t invite them to the party. Sam was very angry. At 9:15 he turned off the camera with the team password, opened the glass box with his oily hands and took the trophy.",
   "He put it inside a big tyre and carried it to the garage at 9:20. But Nina was filming, and he was in her video!",
   "Sam didn’t want to sell it. He only wanted Luca to look for it. In the end, Luca found his trophy, and he said “thank you” to his mechanics for the first time."
  ],
  "sections": [
   {
    "id": "case",
    "t": "The case",
    "min": 6,
    "blurb": "The case file and the detective’s phrases",
    "intro": "Monaco, Sunday night. The golden trophy is gone, and you’re the detective!",
    "task": "Warm up",
    "talk": [
     "What do you know about Monaco?",
     "Read the case file. Who do you think took the trophy? Why?"
    ],
    "push": [
     "Ask him to write a first guess. Compare at the end."
    ]
   },
   {
    "id": "suspects",
    "t": "The suspects",
    "min": 18,
    "blurb": "Four suspects to question",
    "intro": "Ask each suspect questions. Your teacher plays all four. Mark how suspicious each one is, and take notes.",
    "task": "Questions",
    "talk": [
     "Ask each suspect three or four questions.",
     "After each one, say: I think he / she is innocent or suspicious, because…"
    ],
    "timer": [
     [
      "Questions",
      180
     ]
    ],
    "push": [
     "Give each suspect a voice: Luca proud, Mia rude, Sam nervous, Nina friendly.",
     "Correct “Where you were?” → “Where were you?”, and “Did you saw?” → “Did you see?”"
    ]
   },
   {
    "id": "evidence",
    "t": "The clues",
    "min": 14,
    "blurb": "Seven clues, one at a time",
    "intro": "Open the clues one by one. What does each clue tell you?",
    "task": "Think out loud",
    "talk": [
     "For every clue: “This clue tells me that…”",
     "Who is innocent now? How do you know?"
    ],
    "push": [
     "Don’t say yes or no to his ideas. Ask: “Are you sure? Why?”"
    ]
   },
   {
    "id": "timeline",
    "t": "The night",
    "min": 8,
    "blurb": "Put the night in order",
    "intro": "Put the events of the night in the right order.",
    "talk": [
     "Tell the story of the night: First, … Then, … After that, … Finally, …"
    ],
    "push": [
     "Past simple: finished, put, went, started, turned off, carried, saw."
    ]
   },
   {
    "id": "deduce",
    "t": "True, maybe or false?",
    "min": 6,
    "blurb": "Check your ideas",
    "intro": "Read each sentence. Is it true, maybe true, or false? Use the clues!",
    "talk": [
     "Say why for every answer: “It’s false, because…”"
    ]
   },
   {
    "id": "accuse",
    "t": "Catch the thief",
    "min": 6,
    "blurb": "Who, why and how",
    "intro": "Choose who took the trophy, why and how. Then say it like a real detective!",
    "task": "Your speech",
    "talk": [
     "Tell everyone: “It was you! First you…, then you…”",
     "Use the clues: the oil, the camera, the video and the note."
    ],
    "timer": [
     [
      "Your speech",
      90
     ]
    ],
    "push": [
     "Play the thief: say “It wasn’t me!” and make him show the clues."
    ]
   }
  ]
 },
 "plan": {
  "min": 60,
  "steps": [
   {
    "sec": "case",
    "min": 6,
    "tip": "Read the case together. He writes a first guess."
   },
   {
    "sec": "suspects",
    "min": 18,
    "tip": "You play the four suspects. Use the secrets. Push past questions with was / were and did."
   },
   {
    "sec": "evidence",
    "min": 14,
    "tip": "One clue at a time: “This clue tells me that…”"
   },
   {
    "sec": "timeline",
    "min": 8,
    "tip": "He tells the night with first, then, after that, finally."
   },
   {
    "sec": "deduce",
    "min": 6,
    "tip": "True, maybe or false, always with because."
   },
   {
    "sec": "accuse",
    "min": 6,
    "tip": "His detective speech. Defend yourself as Sam."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 2,
    "tip": "Compare with his first guess."
   }
  ],
  "homework": "Write the story of the night in 80 words, in the past: what Sam did, and how the detective found the trophy. Use first, then, after that and finally."
 }
};
