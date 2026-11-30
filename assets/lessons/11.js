// Lesson 11 · Team Boss: Season 2 (Emiliano · A2 · Racing) · a racing team game
window.CLASE = {
 "id": "11",
 "titulo": "Team Boss: Season 2",
 "nivel": "A2",
 "color": "#be123c",
 "icono": "flag",
 "tema": "Your team flies to Japan for Round 2 at Suzuka. New rules, new upgrades, a typhoon and the championship.",
 "objetivos": [
  "Talk about rules: have to, don’t have to, must, mustn’t",
  "Make decisions and say why",
  "Racing words: tyres, upgrades, strategy and the safety car"
 ],
 "studio": {
  "budget": 20,
  "finale": "race",
  "name": "A racing team game",
  "cardsText": "Choose team rules, drivers, upgrades, tyres and sponsors",
  "labels": {
   "craft": "Speed",
   "hype": "Fans",
   "risk": "Risk",
   "fit": "Fits your team ✓",
   "fitKey": "style"
  },
  "prev": {
   "id": "10",
   "leadKey": "driver1",
   "carry": [
    "title",
    "tagline",
    "design"
   ],
   "carryPicks": [
    "style"
   ],
   "leads": {
    "ferro": "Max Ferro",
    "sato": "Kenji Sato",
    "reyes": "Sofia Reyes",
    "becker": "Tom Becker"
   },
   "text": "{title} raced in Mexico City with {lead} as driver 1. Now the team flies to Japan for Round 2.",
   "none": "New team? No problem. Choose your team name and style, and fly to Japan!"
  },
  "how": [
   "Round 2 is in Japan, at Suzuka. You have $20 million again.",
   "Your team name, style and car come from Round 1. You can change them.",
   "First, write your team rules. Then choose drivers, upgrades, tyres and a sponsor.",
   "Explain every decision in English.",
   "On race day, you see the results and the championship."
  ],
  "kit": [
   {
    "t": "Rules",
    "p": [
     "Drivers have to…",
     "You must…",
     "You mustn’t…",
     "We don’t have to…"
    ]
   },
   {
    "t": "Choosing",
    "p": [
     "I want…, because…",
     "…is better than…",
     "We’re going to…"
    ]
   },
   {
    "t": "Questions",
    "p": [
     "Do they have to…?",
     "Yes, they do. / No, they don’t.",
     "What do you have to do?"
    ]
   }
  ],
  "stages": [
   {
    "id": "brief",
    "kind": "brief",
    "t": "The brief",
    "min": 4,
    "blurb": "Last race, the rules and the phrases",
    "intro": "Round 1 is finished. Next stop: the Japanese Grand Prix at Suzuka. Pack your bags, boss!",
    "task": "Warm up",
    "talk": [
     "What do you have to do every day?",
     "What mustn’t you do at school?"
    ],
    "push": [
     "Quick review of Round 1: “Where did your drivers finish?”"
    ]
   },
   {
    "id": "rules",
    "kind": "pick",
    "t": "Team rules",
    "min": 11,
    "blurb": "Rules for your drivers and your team",
    "intro": "A great team has great rules. Choose one rule for your drivers and one for the team, then write your own rule.",
    "inputs": [
     {
      "key": "title",
      "label": "Team name",
      "ph": "e.g. Thunder Racing"
     },
     {
      "key": "myRule",
      "label": "Your own team rule",
      "ph": "Everyone has to… / Nobody must…"
     }
    ],
    "slots": [
     {
      "key": "style",
      "label": "Team style",
      "hint": "From Round 1. You can change it.",
      "options": [
       {
        "id": "speed",
        "name": "Speed first",
        "role": "Fast and brave",
        "cost": 0,
        "desc": "You want the fastest car. You take risks.",
        "craft": 1,
        "hype": 0,
        "risk": 1,
        "fit": []
       },
       {
        "id": "safe",
        "name": "Never break down",
        "role": "Strong and careful",
        "cost": 0,
        "desc": "Your car isn’t the fastest, but it always finishes the race.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": []
       },
       {
        "id": "young",
        "name": "Young stars",
        "role": "New talent",
        "cost": 0,
        "desc": "You give young drivers a chance. The fans love it.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": []
       }
      ]
     },
     {
      "key": "driverRule",
      "label": "Rule for the drivers",
      "options": [
       {
        "id": "sleep",
        "name": "Drivers have to sleep nine hours before a race.",
        "role": "Rest",
        "cost": 0,
        "desc": "Rested drivers make fewer mistakes.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "safe"
        ]
       },
       {
        "id": "phones",
        "name": "Drivers mustn’t use their phones in the garage.",
        "role": "Focus",
        "cost": 0,
        "desc": "No phones, no distractions. Some fans aren’t happy.",
        "craft": 1,
        "hype": -1,
        "risk": 0,
        "fit": [
         "safe",
         "speed"
        ]
       },
       {
        "id": "gym",
        "name": "Drivers have to go to the gym every morning.",
        "role": "Fitness",
        "cost": 0,
        "desc": "Strong drivers are fast at the end of the race.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "speed"
        ]
       },
       {
        "id": "autographs",
        "name": "Drivers have to sign autographs for one hour every day.",
        "role": "Fans first",
        "cost": 0,
        "desc": "The fans love it. The drivers are tired.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": [
         "young"
        ]
       }
      ]
     },
     {
      "key": "teamRule",
      "label": "Rule for the team",
      "options": [
       {
        "id": "check",
        "name": "Mechanics must check the car three times.",
        "role": "Safety",
        "cost": 0,
        "desc": "Slow, but nothing breaks.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "safe"
        ]
       },
       {
        "id": "video",
        "name": "The team has to post a video every day.",
        "role": "Social media",
        "cost": 0,
        "desc": "Great for fans, but it takes time.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": [
         "young"
        ]
       },
       {
        "id": "sushi",
        "name": "Everyone has to eat sushi on Friday!",
        "role": "Team spirit",
        "cost": 0,
        "desc": "A happy team is a fast team.",
        "craft": 0,
        "hype": 1,
        "risk": 0,
        "fit": []
       },
       {
        "id": "night",
        "name": "Mechanics don’t have to work after 10 p.m.",
        "role": "Rest",
        "cost": 0,
        "desc": "Happy mechanics, but less time to fix the car.",
        "craft": 0,
        "hype": 1,
        "risk": 1,
        "fit": []
       }
      ]
     }
    ],
    "task": "Present your rules",
    "talk": [
     "Read your team rules. Why are they important?",
     "What do your drivers have to do? What mustn’t they do?",
     "Read your own rule. Does the team have to follow it every day?"
    ],
    "push": [
     "Ask questions with have to: “Do the drivers have to…?” He answers “Yes, they do / No, they don’t.”",
     "Correct “They must to…” → “They must…”"
    ]
   },
   {
    "id": "drivers",
    "kind": "pick",
    "t": "Drivers",
    "min": 8,
    "blurb": "Keep your drivers or sign new ones",
    "intro": "New season, new contracts. Keep your drivers, or sign a Japanese star?",
    "slots": [
     {
      "key": "driver1",
      "label": "Driver 1",
      "options": [
       {
        "id": "ferro",
        "name": "Max Ferro",
        "role": "World champion",
        "cost": 9,
        "desc": "He’s the fastest driver in the world. He’s very expensive, and he gets angry when he loses.",
        "craft": 4,
        "hype": 3,
        "risk": 1,
        "fit": [
         "speed"
        ],
        "num": "1"
       },
       {
        "id": "sato",
        "name": "Kenji Sato",
        "role": "Fast and calm",
        "cost": 6,
        "desc": "He’s very fast and he never makes mistakes. He doesn’t talk a lot.",
        "craft": 3,
        "hype": 1,
        "risk": 0,
        "fit": [
         "safe"
        ],
        "num": "8"
       },
       {
        "id": "reyes",
        "name": "Sofia Reyes",
        "role": "Mexican rookie star",
        "cost": 4,
        "desc": "She’s 19 and she’s from Monterrey. She’s fast, but she has a lot to learn.",
        "craft": 2,
        "hype": 3,
        "risk": 1,
        "fit": [
         "young"
        ],
        "num": "21"
       },
       {
        "id": "becker",
        "name": "Tom Becker",
        "role": "Old but careful",
        "cost": 2,
        "desc": "He’s 38. He isn’t the fastest, but he never crashes.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "safe"
        ],
        "num": "38"
       },
       {
        "id": "mori",
        "name": "Yuki Mori",
        "role": "Japanese star",
        "cost": 7,
        "desc": "He’s from Suzuka! He knows every corner, and Japanese fans love him.",
        "craft": 3,
        "hype": 3,
        "risk": 0,
        "fit": [
         "speed"
        ],
        "num": "5"
       }
      ]
     },
     {
      "key": "driver2",
      "label": "Driver 2",
      "options": [
       {
        "id": "dubois",
        "name": "Leo Dubois",
        "role": "Rain master",
        "cost": 5,
        "desc": "He’s very fast in the rain. He can overtake anyone.",
        "craft": 3,
        "hype": 1,
        "risk": 0,
        "fit": [
         "speed"
        ]
       },
       {
        "id": "silva",
        "name": "Ana Silva",
        "role": "Junior champion",
        "cost": 3,
        "desc": "She won the junior championship last year. She learns very quickly.",
        "craft": 2,
        "hype": 1,
        "risk": 0,
        "fit": [
         "young"
        ]
       },
       {
        "id": "kumar",
        "name": "Ravi Kumar",
        "role": "Test driver",
        "cost": 1,
        "desc": "He knows the car very well, but he isn’t very fast.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "safe"
        ]
       },
       {
        "id": "moran",
        "name": "Jack Moran",
        "role": "Social media star",
        "cost": 2,
        "desc": "He has ten million followers. He’s good, not great, but everyone knows him.",
        "craft": 1,
        "hype": 3,
        "risk": 1,
        "fit": []
       },
       {
        "id": "ito",
        "name": "Haruka Ito",
        "role": "Japanese rookie",
        "cost": 3,
        "desc": "She’s 18 and she grew up near the track. She knows every corner.",
        "craft": 2,
        "hype": 2,
        "risk": 0,
        "fit": [
         "young"
        ]
       }
      ]
     }
    ],
    "task": "Explain your choice",
    "talk": [
     "Did you keep your drivers? Why or why not?",
     "Who is faster: your old driver or the new one?",
     "What does a driver have to do to win in Japan?"
    ],
    "push": [
     "Comparatives and have to: “Yuki Mori is faster in Japan because…”"
    ]
   },
   {
    "id": "car",
    "kind": "pick",
    "t": "The car",
    "min": 12,
    "blurb": "Upgrades, tyres and a new livery for Japan",
    "intro": "Suzuka has fast corners and a famous figure-eight. You have to prepare the car. You can also paint a special livery for Japan.",
    "designer": true,
    "slots": [
     {
      "key": "package",
      "label": "Upgrade",
      "options": [
       {
        "id": "corner",
        "name": "Corner package",
        "role": "Fast in the corners",
        "cost": 4,
        "desc": "Suzuka has a lot of fast corners. You have to be fast there.",
        "craft": 3,
        "hype": 0,
        "risk": 0,
        "fit": [
         "speed"
        ]
       },
       {
        "id": "straight",
        "name": "Straight-line package",
        "role": "Fast on the straights",
        "cost": 3,
        "desc": "Very fast on the straights, but slower in the corners.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": []
       },
       {
        "id": "keep",
        "name": "Keep the Mexico car",
        "role": "Free",
        "cost": 0,
        "desc": "Free, but this car isn’t ready for Suzuka.",
        "craft": 0,
        "hype": 0,
        "risk": 1,
        "fit": []
       }
      ]
     },
     {
      "key": "tyres",
      "label": "Tyre strategy",
      "options": [
       {
        "id": "soft",
        "name": "Soft tyres",
        "role": "Very fast",
        "cost": 2,
        "desc": "Very fast, but you have to stop twice.",
        "craft": 2,
        "hype": 0,
        "risk": 1,
        "fit": [
         "speed"
        ]
       },
       {
        "id": "hard",
        "name": "Hard tyres",
        "role": "Strong",
        "cost": 1,
        "desc": "Slower, but you only have to stop once.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "safe"
        ]
       },
       {
        "id": "mixed",
        "name": "Mixed strategy",
        "role": "A bit of both",
        "cost": 1.5,
        "desc": "Soft tyres first, then hard tyres.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "young"
        ]
       }
      ]
     }
    ],
    "talk": [
     "Describe your car for Japan: the shape, the colours and the upgrade.",
     "Soft or hard tyres? How many times do you have to stop?",
     "What mustn’t your driver do in the fast corners?"
    ],
    "push": [
     "Ask: “Do you have to stop twice with soft tyres?”"
    ]
   },
   {
    "id": "sponsor",
    "kind": "pick",
    "t": "Japanese sponsor",
    "min": 6,
    "blurb": "A sponsor in Japan",
    "intro": "Japanese companies want your team. They pay well, but they have rules too.",
    "slots": [
     {
      "key": "main",
      "label": "Sponsor",
      "options": [
       {
        "id": "sakura",
        "name": "Sakura Electronics",
        "role": "Tech company",
        "cost": -5,
        "desc": "They pay a lot! Your drivers have to use their phones in every video.",
        "craft": 0,
        "hype": 1,
        "risk": 0,
        "fit": [
         "speed"
        ]
       },
       {
        "id": "kaze",
        "name": "Kaze Motors",
        "role": "Car company",
        "cost": -4,
        "desc": "You have to put their big logo on the car.",
        "craft": 0,
        "hype": 0,
        "risk": 0,
        "fit": [
         "safe"
        ]
       },
       {
        "id": "ramen",
        "name": "Ramen Ichiban",
        "role": "Ramen restaurant",
        "cost": -2,
        "desc": "Free ramen for the whole team. The fans love it!",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "young"
        ]
       },
       {
        "id": "nosp",
        "name": "No sponsor",
        "role": "Free",
        "cost": 0,
        "desc": "No money, but no rules.",
        "craft": 0,
        "hype": 0,
        "risk": 0,
        "fit": []
       }
      ]
     }
    ],
    "talk": [
     "Which sponsor did you choose? What do you have to do for them?",
     "Which sponsor is the best for your team? Why?"
    ],
    "push": [
     "Ask: “What does the sponsor say you have to do?”"
    ]
   },
   {
    "id": "weekend",
    "kind": "events",
    "t": "Race weekend",
    "min": 8,
    "blurb": "Three problems in Japan",
    "intro": "It’s race weekend in Japan. Three problems! Choose what to do, and explain why.",
    "events": [
     {
      "id": "tv",
      "when": "Friday",
      "t": "Japanese TV show",
      "text": "Your driver has to go on a TV show in Tokyo. It’s two hours by train.",
      "choices": [
       {
        "t": "He has to go: the fans love it",
        "hype": 2,
        "risk": 1
       },
       {
        "t": "He doesn’t have to go: he has to rest",
        "craft": 1,
        "hype": -1
       },
       {
        "t": "Do a short video call",
        "hype": 1
       }
      ]
     },
     {
      "id": "typhoon",
      "when": "Saturday",
      "t": "A typhoon is coming!",
      "text": "Qualifying is cancelled. The race is going to start in the rain.",
      "choices": [
       {
        "t": "Full rain tyres",
        "craft": 1
       },
       {
        "t": "Intermediate tyres: the rain is going to stop",
        "craft": 2,
        "risk": 2
       },
       {
        "t": "Start from the pit lane",
        "craft": -1
       }
      ]
     },
     {
      "id": "safety",
      "when": "Lap 30",
      "t": "Safety car!",
      "text": "There’s a crash and the safety car is out. Do your drivers stop for new tyres?",
      "choices": [
       {
        "t": "Box, box! Both drivers stop now",
        "craft": 2,
        "cost": 0.5
       },
       {
        "t": "Stay out",
        "craft": 1,
        "risk": 1
       },
       {
        "t": "Only Driver 2 stops",
        "craft": 1
       }
      ]
     }
    ],
    "task": "Explain it",
    "talk": [
     "What did you decide for each problem? Why?",
     "What do your drivers have to do in the rain?",
     "Give your drivers three radio messages with have to and mustn’t."
    ],
    "push": [
     "Radio messages: “You have to box now!” / “You mustn’t overtake under the safety car!”"
    ]
   },
   {
    "id": "race",
    "kind": "premiere",
    "t": "Race day",
    "min": 7,
    "blurb": "The Japanese Grand Prix and the championship",
    "intro": "The lights go out at Suzuka! Here are the results of the Japanese Grand Prix.",
    "task": "Interview after the race",
    "talk": [
     "Interview: How do you feel? What happened in the race?",
     "What do you have to change for the next race?",
     "Where are you in the championship?"
    ],
    "push": [
     "TV reporter: “What do your drivers have to do better?”"
    ]
   }
  ],
  "race": {
   "series": "Formula Lingua · Round 2",
   "track": "Japanese Grand Prix · Suzuka",
   "round": "Round 2",
   "verdicts": [
    "Victory in Japan!",
    "On the podium!",
    "In the points",
    "A tough day"
   ],
   "outlets": [
    "Race News",
    "Pit Lane Daily",
    "Lingua Sport"
   ],
   "extra": [
    "What a race at Suzuka!",
    "The fans in Japan love this new team."
   ],
   "rivals": [
    [
     "Luca Bianchi",
     "Rossa Corse"
    ],
    [
     "Hiro Tanaka",
     "Kaizen Motorsport"
    ],
    [
     "Erik Larsen",
     "Nordic GP"
    ],
    [
     "Oliver Grant",
     "Apex Racing"
    ],
    [
     "Pierre Laurent",
     "Falcon"
    ],
    [
     "Mateo Ruiz",
     "Blue Comet"
    ],
    [
     "Noah Fischer",
     "Vortex"
    ],
    [
     "Sam Walker",
     "Apex Racing"
    ],
    [
     "Diego Sola",
     "Rossa Corse"
    ],
    [
     "Felix Braun",
     "Nordic GP"
    ],
    [
     "Marco Neri",
     "Falcon"
    ],
    [
     "Kenta Ono",
     "Kaizen Motorsport"
    ]
   ]
  },
  "reviews": [
   {
    "if": "win",
    "t": "{d1} wins at Suzuka! The Japanese fans go crazy!"
   },
   {
    "if": "podium",
    "t": "{d1} is on the podium in Japan! Great work, {team}."
   },
   {
    "if": "low",
    "t": "A hard day for {team}. They have to work harder for the next race."
   },
   {
    "if": "dnf",
    "t": "{d2} crashes in the rain. The team says: “We have to learn from this.”"
   },
   {
    "if": "driver1=mori",
    "t": "Suzuka is cheering for Yuki Mori!"
   },
   {
    "if": "driver2=ito",
    "t": "Haruka Ito is the new star of Japanese racing."
   },
   {
    "if": "main=ramen",
    "t": "Free ramen for everyone at {team}!"
   },
   {
    "if": "ev:tv=0",
    "t": "{d1} sings on Japanese TV. Ten million views!"
   },
   {
    "if": "ev:safety=0",
    "t": "Perfect strategy from {team}: both cars stop under the safety car."
   },
   {
    "if": "package=keep",
    "t": "The Mexico car is too slow in the Suzuka corners."
   },
   {
    "if": "teamRule=sushi",
    "t": "Sushi Friday is the best rule in the paddock!"
   },
   {
    "if": "fans",
    "t": "The fans love {team}!"
   },
   {
    "if": "over",
    "t": "{team} spends too much money. The sponsors aren’t happy."
   }
  ]
 },
 "plan": {
  "min": 60,
  "steps": [
   {
    "sec": "brief",
    "min": 4,
    "tip": "Quick review of Round 1, then the rules phrases."
   },
   {
    "sec": "rules",
    "min": 11,
    "tip": "Today’s main point: have to / don’t have to / must / mustn’t. He writes his own rule."
   },
   {
    "sec": "drivers",
    "min": 8,
    "tip": "Comparatives: old driver vs new driver."
   },
   {
    "sec": "car",
    "min": 12,
    "tip": "He paints a Japan livery and explains the tyre strategy."
   },
   {
    "sec": "sponsor",
    "min": 6,
    "tip": "What does the sponsor say he has to do?"
   },
   {
    "sec": "weekend",
    "min": 8,
    "tip": "Radio messages with have to and mustn’t."
   },
   {
    "sec": "race",
    "min": 7,
    "tip": "TV interview and the championship."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 4,
    "tip": "He can replay at home with a different strategy."
   }
  ],
  "homework": "Write six team rules: three with have to or must, two with mustn’t and one with don’t have to. Then play the race again with a different tyre strategy."
 }
};
