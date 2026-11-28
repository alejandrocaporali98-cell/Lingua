// Lesson 308 · Festival Season (Derek · C1 · Cinema) · a film festival game
window.CLASE = {
 "id": "308",
 "titulo": "Festival Season",
 "nivel": "C1",
 "color": "#854d0e",
 "icono": "trophy",
 "tema": "Take one of your films to an international festival. Choose the festival and the cut, survive the press, walk the red carpet, sell the film and wait for the jury.",
 "objetivos": [
  "Talk about your own work with confidence: what it’s about and why you made it",
  "Handle difficult questions diplomatically: That’s a fair question… / I’d rather not…",
  "Report what critics and journalists said: She said the film was… / He asked whether…"
 ],
 "studio": {
  "budget": 2,
  "tune": {"craft": 2.9},
  "name": "A film festival game",
  "cardsText": "Choose the festival, the cut, your team, your look and the deal",
  "labels": {
   "craft": "Craft",
   "hype": "Buzz",
   "risk": "Risk",
   "fit": "Fits this festival ✓",
   "fitKey": "fest"
  },
  "prevList": [
   {
    "id": "306",
    "label": "your first film"
   },
   {
    "id": "307",
    "label": "your sequel"
   }
  ],
  "prevNone": "No films yet? Imagine you’ve just finished a film you’re proud of. Today, it goes to a festival.",
  "how": [
   "You have $2 million for the festival campaign: travel, team, publicity.",
   "Distribution deals at the film market pay you money.",
   "Cards add Craft, Buzz or Risk. Cards that fit the festival you choose get a bonus.",
   "At every stage, speak: interviews, press conferences and a Q&A. Your teacher plays the journalists.",
   "On the last night, the jury decides."
  ],
  "kit": [
   {
    "t": "Talking about your film",
    "p": [
     "It’s a film about…",
     "What drew me to this story was…",
     "I wanted the audience to feel…",
     "It started with one image:…"
    ]
   },
   {
    "t": "Difficult questions",
    "p": [
     "That’s a fair question.",
     "I’d rather not give away the ending.",
     "I see why you’d say that, but…",
     "I’ll let the film speak for itself."
    ]
   },
   {
    "t": "Reporting what people said",
    "p": [
     "She said the film was…",
     "He asked whether I…",
     "The critic claimed that…",
     "They told me not to…"
    ]
   }
  ],
  "stages": [
   {
    "id": "brief",
    "kind": "brief",
    "t": "The brief",
    "min": 5,
    "blurb": "Your films so far, the rules and the phrasebook",
    "intro": "A letter arrives: your film has been selected. In two weeks, you fly to the festival.",
    "task": "Warm up",
    "talk": [
     "Which film festival would you most like to go to, and why?",
     "Which film became famous because of a festival?"
    ],
    "push": [
     "Keep it short. The game starts on the next screen."
    ]
   },
   {
    "id": "entry",
    "kind": "pick",
    "t": "The selection",
    "min": 12,
    "blurb": "The festival and the film you bring",
    "intro": "Choose the festival, and the film you’re taking there. Then write the line that will appear in the festival programme.",
    "inputs": [
     {
      "key": "title",
      "label": "Title of the film",
      "ph": "One of your films, or a new one"
     },
     {
      "key": "logline",
      "label": "The line in the festival programme",
      "long": true,
      "ph": "One sentence that makes people want to see it"
     }
    ],
    "slots": [
     {
      "key": "fest",
      "label": "Festival",
      "hint": "This decides which cards fit later.",
      "options": [
       {
        "id": "europe",
        "name": "The Riviera Film Festival",
        "role": "Prestige · Europe",
        "cost": 0.6,
        "desc": "The most prestigious festival in the world. Critics are brutal, and a prize here changes a career.",
        "craft": 2,
        "hype": 1,
        "risk": 1,
        "fit": []
       },
       {
        "id": "indie",
        "name": "Summit Indie Festival",
        "role": "Independent cinema · USA",
        "cost": 0.4,
        "desc": "Snow, mountains and the people who buy independent films.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": []
       },
       {
        "id": "genre",
        "name": "Midnight Fest",
        "role": "Genre films",
        "cost": 0.3,
        "desc": "Horror, sci-fi and the wildest audiences in the world. They scream, they cheer, they boo.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": []
       },
       {
        "id": "mx",
        "name": "Sierra Madre Film Festival",
        "role": "Latin American cinema · Mexico",
        "cost": 0.2,
        "desc": "A growing festival in Mexico: smaller, warmer and full of Latin American buyers.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": []
       }
      ]
     },
     {
      "key": "film",
      "label": "The film you bring",
      "options": [
       {
        "id": "first",
        "name": "Your first film",
        "role": "The original",
        "cost": 0,
        "desc": "The film that started it all. Critics already know it.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "europe",
         "indie"
        ]
       },
       {
        "id": "sequel",
        "name": "Your sequel",
        "role": "Part two",
        "cost": 0,
        "desc": "Bigger and louder. Festivals rarely choose sequels, which makes it news.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": [
         "genre"
        ]
       },
       {
        "id": "short",
        "name": "A new short film",
        "role": "Twenty minutes",
        "cost": 0.3,
        "desc": "Made just for the festival. Festivals love discovering new voices.",
        "craft": 2,
        "hype": 0,
        "risk": 1,
        "fit": [
         "indie",
         "mx",
         "europe"
        ]
       }
      ]
     }
    ],
    "task": "Present it",
    "talk": [
     "Read the programme line out loud. Then introduce the film in sixty seconds.",
     "Why this festival? What kind of audience are you hoping for?",
     "What would winning here mean for your career?"
    ],
    "push": [
     "Ask: “Why should a festival choose your film over two thousand others?”",
     "Listen for: It’s a film about… / What drew me to this story was…"
    ]
   },
   {
    "id": "cut",
    "kind": "pick",
    "t": "The festival cut",
    "min": 10,
    "blurb": "Which version, and how it sounds",
    "intro": "Festivals see the film on a giant screen with perfect sound. Which version do you show them?",
    "slots": [
     {
      "key": "version",
      "label": "Version",
      "options": [
       {
        "id": "full",
        "name": "The full director’s cut",
        "role": "2 hours 40",
        "cost": 0.2,
        "desc": "Every scene you love. Critics will either worship it or check their watches.",
        "craft": 2,
        "hype": 0,
        "risk": 1,
        "fit": [
         "europe"
        ]
       },
       {
        "id": "tight",
        "name": "A tight festival cut",
        "role": "1 hour 45",
        "cost": 0.15,
        "desc": "Faster, sharper and easier to love.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "indie",
         "mx"
        ]
       },
       {
        "id": "newend",
        "name": "A new ending, just for the festival",
        "role": "Surprise",
        "cost": 0.3,
        "desc": "Nobody has seen this ending. It could be the talk of the festival.",
        "craft": 1,
        "hype": 1,
        "risk": 2,
        "fit": [
         "genre"
        ]
       }
      ]
     },
     {
      "key": "sound",
      "label": "Final touches",
      "options": [
       {
        "id": "mix",
        "name": "A new sound mix for the big screen",
        "role": "Cinema sound",
        "cost": 0.2,
        "desc": "Every footstep and every silence, perfect.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "europe",
         "genre"
        ]
       },
       {
        "id": "subs",
        "name": "Subtitles in five languages",
        "role": "International",
        "cost": 0.1,
        "desc": "Buyers from every country can follow it.",
        "craft": 0,
        "hype": 1,
        "risk": 0,
        "fit": [
         "europe",
         "mx"
        ]
       },
       {
        "id": "ready",
        "name": "Nothing: it’s ready",
        "role": "Free",
        "cost": 0,
        "desc": "It’s finished. Probably.",
        "craft": 0,
        "hype": 0,
        "risk": 1,
        "fit": []
       }
      ]
     }
    ],
    "talk": [
     "Which version are you showing, and what did you have to cut?",
     "Is there a scene you’d never cut, whatever happens? Describe it.",
     "Long films: art or self-indulgence? Defend your position."
    ],
    "push": [
     "“Two hours forty? The audience will leave. Cut forty minutes.” Make him defend it."
    ]
   },
   {
    "id": "team",
    "kind": "pick",
    "t": "Your team",
    "min": 10,
    "blurb": "Sales agent and publicist",
    "intro": "Nobody wins a festival alone. Who sells your film to buyers, and who gets journalists to watch it?",
    "slots": [
     {
      "key": "agent",
      "label": "Sales agent",
      "options": [
       {
        "id": "lefevre",
        "name": "Margot Lefèvre",
        "role": "Veteran sales agent",
        "cost": 0.4,
        "desc": "She has sold films to forty countries. Buyers answer her calls.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "europe",
         "mx"
        ]
       },
       {
        "id": "park",
        "name": "Jay Park",
        "role": "Independent film specialist",
        "cost": 0.25,
        "desc": "Knows every small distributor and every streaming buyer.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "indie",
         "genre"
        ]
       },
       {
        "id": "selfsell",
        "name": "Sell it yourself",
        "role": "Free",
        "cost": 0,
        "desc": "You know the film better than anyone. You don’t know the buyers.",
        "craft": 0,
        "hype": 0,
        "risk": 1,
        "fit": []
       }
      ]
     },
     {
      "key": "publicist",
      "label": "Publicist",
      "options": [
       {
        "id": "top",
        "name": "A top publicist",
        "role": "Front-page coverage",
        "cost": 0.3,
        "desc": "She gets you interviews with the biggest magazines.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "europe"
        ]
       },
       {
        "id": "social",
        "name": "A social media team",
        "role": "Clips and buzz",
        "cost": 0.15,
        "desc": "Short clips, behind-the-scenes posts and a lot of noise.",
        "craft": 0,
        "hype": 1,
        "risk": 1,
        "fit": [
         "genre",
         "indie"
        ]
       },
       {
        "id": "nopr",
        "name": "No publicist",
        "role": "Free",
        "cost": 0,
        "desc": "Let the film find its audience. If anyone finds it.",
        "craft": 0,
        "hype": -1,
        "risk": 0,
        "fit": []
       }
      ]
     }
    ],
    "talk": [
     "Who is on your team, and why them?",
     "Role-play: you meet a buyer for one minute in a lift. Sell the film.",
     "How do you feel about publicity? Necessary evil, or part of the art?"
    ],
    "push": [
     "Be the buyer in the lift: “You have sixty seconds. Why should I buy it?”"
    ]
   },
   {
    "id": "press",
    "kind": "events",
    "t": "Press day",
    "min": 15,
    "blurb": "Three difficult moments with journalists",
    "intro": "Twenty interviews in one day. Three moments go badly. Decide how to handle each one, then answer as you would in the interview.",
    "events": [
     {
      "id": "money",
      "when": "Interview 4",
      "t": "“Isn’t this just about money?”",
      "text": "A critic asks whether you only make films for the money, and the room goes quiet.",
      "choices": [
       {
        "t": "Admit that money matters, and explain why",
        "craft": 1
       },
       {
        "t": "Defend your work with passion",
        "hype": 1,
        "risk": 1
       },
       {
        "t": "Turn the question back on the critic",
        "hype": 2,
        "risk": 2
       }
      ]
     },
     {
      "id": "translator",
      "when": "Interview 11",
      "t": "The translator gets it wrong",
      "text": "Your answers are being translated badly. The journalist thinks you said the opposite of what you meant.",
      "choices": [
       {
        "t": "Switch to English and do the interview yourself",
        "craft": 1,
        "hype": 1
       },
       {
        "t": "Correct it politely in writing afterwards"
       },
       {
        "t": "End the interview",
        "hype": 1,
        "risk": 2
       }
      ]
     },
     {
      "id": "actor",
      "when": "Interview 17",
      "t": "Your lead calls the shoot “a nightmare”",
      "text": "Your lead actor jokes in an interview that the shoot was a nightmare. It’s trending.",
      "choices": [
       {
        "t": "Laugh it off on stage at the press conference",
        "hype": 1
       },
       {
        "t": "Release a short statement",
        "cost": 0.05
       },
       {
        "t": "Tell the real story: it was hard, and here’s why",
        "craft": 1,
        "risk": 1
       }
      ]
     }
    ],
    "task": "Answer like it’s live",
    "talk": [
     "For each moment: answer the journalist out loud, as you would at the festival.",
     "Report one of the questions to your producer: “She asked whether…”",
     "What should a director never say to the press?"
    ],
    "push": [
     "Play three different journalists: polite, aggressive and confused.",
     "Push for reported speech: He asked me whether… / She said that…"
    ]
   },
   {
    "id": "screening",
    "kind": "pick",
    "t": "The red carpet",
    "min": 12,
    "blurb": "Your look and the Q&A after the screening",
    "intro": "Tonight is the world premiere. Photographers on the red carpet, a thousand people in the cinema and a Q&A after the film.",
    "slots": [
     {
      "key": "look",
      "label": "Red carpet look",
      "options": [
       {
        "id": "tux",
        "name": "A classic tuxedo",
        "role": "Elegant",
        "cost": 0.05,
        "desc": "Timeless and safe. The photographers move on quickly.",
        "craft": 0,
        "hype": 0,
        "risk": 0,
        "fit": [
         "europe"
        ]
       },
       {
        "id": "bold",
        "name": "Something bold",
        "role": "Everyone takes a photo",
        "cost": 0.1,
        "desc": "A suit nobody will forget, for better or worse.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": [
         "genre"
        ]
       },
       {
        "id": "jeans",
        "name": "Jeans and a jacket",
        "role": "The artist",
        "cost": 0,
        "desc": "You’re here for the film, not the photos.",
        "craft": 0,
        "hype": 1,
        "risk": 1,
        "fit": [
         "indie",
         "mx"
        ]
       }
      ]
     },
     {
      "key": "qa",
      "label": "The Q&A after the screening",
      "options": [
       {
        "id": "explain",
        "name": "Explain every scene",
        "role": "Total clarity",
        "cost": 0,
        "desc": "Nobody leaves confused. Nobody leaves curious, either.",
        "craft": -1,
        "hype": 0,
        "risk": 0,
        "fit": []
       },
       {
        "id": "speak",
        "name": "Let the film speak for itself",
        "role": "Mystery",
        "cost": 0,
        "desc": "Short answers, long silences. Very festival.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "europe"
        ]
       },
       {
        "id": "story",
        "name": "Tell the story behind the film",
        "role": "Personal",
        "cost": 0,
        "desc": "Where the idea came from, and what it cost you to make it.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "indie",
         "mx"
        ]
       },
       {
        "id": "jokes",
        "name": "Answer everything with jokes",
        "role": "Entertainer",
        "cost": 0,
        "desc": "The audience laughs all the way through. The critics write it down.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": [
         "genre"
        ]
       }
      ]
     }
    ],
    "task": "The Q&A",
    "talk": [
     "Q&A: your teacher is the audience. Answer three questions about the film.",
     "Describe the moment the lights go down at your premiere. How do you feel?",
     "What’s the worst question you could get, and how would you answer it?"
    ],
    "push": [
     "Ask audience questions: “What does the last scene mean?” / “Was the story personal?”"
    ]
   },
   {
    "id": "market",
    "kind": "pick",
    "t": "The market",
    "min": 10,
    "blurb": "Who buys your film",
    "intro": "Buyers have seen the film. Here are the offers. The money is real, and so are the conditions.",
    "slots": [
     {
      "key": "deal",
      "label": "Distribution deal",
      "options": [
       {
        "id": "studio",
        "name": "A big studio, wide release",
        "role": "+$3M · 3,000 cinemas",
        "cost": -3,
        "desc": "Your film in three thousand cinemas, with a new trailer you don’t control.",
        "craft": 0,
        "hype": 3,
        "risk": 1,
        "fit": [
         "genre"
        ]
       },
       {
        "id": "stream",
        "name": "A streaming platform, worldwide",
        "role": "+$2M · 190 countries",
        "cost": -2,
        "desc": "Everyone can watch it on day one. Almost nobody will see it on a big screen.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "indie"
        ]
       },
       {
        "id": "arthouse",
        "name": "An arthouse distributor",
        "role": "+$1M · 200 cinemas",
        "cost": -1,
        "desc": "Small, careful and respected. Your film stays in cinemas for months.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "europe",
         "mx",
         "indie"
        ]
       },
       {
        "id": "wait",
        "name": "Wait for the awards first",
        "role": "No money yet",
        "cost": 0,
        "desc": "If you win, the offers will double. If you don’t…",
        "craft": 1,
        "hype": 0,
        "risk": 2,
        "fit": []
       }
      ]
     }
    ],
    "task": "Negotiate",
    "talk": [
     "Which offer did you take? What are you giving up?",
     "Negotiate with the buyer: ask for one more condition.",
     "Big screen or every screen? Defend your choice."
    ],
    "push": [
     "Be the buyer: “The offer is good for one hour only.”"
    ]
   },
   {
    "id": "premiere",
    "kind": "premiere",
    "t": "Awards night",
    "min": 13,
    "blurb": "The jury decides",
    "intro": "The last night of the festival. The jury has decided. The envelope opens…",
    "task": "Acceptance speech and press",
    "talk": [
     "Whatever happened: give your speech. Thirty seconds if you won, thirty seconds if you didn’t.",
     "Report the reviews to your mum on the phone: “The Projector said that the film was…”",
     "What would you do differently at your next festival?"
    ],
    "push": [
     "After the speech, ask: “What did the jury say to you?” He has to report it.",
     "Push reported speech: said that… / told me to… / asked whether…"
    ]
   }
  ],
  "show": {
   "top": "Official Selection",
   "topAnon": "Official Selection",
   "by": "A film by {name}",
   "byAnon": "A film by you",
   "cast": [],
   "castLabel": "",
   "sub": [
    "fest"
   ],
   "nums": [
    "Jury",
    "Audience",
    "Box office"
   ],
   "credits": [
    [
     "film",
     "Film"
    ],
    [
     "version",
     "Version"
    ],
    [
     "agent",
     "Sales agent"
    ],
    [
     "publicist",
     "Press"
    ],
    [
     "look",
     "Red carpet"
    ],
    [
     "qa",
     "Q&A"
    ],
    [
     "deal",
     "Distribution"
    ]
   ],
   "outlets": [
    "The Projector",
    "Frame by Frame",
    "Festival Daily"
   ],
   "tagline": "Programme line on the poster",
   "taglinePh": "The line the festival printed",
   "verdicts": [
    "The Grand Prize",
    "Best Director",
    "The Audience Award",
    "Booed at the premiere",
    "A Special Jury Mention",
    "Official Selection, no prize"
   ],
   "extra": [
    "A festival discovery that people will be talking about all year.",
    "Not the masterpiece some promised, but a voice worth following.",
    "The final shot earned a long round of applause."
   ],
   "done": [
    "Festival over ✓",
    "Fly home: finish the class",
    "Festival over"
   ],
   "miss": "Go back and finish, or face the jury as you are."
  },
  "reviews": [
   {
    "if": "fest=europe",
    "t": "The Riviera audience gave it a twelve-minute standing ovation."
   },
   {
    "if": "fest=genre",
    "t": "The midnight crowd screamed, laughed and cheered. Perfect festival film."
   },
   {
    "if": "fest=mx",
    "t": "The surprise of the festival, and the film everyone in Mexico is talking about."
   },
   {
    "if": "fest=indie",
    "t": "The kind of discovery this festival exists for."
   },
   {
    "if": "film=short",
    "t": "Twenty minutes that announce a major new voice."
   },
   {
    "if": "film=sequel",
    "t": "A sequel at a festival? It worked better than anyone expected."
   },
   {
    "if": "version=full",
    "t": "Two hours and forty minutes, and not one minute too long."
   },
   {
    "if": "version=newend",
    "t": "The secret new ending had the whole room gasping."
   },
   {
    "if": "ev:translator=0",
    "t": "The director did the press conference in English, and won the room."
   },
   {
    "if": "ev:money=2",
    "t": "The director’s answer to our critic was the most viral moment of the festival."
   },
   {
    "if": "qa=jokes",
    "t": "The Q&A was funnier than most comedies this year."
   },
   {
    "if": "qa=speak",
    "t": "The director said almost nothing after the film. He didn’t need to."
   },
   {
    "if": "look=bold",
    "t": "Everyone is talking about the director’s red-carpet look."
   },
   {
    "if": "deal=wait",
    "t": "Waiting for the awards before selling it was brave. Was it smart?"
   },
   {
    "if": "publicist=nopr",
    "t": "Hardly anyone knew the film was playing, which is a shame."
   },
   {
    "if": "risky",
    "t": "Messy, brave and impossible to ignore."
   },
   {
    "if": "over",
    "t": "The most expensive festival campaign we’ve seen in years."
   },
   {
    "if": "fit",
    "t": "The right film at exactly the right festival."
   },
   {
    "if": "high",
    "t": "The best film of the festival, and it isn’t close."
   },
   {
    "if": "low",
    "t": "Half the audience walked out before the end."
   }
  ]
 },
 "plan": {
  "min": 90,
  "steps": [
   {
    "sec": "brief",
    "min": 5,
    "tip": "Remind him of his films. Read the phrasebook together."
   },
   {
    "sec": "entry",
    "min": 12,
    "tip": "He writes the programme line and introduces the film."
   },
   {
    "sec": "cut",
    "min": 10,
    "tip": "Push back on the long cut."
   },
   {
    "sec": "team",
    "min": 10,
    "tip": "The sixty-second lift pitch."
   },
   {
    "sec": "press",
    "min": 15,
    "tip": "Play three journalists. Push reported speech."
   },
   {
    "sec": "screening",
    "min": 12,
    "tip": "Live Q&A: you are the audience."
   },
   {
    "sec": "market",
    "min": 10,
    "tip": "Be the impatient buyer."
   },
   {
    "sec": "premiere",
    "min": 13,
    "tip": "Acceptance speech, then he reports the reviews."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 3,
    "tip": "Set homework."
   }
  ],
  "homework": "Write the festival’s 150-word news story about your film: what happened at the premiere, what the critics said (reported speech) and what the jury decided."
 }
};
