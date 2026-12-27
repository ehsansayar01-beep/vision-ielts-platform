import React, { useState, useEffect, useRef, useCallback } from "react";
import { writingLessons } from "./data/writingLessons.js";
import { supabase, isSupabaseConfigured } from "./lib/supabase.js";
import AuthModal from "./components/AuthModal.jsx";
import TeacherPanel from "./components/TeacherPanel.jsx";

const R2_SPEAKING_BASE = "https://pub-b36bd5f5a4464dbd8c376f9d3f06ea80.r2.dev/speaking/";

// Video URLs: Mapped to exact case-sensitive Cloudflare R2 Speaking video filenames.
const lessonsData = [
  {
    "id": "lesson-1",
    "number": 1,
    "title": "Speaking Test Format & Personal Storytelling",
    "type": "standard",
    "duration": "15 mins",
    "part1": {
      "title": "Part 1: Test Format & Overview",
      "videoUrl": `${R2_SPEAKING_BASE}lesson1A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "IELTS Speaking has three parts. Here is a clear breakdown of each part, the timing, and what examiners listen for.",
        "breakdown": [
          {
            "section": "Part 1: Introduction & Everyday Topics",
            "timing": "4 – 5 mins",
            "focus": "Friendly questions about yourself, your home, family, studies, work, and free time."
          },
          {
            "section": "Part 2: Long Turn (Cue Card)",
            "timing": "3 – 4 mins",
            "focus": "1 minute to prepare notes, followed by 1 to 2 minutes of continuous speaking about a topic card."
          },
          {
            "section": "Part 3: Discussion",
            "timing": "4 – 5 mins",
            "focus": "Two-way conversation asking for your opinions on bigger, everyday topics connected to Part 2."
          }
        ],
        "totalTiming": "Total Test Duration: 11 – 14 minutes"
      }
    },
    "part2": {
      "title": "Part 2: Telling Your Story Naturally",
      "videoUrl": `${R2_SPEAKING_BASE}lesson1B.mp4`,
      "duration": "5 mins",
      "notes": {
        "promptExample": "Describe a holiday you really enjoyed.",
        "promptBulletPoints": [
          "Where you went and who you went with",
          "What activities you did during the day",
          "What the weather and place were like",
          "And explain why this holiday was so memorable for you"
        ],
        "guidelines": [
          "Tell your story step-by-step: Where you went -> What you did -> How you felt.",
          "Use clear past tense verbs: went, visited, enjoyed, stayed, ate.",
          "Use natural time connectors: 'On the first day...', 'After that...', 'Before going home...'"
        ]
      },
      "topTip": {
        "number": "TOP TIP #1",
        "title": "Talk About Real Experiences",
        "description": "It is much easier to speak fluently when you talk about real events from your own life. When you share genuine memories, words come to your mind faster and you hesitate much less. If you haven't done something, talk about something similar that actually happened to you."
      }
    },
    "exercise": {
      "title": "Speaking Practice & Voice Recording",
      "instructions": [
        "Spend 1 minute writing short keyword notes (don't write full sentences).",
        "Press Record below to record your answer for 1.5 to 2 minutes using your microphone.",
        "Try to speak continuously and cover all points on the card, then click Submit & Complete."
      ],
      "promptCard": {
        "topic": "Describe a place you would like to visit in the future.",
        "bulletPoints": [
          "Where this place is and how you first learned about it",
          "Who you would like to go there with",
          "What activities you want to do there",
          "And explain why you want to visit this place"
        ]
      }
    }
  },
  {
    "id": "lesson-2",
    "number": 2,
    "title": "Steady Fluency & Natural Synonyms",
    "type": "standard",
    "duration": "18 mins",
    "part1": {
      "title": "Part 1: Speaking at a Calm Pace & Better Words",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson2A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Fluency means speaking at a steady, comfortable pace without rushing. Practice replacing very basic words with natural intermediate synonyms.",
        "synonyms": [
          {
            "basic": "Big / A lot",
            "advanced": "large, huge, plenty of, a great deal of"
          },
          {
            "basic": "Small / A little",
            "advanced": "tiny, a bit of, limited"
          },
          {
            "basic": "Good / Nice",
            "advanced": "enjoyable, pleasant, helpful, wonderful"
          },
          {
            "basic": "Bad / Not good",
            "advanced": "unpleasant, terrible, harmful, useless"
          },
          {
            "basic": "Happy / Glad",
            "advanced": "pleased, excited, delighted, relaxed"
          },
          {
            "basic": "Sad / Tired of",
            "advanced": "unhappy, disappointed, frustrated"
          },
          {
            "basic": "Important",
            "advanced": "essential, necessary, key, main"
          }
        ],
        "totalTiming": "Goal: Speak smoothly and replace repeating words with clear synonyms."
      }
    },
    "part2": {
      "title": "Part 2: Staying Calm & Free Time Topic",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson2B.mp4`,
      "duration": "5 mins",
      "notes": {
        "promptExample": "Describe a hobby or activity you like doing in your free time.",
        "promptBulletPoints": [
          "What the activity is and how often you do it",
          "What things you need to do it",
          "Who you like doing it with",
          "And explain why this activity helps you relax"
        ],
        "guidelines": [
          "Connect your ideas with simple linkers: 'It helps me because...', 'Also, I usually...'",
          "Remember: The examiner only tests your English, not your personal life."
        ]
      },
      "topTip": {
        "number": "TOP TIPS #2, #3 & #4",
        "title": "Relax & Keep Going",
        "description": "TOP TIP #2: Share personal stories. TOP TIP #3: Relax—examiners know students get nervous and want you to feel comfortable. TOP TIP #4: Your answer doesn't have to be 100% true! If you can't remember an exact detail, invent something believable so you can keep speaking."
      }
    },
    "exercise": {
      "title": "Fluency & Vocabulary Practice",
      "instructions": [
        "Take 1 minute to plan 3 useful adjectives for the card below.",
        "Speak for 1.5 to 2 minutes at a steady, natural pace.",
        "Listen back to your recording to check your rhythm and pauses."
      ],
      "promptCard": {
        "topic": "Describe an interesting hobby or skill you started recently.",
        "bulletPoints": [
          "What the hobby or skill is and why you started it",
          "How you practice or learn it",
          "What was easy or difficult about learning it",
          "And explain how this activity makes you feel"
        ]
      }
    }
  },
  {
    "id": "lesson-3",
    "number": 3,
    "title": "Part 3 Strategy & The Environment",
    "type": "standard",
    "duration": "18 mins",
    "part1": {
      "title": "Part 1: How to Answer Part 3 Questions",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson3A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "In Part 3, give a direct answer, add a reason with 'because', and give an everyday example. Speak for 25 to 40 seconds per question.",
        "breakdown": [
          {
            "section": "Answer Length",
            "timing": "25 – 40 secs",
            "focus": "Direct answer + reason (because/since) + everyday example."
          },
          {
            "section": "Question Types",
            "timing": "4 – 6 questions",
            "focus": "Why questions ('Why do people...?'), Comparisons ('In the past vs now'), and Opinions ('Do you think that...?')."
          }
        ],
        "totalTiming": "Part 3 Duration: 4 – 5 minutes of conversational discussion."
      }
    },
    "part2": {
      "title": "Part 2: Everyday Environment Vocabulary",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson3B.mp4`,
      "duration": "5 mins",
      "notes": {
        "vocabList": [
          {
            "term": "Environment",
            "def": "The natural world around us, including air, water, land, and plants.",
            "ex": "We all need to do our part to protect the natural environment."
          },
          {
            "term": "Climate change",
            "def": "Changes in global temperatures and weather patterns over time.",
            "ex": "Many countries are worried about climate change because of rising temperatures."
          },
          {
            "term": "Pollution",
            "def": "Dirty and harmful substances in the air, water, or ground.",
            "ex": "Cars and factories cause a lot of air pollution in big cities."
          },
          {
            "term": "Clean energy / Green energy",
            "def": "Energy from sources like the sun or wind that does not pollute.",
            "ex": "Solar panels are a popular form of clean energy for homes."
          },
          {
            "term": "Recycling",
            "def": "Treating used things like plastic, glass, and paper so they can be used again.",
            "ex": "Recycling plastic bottles is an easy habit to reduce waste."
          },
          {
            "term": "Cutting down forests",
            "def": "Removing large areas of trees for farming or building.",
            "ex": "Cutting down forests destroys the homes of wild animals."
          },
          {
            "term": "Eco-friendly",
            "def": "Things that do not harm the planet or nature.",
            "ex": "I try to buy eco-friendly products made of paper instead of plastic."
          },
          {
            "term": "Save energy",
            "def": "Using less electricity, gas, or fuel.",
            "ex": "Turning off lights when you leave a room helps save energy."
          }
        ]
      },
      "topTip": {
        "number": "TOP TIP",
        "title": "Talk About People in General",
        "description": "In Part 3, try to talk about society or people in general rather than just your own friends. Use simple openers: 'I think most people...', 'In many countries, people believe...', or 'A lot of young people nowadays...'"
      }
    },
    "exercise": {
      "title": "Environment Discussion Questions (25-40s each)",
      "instructions": [
        "Answer each of the 4 questions below without long pauses.",
        "Speak for 25 to 40 seconds per question using words like 'pollution' and 'clean energy'.",
        "Record your answers and send the voice note to your teacher."
      ],
      "promptCard": {
        "topic": "Environment Discussion Practice:",
        "bulletPoints": [
          "1. What are the main environmental problems in your hometown or country?",
          "2. What can ordinary people do in their daily lives to reduce pollution?",
          "3. Do you think schools should teach children more about nature and recycling? Why?",
          "4. Should people use public buses and trains more often instead of private cars?"
        ]
      }
    }
  },
  {
    "id": "lesson-4",
    "number": 4,
    "title": "Buying Time, Linking Words & Traditions",
    "type": "standard",
    "duration": "20 mins",
    "part1": {
      "title": "Part 1: Natural Fillers & Sentence Connectors",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson4A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Use natural phrases to buy a few seconds of thinking time, and connect your sentences with clear intermediate linking words.",
        "topTips": [
          {
            "tip": "TOP TIP #5 – Natural phrases to buy thinking time:",
            "examples": [
              "\"Well, that is an interesting question...\"",
              "\"To be honest, I haven't thought much about this before, but...\"",
              "\"That's a good question. In my opinion...\""
            ]
          },
          {
            "tip": "TOP TIP #6 – Compare the past and now:",
            "examples": [
              "\"In the past, people used to..., but nowadays they usually...\"",
              "\"Years ago, life was much simpler, whereas today people are busier...\""
            ]
          }
        ],
        "connectors": [
          {
            "category": "Giving your opinion",
            "phrases": [
              "In my opinion...",
              "I believe that...",
              "From my experience...",
              "To be honest..."
            ]
          },
          {
            "category": "Adding an idea",
            "phrases": [
              "Also,...",
              "On top of that,...",
              "Another thing is that...",
              "Besides..."
            ]
          },
          {
            "category": "Contrasting ideas",
            "phrases": [
              "However,...",
              "Although...",
              "On the other hand,..."
            ]
          },
          {
            "category": "Giving reasons",
            "phrases": [
              "Because...",
              "The main reason is that...",
              "This is because...",
              "Since..."
            ]
          }
        ]
      }
    },
    "part2": {
      "title": "Part 2: Traditions & Culture Vocabulary",
      "videoUrl": `${R2_SPEAKING_BASE}lesson4B.mp4`,
      "duration": "5 mins",
      "notes": {
        "vocabList": [
          {
            "term": "Tradition / Custom",
            "def": "A way of behaving or doing something that people have done for a long time.",
            "ex": "In our country, it is a custom to invite neighbors for tea during holidays."
          },
          {
            "term": "Cultural heritage",
            "def": "The history, old buildings, food, and music that a country keeps from the past.",
            "ex": "Old city centers and traditional clothes are part of our cultural heritage."
          },
          {
            "term": "Older generation / Younger generation",
            "def": "People of different age groups living in a society.",
            "ex": "The younger generation spends more time online than their parents did."
          },
          {
            "term": "Keep traditions alive",
            "def": "Continuing to practice customs so they are not forgotten.",
            "ex": "Families cook special holiday meals to keep traditions alive."
          },
          {
            "term": "Celebrate",
            "def": "Doing something enjoyable because of a special day or event.",
            "ex": "We celebrate the new year with our extended family and friends."
          },
          {
            "term": "Local festival",
            "def": "A special public celebration or fair held in a town or region.",
            "ex": "Every spring, our town has a local festival with live music and food."
          },
          {
            "term": "Modern lifestyle",
            "def": "The way people live today with technology, busy work, and fast living.",
            "ex": "A modern lifestyle makes it hard for people to visit their families often."
          },
          {
            "term": "Different cultures",
            "def": "Distinct ways of life, languages, and habits across countries.",
            "ex": "Traveling helps you learn about different cultures and taste new food."
          }
        ]
      },
      "topTip": {
        "number": "TOP TIPS #5 & #6",
        "title": "Use a Filler, Then Compare",
        "description": "If a question is surprising, start with: 'That's an interesting question...' to give your brain 2 seconds to think. Then use: 'In the past... but now...' to show good intermediate grammar."
      }
    },
    "exercise": {
      "title": "Culture & Traditions Voice Practice",
      "instructions": [
        "Answer the 5 questions below directly into a voice recording.",
        "Aim for 30 to 40 seconds per question.",
        "Use at least two linking words (like 'However' or 'Because') in your answers."
      ],
      "promptCard": {
        "topic": "Traditions & Modern Life Practice Questions:",
        "bulletPoints": [
          "1. Why is it important for families to keep traditions alive?",
          "2. Do you think young people today enjoy traditional festivals as much as older people?",
          "3. How has modern technology changed the way people celebrate holidays?",
          "4. Should governments help protect old historical buildings? Why or why not?",
          "5. What is one traditional dish from your country that you would recommend to a tourist?"
        ]
      }
    }
  },
  {
    "id": "lesson-5",
    "number": 5,
    "title": "Part 1 Warm-Ups: Home & Daily Life",
    "type": "standard",
    "duration": "16 mins",
    "part1": {
      "title": "Part 1: The 3-Sentence Rule for Warm-Ups",
      "videoUrl": `${R2_SPEAKING_BASE}lesson5A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "In Part 1, the examiner asks friendly warm-up questions. Avoid one-word answers, but don't give a 2-minute speech. Aim for 2 to 3 clear sentences per question.",
        "keyRules": [
          {
            "rule": "Question Count",
            "detail": "Expect 8 to 12 quick questions about everyday topics (home, studies, hobbies, weekends)."
          },
          {
            "rule": "The 3-Sentence Rule",
            "detail": "Structure your answer: (1) Direct answer -> (2) Reason or explanation -> (3) An example or personal detail."
          },
          {
            "rule": "Sample 3-Sentence Answer",
            "detail": "\"I live in a two-bedroom apartment in the center of the city. I really enjoy living there because it is close to supermarkets and bus stations, although it can be a bit noisy in the evenings.\""
          }
        ],
        "totalTiming": "Part 1 Total Timing: 4 – 5 minutes. Keep answers natural, accurate, and comfortable."
      }
    },
    "part2": {
      "title": "Part 2: Practicing Everyday Topics",
      "videoUrl": `${R2_SPEAKING_BASE}lesson5B.mp4`,
      "duration": "4 mins",
      "notes": {
        "topicCards": [
          {
            "topic": "Topic 1: Your Home",
            "questions": [
              "Where do you live right now?",
              "What is your favorite room in your home, and why?",
              "Would you like to move to another house or city in the future?"
            ]
          },
          {
            "topic": "Topic 2: Free Time & Hobbies",
            "questions": [
              "What do you usually like to do when you have free time?",
              "Do you prefer to relax alone or spend time with friends?",
              "Do you have more free time now than you had in the past?"
            ]
          }
        ]
      },
      "topTip": {
        "number": "TOP TIP",
        "title": "Answer in 15 to 20 Seconds",
        "description": "In Part 1, an answer of 2 or 3 clear sentences takes about 15 to 20 seconds. This shows good fluency without making the examiner interrupt you."
      }
    },
    "exercise": {
      "title": "12 Rapid Warm-Up Questions (15s Voice Notes)",
      "instructions": [
        "Record your answers to the 12 questions below one after another.",
        "Spend 10 to 20 seconds per question (2-3 sentences each).",
        "Listen back to make sure you gave a reason for each answer."
      ],
      "promptCard": {
        "topic": "12 Rapid Warm-Up Questions:",
        "bulletPoints": [
          "1. Where are you from?",
          "2. Do you live in a house or a flat?",
          "3. What do you like most about your neighborhood?",
          "4. What do you usually do in your free time?",
          "5. Do you prefer spending time indoors or outdoors?",
          "6. What kind of food do you like to eat?",
          "7. Do you like cooking at home or eating at restaurants?",
          "8. How often do you meet with your friends?",
          "9. What do you and your friends like to do together?",
          "10. How much time do you spend on your phone every day?",
          "11. What app do you use the most?",
          "12. What are your plans for next weekend?"
        ]
      }
    }
  },
  {
    "id": "lesson-6",
    "number": 6,
    "title": "Full Speaking Mock Examination (Mid-Term)",
    "type": "exam",
    "duration": "35 mins Assessment",
    "part1": {
      "title": "Part 1: Mid-Term Mock Test Introduction",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson6A.mp4`,
      "duration": "Mock Test Intro"
    },
    "part2": {
      "title": "Part 2: Mock Test (No Video)",
      "videoUrl": ""
    },
    "examDetails": {
      "examTitle": "Intermediate Speaking Mock Examination",
      "badge": "Assessment / Exam",
      "format": "Full Practice Test • Clear Intermediate Level • Record Answers for Teacher Feedback",
      "instructions": [
        "Find a quiet room and record your answers section by section.",
        "Section 1: Answer the Part 1 questions with 2-3 natural sentences each.",
        "Section 2: Take 1 minute to write notes, then speak for 1.5 to 2 minutes on the cue card.",
        "Section 3: Answer the discussion questions in 30-40 seconds each with reasons and examples.",
        "Submit your audio to your teacher for clear feedback on vocabulary, grammar, and fluency."
      ],
      "sections": [
        {
          "name": "Part 1: Everyday Topics (12 Questions)",
          "description": "Give a direct answer and a reason for each question (2-3 sentences each).",
          "subTopics": [
            {
              "title": "Topic 1: Work or Studies",
              "questions": [
                "1. Do you work or are you a student?",
                "2. What do you find most interesting about your work or studies?"
              ]
            },
            {
              "title": "Topic 2: Hometown",
              "questions": [
                "3. Can you describe your hometown?",
                "4. What kind of things can young people do there?"
              ]
            },
            {
              "title": "Topic 3: Music",
              "questions": [
                "5. What kind of music do you like listening to?",
                "6. Do you prefer listening to music alone or with friends?"
              ]
            },
            {
              "title": "Topic 4: Weather",
              "questions": [
                "7. What is the weather like in your country right now?",
                "8. Does rainy or cold weather change your daily plans?"
              ]
            },
            {
              "title": "Topic 5: Taking Photos",
              "questions": [
                "9. Do you enjoy taking photos with your phone?",
                "10. What kind of photos do you take most often?"
              ]
            },
            {
              "title": "Topic 6: Getting Around Town",
              "questions": [
                "11. How do you usually travel around your city?",
                "12. Is the public transport good in your area?"
              ]
            }
          ]
        },
        {
          "name": "Part 2: Cue Card (1 Min Prep + 2 Mins Speaking)",
          "description": "Take 1 minute to plan keywords, then speak for up to 2 minutes.",
          "promptCard": {
            "topic": "Describe a special family celebration or holiday you enjoyed.",
            "bulletPoints": [
              "What the celebration was",
              "Where it happened and who was there",
              "What you did and what food you ate",
              "And explain why this celebration was special to you"
            ]
          }
        },
        {
          "name": "Part 3: Discussion (Traditions & The Environment)",
          "description": "Answer each question with your opinion and a clear reason (30 to 45 seconds each).",
          "subTopics": [
            {
              "title": "Theme A: Customs & Celebrations",
              "questions": [
                "1. What is an interesting festival from another country that you know about?",
                "2. Do you think people celebrate holidays differently now compared to the past?",
                "3. Why do some young people prefer modern parties over traditional events?"
              ]
            },
            {
              "title": "Theme B: Looking After the Environment",
              "questions": [
                "4. What is one easy thing families can do at home to help the planet?",
                "5. How can cities encourage more people to ride bikes or take buses?",
                "6. Do you think plastic bags should be banned in supermarkets?"
              ]
            }
          ]
        },
        {
          "name": "Quick Fluency Check: 15-Second Responses",
          "description": "Answer each quick question in 15 seconds to check how easily you speak without stopping.",
          "questions": [
            "• What is your favorite time of the year, and why?",
            "• Do you prefer shopping online or in real shops?",
            "• What did you do yesterday evening?",
            "• What is a skill you would like to learn in the future?"
          ]
        }
      ]
    }
  },
  {
    "id": "lesson-7",
    "number": 7,
    "title": "Talking About Cities, Transport & Facilities",
    "type": "standard",
    "duration": "20 mins",
    "part1": {
      "title": "Part 1: City Facilities & Living Conditions",
      "videoUrl": `${R2_SPEAKING_BASE}Lesson7A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Clear vocabulary for describing cities, transport, and daily living conditions.",
        "vocabList": [
          {
            "term": "City facilities",
            "def": "Public services and systems like buses, roads, clean water, hospitals, and parks.",
            "ex": "Our city has improved its facilities by opening new parks and bus routes."
          },
          {
            "term": "Public transport",
            "def": "Buses, trains, and subways that anyone can pay to use.",
            "ex": "Taking public transport is cheaper and faster during rush hour."
          },
          {
            "term": "Traffic jams / Heavy traffic",
            "def": "When a lot of cars on the road move very slowly or stop.",
            "ex": "There are terrible traffic jams every morning between 8 and 9 AM."
          },
          {
            "term": "Affordable housing",
            "def": "Houses and flats that ordinary people can afford to buy or rent.",
            "ex": "Many young people struggle to find affordable housing in big cities."
          },
          {
            "term": "Cost of living",
            "def": "The amount of money people need to pay for food, rent, and daily expenses.",
            "ex": "The cost of living in the capital city is much higher than in small towns."
          },
          {
            "term": "Income gap",
            "def": "The difference in money between rich and poor people.",
            "ex": "Governments try to reduce the income gap by creating more good jobs."
          },
          {
            "term": "Upgrade / Improve",
            "def": "Making something newer, better, and more comfortable to use.",
            "ex": "The local council decided to upgrade the old bus stations."
          },
          {
            "term": "Convenient",
            "def": "Easy to use, saving time and effort.",
            "ex": "Living near a subway station is very convenient for getting to work."
          }
        ]
      }
    },
    "part2": {
      "title": "Part 2: How to Suggest Improvements for Your City",
      "videoUrl": `${R2_SPEAKING_BASE}lesson7B.mp4`,
      "duration": "5 mins",
      "notes": {
        "frameworkTitle": "Simple Framework: Suggesting Improvements for Your City",
        "frameworkPoints": [
          {
            "label": "1. What needs improvement",
            "detail": "For example: building safer bike lanes, cleaner buses, or more public parks."
          },
          {
            "label": "2. Why it is a problem",
            "detail": "Because the streets are crowded, air is polluted, or children have nowhere to play."
          },
          {
            "label": "3. How to fix it",
            "detail": "The local government could add more electric buses or plant more trees along streets."
          },
          {
            "label": "4. Any difficulties",
            "detail": "It costs money and might take a year or two to finish construction."
          }
        ]
      },
      "topTip": {
        "number": "TOP TIP",
        "title": "Give Clear, Simple Examples",
        "description": "Instead of saying 'everything should be better', name one specific thing you know: 'If the city added more night buses, students could get home safely after late classes.'"
      }
    },
    "exercise": {
      "title": "City Facilities Speaking Task (30-45s per point)",
      "instructions": [
        "Choose one facility or service in your city that could be improved.",
        "Spend 30-45 seconds on each question (covering all 4 points clearly).",
        "Press Record below, use intermediate words like 'city facilities', 'convenient', and 'upgrade', then submit."
      ],
      "promptCard": {
        "topic": "How could facilities in your city or town be improved?",
        "bulletPoints": [
          "What specific facility or service could be improved",
          "Why it needs improvement right now",
          "What simple steps could be taken to fix it",
          "And explain how this change would help local people in their daily lives"
        ]
      }
    }
  },
  {
    "id": "lesson-8",
    "number": 8,
    "title": "Everyday Idioms & Practical Grammar",
    "type": "standard",
    "duration": "20 mins",
    "part1": {
      "title": "Part 1: 5 Common Idioms for Everyday Speaking",
      "videoUrl": `${R2_SPEAKING_BASE}lesson8A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Use common idioms naturally. Using one or two simple idioms correctly makes your speaking sound natural and relaxed.",
        "idiomsList": [
          {
            "idiom": "A double-edged sword",
            "meaning": "Something that has both good and bad sides.",
            "example": "\"Working from home is a double-edged sword: you save travel time, but you might feel lonely.\""
          },
          {
            "idiom": "The tip of the iceberg",
            "meaning": "Only a small part of a much bigger situation.",
            "example": "\"High bus fares are just the tip of the iceberg; the whole transport system needs work.\""
          },
          {
            "idiom": "A step in the right direction",
            "meaning": "A positive action that helps solve a problem.",
            "example": "\"Planting more trees along the streets is definitely a step in the right direction.\""
          },
          {
            "idiom": "Find a balance",
            "meaning": "Finding a fair middle way between two different things.",
            "example": "\"It is important to find a balance between working hard and spending time with family.\""
          },
          {
            "idiom": "Make room for",
            "meaning": "Create space or opportunity for something new.",
            "example": "\"Cities need to make room for bicycle lanes and green spaces.\""
          }
        ]
      }
    },
    "part2": {
      "title": "Part 2: 4 Key Grammar Structures for Intermediate Level",
      "videoUrl": `${R2_SPEAKING_BASE}lesson8B.mp4`,
      "duration": "5 mins",
      "notes": {
        "grammarList": [
          {
            "structure": "1. Although / Even though (Contrasting two facts)",
            "formula": "Although + [Sentence 1], [Sentence 2]",
            "example": "\"Although cars are very comfortable, I prefer taking the train because it is faster.\""
          },
          {
            "structure": "2. Second Conditional (Imagining situations)",
            "formula": "If + [Past Simple], I would + [Base Verb]",
            "example": "\"If I had more free time, I would travel to different countries with my friends.\""
          },
          {
            "structure": "3. Present Perfect for Life Experiences",
            "formula": "I have + [Past Participle] (since / for / already / never)",
            "example": "\"I have lived in this city for five years, and I have seen many positive changes.\""
          },
          {
            "structure": "4. The Main Reason Is That... (Clear Explanations)",
            "formula": "The main reason why [subject + verb] is that [clause]",
            "example": "\"The main reason why people move to big cities is that there are more job opportunities.\""
          }
        ]
      },
      "topTip": {
        "number": "TOP TIP",
        "title": "Keep Your Grammar Clear and Accurate",
        "description": "You don't need complicated 30-word sentences. Using one clean 'Although' sentence and one 'If I could..., I would...' sentence correctly shows great control and keeps your speech natural."
      }
    },
    "exercise": {
      "title": "City Life & Daily Routine Questions (30-45s each)",
      "instructions": [
        "Press Record below and answer the 5 questions one by one.",
        "Spend 30-45 seconds on each question.",
        "Try to use 'Although' in at least one answer and 'If I could..., I would...' in another."
      ],
      "promptCard": {
        "topic": "Intermediate Discussion Practice:",
        "bulletPoints": [
          "1. What are the advantages and disadvantages of living in a large city?",
          "2. If you could change one thing about your daily routine, what would it be?",
          "3. Have you ever visited a city that you really liked? Why did you like it?",
          "4. Why do you think many people prefer online shopping to going to local markets?",
          "5. Do you agree that having a busy job can be a double-edged sword?"
        ]
      }
    }
  },
  {
    "id": "lesson-9",
    "number": 9,
    "title": "Technology, Apps & Daily Devices",
    "type": "standard",
    "duration": "20 mins",
    "part1": {
      "title": "Part 1: Natural Technology Vocabulary",
      "videoUrl": `${R2_SPEAKING_BASE}lesson9A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Everyday words and expressions for talking about phones, apps, the internet, and technology.",
        "vocabList": [
          {
            "term": "Smart devices",
            "def": "Phones, tablets, and watches connected to the internet.",
            "ex": "Most people use smart devices to check emails and read news."
          },
          {
            "term": "Outdated",
            "def": "Old-fashioned and no longer useful or popular.",
            "ex": "Old paper maps are outdated now because everyone uses navigation apps."
          },
          {
            "term": "Modern / Up to date",
            "def": "New, recent, and using the latest ideas.",
            "ex": "The new laptops in our computer lab are very modern and fast."
          },
          {
            "term": "Time-saving",
            "def": "Helping you finish tasks much faster.",
            "ex": "Online banking is very time-saving because you don't need to visit a branch."
          },
          {
            "term": "Easy to use",
            "def": "Simple to understand and work with without trouble.",
            "ex": "This translation app is very easy to use, even for older people."
          },
          {
            "term": "Online tools",
            "def": "Websites or apps that help you do work or study.",
            "ex": "Students use online tools to practice speaking and check grammar."
          },
          {
            "term": "Artificial Intelligence (AI)",
            "def": "Computer programs that can help write, answer questions, or edit photos.",
            "ex": "Many people use AI tools to help them write emails or translate articles."
          },
          {
            "term": "Stay connected",
            "def": "Keep in touch with family and friends through messages and calls.",
            "ex": "Social media helps people stay connected when living in different countries."
          }
        ]
      }
    },
    "part2": {
      "title": "Part 2: Cue Card: A Useful App or Piece of Technology",
      "videoUrl": `${R2_SPEAKING_BASE}lesson9B.mp4`,
      "duration": "5 mins",
      "notes": {
        "cueCardAnalysis": {
          "topic": "Describe a piece of technology or a mobile app that you find very useful in your daily life.",
          "points": [
            {
              "point": "What the app or device is",
              "hint": "E.g., a map app, language learning app, or smartphone."
            },
            {
              "point": "How often you use it",
              "hint": "Every day, a few times a week, or whenever you travel."
            },
            {
              "point": "What you use it for",
              "hint": "Finding directions, chatting with friends, or studying English."
            },
            {
              "point": "Why it makes your life easier",
              "hint": "Saves time, keeps you organized, or helps you learn new things."
            }
          ]
        }
      },
      "topTip": {
        "number": "TOP TIP",
        "title": "Talk About What You Actually Use",
        "description": "Choose a simple app you use every day, like Google Maps or WhatsApp. You will easily find words to explain how it works and why you like it."
      }
    },
    "exercise": {
      "title": "Technology Cue Card Practice",
      "instructions": [
        "Take 1 minute to write down 4 keyword notes.",
        "Speak for 1.5 to 2 minutes on the topic below.",
        "Explain clearly how the technology helps you in your everyday life."
      ],
      "promptCard": {
        "topic": "Describe a useful website or smartphone app that you use regularly.",
        "bulletPoints": [
          "What the website or app is and what it does",
          "How you first heard about it",
          "How often and when you use it",
          "And explain why this app or website is so helpful to you"
        ]
      }
    }
  },
  {
    "id": "lesson-10",
    "number": 10,
    "title": "Speaking Clearly, Pronunciation & Education",
    "type": "standard",
    "duration": "20 mins",
    "part1": {
      "title": "Part 1: Clear Linking & Helpful Pronunciation Tips",
      "videoUrl": `${R2_SPEAKING_BASE}lesson10A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Simple discourse markers to connect sentences and clear pronunciation rules for common sounds.",
        "discourseMarkers": [
          "In my opinion...",
          "The main reason is that...",
          "For instance,...",
          "Also,...",
          "However,...",
          "As a result,..."
        ],
        "pronunciationErrors": [
          {
            "sound": "\"th\" (/θ/ & /ð/)",
            "words": "think, thanks, this, that",
            "tip": "Put the tip of your tongue slightly between your front teeth."
          },
          {
            "sound": "\"v\" vs \"w\"",
            "words": "very, visit, watch, water",
            "tip": "For 'v', touch your top teeth to your lower lip. For 'w', round your lips like a circle."
          },
          {
            "sound": "\"ed\" endings (/t/, /d/, /ɪd/)",
            "words": "walked, played, decided",
            "tip": "Only say '-id' after 't' or 'd' sounds (like decided or wanted)."
          }
        ],
        "stressPatterns": [
          {
            "category": "Two-syllable verbs",
            "examples": "deCIDE, aGREE, forGET",
            "explanation": "The stress usually goes on the second part of the word."
          },
          {
            "category": "Compound words",
            "examples": "HOMEwork, NOTEbook, SUNlight",
            "explanation": "The stress usually goes on the first part."
          }
        ]
      }
    },
    "part2": {
      "title": "Part 2: School & Learning Vocabulary",
      "videoUrl": `${R2_SPEAKING_BASE}lesson10B.mp4`,
      "duration": "5 mins",
      "notes": {
        "vocabList": [
          {
            "term": "School subjects",
            "def": "Areas of study like math, history, science, and languages.",
            "ex": "English was my favorite school subject because I loved reading."
          },
          {
            "term": "Practical skills",
            "def": "Skills you can directly use in daily life or work, like cooking or fixing cars.",
            "ex": "I think schools should teach more practical skills like managing personal money."
          },
          {
            "term": "Memorizing",
            "def": "Learning something so you can repeat it from memory without thinking deeply.",
            "ex": "Just memorizing facts before a test does not help students understand the topic."
          },
          {
            "term": "Problem-solving",
            "def": "The ability to find good solutions to difficult situations.",
            "ex": "Playing team sports helps kids develop good problem-solving skills."
          },
          {
            "term": "University degree",
            "def": "A qualification given to students after finishing university.",
            "ex": "Having a university degree can help you find a job, but experience also matters."
          },
          {
            "term": "Online learning",
            "def": "Studying courses through video lessons and the internet.",
            "ex": "Online learning is great because you can study from the comfort of your home."
          },
          {
            "term": "Tuition / Course fees",
            "def": "The money you pay to take classes at a school or university.",
            "ex": "Some students work part-time to help pay their course fees."
          }
        ]
      },
      "topTip": {
        "number": "TOP TIP",
        "title": "Pause Between Sentences",
        "description": "Good pronunciation is not about speaking quickly. Take a short, natural breath at the end of each sentence so the examiner can follow your ideas clearly."
      }
    },
    "exercise": {
      "title": "Education & Learning Discussion (30-45s each)",
      "instructions": [
        "Press Record below and answer the 5 questions clearly.",
        "Spend 30-45 seconds on each question.",
        "Focus on clear pronunciation and using words like 'practical skills' and 'memorizing'."
      ],
      "promptCard": {
        "topic": "Education Discussion Questions:",
        "bulletPoints": [
          "1. Did you enjoy your time at school when you were younger? Why or why not?",
          "2. Do you think schools should teach more practical life skills, like cooking or budgeting?",
          "3. Is it better to learn from a teacher in a classroom or through online videos?",
          "4. Why do some students find it difficult to study on their own?",
          "5. Do you think people need a university degree to have a successful career today?"
        ]
      }
    }
  },
  {
    "id": "lesson-11",
    "number": 11,
    "title": "Warm-Up Practice, Final Review & Top Tips",
    "type": "standard",
    "duration": "20 mins",
    "part1": {
      "title": "Part 1: Introductory Warm-Up Questions (3 Clauses)",
      "videoUrl": `${R2_SPEAKING_BASE}lesson11A.mp4`,
      "duration": "4 mins",
      "notes": {
        "summary": "Practice answering Part 1 warm-up questions smoothly by linking 3 clear clauses or thoughts per answer (about 15–20 seconds each).",
        "topicCards": [
          {
            "topic": "Topic: Your City",
            "questions": [
              "What do you like about your city?",
              "What do most people in your city like to do?"
            ]
          },
          {
            "topic": "Topic: Travel",
            "questions": [
              "Have you ever travelled outside your country?",
              "Is there anywhere you would really love to travel?"
            ]
          }
        ],
        "keyRules": [
          {
            "rule": "3 Clauses / Thoughts Formula",
            "detail": "Combine (1) a direct answer + (2) a reason with 'because' + (3) an extra detail or contrast with 'although' or 'however'."
          },
          {
            "rule": "Sample Intermediate Answer (Travel)",
            "detail": "\"Yes, I have travelled outside my country twice (clause 1), because I visited Turkey with my family last year (clause 2), although I would really love to visit Japan if I had more holiday time (clause 3).\""
          }
        ],
        "totalTiming": "Goal: 3 connected thoughts per warm-up question — natural, calm, and clear."
      }
    },
    "part2": {
      "title": "Part 2: Final Encouragement & Review",
      "videoUrl": `${R2_SPEAKING_BASE}lesson11B.mp4`,
      "duration": "5 mins",
      "notes": {
        "summary": "Before taking your 2-minute speaking question in the Exercise tab and your Final Mock Test in Lesson 12, review these 5 core Top Tips along with your key intermediate vocabulary and grammar.",
        "reviewTopTips": [
          {
            "num": "Top Tip #1",
            "title": "Keep speaking",
            "detail": "Do not stop early. Keep adding simple examples, reasons, and personal opinions until your time is up."
          },
          {
            "num": "Top Tip #2",
            "title": "Tell personal stories",
            "detail": "Sharing real memories from your own life makes your English sound more natural and fluent."
          },
          {
            "num": "Top Tip #3",
            "title": "Relax",
            "detail": "Take a calm breath, speak at a steady pace, and keep going smoothly even if you make a small slip."
          },
          {
            "num": "Top Tip #4",
            "title": "It doesn't have to be true",
            "detail": "If you cannot think of a real memory right away, invent a simple, believable story so you stay fluent."
          },
          {
            "num": "Top Tip #5",
            "title": "Don't read the prompts",
            "detail": "Glance at the bullet points as quick reminders, then look up and speak naturally in your own words."
          }
        ],
        "guidelines": [
          "Vocabulary Review: Keep using clear B1–B2 words you practiced (city facilities, outdated, income gap, memorizing, practical skills, clean energy).",
          "Grammar Review: Mix everyday linking words (Although, However, Because), basic conditionals (If ..., I would ...), and Present Perfect for life experiences.",
          "What Comes Next: Complete the 2-minute speaking question in the Exercise tab next, followed by your Final Mock Test in Lesson 12."
        ]
      },
      "topTip": {
        "number": "FINAL ENCOURAGEMENT",
        "title": "2-Minute Question Followed by the Final Mock Test",
        "description": "You have practiced every part of the IELTS Speaking test at an Intermediate (B1–B2) level. Complete the 2-minute education question in the Exercise tab now, then move straight into the Final Mock Test (Lesson 12) with confidence!"
      }
    },
    "exercise": {
      "title": "2-Minute Practice Question (Prep 1 Min / Speak 2 Mins)",
      "instructions": [
        "Spend 1 minute preparing short keyword notes (do not write full sentences).",
        "Press Record below to start the 2-minute timer and speak continuously without reading the prompts.",
        "Listen back to your recording, click Submit & Complete, and then move on to the Final Mock Test (Lesson 12)."
      ],
      "promptCard": {
        "topic": "What could be done to improve education in your country?",
        "bulletPoints": [
          "What education is like in your country",
          "What are some of the weaknesses",
          "What could be done to improve them",
          "How improving education would affect your country"
        ]
      }
    }
  },
  {
    "id": "lesson-12",
    "number": 12,
    "title": "Final Speaking Practice Assessment",
    "type": "exam",
    "duration": "40 mins Assessment",
    "examDetails": {
      "examTitle": "Final Intermediate Speaking Practice Test",
      "badge": "Assessment / Exam",
      "format": "Complete 3-Part Practice Simulation • Friendly Intermediate Level",
      "instructions": [
        "Test yourself under real speaking exam conditions in a quiet room.",
        "Part 1: Answer 4 warm-up questions with 2-3 sentences each (15-20s per question).",
        "Part 2: Take 1 minute to plan, then speak for up to 2 minutes on the cue card.",
        "Part 3: Answer 4 discussion questions with clear reasons and examples (30-40s each).",
        "Send your recording to your teacher for your final intermediate feedback score!"
      ],
      "sections": [
        {
          "name": "Part 1: General Questions (4 Questions)",
          "description": "Answer each question directly with 2 to 3 natural sentences.",
          "questions": [
            "1. Do you prefer reading physical books or reading on a screen?",
            "2. Did you read many storybooks when you were a child?",
            "3. What was the last book or article you enjoyed reading?",
            "4. What is a nice gift you received recently, and who gave it to you?"
          ]
        },
        {
          "name": "Part 2: Cue Card (1 Min Prep + 2 Mins Speaking)",
          "description": "Take 1 minute to write keyword notes, then speak for 1.5 to 2 minutes.",
          "promptCard": {
            "topic": "Describe an outdoor activity or trip you enjoyed recently.",
            "bulletPoints": [
              "Where you went and who was with you",
              "What activities you did outdoors",
              "What the weather was like during your trip",
              "And explain why you enjoyed this outdoor activity"
            ]
          }
        },
        {
          "name": "Part 3: Discussion Questions (4 Questions)",
          "description": "Give your opinion and explain your reasons (30 to 45 seconds each).",
          "questions": [
            "1. Do you think people spend enough time outdoors in nature nowadays?",
            "2. What are the benefits of doing outdoor sports compared to playing computer games?",
            "3. How can parents encourage their children to spend less time on screens?",
            "4. Why do many people prefer spending holidays in nature instead of in big cities?"
          ]
        }
      ]
    }
  }
];

function getVideoEmbedInfo(url) {
  if (!url || typeof url !== "string" || !url.trim() || url.includes("PASTE_VIDEO_URL")) {
    return { type: "placeholder", src: "" };
  }
  const cleanUrl = url.trim();

  // Direct HTML5 video files (.mp4, .webm, .ogg, .mov, .m4v)
  if (/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(cleanUrl)) {
    return { type: "video", src: cleanUrl };
  }

  // YouTube (standard watch, unlisted, short youtu.be, embed, shorts)
  const ytMatch = cleanUrl.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
    };
  }

  // Vimeo (standard, unlisted with privacy hash, or player embed)
  const vimeoMatch = cleanUrl.match(
    /(?:player\.vimeo\.com\/video\/|vimeo\.com\/)(\d+)(?:\/([A-Za-z0-9]+))?/
  );
  if (vimeoMatch) {
    const hashParam = vimeoMatch[2] ? `?h=${vimeoMatch[2]}` : "";
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}${hashParam}`
    };
  }

  // Fallback to iframe for any other non-mp4 embed URL
  return { type: "iframe", src: cleanUrl };
}

