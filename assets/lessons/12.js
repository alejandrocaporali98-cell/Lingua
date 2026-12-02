// Lesson 12 · Boss Fight (Emiliano · A2 · Racing) · a video game studio game
window.CLASE = {
 "id": "12",
 "titulo": "Boss Fight",
 "nivel": "A2",
 "color": "#1d4ed8",
 "icono": "pad",
 "tema": "You run a new video game studio. Create the hero, the powers, the world and the final boss, then launch your game.",
 "objetivos": [
  "Talk about abilities: can and can’t",
  "Compare things: faster than, the strongest, more dangerous than",
  "Video game words: level, boss, power-up, checkpoint, to unlock"
 ],
 "studio": {
  "budget": 20,
  "name": "A video game studio game",
  "cardsText": "Choose the genre, world, hero, powers, final boss and team",
  "labels": {
   "craft": "Fun",
   "hype": "Hype",
   "risk": "Risk",
   "fit": "Fits your game ✓",
   "fitKey": "genre"
  },
  "how": [
   "You’re the boss of a new video game studio. You have $20 million.",
   "Choose the genre, the world, the hero and the final boss.",
   "Say what each character can and can’t do.",
   "Compare your choices: faster, stronger, the most dangerous.",
   "Then launch your game and read the reviews."
  ],
  "kit": [
   {
    "t": "Abilities",
    "p": [
     "She can…",
     "He can’t…",
     "It can…, but it can’t…",
     "Can your hero…?"
    ]
   },
   {
    "t": "Comparing",
    "p": [
     "… is faster than…",
     "… is more dangerous than…",
     "… is the strongest…",
     "… is the best… in the game"
    ]
   },
   {
    "t": "Choosing",
    "p": [
     "I want… because…",
     "I prefer…",
     "We’re going to…"
    ]
   }
  ],
  "stages": [
   {
    "id": "brief",
    "kind": "brief",
    "t": "The brief",
    "min": 4,
    "blurb": "Your studio, your money and the phrases",
    "intro": "Welcome to your new video game studio! You have $20 million to make a game. Choose the hero, the powers, the world and the final boss. Then launch it and read the reviews.",
    "task": "Warm up",
    "talk": [
     "What’s your favourite video game? What can you do in it?",
     "Who is the strongest video game character? Who is the fastest?",
     "What’s the hardest boss you’ve ever beaten?"
    ],
    "push": [
     "Correct “He can to fly” → “He can fly” and “more fast” → “faster”."
    ]
   },
   {
    "id": "idea",
    "kind": "pick",
    "t": "The idea",
    "min": 8,
    "blurb": "Genre, world and title",
    "intro": "Every great game starts with an idea. Choose the type of game and the world. Then give your game a name.",
    "inputs": [
     {
      "key": "title",
      "label": "Game title",
      "ph": "e.g. Neon Drift"
     },
     {
      "key": "logline",
      "label": "What’s your game about? One sentence",
      "ph": "In this game, you can…",
      "long": true
     }
    ],
    "slots": [
     {
      "key": "genre",
      "label": "Type of game",
      "options": [
       {
        "id": "racing",
        "name": "Racing game",
        "role": "Fast cars, big tracks",
        "cost": 0,
        "desc": "Players can race in cities, in the mountains and in the rain.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": []
       },
       {
        "id": "platform",
        "name": "Platform adventure",
        "role": "Run, jump and explore",
        "cost": 0,
        "desc": "Players can run, jump and find secret levels.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": []
       },
       {
        "id": "fighting",
        "name": "Fighting game",
        "role": "One against one",
        "cost": 0,
        "desc": "Players can fight their friends. Every character has a special attack.",
        "craft": 0,
        "hype": 1,
        "risk": 0,
        "fit": []
       },
       {
        "id": "rpg",
        "name": "Open-world adventure",
        "role": "A huge world",
        "cost": 2,
        "desc": "Players can go anywhere and do anything. It’s the biggest type of game, and the most expensive.",
        "craft": 2,
        "hype": 1,
        "risk": 1,
        "fit": []
       }
      ]
     },
     {
      "key": "world",
      "label": "The world",
      "options": [
       {
        "id": "neon",
        "name": "Neon Tokyo",
        "role": "A city at night",
        "cost": 2,
        "desc": "Bright lights, rain and fast cars. It’s the coolest world in the game.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "racing",
         "fighting"
        ]
       },
       {
        "id": "volcano",
        "name": "Volcano Island",
        "role": "Hot and dangerous",
        "cost": 1,
        "desc": "Lava, caves and secret treasure. It’s more dangerous than any city.",
        "craft": 1,
        "hype": 0,
        "risk": 1,
        "fit": [
         "platform",
         "rpg"
        ]
       },
       {
        "id": "space",
        "name": "Space station",
        "role": "No gravity",
        "cost": 2,
        "desc": "Players can float and jump really high.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "platform",
         "fighting"
        ]
       },
       {
        "id": "school",
        "name": "Haunted school",
        "role": "Your school… at midnight",
        "cost": 1,
        "desc": "Dark classrooms and strange noises. It’s the scariest world.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": [
         "rpg"
        ]
       }
      ]
     }
    ],
    "task": "Present your idea",
    "talk": [
     "What’s your game called? What can players do in it?",
     "Describe your world: what can you see? What can you hear?",
     "Is your world more dangerous than the real world? Why?"
    ],
    "push": [
     "Ask: “Can players fly in your game? Can they drive?”"
    ]
   },
   {
    "id": "hero",
    "kind": "pick",
    "t": "The hero",
    "min": 10,
    "blurb": "Your main character and a special power",
    "intro": "Choose your hero and their special power. Every hero can do some things, but they can’t do everything!",
    "inputs": [
     {
      "key": "heroLine",
      "label": "What can your hero do? What can’t they do?",
      "ph": "My hero can…, but he can’t…",
      "long": true
     }
    ],
    "slots": [
     {
      "key": "hero",
      "label": "Hero",
      "options": [
       {
        "id": "kai",
        "name": "Kai",
        "role": "Street racer",
        "cost": 3,
        "desc": "He can drive any car, and he’s the fastest driver in the city. He can’t swim.",
        "craft": 2,
        "hype": 1,
        "risk": 0,
        "fit": [
         "racing"
        ]
       },
       {
        "id": "luna",
        "name": "Luna",
        "role": "Ninja",
        "cost": 3,
        "desc": "She can run on walls and she can be invisible for five seconds. She can’t fly.",
        "craft": 2,
        "hype": 0,
        "risk": 0,
        "fit": [
         "platform",
         "fighting"
        ]
       },
       {
        "id": "rex",
        "name": "Rex",
        "role": "Robot",
        "cost": 4,
        "desc": "He’s the strongest hero in the game. He can lift a truck, but he can’t jump.",
        "craft": 2,
        "hype": 2,
        "risk": 0,
        "fit": [
         "fighting"
        ]
       },
       {
        "id": "momo",
        "name": "Momo",
        "role": "Fox spirit",
        "cost": 2,
        "desc": "She can change into any animal. She’s smarter than the other heroes, but she can’t fight very well.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "rpg",
         "platform"
        ]
       }
      ]
     },
     {
      "key": "power",
      "label": "Special power",
      "options": [
       {
        "id": "speed",
        "name": "Super speed",
        "role": "Power-up",
        "cost": 2,
        "desc": "Faster than a Formula 1 car!",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "racing"
        ]
       },
       {
        "id": "freeze",
        "name": "Time freeze",
        "role": "Power-up",
        "cost": 3,
        "desc": "Your hero can stop time for five seconds. It’s the strongest power, and the most expensive.",
        "craft": 2,
        "hype": 0,
        "risk": 1,
        "fit": [
         "rpg",
         "fighting"
        ]
       },
       {
        "id": "fire",
        "name": "Fire punch",
        "role": "Power-up",
        "cost": 2,
        "desc": "The most dangerous attack in the game.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": [
         "fighting"
        ]
       },
       {
        "id": "jump",
        "name": "Triple jump",
        "role": "Power-up",
        "cost": 1,
        "desc": "Your hero can jump higher than a building.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "platform"
        ]
       }
      ]
     }
    ],
    "task": "Describe your hero",
    "talk": [
     "Describe your hero: what can they do? What can’t they do?",
     "Compare two heroes: who is faster? Who is stronger?",
     "Which power is the best? Which is the most expensive? Why?"
    ],
    "push": [
     "Ask yes/no questions: “Can Luna fly?” He answers “No, she can’t.”",
     "Make him compare three: fast, faster, the fastest."
    ]
   },
   {
    "id": "boss",
    "kind": "pick",
    "t": "The final boss",
    "min": 10,
    "blurb": "The boss and the number of levels",
    "intro": "Every game needs a final boss: the strongest, most dangerous enemy in the game. Choose your boss and its weakness. How many levels before the boss fight?",
    "inputs": [
     {
      "key": "bossWeak",
      "label": "The boss’s weakness",
      "ph": "It can’t… / It’s afraid of…"
     }
    ],
    "slots": [
     {
      "key": "boss",
      "label": "Final boss",
      "options": [
       {
        "id": "dragon",
        "name": "The Iron Dragon",
        "role": "Giant robot dragon",
        "cost": 4,
        "desc": "It’s bigger than a building and it can breathe fire.",
        "craft": 2,
        "hype": 2,
        "risk": 0,
        "fit": [
         "fighting",
         "rpg"
        ]
       },
       {
        "id": "glitch",
        "name": "Doctor Glitch",
        "role": "Evil hacker",
        "cost": 3,
        "desc": "He can control every machine in the city. He’s the smartest enemy in the game.",
        "craft": 2,
        "hype": 0,
        "risk": 0,
        "fit": [
         "platform",
         "rpg"
        ]
       },
       {
        "id": "shadow",
        "name": "Shadow Driver",
        "role": "The fastest racer in the world",
        "cost": 3,
        "desc": "Nobody can beat him… yet. His car is faster than the wind.",
        "craft": 2,
        "hype": 1,
        "risk": 0,
        "fit": [
         "racing"
        ]
       },
       {
        "id": "ice",
        "name": "The Ice Queen",
        "role": "Ice witch",
        "cost": 3,
        "desc": "She can freeze the whole world. She’s colder than the North Pole.",
        "craft": 1,
        "hype": 2,
        "risk": 0,
        "fit": [
         "platform",
         "fighting"
        ]
       }
      ]
     },
     {
      "key": "levels",
      "label": "Levels",
      "options": [
       {
        "id": "five",
        "name": "5 levels",
        "role": "Short",
        "cost": 1,
        "desc": "Short and easy. Players can finish it in one weekend.",
        "craft": 0,
        "hype": 0,
        "risk": 0,
        "fit": []
       },
       {
        "id": "ten",
        "name": "10 levels",
        "role": "Medium",
        "cost": 3,
        "desc": "Longer and more fun, with a checkpoint in every level.",
        "craft": 1,
        "hype": 1,
        "risk": 0,
        "fit": []
       },
       {
        "id": "fifty",
        "name": "50 levels",
        "role": "Huge",
        "cost": 6,
        "desc": "The biggest game ever! But can your team finish it?",
        "craft": 2,
        "hype": 1,
        "risk": 2,
        "fit": []
       }
      ]
     }
    ],
    "task": "Hero vs boss",
    "talk": [
     "Compare your hero and the boss: who is bigger, faster, stronger?",
     "What can the boss do? What can’t it do?",
     "How can players beat the boss? What do they have to unlock first?"
    ],
    "push": [
     "Superlatives: “The Iron Dragon is the biggest… the most dangerous…”"
    ]
   },
   {
    "id": "team",
    "kind": "pick",
    "t": "The team",
    "min": 10,
    "blurb": "Studio, music and console",
    "intro": "Now choose who makes your game, the music, and where people can play it.",
    "slots": [
     {
      "key": "studio",
      "label": "Developers",
      "options": [
       {
        "id": "bigstudio",
        "name": "Big studio in Tokyo",
        "role": "200 people",
        "cost": 6,
        "desc": "The best team, and the most expensive. They can make anything.",
        "craft": 3,
        "hype": 1,
        "risk": 0,
        "fit": []
       },
       {
        "id": "indie",
        "name": "Five friends",
        "role": "Indie team",
        "cost": 2,
        "desc": "Small, cheap and very creative. They can’t work fast.",
        "craft": 1,
        "hype": 1,
        "risk": 1,
        "fit": [
         "platform",
         "rpg"
        ]
       },
       {
        "id": "cheap",
        "name": "A cheap online studio",
        "role": "Unknown team",
        "cost": 1,
        "desc": "The cheapest option. Is it the best? Probably not.",
        "craft": 0,
        "hype": 0,
        "risk": 2,
        "fit": []
       }
      ]
     },
     {
      "key": "music",
      "label": "Music",
      "options": [
       {
        "id": "orchestra",
        "name": "Live orchestra",
        "role": "Epic",
        "cost": 3,
        "desc": "Big, epic music for the boss fight.",
        "craft": 2,
        "hype": 0,
        "risk": 0,
        "fit": [
         "rpg",
         "fighting"
        ]
       },
       {
        "id": "band",
        "name": "Anime rock band",
        "role": "Catchy",
        "cost": 2,
        "desc": "A great opening song. Fans can sing it.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "racing",
         "fighting"
        ]
       },
       {
        "id": "chip",
        "name": "8-bit music",
        "role": "Retro",
        "cost": 0.5,
        "desc": "Classic video game sounds. Cheaper, but cool.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": [
         "platform"
        ]
       }
      ]
     },
     {
      "key": "platform",
      "label": "Console",
      "options": [
       {
        "id": "consoles",
        "name": "PlayStation and Xbox",
        "role": "Big consoles",
        "cost": 3,
        "desc": "More players, better graphics.",
        "craft": 0,
        "hype": 2,
        "risk": 0,
        "fit": [
         "racing",
         "fighting",
         "rpg"
        ]
       },
       {
        "id": "switch",
        "name": "Nintendo Switch",
        "role": "Play anywhere",
        "cost": 2,
        "desc": "Players can play at home or on the bus.",
        "craft": 0,
        "hype": 1,
        "risk": 0,
        "fit": [
         "platform"
        ]
       },
       {
        "id": "phone",
        "name": "Phones",
        "role": "Mobile",
        "cost": 1,
        "desc": "Everyone has a phone! But the graphics aren’t as good.",
        "craft": 0,
        "hype": 2,
        "risk": 1,
        "fit": []
       },
       {
        "id": "pc",
        "name": "PC only",
        "role": "Computer",
        "cost": 1,
        "desc": "Great for serious players.",
        "craft": 1,
        "hype": 0,
        "risk": 0,
        "fit": []
       }
      ]
     }
    ],
    "task": "Explain your team",
    "talk": [
     "Why did you choose this team? Is it better than the others?",
     "Can your team finish the game on time?",
     "Which is better for your game: PlayStation, Switch or phones? Why?"
    ],
    "push": [
     "Ask: “Is the big studio better than the five friends? Why?”"
    ]
   },
   {
    "id": "problems",
    "kind": "events",
    "t": "Problems!",
    "min": 8,
    "blurb": "Three problems before launch",
    "intro": "Your game is almost ready, but there are three problems. Choose what to do, and say why.",
    "events": [
     {
      "id": "bug",
      "when": "Month 1",
      "t": "A big bug!",
      "text": "Players can walk through walls. Some testers love it!",
      "choices": [
       {
        "t": "Fix it now",
        "cost": 1,
        "craft": 1
       },
       {
        "t": "Make it a secret power-up!",
        "hype": 1,
        "risk": 1
       },
       {
        "t": "Ignore it",
        "risk": 2
       }
      ]
     },
     {
      "id": "streamer",
      "when": "Month 2",
      "t": "A famous streamer",
      "text": "A famous streamer wants to play your game live. But it isn’t finished.",
      "choices": [
       {
        "t": "Yes! Play it now",
        "hype": 2,
        "risk": 2
       },
       {
        "t": "Wait until launch day",
        "craft": 1,
        "hype": 1
       },
       {
        "t": "Only show the first level",
        "hype": 1
       }
      ]
     },
     {
      "id": "rival",
      "when": "Month 3",
      "t": "A rival game",
      "text": "Another studio is making a game like yours. It comes out next week!",
      "choices": [
       {
        "t": "Launch earlier",
        "hype": 1,
        "risk": 2
       },
       {
        "t": "Add a new multiplayer mode",
        "cost": 1,
        "craft": 2
       },
       {
        "t": "Make a funny trailer about them",
        "hype": 2,
        "risk": 1
       }
      ]
     }
    ],
    "task": "Explain it",
    "talk": [
     "What did you decide for each problem? Why?",
     "Which problem was the most difficult?",
     "What can a studio do when a game has bugs?"
    ],
    "push": [
     "Ask him to compare the options: “Which is the best idea? Which is the worst?”"
    ]
   },
   {
    "id": "launch",
    "kind": "premiere",
    "t": "Launch day",
    "min": 7,
    "blurb": "Reviews, players and sales",
    "intro": "Launch day! Your game is in the shops. Here are the reviews.",
    "task": "Game show interview",
    "talk": [
     "Present your game in one minute: what can the hero do? Why is the boss the most dangerous?",
     "Read the reviews. Are they fair?",
     "Compare your game with your favourite game. Which is better? Be honest!"
    ],
    "push": [
     "TV interview: “What’s the best thing about your game? What can players do that they can’t do in other games?”"
    ]
   }
  ],
  "show": {
   "cover": "poster",
   "top": "{name} Games presents",
   "topAnon": "A Lingua Games game",
   "by": "Created by {name}",
   "byAnon": "A game by you",
   "cast": [
    "hero",
    "boss"
   ],
   "castLabel": "Starring",
   "sub": [
    "genre",
    "world"
   ],
   "nums": [
    "Critics",
    "Players",
    "Sales"
   ],
   "credits": [
    [
     "genre",
     "Genre"
    ],
    [
     "world",
     "World"
    ],
    [
     "hero",
     "Hero"
    ],
    [
     "power",
     "Special power"
    ],
    [
     "boss",
     "Final boss"
    ],
    [
     "levels",
     "Levels"
    ],
    [
     "studio",
     "Made by"
    ],
    [
     "music",
     "Music"
    ],
    [
     "platform",
     "Console"
    ]
   ],
   "outlets": [
    "Game Zone",
    "Pixel Press",
    "Lingua Play"
   ],
   "tagline": "Slogan",
   "taglinePh": "e.g. Faster than light. Stronger than steel.",
   "verdicts": [
    "Game of the Year!",
    "The critics love it",
    "A best-seller",
    "Game over: a flop",
    "A cult classic",
    "A good game"
   ],
   "extra": [
    "One of the most fun games of the year.",
    "Good ideas, but the levels are too easy.",
    "Wait for the sequel: it can be even better."
   ],
   "done": [
    "Game launched ✓",
    "Launch it: finish the class",
    "Game launched"
   ],
   "miss": "Go back and finish, or launch it as it is."
  },
  "reviews": [
   {
    "if": "high",
    "t": "{title} is the best game of the year. You can’t stop playing it!"
   },
   {
    "if": "low",
    "t": "The hero can’t do much, and the levels are boring."
   },
   {
    "if": "risky",
    "t": "Exciting, but there are bugs everywhere."
   },
   {
    "if": "over",
    "t": "Too expensive! The studio spent more money than it had."
   },
   {
    "if": "fit",
    "t": "Everything fits: the world, the hero and the boss."
   },
   {
    "if": "boss=dragon",
    "t": "The Iron Dragon is the biggest, scariest boss of the year."
   },
   {
    "if": "boss=glitch",
    "t": "Doctor Glitch is the smartest villain we’ve seen in years."
   },
   {
    "if": "boss=shadow",
    "t": "Beating Shadow Driver is harder than winning in real life!"
   },
   {
    "if": "boss=ice",
    "t": "The Ice Queen fight is the most beautiful level in the game."
   },
   {
    "if": "power=freeze",
    "t": "Time freeze is the coolest power in any game this year."
   },
   {
    "if": "levels=fifty",
    "t": "Fifty levels! It’s the longest game, but some levels are the same."
   },
   {
    "if": "ev:bug=1",
    "t": "Walking through walls is now the most famous trick in the game!"
   },
   {
    "if": "ev:streamer=0",
    "t": "A famous streamer played it early, and two million people watched."
   },
   {
    "if": "music=band",
    "t": "The anime opening is the catchiest song of the year."
   },
   {
    "if": "platform=phone",
    "t": "You can play it on the bus. Perfect!"
   }
  ]
 },
 "plan": {
  "min": 60,
  "steps": [
   {
    "sec": "brief",
    "min": 4,
    "tip": "Talk about his favourite games. Review can / can’t quickly."
   },
   {
    "sec": "idea",
    "min": 8,
    "tip": "He names the game and writes one sentence: “In this game, you can…”"
   },
   {
    "sec": "hero",
    "min": 10,
    "tip": "Main point: can / can’t. Yes/no questions and short answers."
   },
   {
    "sec": "boss",
    "min": 10,
    "tip": "Comparatives and superlatives: hero vs boss."
   },
   {
    "sec": "team",
    "min": 10,
    "tip": "Compare the options: better, cheaper, the best."
   },
   {
    "sec": "problems",
    "min": 8,
    "tip": "He explains each decision with because."
   },
   {
    "sec": "launch",
    "min": 7,
    "tip": "One-minute presentation and the reviews."
   },
   {
    "label": "Wrap-up",
    "sec": "_end",
    "min": 3,
    "tip": "He can play again at home and make a different game."
   }
  ],
  "homework": "Write about your game in 80 words: what players can and can’t do, and why your boss is the most dangerous in the world. Use three comparatives and two superlatives."
 }
};