function VideoPlayer({ url, title }) {
  const embed = getVideoEmbedInfo(url);

  if (embed.type === "placeholder") {
    return (
      <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video flex flex-col items-center justify-center text-center p-6 border border-slate-800">
        <div className="w-12 h-12 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-xl mb-3">
          ▶
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-full mb-2">
          Video Coming Soon
        </span>
        <p className="text-sm font-semibold text-white">{title || "Lesson Video"}</p>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">
          This lesson video will appear here once uploaded. You can study the notes and practice exercise below right now.
        </p>
      </div>
    );
  }

  if (embed.type === "video") {
    return (
      <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
        <video
          key={embed.src}
          src={embed.src}
          controls
          controlsList="nodownload"
          playsInline
          preload="metadata"
          className="w-full h-full rounded-xl bg-black"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
      <iframe
        key={embed.src}
        src={embed.src}
        title={title || "Lesson Video"}
        className="w-full h-full border-0 rounded-xl"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

function DiagramImage({ diagram }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [diagram && diagram.src]);

  if (!diagram || !diagram.src) return null;

  return (
    <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 space-y-2.5">
      {hasError ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-8 text-center space-y-1.5">
          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto text-sm font-bold">
            IMG
          </div>
          <p className="text-sm font-semibold text-slate-800">
            {diagram.caption || "Diagram Image Placeholder"}
          </p>
          <p className="text-xs text-slate-400">
            Expected image path: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-slate-600">{diagram.src}</code>
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200/70 rounded-xl p-3 flex items-center justify-center">
          <img
            src={diagram.src}
            alt={diagram.alt || "IELTS Task 1 diagram"}
            onError={() => setHasError(true)}
            className="w-full max-h-[420px] object-contain rounded-lg"
          />
        </div>
      )}
      {diagram.caption && (
        <p className="text-xs text-slate-500 text-center font-medium">
          {diagram.caption}
        </p>
      )}
    </div>
  );
}

function readLocalStorage(key, fallback) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function writeLocalStorage(key, value) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (err) {
    // Ignore storage quota or private-mode errors
  }
}

function countWords(text) {
  if (!text || typeof text !== "string") return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export default function IeltsPlatform() {
  const [activeCourse, setActiveCourse] = useState(() =>
    readLocalStorage("ielts_active_course_v1", "speaking")
  );
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [activeWritingIndex, setActiveWritingIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(() =>
    readLocalStorage("ielts_speaking_completed_v1", {})
  );
  const [completedWritingLessons, setCompletedWritingLessons] = useState(() =>
    readLocalStorage("ielts_writing_completed_v1", {})
  );
  const [writingDrafts, setWritingDrafts] = useState(() =>
    readLocalStorage("ielts_writing_drafts_v1", {})
  );
  const [submittedRecordings, setSubmittedRecordings] = useState({});
  const [activeVideoTab, setActiveVideoTab] = useState("part1");
  const [activeWritingTab, setActiveWritingTab] = useState("part1");
  const [prepTimer, setPrepTimer] = useState(60);
  const [prepTimerRunning, setPrepTimerRunning] = useState(false);
  const [speechTimer, setSpeechTimer] = useState(120);
  const [speechTimerRunning, setSpeechTimerRunning] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [recordingError, setRecordingError] = useState("");
  const [studentNotes, setStudentNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);
  const [pendingTeacherPanel, setPendingTeacherPanel] = useState(false);
  const [writingSubmitting, setWritingSubmitting] = useState(false);
  const [writingSubmitError, setWritingSubmitError] = useState("");
  const [writingSubmitSuccess, setWritingSubmitSuccess] = useState("");
  const [lessonSubmissions, setLessonSubmissions] = useState([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);
  const [submissionsError, setSubmissionsError] = useState("");
  const [speakingSubmitting, setSpeakingSubmitting] = useState(false);
  const [speakingSubmitError, setSpeakingSubmitError] = useState("");
  const [speakingSubmitSuccess, setSpeakingSubmitSuccess] = useState("");
  const [speakingSubmissions, setSpeakingSubmissions] = useState([]);
  const [speakingSubsLoading, setSpeakingSubsLoading] = useState(false);
  const [speakingSubsError, setSpeakingSubsError] = useState("");

  const dropdownRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordedAudioRef = useRef(null);
  const submittedRecordingsRef = useRef({});
  const pendingSubmitLessonRef = useRef(null);
  const studentNotesRef = useRef("");
  const authUserRef = useRef(null);

  const currentLesson = lessonsData[activeLessonIndex] || lessonsData[0];
  const currentWritingLesson = writingLessons[activeWritingIndex] || writingLessons[0];
  const isExam = currentLesson.type === "exam";
  const isWritingCourse = activeCourse === "writing";

  useEffect(() => {
    writeLocalStorage("ielts_active_course_v1", activeCourse);
  }, [activeCourse]);

  useEffect(() => {
    writeLocalStorage("ielts_speaking_completed_v1", completedLessons);
  }, [completedLessons]);

  useEffect(() => {
    writeLocalStorage("ielts_writing_completed_v1", completedWritingLessons);
  }, [completedWritingLessons]);

  useEffect(() => {
    writeLocalStorage("ielts_writing_drafts_v1", writingDrafts);
  }, [writingDrafts]);

  useEffect(() => {
    setActiveWritingTab("part1");
    setWritingSubmitError("");
    setWritingSubmitSuccess("");
  }, [activeWritingIndex]);

  // Listen for Supabase authentication session changes
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        setAuthUser(data && data.session ? data.session.user : null);
        setAuthLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setAuthLoading(false);
      });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setAuthUser(session ? session.user : null);
      if (!session) {
        setUserProfile(null);
      }
    });

    return () => {
      mounted = false;
      if (authListener && authListener.subscription) {
        authListener.subscription.unsubscribe();
      }
    };
  }, []);

  // Fetch user profile (role, has_paid, full_name) from profiles table when signed in
  const refreshUserProfile = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !authUser) {
      setUserProfile(null);
      return null;
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("role, has_paid, full_name")
        .eq("id", authUser.id)
        .maybeSingle();

      if (!error && data) {
        setUserProfile(data);
        return data;
      }
      setUserProfile(null);
      return null;
    } catch (err) {
      setUserProfile(null);
      return null;
    }
  }, [authUser]);

  useEffect(() => {
    refreshUserProfile();
  }, [refreshUserProfile]);

  // If user clicked Teacher Panel while signed out, open it automatically after signing in
  useEffect(() => {
    if (authUser && pendingTeacherPanel) {
      setPendingTeacherPanel(false);
      setShowTeacherPanel(true);
    }
  }, [authUser, pendingTeacherPanel]);

  const handleToggleTeacherPanel = () => {
    setDropdownOpen(false);
    if (showTeacherPanel) {
      setShowTeacherPanel(false);
      return;
    }
    if (!authUser) {
      setPendingTeacherPanel(true);
      setAuthModalOpen(true);
      return;
    }
    if (isRecording) {
      stopRecording();
    }
    setShowTeacherPanel(true);
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        // Ignore network errors on sign out
      }
    }
    setAuthUser(null);
    setUserProfile(null);
    setShowTeacherPanel(false);
    setPendingTeacherPanel(false);
  };

  const userDisplayName =
    (userProfile && userProfile.full_name) ||
    (authUser && authUser.user_metadata && authUser.user_metadata.full_name) ||
    (authUser && authUser.email) ||
    "";

  const hasFullAccess = Boolean(
    userProfile && (userProfile.has_paid === true || userProfile.role === "teacher")
  );
  const isLessonLocked = (lessonNumber) => lessonNumber > 1 && !hasFullAccess;

  const formatSubmissionDate = (isoString) => {
    if (!isoString) return "";
    try {
      return new Date(isoString).toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (err) {
      return isoString;
    }
  };

  // Fetch logged-in student's previous submissions for the active Writing lesson
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !authUser || !isWritingCourse) {
      setLessonSubmissions([]);
      setSubmissionsLoading(false);
      setSubmissionsError("");
      return;
    }

    let active = true;
    setSubmissionsLoading(true);
    setSubmissionsError("");

    supabase
      .from("submissions")
      .select("*")
      .eq("user_id", authUser.id)
      .eq("course", "writing")
      .eq("lesson_number", currentWritingLesson.number)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setSubmissionsError(error.message || "Unable to load previous submissions.");
          setLessonSubmissions([]);
        } else {
          setLessonSubmissions(Array.isArray(data) ? data : []);
        }
        setSubmissionsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setSubmissionsError("Unable to load previous submissions.");
        setLessonSubmissions([]);
        setSubmissionsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authUser, isWritingCourse, currentWritingLesson.number]);

  const handleSubmitWritingToTeacher = async () => {
    setWritingSubmitError("");
    setWritingSubmitSuccess("");

    if (!authUser) {
      setAuthModalOpen(true);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setWritingSubmitError("Submission service is not configured yet. Please check your Supabase environment variables.");
      return;
    }

    let essayContent = "";
    let totalWords = 0;

    if (currentWritingLesson.exercise.examParts) {
      const filledParts = [];
      currentWritingLesson.exercise.examParts.forEach((part) => {
        const partText = (writingDrafts[part.id] || "").trim();
        if (partText) {
          filledParts.push(`${part.badge} — ${part.title}\n\n${partText}`);
          totalWords += countWords(partText);
        }
      });
      essayContent = filledParts.join("\n\n---\n\n");
    } else {
      essayContent = (writingDrafts[currentWritingLesson.id] || "").trim();
      totalWords = countWords(essayContent);
    }

    if (!essayContent) {
      setWritingSubmitError("Please write your essay before submitting to your teacher.");
      return;
    }

    setWritingSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("submissions")
        .insert([
          {
            user_id: authUser.id,
            course: "writing",
            lesson_number: currentWritingLesson.number,
            content: essayContent,
            word_count: totalWords,
            status: "pending"
          }
        ])
        .select()
        .single();

      if (error) {
        setWritingSubmitError(error.message || "Unable to submit your essay. Please try again.");
      } else {
        setWritingSubmitSuccess("Submitted to your teacher!");
        if (data) {
          setLessonSubmissions((prev) => [data, ...prev]);
        } else {
          // Fallback refresh if insert didn't return row
          const { data: refreshed } = await supabase
            .from("submissions")
            .select("*")
            .eq("user_id", authUser.id)
            .eq("course", "writing")
            .eq("lesson_number", currentWritingLesson.number)
            .order("created_at", { ascending: false });
          if (Array.isArray(refreshed)) {
            setLessonSubmissions(refreshed);
          }
        }
      }
    } catch (err) {
      setWritingSubmitError("Something went wrong while submitting. Please check your connection and try again.");
    } finally {
      setWritingSubmitting(false);
    }
  };

  useEffect(() => {
    recordedAudioRef.current = recordedAudio;
  }, [recordedAudio]);

  useEffect(() => {
    submittedRecordingsRef.current = submittedRecordings;
  }, [submittedRecordings]);

  useEffect(() => {
    studentNotesRef.current = studentNotes;
  }, [studentNotes]);

  useEffect(() => {
    authUserRef.current = authUser;
  }, [authUser]);

  // Fetch logged-in student's previous Speaking submissions for the active Speaking lesson
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !authUser || isWritingCourse) {
      setSpeakingSubmissions([]);
      setSpeakingSubsLoading(false);
      setSpeakingSubsError("");
      return;
    }

    let active = true;
    setSpeakingSubsLoading(true);
    setSpeakingSubsError("");

    supabase
      .from("submissions")
      .select("*")
      .eq("user_id", authUser.id)
      .eq("course", "speaking")
      .eq("lesson_number", currentLesson.number)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setSpeakingSubsError(error.message || "Unable to load previous submissions.");
          setSpeakingSubmissions([]);
        } else {
          setSpeakingSubmissions(Array.isArray(data) ? data : []);
        }
        setSpeakingSubsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setSpeakingSubsError("Unable to load previous submissions.");
        setSpeakingSubmissions([]);
        setSpeakingSubsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authUser, isWritingCourse, currentLesson.number]);

  const uploadAndSubmitSpeaking = async (audioObj, lessonObj, notesText) => {
    const user = authUserRef.current;
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setSpeakingSubmitError("Submission service is not configured yet. Please check your Supabase environment variables.");
      return;
    }
    if (!audioObj || !audioObj.blob) {
      setSpeakingSubmitError("Please record your audio response before submitting to your teacher.");
      return;
    }

    const rawMime = (audioObj.mimeType || audioObj.blob.type || "audio/webm").toLowerCase();
    let ext = "webm";
    let contentType = "audio/webm";
    if (rawMime.includes("mp4") || rawMime.includes("m4a")) {
      ext = "mp4";
      contentType = "audio/mp4";
    } else if (rawMime.includes("ogg")) {
      ext = "ogg";
      contentType = "audio/ogg";
    } else if (rawMime.includes("wav")) {
      ext = "wav";
      contentType = "audio/wav";
    }

    const storagePath = `${user.id}/lesson-${lessonObj.number}-${Date.now()}.${ext}`;

    setSpeakingSubmitting(true);
    setSpeakingSubmitError("");
    setSpeakingSubmitSuccess("");

    try {
      const { error: uploadError } = await supabase.storage
        .from("speaking-audio")
        .upload(storagePath, audioObj.blob, {
          contentType: contentType,
          upsert: false
        });

      if (uploadError) {
        setSpeakingSubmitError(uploadError.message || "Unable to upload audio recording. Please try again.");
        setSpeakingSubmitting(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from("speaking-audio")
        .getPublicUrl(storagePath);

      const publicAudioUrl = urlData && urlData.publicUrl ? urlData.publicUrl : "";
      if (!publicAudioUrl) {
        setSpeakingSubmitError("Audio uploaded, but could not generate public URL.");
        setSpeakingSubmitting(false);
        return;
      }

      const trimmedNotes = notesText && typeof notesText === "string" ? notesText.trim() : "";
      const rowPayload = {
        user_id: user.id,
        course: "speaking",
        lesson_number: lessonObj.number,
        audio_url: publicAudioUrl,
        status: "pending"
      };
      if (trimmedNotes) {
        rowPayload.content = trimmedNotes;
      }

      const { data: insertedRow, error: insertError } = await supabase
        .from("submissions")
        .insert([rowPayload])
        .select()
        .single();

      if (insertError) {
        setSpeakingSubmitError(insertError.message || "Unable to save your submission. Please try again.");
        setSpeakingSubmitting(false);
        return;
      }

      const timeLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setSubmittedRecordings((prev) => ({
        ...prev,
        [lessonObj.id]: {
          url: audioObj.url,
          blob: audioObj.blob,
          mimeType: contentType,
          notes: trimmedNotes,
          submittedAt: timeLabel
        }
      }));
      setCompletedLessons((prev) => ({ ...prev, [lessonObj.id]: true }));
      setSubmitted(true);
      setSpeakingSubmitSuccess("Audio submitted to your teacher!");

      if (insertedRow) {
        setSpeakingSubmissions((prev) => [insertedRow, ...prev]);
      } else {
        const { data: refreshed } = await supabase
          .from("submissions")
          .select("*")
          .eq("user_id", user.id)
          .eq("course", "speaking")
          .eq("lesson_number", lessonObj.number)
          .order("created_at", { ascending: false });
        if (Array.isArray(refreshed)) {
          setSpeakingSubmissions(refreshed);
        }
      }
    } catch (err) {
      setSpeakingSubmitError("Something went wrong while uploading your audio. Please try again.");
    } finally {
      setSpeakingSubmitting(false);
    }
  };

  const stopMediaTracks = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch (err) {
        // Ignore stop error if already inactive
      }
    }
    stopMediaTracks();
    setIsRecording(false);
    setSpeechTimerRunning(false);
  };

  const startRecording = async (resetTimer) => {
    setRecordingError("");
    pendingSubmitLessonRef.current = null;

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setRecordingError(
        "Microphone recording is not supported in this browser. Please use Chrome, Safari, Edge, or Firefox on localhost or HTTPS."
      );
      return;
    }

    // Revoke previous unsaved preview URL if it is not saved in submittedRecordings
    const prevAudio = recordedAudioRef.current;
    const savedForLesson = submittedRecordingsRef.current[currentLesson.id];
    if (prevAudio && prevAudio.url && (!savedForLesson || savedForLesson.url !== prevAudio.url)) {
      URL.revokeObjectURL(prevAudio.url);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const preferredTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg;codecs=opus"
      ];
      let chosenMimeType = "";
      for (let i = 0; i < preferredTypes.length; i++) {
        if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(preferredTypes[i])) {
          chosenMimeType = preferredTypes[i];
          break;
        }
      }

      const recorder = chosenMimeType
        ? new MediaRecorder(stream, { mimeType: chosenMimeType })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const mime = recorder.mimeType || chosenMimeType || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: mime });
        let createdAudio = null;
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          createdAudio = { blob, url, mimeType: mime };
          setRecordedAudio(createdAudio);
        }
        stopMediaTracks();
        mediaRecorderRef.current = null;
        setIsRecording(false);
        setSpeechTimerRunning(false);

        const pendingLesson = pendingSubmitLessonRef.current;
        if (pendingLesson) {
          pendingSubmitLessonRef.current = null;
          if (createdAudio && createdAudio.blob) {
            uploadAndSubmitSpeaking(createdAudio, pendingLesson, studentNotesRef.current);
          } else {
            setSpeakingSubmitError("No audio was captured. Please record your response again.");
          }
        }
      };

      recorder.onerror = () => {
        pendingSubmitLessonRef.current = null;
        setRecordingError("An error occurred while recording audio. Please try again.");
        stopMediaTracks();
        mediaRecorderRef.current = null;
        setIsRecording(false);
        setSpeechTimerRunning(false);
      };

      mediaRecorderRef.current = recorder;
      setRecordedAudio(null);
      setSubmitted(false);
      setSpeakingSubmitError("");
      setSpeakingSubmitSuccess("");
      setSpeechTimer((prev) => (resetTimer || prev === 0 ? 120 : prev));
      recorder.start();
      setIsRecording(true);
      setSpeechTimerRunning(true);
    } catch (err) {
      stopMediaTracks();
      setIsRecording(false);
      setSpeechTimerRunning(false);
      if (err && (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")) {
        setRecordingError("Microphone access was blocked. Please allow microphone permissions in your browser settings and try again.");
      } else if (err && err.name === "NotFoundError") {
        setRecordingError("No microphone was found on your device. Please connect a microphone and try again.");
      } else {
        setRecordingError("Unable to access your microphone. Please check your browser permissions and try again.");
      }
    }
  };

  const handleReRecord = () => {
    stopRecording();
    setSubmitted(false);
    startRecording(true);
  };

  const handleResetSpeechTimer = () => {
    pendingSubmitLessonRef.current = null;
    stopRecording();
    const prevAudio = recordedAudioRef.current;
    const savedForLesson = submittedRecordingsRef.current[currentLesson.id];
    if (prevAudio && prevAudio.url && (!savedForLesson || savedForLesson.url !== prevAudio.url)) {
      URL.revokeObjectURL(prevAudio.url);
    }
    setRecordedAudio(null);
    setRecordingError("");
    setSpeechTimer(120);
  };

  const handleSubmitExercise = () => {
    setSpeakingSubmitError("");
    setSpeakingSubmitSuccess("");

    if (!authUser) {
      setAuthModalOpen(true);
      return;
    }

    if (isRecording) {
      pendingSubmitLessonRef.current = {
        id: currentLesson.id,
        number: currentLesson.number
      };
      stopRecording();
      return;
    }

    const existingSaved = submittedRecordings[currentLesson.id];
    const audioToSubmit =
      (recordedAudio && recordedAudio.blob ? recordedAudio : null) ||
      (existingSaved && existingSaved.blob ? existingSaved : null);

    if (!audioToSubmit) {
      setSpeakingSubmitError("Please record your audio response before submitting to your teacher.");
      return;
    }

    uploadAndSubmitSpeaking(audioToSubmit, currentLesson, studentNotes);
  };

  // Cleanup recorder on unmount
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        try {
          mediaRecorderRef.current.stop();
        } catch (err) {
          // ignore
        }
      }
      stopMediaTracks();
    };
  }, []);

  // Reset or restore state when lesson changes
  useEffect(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.onstop = null;
        mediaRecorderRef.current.stop();
      } catch (err) {
        // ignore
      }
      mediaRecorderRef.current = null;
    }
    stopMediaTracks();
    setIsRecording(false);
    setRecordingError("");
    setSpeakingSubmitError("");
    setSpeakingSubmitSuccess("");
    setActiveVideoTab("part1");
    setPrepTimer(60);
    setPrepTimerRunning(false);
    setSpeechTimer(120);
    setSpeechTimerRunning(false);

    const saved = submittedRecordingsRef.current[currentLesson.id];
    if (saved) {
      setStudentNotes(saved.notes || "");
      setRecordedAudio(saved.url ? { url: saved.url, blob: saved.blob, mimeType: saved.mimeType } : null);
      setSubmitted(true);
    } else {
      setStudentNotes("");
      setRecordedAudio(null);
      setSubmitted(false);
    }
  }, [activeLessonIndex, currentLesson.id]);

  // Prep timer countdown
  useEffect(() => {
    let interval = null;
    if (prepTimerRunning && prepTimer > 0) {
      interval = setInterval(() => setPrepTimer((p) => p - 1), 1000);
    } else if (prepTimer === 0) {
      setPrepTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [prepTimerRunning, prepTimer]);

  // Speech timer countdown — auto-stops recording when timer hits 00:00
  useEffect(() => {
    let interval = null;
    if (speechTimerRunning && speechTimer > 0) {
      interval = setInterval(() => setSpeechTimer((p) => p - 1), 1000);
    } else if (speechTimer === 0 && (speechTimerRunning || isRecording)) {
      stopRecording();
    }
    return () => clearInterval(interval);
  }, [speechTimerRunning, speechTimer, isRecording]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [dropdownOpen]);

  const toggleLessonCompleted = (lessonId) => {
    setCompletedLessons((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  const toggleWritingCompleted = (lessonId) => {
    setCompletedWritingLessons((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  const handleWritingDraftChange = (lessonId, value) => {
    setWritingDrafts((prev) => ({ ...prev, [lessonId]: value }));
    if (writingSubmitError) setWritingSubmitError("");
    if (writingSubmitSuccess) setWritingSubmitSuccess("");
  };

  const handleSwitchCourse = (course) => {
    setShowTeacherPanel(false);
    setDropdownOpen(false);
    if (course === activeCourse) return;
    if (isRecording) {
      stopRecording();
    }
    setActiveCourse(course);
  };

  const speakingCompletedCount = Object.values(completedLessons).filter(Boolean).length;
  const writingCompletedCount = Object.values(completedWritingLessons).filter(Boolean).length;

  const activeLessonList = isWritingCourse ? writingLessons : lessonsData;
  const activeIdx = isWritingCourse ? activeWritingIndex : activeLessonIndex;
  const activeHeaderLesson = isWritingCourse ? currentWritingLesson : currentLesson;
  const completedCount = isWritingCourse ? writingCompletedCount : speakingCompletedCount;
  const totalLessonCount = activeLessonList.length;
  const progressPercent = Math.round((completedCount / totalLessonCount) * 100);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const selectLesson = (idx) => {
    if (isWritingCourse) {
      setActiveWritingIndex(idx);
    } else {
      setActiveLessonIndex(idx);
    }
    setDropdownOpen(false);
  };

  const padNum = (n) => (n < 10 ? `0${n}` : `${n}`);

  const renderWritingNotes = (notes) => {
    if (!notes) return null;
    return (
      <div className="space-y-5">
        {notes.summary && (
          <p className="text-sm text-slate-600 leading-relaxed">{notes.summary}</p>
        )}

        {notes.diagram && <DiagramImage diagram={notes.diagram} />}

        {notes.prompt && (
          <div className="bg-indigo-50/50 border border-indigo-200/70 rounded-xl p-4 space-y-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 block">
              Task Prompt
            </span>
            <p className="text-sm font-medium text-slate-900 leading-relaxed">
              "{notes.prompt}"
            </p>
          </div>
        )}

        {notes.breakdown && (
          <div className="space-y-2.5">
            {notes.breakdown.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 bg-gray-50 border border-gray-200/70 rounded-xl px-4 py-3.5 text-sm"
              >
                <div>
                  <span className="font-semibold text-slate-900 block">{item.section}</span>
                  <span className="text-slate-600 text-xs leading-relaxed block mt-0.5">{item.focus}</span>
                </div>
                <span className="font-mono font-medium text-indigo-700 bg-white border border-indigo-200/70 px-3 py-1 rounded-lg text-xs shrink-0 self-start sm:self-auto">
                  {item.timing}
                </span>
              </div>
            ))}
          </div>
        )}

        {notes.totalTiming && (
          <div className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-center text-xs sm:text-sm text-slate-600 font-medium">
            {notes.totalTiming}
          </div>
        )}

        {notes.structureSteps && (
          <div className="space-y-2">
            {notes.structureSteps.map((s, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1">
                <span className="text-sm font-semibold text-slate-900 block">{s.step}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        )}

        {notes.paragraphs && (
          <div className="space-y-2.5">
            {notes.paragraphs.map((p, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-200/70 text-indigo-600 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-slate-900 block">{p.label}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {notes.sampleIntro && (
          <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-5 space-y-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 block">
              Model Introduction Example
            </span>
            <div className="bg-white border border-gray-200/70 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 block">Prompt:</span>
              <p className="text-xs text-slate-700 italic leading-relaxed">"{notes.sampleIntro.prompt}"</p>
            </div>
            <div className="bg-white border-l-4 border-indigo-600 border border-gray-200/70 rounded-r-xl p-4 space-y-1">
              <span className="text-[11px] font-semibold text-indigo-600 block">Sample 3-Sentence Introduction:</span>
              <p className="text-sm text-slate-800 leading-relaxed">"{notes.sampleIntro.sample}"</p>
            </div>
          </div>
        )}

        {notes.examples && (
          <div className="space-y-2">
            <span className="text-sm font-semibold text-slate-800 block">How to Read the Data</span>
            <ul className="space-y-2">
              {notes.examples.map((ex, idx) => (
                <li
                  key={idx}
                  className="text-sm text-slate-600 bg-gray-50 border border-gray-200/70 rounded-xl px-4 py-3 flex items-start gap-2.5"
                >
                  <span className="text-indigo-600 font-bold mt-0.5">•</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {notes.synonyms && (
          <div className="overflow-hidden border border-gray-200/80 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/3">
                    Common Phrase
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    High-Scoring Synonyms
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {notes.synonyms.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/60 transition">
                    <td className="px-4 py-3 text-sm font-semibold text-slate-900 align-top">
                      {row.word}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {row.alternatives.map((alt, aIdx) => (
                          <span
                            key={aIdx}
                            className="text-xs font-medium text-indigo-700 bg-indigo-50 border border-indigo-200/60 px-2.5 py-1 rounded-lg"
                          >
                            {alt}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {notes.trendVocabulary && (
          <div className="space-y-2.5">
            <span className="text-sm font-semibold text-slate-800 block">
              Key Trend Vocabulary
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notes.trendVocabulary.map((group, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2.5">
                  <span className="text-xs font-semibold text-slate-900 block">{group.category}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.words.map((w, wIdx) => (
                      <span
                        key={wIdx}
                        className="text-xs text-slate-700 bg-white border border-gray-200 px-2.5 py-1 rounded-lg font-medium"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {notes.comparisonExamples && (
          <div className="space-y-3">
            <span className="text-sm font-semibold text-slate-800 block">
              Using "Respectively" and "Compared to"
            </span>
            {notes.comparisonExamples.map((item, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                    {item.phrase}
                  </span>
                  <span className="text-xs text-slate-500">{item.explanation}</span>
                </div>
                <div className="space-y-1.5">
                  {item.sentences.map((s, sIdx) => (
                    <div
                      key={sIdx}
                      className="bg-white border border-gray-200/80 rounded-lg px-3.5 py-2.5 text-xs text-slate-700 italic leading-relaxed"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {notes.passiveVoicePairs && (
          <div className="space-y-3">
            <span className="text-sm font-semibold text-slate-800 block">
              Active Voice → Passive Voice Transformations
            </span>
            {notes.passiveVoicePairs.map((pair, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 border border-gray-200/70 rounded-xl p-4"
              >
                <div className="bg-white border border-gray-200/80 rounded-lg p-3 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Active
                  </span>
                  <p className="text-xs text-slate-700">{pair.active}</p>
                </div>
                <div className="bg-indigo-50/50 border border-indigo-200/70 rounded-lg p-3 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                    Passive (Preferred)
                  </span>
                  <p className="text-xs font-medium text-slate-900">{pair.passive}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {notes.modelEssay && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">Full Model Answer</span>
              <span className="text-[11px] font-medium text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                Model Essay
              </span>
            </div>
            <div className="space-y-3">
              {notes.modelEssay.map((part, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 border border-gray-200/80 rounded-xl p-4 space-y-1.5"
                >
                  <span className="text-xs font-semibold text-indigo-600 block">
                    {part.section}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{part.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {notes.synonymHighlights && (
          <div className="bg-slate-50 border border-gray-200/80 rounded-xl p-4 space-y-2">
            <span className="text-xs font-semibold text-slate-700 block">
              Note Use of Synonyms
            </span>
            <div className="flex flex-wrap gap-2">
              {notes.synonymHighlights.map((sh, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium text-slate-700 bg-white border border-gray-200 px-3 py-1 rounded-lg"
                >
                  {sh}
                </span>
              ))}
            </div>
          </div>
        )}

        {notes.markingCriteria && (
          <div className="space-y-2.5">
            <span className="text-sm font-semibold text-slate-800 block">
              What You Will Be Marked On
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {notes.markingCriteria.map((mc, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1">
                  <span className="text-xs font-bold text-indigo-700 block">{mc.criterion}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{mc.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {notes.idiomsList && (
          <div className="space-y-2.5">
            <span className="text-sm font-semibold text-slate-800 block">
              6 Useful Idioms for IELTS Writing
            </span>
            {notes.idiomsList.map((item, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1.5">
                <span className="text-sm font-semibold text-slate-900 block">{item.idiom}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{item.meaning}</p>
                <div className="bg-white p-3 rounded-lg border border-gray-200/80 text-xs text-slate-700 italic">
                  "{item.example}"
                </div>
              </div>
            ))}
          </div>
        )}

        {notes.vocabList && (
          <div className="space-y-2.5">
            <span className="text-sm font-semibold text-slate-800 block">
              Vocabulary
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notes.vocabList.map((v, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">{v.term}</span>
                    <span className="text-[10px] text-slate-400 font-mono bg-white border border-gray-200 px-2 py-0.5 rounded shrink-0">
                      Vocab
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.def}</p>
                  {v.ex && (
                    <p className="text-xs text-slate-500 italic bg-white p-2.5 rounded-lg border border-gray-200/70">
                      "{v.ex}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {notes.grammarStructures && (
          <div className="space-y-2.5">
            <span className="text-sm font-semibold text-slate-800 block">
              Grammar Structures
            </span>
            <div className="space-y-3">
              {notes.grammarStructures.map((gs, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-3 py-1 rounded-lg">
                      {gs.pattern}
                    </span>
                    {gs.usage && (
                      <span className="text-xs text-slate-500">{gs.usage}</span>
                    )}
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-gray-200/80 text-xs text-slate-700 italic leading-relaxed">
                    "{gs.example}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {notes.referenceLinks && (
          <div className="space-y-2.5">
            <span className="text-sm font-semibold text-slate-800 block">
              Reference Links
            </span>
            {notes.referenceLinks.map((ref, idx) => (
              <div
                key={idx}
                className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900">{ref.label}</span>
                  {ref.isTruncated && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300/70 px-2 py-0.5 rounded-full">
                      Truncated URL — Verify Before Publishing
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono text-indigo-700 break-all">{ref.url}</p>
                {ref.note && (
                  <p className="text-xs text-amber-800 leading-relaxed">{ref.note}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const savedSubmission = submittedRecordings[currentLesson.id];
  const hasSubmittedAudio = Boolean(
    submitted && ((recordedAudio && recordedAudio.url) || (savedSubmission && savedSubmission.url))
  );

  const renderRecorderPanel = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Prep Timer */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
              Prep Time
            </span>
            <span className="text-2xl font-mono font-bold text-slate-900">
              {formatTime(prepTimer)}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPrepTimerRunning(!prepTimerRunning)}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg transition"
            >
              {prepTimerRunning ? "Pause" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPrepTimerRunning(false);
                setPrepTimer(60);
              }}
              title="Reset prep timer"
              className="px-3 py-2 bg-white hover:bg-gray-100 border border-gray-200 text-slate-600 text-xs rounded-lg transition"
            >
              ↺
            </button>
          </div>
        </div>

        {/* Live Microphone Recorder + Speaking Timer */}
        <div
          className={`border rounded-xl p-4 flex items-center justify-between transition ${
            isRecording
              ? "bg-rose-50/70 border-rose-300"
              : "bg-gray-50 border-gray-200"
          }`}
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Speaking
              </span>
              {isRecording && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse" />
                  Live
                </span>
              )}
            </div>
            <span
              className={`text-2xl font-mono font-bold ${
                isRecording ? "text-rose-600" : "text-indigo-600"
              }`}
            >
              {formatTime(speechTimer)}
            </span>
          </div>
          <div className="flex gap-2">
            {isRecording ? (
              <button
                type="button"
                onClick={stopRecording}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs rounded-lg transition flex items-center gap-2 animate-pulse"
              >
                <span className="w-2 h-2 rounded-full bg-white" />
                Stop Recording
              </button>
            ) : (
              <button
                type="button"
                onClick={() => startRecording(false)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs rounded-lg transition flex items-center gap-1.5"
              >
                <span>●</span>
                Record
              </button>
            )}
            <button
              type="button"
              onClick={handleResetSpeechTimer}
              title="Reset speaking timer & audio"
              className="px-3 py-2 bg-white hover:bg-gray-100 border border-gray-200 text-slate-600 text-xs rounded-lg transition"
            >
              ↺
            </button>
          </div>
        </div>
      </div>

      {/* Microphone Error Banner */}
      {recordingError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
          {recordingError}
        </div>
      )}

      {/* Recorded Audio Playback + Re-record */}
      {recordedAudio && recordedAudio.url && !isRecording && (
        <div className="bg-indigo-50/50 border border-indigo-200/80 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              <span className="text-xs font-semibold text-slate-800">
                Your Recorded Response
              </span>
              {hasSubmittedAudio && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  ✓ Audio recorded &amp; submitted
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleReRecord}
              className="px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 text-slate-700 font-medium text-xs rounded-lg transition"
            >
              ↺ Re-record
            </button>
          </div>
          <audio
            controls
            src={recordedAudio.url}
            className="w-full h-10"
          >
            Your browser does not support audio playback.
          </audio>
        </div>
      )}
    </div>
  );

  const renderSpeakingSubmissionsCard = () => (
    <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <h4 className="text-sm font-bold text-slate-900">
          Your Previous Submissions — Lesson {currentLesson.number}
        </h4>
        {authUser && speakingSubmissions.length > 0 && (
          <span className="text-[11px] font-medium text-slate-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
            {speakingSubmissions.length} submitted
          </span>
        )}
      </div>

      {!authUser ? (
        <div className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            Sign in to submit your speaking recordings and view your teacher&apos;s Band Score and feedback.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="shrink-0 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition"
          >
            Sign In
          </button>
        </div>
      ) : speakingSubsLoading ? (
        <p className="text-xs text-slate-400 py-2">
          Loading your previous submissions...
        </p>
      ) : speakingSubsError ? (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
          {speakingSubsError}
        </div>
      ) : speakingSubmissions.length === 0 ? (
        <p className="text-xs text-slate-500 py-1">
          You haven&apos;t submitted a speaking recording for Lesson {currentLesson.number} yet. Record your response above and click Submit to Teacher.
        </p>
      ) : (
        <div className="space-y-3">
          {speakingSubmissions.map((sub, idx) => {
            const isReviewed =
              (sub.status && sub.status.toLowerCase() === "reviewed") ||
              (sub.band_score !== null && sub.band_score !== undefined) ||
              Boolean(sub.teacher_feedback || sub.feedback);
            const feedbackText = sub.teacher_feedback || sub.feedback || "";
            const bandScore =
              sub.band_score !== null && sub.band_score !== undefined
                ? sub.band_score
                : sub.score;

            return (
              <div
                key={sub.id || idx}
                className="bg-gray-50 border border-gray-200/80 rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">
                    {formatSubmissionDate(sub.created_at) || "Just now"}
                  </span>

                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      isReviewed
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-amber-50 text-amber-800 border-amber-200"
                    }`}
                  >
                    {isReviewed ? "Reviewed" : "Pending"}
                  </span>
                </div>

                {sub.audio_url && (
                  <audio controls src={sub.audio_url} className="w-full h-10">
                    Your browser does not support audio playback.
                  </audio>
                )}

                {isReviewed && (
                  <div className="bg-white border border-emerald-200/80 rounded-xl p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        Teacher Review
                      </span>
                      {bandScore !== null && bandScore !== undefined && (
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-lg">
                          Band Score: {bandScore}
                        </span>
                      )}
                    </div>
                    {feedbackText && (
                      <div className="space-y-1">
                        <span className="text-[11px] font-semibold text-slate-500 block">
                          Teacher Feedback
                        </span>
                        <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                          {feedbackText}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderLockedLessonCard = (courseName, lessonObj, onBackToLesson1) => (
    <div className="bg-white border border-gray-200/80 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-xs">
      <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200/70 text-indigo-600 flex items-center justify-center mx-auto text-2xl">
        🔒
      </div>

      <div className="space-y-2 max-w-md mx-auto">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-2.5 py-0.5 rounded-full">
          {courseName} · Lesson {lessonObj.number}
        </span>
        <h2 className="text-xl font-bold text-slate-900">
          Full Course Access Required
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Lesson 1 is completely free to preview in both Speaking and Writing. Unlock full course access for Lessons 2–12, all video lessons, and personal teacher feedback.
        </p>
      </div>

      {authUser ? (
        <div className="space-y-4 max-w-md mx-auto">
          <div className="bg-gray-50 border border-gray-200/80 rounded-xl px-4 py-3 space-y-1">
            <span className="text-[11px] font-medium text-slate-400 block">
              Signed in account
            </span>
            <p className="text-sm font-semibold text-slate-800 break-all">
              {authUser.email}
            </p>
            <p className="text-xs text-slate-500 pt-1 leading-relaxed">
              Your account does not have full course access yet. Please contact your instructor or course administrator with this email to activate your access.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={refreshUserProfile}
              className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition shadow-sm"
            >
              ↺ Refresh Access Status
            </button>
            <button
              type="button"
              onClick={onBackToLesson1}
              className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-slate-700 text-xs font-semibold rounded-xl transition"
            >
              ← Back to Free Lesson 1
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition shadow-sm"
          >
            Sign In / Sign Up
          </button>
          <button
            type="button"
            onClick={onBackToLesson1}
            className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-slate-700 text-xs font-semibold rounded-xl transition"
          >
            ← Back to Free Lesson 1
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans antialiased" dir="ltr">

      {/* ── TOP HEADER BAR ── */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200/80 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">

          {/* Brand + Course Switcher */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center tracking-wider select-none">
                IE
              </div>
              <span className="hidden md:block text-sm font-semibold text-slate-900 tracking-tight">
                IELTS Masterclass
              </span>
            </div>

            {/* Speaking / Writing Course Switcher */}
            <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200/70">
              <button
                type="button"
                onClick={() => handleSwitchCourse("speaking")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                  !showTeacherPanel && !isWritingCourse
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Speaking
              </button>
              <button
                type="button"
                onClick={() => handleSwitchCourse("writing")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                  !showTeacherPanel && isWritingCourse
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Writing
              </button>
            </div>
          </div>

          {/* Lesson Dropdown Trigger (hidden when Teacher Panel is open) */}
          {!showTeacherPanel && (
          <div className="relative flex-1 min-w-[180px] max-w-xs" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-xs font-medium text-slate-700 transition"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-indigo-600 shrink-0">
                  Lesson {activeHeaderLesson.number}
                </span>
                <span className="text-slate-300 shrink-0">·</span>
                <span className="truncate">{activeHeaderLesson.title}</span>
                {(activeHeaderLesson.type === "exam" || activeHeaderLesson.isExam) && (
                  <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded border border-amber-200/70">
                    Exam
                  </span>
                )}
              </div>
              <span className={`shrink-0 text-slate-400 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>▾</span>
            </button>

            {/* Dropdown Panel */}
            {dropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-50">
                <div className="p-2 border-b border-gray-100">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2">
                    {isWritingCourse
                      ? `IELTS Writing Masterclass — ${writingLessons.length} Lessons`
                      : `IELTS Speaking Masterclass — ${lessonsData.length} Lessons`}
                  </p>
                </div>
                <div className="max-h-[420px] overflow-y-auto p-2 space-y-0.5">
                  {activeLessonList.map((lesson, idx) => {
                    const isActive = activeIdx === idx;
                    const isDone = isWritingCourse
                      ? !!completedWritingLessons[lesson.id]
                      : !!completedLessons[lesson.id];
                    const isExamLesson = lesson.type === "exam" || !!lesson.isExam;
                    const locked = isLessonLocked(lesson.number);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => selectLesson(idx)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition group ${
                          isActive
                            ? "bg-indigo-50 text-slate-900"
                            : "hover:bg-gray-50 text-slate-700"
                        }`}
                      >
                        {/* Number / Done / Lock indicator */}
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                          isDone
                            ? "bg-emerald-100 text-emerald-700"
                            : isActive
                            ? "bg-indigo-600 text-white"
                            : locked
                            ? "bg-gray-100 text-slate-400"
                            : "bg-gray-100 text-slate-500 group-hover:bg-gray-200"
                        }`}>
                          {isDone ? "✓" : locked ? "🔒" : padNum(lesson.number)}
                        </div>

                        {/* Title & meta */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className={`text-xs font-medium truncate ${isActive ? "text-indigo-700 font-semibold" : locked ? "text-slate-500" : ""}`}>
                              Lesson {lesson.number}: {lesson.title}
                            </span>
                            {!hasFullAccess && lesson.number === 1 && (
                              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/70">
                                Free
                              </span>
                            )}
                            {isExamLesson && (
                              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60">
                                Exam
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {isExamLesson
                              ? "Assessment Simulation"
                              : isWritingCourse
                              ? `${lesson.taskType} • ${lesson.duration}`
                              : lesson.duration}
                          </p>
                        </div>

                        {/* Active dot */}
                        {isActive && (
                          <span className="shrink-0 text-indigo-600 text-xs">●</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          )}

          {/* Teacher Panel + Progress + Auth Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleTeacherPanel}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition shrink-0 ${
                showTeacherPanel
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                  : "bg-white hover:bg-gray-50 text-slate-700 border-gray-200"
              }`}
            >
              {showTeacherPanel ? "← Lessons" : "Teacher Panel"}
            </button>

            {!showTeacherPanel && (
              <div className="hidden lg:flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {completedCount}/{totalLessonCount}
                  </span>{" "}
                  done
                </span>
                <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200/60">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {!authLoading && (
              authUser ? (
                <div className="flex items-center gap-2">
                  <div
                    title={authUser.email || userDisplayName}
                    className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl max-w-[140px]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-xs font-medium text-slate-700 truncate">
                      {userDisplayName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 text-slate-600 text-xs font-medium rounded-xl transition shrink-0"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition shadow-xs shrink-0"
                >
                  Sign In
                </button>
              )
            )}
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT (single column, full-width up to max-width) ── */}
      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-8 space-y-6">

        {showTeacherPanel ? (
          <TeacherPanel
            authUser={authUser}
            userProfile={userProfile}
            onProfileRefresh={refreshUserProfile}
            onOpenAuth={() => setAuthModalOpen(true)}
            onBackToLessons={() => setShowTeacherPanel(false)}
          />
        ) : (
        <div className="space-y-6">

        {!isWritingCourse && (
          <div className="space-y-6">
        {/* Lesson Title Card */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200/60">
                Lesson {currentLesson.number}
              </span>
              <span className="text-slate-300">•</span>
              {isExam ? (
                <span className="text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/70">
                  Exam / Assessment
                </span>
              ) : (
                <span className="text-[11px] font-medium text-slate-500 bg-gray-100 px-2 py-0.5 rounded-md">
                  Intermediate (B1–B2)
                </span>
              )}
              <span className="text-slate-300">•</span>
              <span className="text-[11px] text-slate-400">{currentLesson.duration}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
              Lesson {currentLesson.number}: {currentLesson.title}
            </h1>
          </div>

          {!isLessonLocked(currentLesson.number) ? (
            <button
              type="button"
              onClick={() => toggleLessonCompleted(currentLesson.id)}
              className={`shrink-0 text-xs font-medium px-4 py-2 rounded-xl border transition flex items-center gap-1.5 ${
                completedLessons[currentLesson.id]
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-white border-gray-200 text-slate-600 hover:bg-gray-50"
              }`}
            >
              {completedLessons[currentLesson.id] ? "✓ Completed" : "Mark Complete"}
            </button>
          ) : (
            <span className="shrink-0 text-xs font-semibold text-slate-500 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-xl">
              🔒 Locked
            </span>
          )}
        </div>

        {isLessonLocked(currentLesson.number) ? (
          renderLockedLessonCard("Speaking", currentLesson, () => setActiveLessonIndex(0))
        ) : (
        <div className="space-y-6">

        {/* ═══════════════════════════════════════════════════════ */}
        {/* STANDARD LESSON VIEW */}
        {/* ═══════════════════════════════════════════════════════ */}
        {!isExam && (
          <div className="space-y-6">

            {/* Tab Bar */}
            <div className="border-b border-gray-200">
              <div className="flex gap-8">
                <button
                  type="button"
                  onClick={() => setActiveVideoTab("part1")}
                  className={`pb-3 text-sm font-medium transition relative ${
                    activeVideoTab === "part1"
                      ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Part 1 — Video &amp; Notes
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVideoTab("part2")}
                  className={`pb-3 text-sm font-medium transition relative ${
                    activeVideoTab === "part2"
                      ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Part 2 — Video &amp; Top Tip
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVideoTab("exercise")}
                  className={`pb-3 text-sm font-medium transition relative ${
                    activeVideoTab === "exercise"
                      ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Exercise
                </button>
              </div>
            </div>

            {/* ── PART 1 TAB ── */}
            {activeVideoTab === "part1" && (
              <div className="space-y-6">
                {/* Video Player (Supports YouTube Unlisted, Vimeo, MP4 & Placeholders) */}
                <VideoPlayer
                  url={currentLesson.part1.videoUrl}
                  title={currentLesson.part1.title}
                />
                <div className="flex justify-between items-center -mt-2 px-1">
                  <h2 className="text-sm font-semibold text-slate-700">{currentLesson.part1.title}</h2>
                  <span className="text-xs text-slate-400 font-medium">{currentLesson.part1.duration}</span>
                </div>

                {/* Notes Card */}
                <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
                  <h3 className="text-base font-bold text-slate-900 border-b border-gray-100 pb-3">
                    Part 1 Notes &amp; Framework
                  </h3>

                  {currentLesson.part1.notes.summary && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {currentLesson.part1.notes.summary}
                    </p>
                  )}

                  {/* Topic Cards (e.g. Lesson 11 Warm-Up Questions) */}
                  {currentLesson.part1.notes.topicCards && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {currentLesson.part1.notes.topicCards.map((tc, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-900 block">{tc.topic}</span>
                          <ul className="space-y-1.5 pl-1">
                            {tc.questions.map((q, qIdx) => (
                              <li key={qIdx} className="text-slate-600 text-xs flex items-start gap-1.5">
                                <span className="text-indigo-500 mt-0.5">•</span>
                                <span>{q}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Breakdown / Structure */}
                  {currentLesson.part1.notes.breakdown && (
                    <div className="space-y-2">
                      {currentLesson.part1.notes.breakdown.map((item, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 bg-gray-50 border border-gray-200/70 rounded-xl px-4 py-3 text-sm">
                          <div>
                            <span className="font-semibold text-slate-900 block">{item.section}</span>
                            <span className="text-slate-500 text-xs">{item.focus}</span>
                          </div>
                          <span className="font-mono font-medium text-slate-600 bg-white border border-gray-200 px-3 py-1 rounded-lg text-xs shrink-0 self-start sm:self-auto">
                            {item.timing}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {currentLesson.part1.notes.totalTiming && (
                    <div className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-center text-sm text-slate-600 font-medium">
                      {currentLesson.part1.notes.totalTiming}
                    </div>
                  )}

                  {/* Synonyms */}
                  {currentLesson.part1.notes.synonyms && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentLesson.part1.notes.synonyms.map((syn, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-3.5 space-y-1">
                          <span className="text-xs font-semibold text-slate-700 block">Basic: {syn.basic}</span>
                          <span className="text-indigo-600 font-medium text-xs block">→ {syn.advanced}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Top Tips (Lesson 4) */}
                  {currentLesson.part1.notes.topTips && (
                    <div className="space-y-3">
                      {currentLesson.part1.notes.topTips.map((tipObj, idx) => (
                        <div key={idx} className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-900 block">{tipObj.tip}</span>
                          <div className="space-y-1 pl-2">
                            {tipObj.examples.map((ex, exIdx) => (
                              <div key={exIdx} className="text-slate-600 italic text-xs">{ex}</div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Sentence Connectors */}
                  {currentLesson.part1.notes.connectors && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-slate-800">Sentence Connectors</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentLesson.part1.notes.connectors.map((conn, idx) => (
                          <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-3.5 space-y-2">
                            <span className="text-xs font-semibold text-slate-800 block">{conn.category}:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {conn.phrases.map((phr, pIdx) => (
                                <span key={pIdx} className="bg-white border border-gray-200 text-slate-700 px-2.5 py-1 rounded-lg text-xs">
                                  {phr}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Rules */}
                  {currentLesson.part1.notes.keyRules && (
                    <div className="space-y-2">
                      {currentLesson.part1.notes.keyRules.map((kr, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1">
                          <span className="text-sm font-semibold text-slate-900 block">{kr.rule}</span>
                          <p className="text-slate-600 text-xs leading-relaxed">{kr.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Vocab List */}
                  {currentLesson.part1.notes.vocabList && (
                    <div className="space-y-2">
                      {currentLesson.part1.notes.vocabList.map((v, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-slate-900">{v.term}</span>
                            <span className="text-[10px] text-slate-400 font-mono bg-white border border-gray-200 px-2 py-0.5 rounded">Term</span>
                          </div>
                          <p className="text-slate-600 text-xs leading-relaxed">{v.def}</p>
                          {v.ex && (
                            <p className="text-slate-500 italic text-xs bg-white p-2.5 rounded-lg border border-gray-200/70">
                              "{v.ex}"
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Idioms List */}
                  {currentLesson.part1.notes.idiomsList && (
                    <div className="space-y-3">
                      {currentLesson.part1.notes.idiomsList.map((item, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-900 block">{item.idiom}</span>
                          <p className="text-slate-600 text-xs leading-relaxed">{item.meaning}</p>
                          <div className="bg-white p-3 rounded-lg border border-gray-200 text-slate-700 text-xs">
                            {item.example}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Discourse Markers + Pronunciation */}
                  {currentLesson.part1.notes.discourseMarkers && (
                    <div className="space-y-4">
                      <div className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                        <span className="text-sm font-semibold text-slate-800 block">Discourse Markers</span>
                        <div className="flex flex-wrap gap-2">
                          {currentLesson.part1.notes.discourseMarkers.map((dm, idx) => (
                            <span key={idx} className="bg-white border border-gray-200 text-slate-700 font-medium text-xs px-3 py-1 rounded-lg">
                              {dm}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-800 block">Pronunciation Accuracy</span>
                          <div className="space-y-2">
                            {currentLesson.part1.notes.pronunciationErrors.map((pe, idx) => (
                              <div key={idx} className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-0.5">
                                <span className="font-semibold text-slate-900 block text-xs">{pe.sound}</span>
                                <span className="text-slate-600 block text-xs">Words: {pe.words}</span>
                                <span className="text-slate-400 text-[11px] block">Tip: {pe.tip}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-800 block">Syllable Stress</span>
                          <div className="space-y-2">
                            {currentLesson.part1.notes.stressPatterns.map((sp, idx) => (
                              <div key={idx} className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-0.5">
                                <span className="font-semibold text-slate-900 block text-xs">{sp.category}</span>
                                <span className="text-indigo-600 font-mono font-semibold text-xs block">{sp.examples}</span>
                                <span className="text-slate-500 text-[11px] block">{sp.explanation}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ── PART 2 TAB ── */}
            {activeVideoTab === "part2" && (
              <div className="space-y-6">
                {/* Video Player (Supports YouTube Unlisted, Vimeo, MP4 & Placeholders) */}
                <VideoPlayer
                  url={currentLesson.part2.videoUrl}
                  title={currentLesson.part2.title}
                />
                <div className="flex justify-between items-center -mt-2 px-1">
                  <h2 className="text-sm font-semibold text-slate-700">{currentLesson.part2.title}</h2>
                  <span className="text-xs text-slate-400 font-medium">{currentLesson.part2.duration}</span>
                </div>

                {/* Notes Card */}
                <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
                  <h3 className="text-base font-bold text-slate-900 border-b border-gray-100 pb-3">
                    Part 2 Notes &amp; Prompt Walkthrough
                  </h3>

                  {currentLesson.part2.notes.summary && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {currentLesson.part2.notes.summary}
                    </p>
                  )}

                  {/* Review Top Tips List (Lesson 11) */}
                  {currentLesson.part2.notes.reviewTopTips && (
                    <div className="space-y-2.5">
                      <span className="text-sm font-semibold text-slate-800 block">
                        Remember the 5 Core Top Tips
                      </span>
                      <div className="space-y-2">
                        {currentLesson.part2.notes.reviewTopTips.map((tip, idx) => (
                          <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-2.5 py-1 rounded-lg shrink-0 self-start sm:self-auto">
                              {tip.num}
                            </span>
                            <div>
                              <span className="text-sm font-semibold text-slate-900 block">{tip.title}</span>
                              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{tip.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Prompt Example */}
                  {currentLesson.part2.notes.promptExample && (
                    <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-5 space-y-3">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                        Candidate Task Card Example
                      </span>
                      <p className="text-sm font-semibold text-slate-900">
                        "{currentLesson.part2.notes.promptExample}"
                      </p>
                      {currentLesson.part2.notes.promptBulletPoints && (
                        <ul className="space-y-1.5 pl-1">
                          {currentLesson.part2.notes.promptBulletPoints.map((pt, i) => (
                            <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                              <span className="text-slate-400 mt-0.5">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Guidelines */}
                  {currentLesson.part2.notes.guidelines && (
                    <div className="space-y-2">
                      <span className="text-sm font-semibold text-slate-800 block">Key Takeaways &amp; Strategies</span>
                      <ul className="space-y-2">
                        {currentLesson.part2.notes.guidelines.map((guide, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2.5 bg-gray-50 border border-gray-200/70 p-3 rounded-xl">
                            <span className="text-indigo-600 font-bold mt-0.5">✓</span>
                            <span>{guide}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Vocab List */}
                  {currentLesson.part2.notes.vocabList && (
                    <div className="space-y-2">
                      {currentLesson.part2.notes.vocabList.map((v, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-slate-900">{v.term}</span>
                            <span className="text-[10px] text-slate-400 font-mono bg-white border border-gray-200 px-2 py-0.5 rounded">Vocabulary</span>
                          </div>
                          <p className="text-slate-600 text-xs leading-relaxed">{v.def}</p>
                          {v.ex && (
                            <p className="text-slate-500 italic text-xs bg-white p-2.5 rounded-lg border border-gray-200/70">
                              "{v.ex}"
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Topic Cards */}
                  {currentLesson.part2.notes.topicCards && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {currentLesson.part2.notes.topicCards.map((tc, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-900 block">{tc.topic}</span>
                          <ul className="space-y-1.5 pl-1">
                            {tc.questions.map((q, qIdx) => (
                              <li key={qIdx} className="text-slate-600 text-xs flex items-start gap-1.5">
                                <span className="text-slate-400 mt-0.5">•</span>
                                <span>{q}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Framework Points */}
                  {currentLesson.part2.notes.frameworkPoints && (
                    <div className="space-y-2">
                      <span className="text-sm font-semibold text-slate-800 block">{currentLesson.part2.notes.frameworkTitle}</span>
                      <div className="space-y-2">
                        {currentLesson.part2.notes.frameworkPoints.map((fp, idx) => (
                          <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-3.5 space-y-1">
                            <span className="text-sm font-semibold text-slate-900 block">{fp.label}</span>
                            <p className="text-slate-600 text-xs">{fp.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Grammar List */}
                  {currentLesson.part2.notes.grammarList && (
                    <div className="space-y-3">
                      {currentLesson.part2.notes.grammarList.map((g, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-900 block">{g.structure}</span>
                          <span className="font-mono text-slate-600 text-xs block bg-white p-2.5 rounded-lg border border-gray-200/70">Formula: {g.formula}</span>
                          <div className="text-slate-700 italic text-xs bg-white p-3 rounded-lg border border-gray-200">
                            {g.example}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Cue Card Analysis */}
                  {currentLesson.part2.notes.cueCardAnalysis && (
                    <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-5 space-y-3">
                      <span className="text-sm font-semibold text-slate-800 block">Prompt Breakdown</span>
                      <p className="font-medium text-slate-900 italic text-sm">"{currentLesson.part2.notes.cueCardAnalysis.topic}"</p>
                      <div className="space-y-2">
                        {currentLesson.part2.notes.cueCardAnalysis.points.map((pt, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 space-y-0.5">
                            <span className="font-semibold text-slate-900 text-xs block">• {pt.point}</span>
                            <span className="text-slate-500 text-xs block">Hint: {pt.hint}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Top Tip Callout */}
                {currentLesson.part2.topTip && (
                  <div className="bg-white border-l-4 border-amber-500 border border-gray-200/80 rounded-r-2xl rounded-l-sm p-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                        {currentLesson.part2.topTip.number}
                      </span>
                      <span className="text-slate-300">•</span>
                      <h4 className="text-sm font-bold text-slate-900">{currentLesson.part2.topTip.title}</h4>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {currentLesson.part2.topTip.description}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* ── EXERCISE TAB ── */}
            {activeVideoTab === "exercise" && (
              <div className="space-y-6">
                <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900">{currentLesson.exercise.title}</h3>
                    <span className="text-xs font-medium text-slate-600 bg-gray-100 px-3 py-1 rounded-full">
                      Speaking Practice
                    </span>
                  </div>

                  {/* Instructions */}
                  <div className="space-y-2">
                    <span className="text-sm font-semibold text-slate-800 block">Instructions</span>
                    <div className="space-y-2">
                      {currentLesson.exercise.instructions.map((inst, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm text-slate-600 bg-gray-50 border border-gray-200/60 p-3.5 rounded-xl">
                          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{inst}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Practice Prompt Card */}
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Practice Prompt</span>
                      <span className="text-[10px] bg-white text-slate-600 border border-gray-200 px-2.5 py-1 rounded-lg font-medium">Candidate Task</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      "{currentLesson.exercise.promptCard.topic}"
                    </h4>
                    <ul className="space-y-1.5 pl-1">
                      {currentLesson.exercise.promptCard.bulletPoints.map((pt, i) => (
                        <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                          <span className="text-slate-400 mt-0.5">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prep Timer + Real Browser Microphone Recorder */}
                  {renderRecorderPanel()}

                  {/* Notes + Submit */}
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-700 flex justify-between items-center">
                      <span>Preparation Notes</span>
                      <span className="text-xs text-slate-400 font-normal">Optional keywords</span>
                    </label>
                    <textarea
                      rows="4"
                      value={studentNotes}
                      onChange={(e) => setStudentNotes(e.target.value)}
                      placeholder="Type bullet keywords here during your 1-minute prep..."
                      className="w-full text-sm p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white resize-none"
                    />
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                      <p className="text-xs text-slate-400">
                        Press Record to capture your response with your microphone, listen back, then submit to your teacher.
                      </p>
                      <button
                        type="button"
                        disabled={speakingSubmitting}
                        onClick={handleSubmitExercise}
                        className="w-full sm:w-auto px-6 py-2.5 font-semibold text-sm rounded-xl transition shadow-sm bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white"
                      >
                        {speakingSubmitting ? "Uploading & Submitting..." : "Submit to Teacher"}
                      </button>
                    </div>
                    {speakingSubmitError && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
                        {speakingSubmitError}
                      </div>
                    )}
                    {speakingSubmitSuccess && (
                      <div className="bg-emerald-50 border border-emerald-200/80 p-3.5 rounded-xl flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-emerald-800">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                          ✓ {speakingSubmitSuccess}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {renderSpeakingSubmissionsCard()}
              </div>
            )}

          </div>
        )}

        {/* ═══════════════════════════════════════════════════════ */}
        {/* EXAM / ASSESSMENT VIEW */}
        {/* ═══════════════════════════════════════════════════════ */}
        {isExam && (
          <div className="space-y-6">

            {/* Exam Header */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  {currentLesson.examDetails.badge}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500 font-medium">Official Timed Simulation</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{currentLesson.examDetails.examTitle}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{currentLesson.examDetails.format}</p>
            </div>

            {/* Optional Exam Briefing Video (e.g. Lesson 6 Part 1) */}
            {currentLesson.part1 && currentLesson.part1.videoUrl && (
              <div className="space-y-2">
                <VideoPlayer
                  url={currentLesson.part1.videoUrl}
                  title={currentLesson.part1.title}
                />
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-sm font-semibold text-slate-700">{currentLesson.part1.title}</h3>
                  {currentLesson.part1.duration && (
                    <span className="text-xs text-slate-400 font-medium">{currentLesson.part1.duration}</span>
                  )}
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Instructions</h4>
              <div className="space-y-2">
                {currentLesson.examDetails.instructions.map((inst, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-slate-600 bg-gray-50 border border-gray-200/60 p-3 rounded-xl">
                    <span className="font-bold text-slate-400 mt-0.5">•</span>
                    <span className="leading-relaxed">{inst}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Sections */}
            <div className="space-y-5">
              {currentLesson.examDetails.sections.map((sec, idx) => (
                <div key={idx} className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <h4 className="text-base font-bold text-slate-900">{sec.name}</h4>
                    <span className="text-[11px] font-medium text-slate-500 bg-gray-100 px-2.5 py-1 rounded-lg">
                      Section {idx + 1}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{sec.description}</p>

                  {sec.subTopics && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {sec.subTopics.map((st, sIdx) => (
                        <div key={sIdx} className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 space-y-2">
                          <span className="text-sm font-semibold text-slate-900 block">{st.title}</span>
                          <div className="space-y-1.5">
                            {st.questions.map((q, qIdx) => (
                              <div key={qIdx} className="text-sm text-slate-700 bg-white p-2.5 rounded-lg border border-gray-200/70">
                                {q}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.questions && (
                    <div className="space-y-2">
                      {sec.questions.map((q, qIdx) => (
                        <div key={qIdx} className="text-sm text-slate-800 bg-gray-50 p-3.5 rounded-xl border border-gray-200/60">
                          {q}
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.promptCard && (
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Part 2 Task Card</span>
                        <span className="text-xs font-medium text-slate-600 bg-white border border-gray-200 px-2.5 py-1 rounded-lg">
                          1 Min Prep • 2 Mins Speaking
                        </span>
                      </div>
                      <h5 className="text-base font-bold text-slate-900">"{sec.promptCard.topic}"</h5>
                      <p className="text-sm text-slate-500">You will have to talk about this topic for 1 to 2 minutes:</p>
                      <ul className="space-y-2 pl-1">
                        {sec.promptCard.bulletPoints.map((pt, pIdx) => (
                          <li key={pIdx} className="text-sm text-slate-700 flex items-start gap-2">
                            <span className="text-slate-400 mt-0.5">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Exam Recorder & Submission */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
              <h4 className="text-base font-bold text-slate-900 border-b border-gray-100 pb-3">
                Record &amp; Submit Examination
              </h4>

              {renderRecorderPanel()}

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block">
                  Candidate Notes
                </label>
                <textarea
                  rows="4"
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  placeholder="Write your Part 2 bullet notes or any extra comments here..."
                  className="w-full text-sm p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white resize-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                <p className="text-xs text-slate-400">
                  Scored against official IELTS descriptors: Fluency, Vocabulary, Grammar, Pronunciation.
                </p>
                <button
                  type="button"
                  disabled={speakingSubmitting}
                  onClick={handleSubmitExercise}
                  className="w-full sm:w-auto px-6 py-2.5 font-semibold text-sm rounded-xl transition shadow-sm bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white"
                >
                  {speakingSubmitting ? "Uploading & Submitting..." : "Submit to Teacher"}
                </button>
              </div>
              {speakingSubmitError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
                  {speakingSubmitError}
                </div>
              )}
              {speakingSubmitSuccess && (
                <div className="bg-emerald-50 border border-emerald-200/80 p-4 rounded-xl flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-emerald-800">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                    ✓ {speakingSubmitSuccess}
                  </span>
                </div>
              )}
            </div>

            {renderSpeakingSubmissionsCard()}

          </div>
        )}

        </div>
        )}

          </div>
        )}

        {/* ═══════════════════════════════════════════════════════ */}
        {/* WRITING MASTERCLASS VIEW (12 LESSONS) */}
        {/* ═══════════════════════════════════════════════════════ */}
        {isWritingCourse && (() => {
          const draftText = writingDrafts[currentWritingLesson.id] || "";
          const wordCount = countWords(draftText);
          const minWords = currentWritingLesson.exercise.minWords;
          const targetMet = wordCount >= minWords;
          const isWritingDone = !!completedWritingLessons[currentWritingLesson.id];

          return (
            <div className="space-y-6">
              {/* Writing Lesson Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200/60">
                      Lesson {currentWritingLesson.number}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[11px] font-medium text-slate-600 bg-gray-100 px-2 py-0.5 rounded-md">
                      {currentWritingLesson.taskType}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[11px] text-slate-400">{currentWritingLesson.duration}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
                    Lesson {currentWritingLesson.number}: {currentWritingLesson.title}
                  </h1>
                </div>

                {!isLessonLocked(currentWritingLesson.number) ? (
                  <button
                    type="button"
                    onClick={() => toggleWritingCompleted(currentWritingLesson.id)}
                    className={`shrink-0 text-xs font-medium px-4 py-2 rounded-xl border transition flex items-center gap-1.5 ${
                      isWritingDone
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-white border-gray-200 text-slate-600 hover:bg-gray-50"
                    }`}
                  >
                    {isWritingDone ? "✓ Completed" : "Mark Complete"}
                  </button>
                ) : (
                  <span className="shrink-0 text-xs font-semibold text-slate-500 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-xl">
                    🔒 Locked
                  </span>
                )}
              </div>

              {isLessonLocked(currentWritingLesson.number) ? (
                renderLockedLessonCard("Writing", currentWritingLesson, () => setActiveWritingIndex(0))
              ) : (
              <div className="space-y-6">

              {/* Writing 3-Tab Bar */}
              <div className="border-b border-gray-200 overflow-x-auto">
                <div className="flex gap-6 sm:gap-8 min-w-max">
                  <button
                    type="button"
                    onClick={() => setActiveWritingTab("part1")}
                    className={`pb-3 text-sm font-medium transition relative ${
                      activeWritingTab === "part1"
                        ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Part 1 — Video &amp; Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveWritingTab("part2")}
                    className={`pb-3 text-sm font-medium transition relative ${
                      activeWritingTab === "part2"
                        ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Part 2 (b) — Video &amp; Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveWritingTab("exercise")}
                    className={`pb-3 text-sm font-medium transition relative ${
                      activeWritingTab === "exercise"
                        ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Exercise
                  </button>
                </div>
              </div>

              {/* ── WRITING PART 1 TAB ── */}
              {activeWritingTab === "part1" && (
                <div className="space-y-6">
                  <VideoPlayer
                    url={currentWritingLesson.part1.videoUrl}
                    title={currentWritingLesson.part1.title}
                  />
                  <div className="flex justify-between items-center -mt-2 px-1">
                    <h2 className="text-sm font-semibold text-slate-700">
                      {currentWritingLesson.part1.title}
                    </h2>
                    <span className="text-xs text-slate-400 font-medium">
                      {currentWritingLesson.part1.duration}
                    </span>
                  </div>

                  <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
                    <h3 className="text-base font-bold text-slate-900 border-b border-gray-100 pb-3">
                      Part 1 Notes
                    </h3>
                    {renderWritingNotes(currentWritingLesson.part1.notes)}
                  </div>
                </div>
              )}

              {/* ── WRITING PART 2 (b) TAB ── */}
              {activeWritingTab === "part2" && (
                <div className="space-y-6">
                  <VideoPlayer
                    url={currentWritingLesson.part2.videoUrl}
                    title={currentWritingLesson.part2.title}
                  />
                  <div className="flex justify-between items-center -mt-2 px-1">
                    <h2 className="text-sm font-semibold text-slate-700">
                      {currentWritingLesson.part2.title}
                    </h2>
                    <span className="text-xs text-slate-400 font-medium">
                      {currentWritingLesson.part2.duration}
                    </span>
                  </div>

                  <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
                    <h3 className="text-base font-bold text-slate-900 border-b border-gray-100 pb-3">
                      Part 2 ({currentWritingLesson.number}b) Notes
                    </h3>
                    {renderWritingNotes(currentWritingLesson.part2.notes)}
                  </div>
                </div>
              )}

              {/* ── WRITING EXERCISE TAB ── */}
              {activeWritingTab === "exercise" && (
                <div className="space-y-6">
                  <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-6">
                    {/* Exercise Header + Minimum Word Count Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                      <h3 className="text-base font-bold text-slate-900">
                        {currentWritingLesson.exercise.title}
                      </h3>
                      <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-3 py-1 rounded-full">
                        {currentWritingLesson.exercise.examParts
                          ? "Part 1: 150+ words • Part 2: 250+ words"
                          : `Minimum ${minWords} words`}
                      </span>
                    </div>

                    {/* Instructions */}
                    {currentWritingLesson.exercise.instructions && (
                      <div className="space-y-2">
                        <span className="text-sm font-semibold text-slate-800 block">
                          Instructions
                        </span>
                        <div className="space-y-2">
                          {currentWritingLesson.exercise.instructions.map((inst, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 text-sm text-slate-600 bg-gray-50 border border-gray-200/60 p-3.5 rounded-xl"
                            >
                              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="leading-relaxed">{inst}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Multi-Part Practice Exam View (Lesson 12) */}
                    {currentWritingLesson.exercise.examParts ? (
                      <div className="space-y-6">
                        {currentWritingLesson.exercise.examParts.map((part) => {
                          const partDraft = writingDrafts[part.id] || "";
                          const partWords = countWords(partDraft);
                          const partMet = partWords >= part.minWords;

                          return (
                            <div
                              key={part.id}
                              className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200/70 pb-3">
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 block">
                                    {part.badge} • {part.timing}
                                  </span>
                                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                                    {part.title}
                                  </h4>
                                </div>
                                <span className="text-xs font-semibold text-indigo-700 bg-white border border-indigo-200/70 px-3 py-1 rounded-full">
                                  Minimum {part.minWords} words
                                </span>
                              </div>

                              {part.diagram && <DiagramImage diagram={part.diagram} />}

                              <div className="bg-white border border-gray-200/80 rounded-xl p-4">
                                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                                  "{part.prompt}"
                                </p>
                              </div>

                              <div className="space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <label
                                      htmlFor={`writing-box-${part.id}`}
                                      className="text-xs font-semibold text-slate-800"
                                    >
                                      Your Response
                                    </label>
                                    <span className="text-[11px] text-slate-400">
                                      Auto-saved locally
                                    </span>
                                  </div>
                                  <div
                                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border transition ${
                                      partMet
                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                        : "bg-white text-slate-700 border-gray-200"
                                    }`}
                                  >
                                    {partMet && <span>✓</span>}
                                    <span>
                                      {partWords} / {part.minWords} words
                                    </span>
                                  </div>
                                </div>

                                <textarea
                                  id={`writing-box-${part.id}`}
                                  rows="10"
                                  value={partDraft}
                                  onChange={(e) =>
                                    handleWritingDraftChange(part.id, e.target.value)
                                  }
                                  placeholder={`Write your ${part.badge} response here (minimum ${part.minWords} words)...`}
                                  className="w-full text-sm leading-relaxed p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white resize-y min-h-[200px]"
                                />

                                <div className="flex items-center justify-between text-xs">
                                  <button
                                    type="button"
                                    disabled={!partDraft}
                                    onClick={() => handleWritingDraftChange(part.id, "")}
                                    className="font-medium text-slate-500 hover:text-rose-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
                                  >
                                    Clear Draft
                                  </button>
                                  <span className="text-slate-400">
                                    {partMet
                                      ? "Minimum word count reached."
                                      : `${part.minWords - partWords} more word${part.minWords - partWords === 1 ? "" : "s"} needed.`}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}

                        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2 border-t border-gray-100">
                          <span className="text-xs text-slate-400">
                            Both Practice Exam drafts are automatically saved in your browser.
                          </span>
                          <div className="flex items-center gap-2.5 w-full sm:w-auto">
                            <button
                              type="button"
                              onClick={() => toggleWritingCompleted(currentWritingLesson.id)}
                              className={`flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold rounded-xl border transition ${
                                isWritingDone
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-white text-slate-700 border-gray-200 hover:bg-gray-50"
                              }`}
                            >
                              {isWritingDone ? "✓ Completed" : "Mark Complete"}
                            </button>
                            <button
                              type="button"
                              disabled={writingSubmitting}
                              onClick={handleSubmitWritingToTeacher}
                              className="flex-1 sm:flex-none px-5 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white transition shadow-sm"
                            >
                              {writingSubmitting ? "Submitting..." : "Submit to Teacher"}
                            </button>
                          </div>
                        </div>

                        {writingSubmitError && (
                          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
                            {writingSubmitError}
                          </div>
                        )}

                        {writingSubmitSuccess && (
                          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl px-4 py-3 flex items-center gap-2">
                            <span>✓</span>
                            <span>{writingSubmitSuccess}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Optional Diagram Image */}
                        {currentWritingLesson.exercise.diagram && (
                          <DiagramImage diagram={currentWritingLesson.exercise.diagram} />
                        )}

                        {/* Prompt Card */}
                        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                              Writing Assignment
                            </span>
                            <span className="text-[10px] bg-white text-slate-600 border border-gray-200 px-2.5 py-1 rounded-lg font-medium">
                              Min {minWords} words
                            </span>
                          </div>
                          {currentWritingLesson.exercise.prompt && (
                            <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                              "{currentWritingLesson.exercise.prompt}"
                            </p>
                          )}
                          {currentWritingLesson.exercise.prompts && (
                            <div className="space-y-2">
                              {currentWritingLesson.exercise.prompts.map((pr, pIdx) => (
                                <div
                                  key={pIdx}
                                  className="text-sm text-slate-800 bg-white border border-gray-200/80 rounded-xl p-3.5 leading-relaxed"
                                >
                                  {pr}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Interactive Essay Writing Box */}
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <label
                                htmlFor={`writing-box-${currentWritingLesson.id}`}
                                className="text-sm font-semibold text-slate-800"
                              >
                                Your Essay Draft
                              </label>
                              <span className="text-[11px] text-slate-400">
                                Auto-saved locally
                              </span>
                            </div>

                            {/* Live Word Counter */}
                            <div
                              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border transition ${
                                targetMet
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-gray-50 text-slate-700 border-gray-200"
                              }`}
                            >
                              {targetMet && <span>✓</span>}
                              <span>
                                {wordCount} / {minWords} words
                              </span>
                            </div>
                          </div>

                          <textarea
                            id={`writing-box-${currentWritingLesson.id}`}
                            rows="12"
                            value={draftText}
                            onChange={(e) =>
                              handleWritingDraftChange(currentWritingLesson.id, e.target.value)
                            }
                            placeholder="Start writing your response here... Your draft is automatically saved in your browser."
                            className="w-full text-sm leading-relaxed p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white resize-y min-h-[240px]"
                          />

                          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-1">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                disabled={!draftText}
                                onClick={() => handleWritingDraftChange(currentWritingLesson.id, "")}
                                className="text-xs font-medium text-slate-500 hover:text-rose-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
                              >
                                Clear Draft
                              </button>
                              <span className="text-slate-300">•</span>
                              <span className="text-xs text-slate-400">
                                {targetMet
                                  ? "Minimum word count reached."
                                  : `${minWords - wordCount} more word${minWords - wordCount === 1 ? "" : "s"} needed to reach the minimum.`}
                              </span>
                            </div>

                            <div className="flex items-center gap-2.5 w-full sm:w-auto">
                              <button
                                type="button"
                                onClick={() => toggleWritingCompleted(currentWritingLesson.id)}
                                className={`flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold rounded-xl border transition ${
                                  isWritingDone
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : "bg-white text-slate-700 border-gray-200 hover:bg-gray-50"
                                }`}
                              >
                                {isWritingDone ? "✓ Completed" : "Mark Complete"}
                              </button>
                              <button
                                type="button"
                                disabled={writingSubmitting}
                                onClick={handleSubmitWritingToTeacher}
                                className="flex-1 sm:flex-none px-5 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white transition shadow-sm"
                              >
                                {writingSubmitting ? "Submitting..." : "Submit to Teacher"}
                              </button>
                            </div>
                          </div>

                          {writingSubmitError && (
                            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
                              {writingSubmitError}
                            </div>
                          )}

                          {writingSubmitSuccess && (
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl px-4 py-3 flex items-center gap-2">
                              <span>✓</span>
                              <span>{writingSubmitSuccess}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Previous Submissions Section */}
                  <div className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <h4 className="text-sm font-bold text-slate-900">
                        Your Previous Submissions — Lesson {currentWritingLesson.number}
                      </h4>
                      {authUser && lessonSubmissions.length > 0 && (
                        <span className="text-[11px] font-medium text-slate-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                          {lessonSubmissions.length} submitted
                        </span>
                      )}
                    </div>

                    {!authUser ? (
                      <div className="bg-gray-50 border border-gray-200/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-slate-600">
                          Sign in to submit your writing and view your teacher&apos;s Band Score and feedback.
                        </p>
                        <button
                          type="button"
                          onClick={() => setAuthModalOpen(true)}
                          className="shrink-0 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition"
                        >
                          Sign In
                        </button>
                      </div>
                    ) : submissionsLoading ? (
                      <p className="text-xs text-slate-400 py-2">
                        Loading your previous submissions...
                      </p>
                    ) : submissionsError ? (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
                        {submissionsError}
                      </div>
                    ) : lessonSubmissions.length === 0 ? (
                      <p className="text-xs text-slate-500 py-1">
                        You haven&apos;t submitted an essay for Lesson {currentWritingLesson.number} yet. Write your response above and click Submit to Teacher.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {lessonSubmissions.map((sub, idx) => {
                          const isReviewed =
                            (sub.status && sub.status.toLowerCase() === "reviewed") ||
                            sub.band_score !== null && sub.band_score !== undefined ||
                            Boolean(sub.teacher_feedback || sub.feedback);
                          const feedbackText = sub.teacher_feedback || sub.feedback || "";
                          const bandScore =
                            sub.band_score !== null && sub.band_score !== undefined
                              ? sub.band_score
                              : sub.score;

                          return (
                            <div
                              key={sub.id || idx}
                              className="bg-gray-50 border border-gray-200/80 rounded-xl p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                  <span className="font-semibold text-slate-800">
                                    {formatSubmissionDate(sub.created_at) || "Just now"}
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="font-mono text-slate-600">
                                    {sub.word_count || countWords(sub.content)} words
                                  </span>
                                </div>

                                <span
                                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                    isReviewed
                                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                      : "bg-amber-50 text-amber-800 border-amber-200"
                                  }`}
                                >
                                  {isReviewed ? "Reviewed" : "Pending"}
                                </span>
                              </div>

                              {isReviewed && (
                                <div className="bg-white border border-emerald-200/80 rounded-xl p-3.5 space-y-2">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-slate-900">
                                      Teacher Review
                                    </span>
                                    {bandScore !== null && bandScore !== undefined && (
                                      <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-lg">
                                        Band Score: {bandScore}
                                      </span>
                                    )}
                                  </div>
                                  {feedbackText && (
                                    <div className="space-y-1">
                                      <span className="text-[11px] font-semibold text-slate-500 block">
                                        Teacher Feedback
                                      </span>
                                      <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                                        {feedbackText}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              )}

                              {sub.content && (
                                <details className="group">
                                  <summary className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer select-none">
                                    View submitted essay
                                  </summary>
                                  <div className="mt-2 bg-white border border-gray-200/80 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                                    {sub.content}
                                  </div>
                                </details>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
              </div>
              )}
            </div>
          );
        })()}

        {/* ── LESSON NAVIGATOR (Bottom Prev/Next) ── */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={() => {
              if (isWritingCourse) {
                setActiveWritingIndex((i) => Math.max(0, i - 1));
              } else {
                setActiveLessonIndex((i) => Math.max(0, i - 1));
              }
            }}
            disabled={activeIdx === 0}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          <span className="text-xs text-slate-400 font-medium">
            {isWritingCourse ? "Writing" : "Speaking"} · Lesson {activeIdx + 1} / {totalLessonCount}
          </span>

          <button
            type="button"
            onClick={() => {
              if (isWritingCourse) {
                setActiveWritingIndex((i) => Math.min(writingLessons.length - 1, i + 1));
              } else {
                setActiveLessonIndex((i) => Math.min(lessonsData.length - 1, i + 1));
              }
            }}
            disabled={activeIdx === totalLessonCount - 1}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>

        </div>
        )}

      </main>

      {/* ── AUTHENTICATION MODAL ── */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          if (!authUser) {
            setPendingTeacherPanel(false);
          }
        }}
      />
    </div>
  );
}
