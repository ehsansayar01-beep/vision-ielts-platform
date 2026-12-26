// Cloudflare R2 base URL for Writing course videos (paste filenames when uploaded)
export const R2_WRITING_BASE = "https://pub-b36bd5f5a4464dbd8c376f9d3f06ea80.r2.dev/writing/";

export const writingLessons = [
  {
    id: "writing-lesson-1",
    number: 1,
    title: "IELTS Writing Overview & Introductions",
    taskType: "Task 1 & Task 2 Intro",
    duration: "18 mins",
    part1: {
      title: "Part 1: IELTS Writing Format Overview",
      videoUrl: `${R2_WRITING_BASE}lesson1A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "IELTS Writing has 2 parts with clear time and word-count requirements. Understanding both tasks helps you manage your 60 minutes effectively.",
        breakdown: [
          {
            section: "Part 1: Description Essay (Task 1)",
            timing: "20 minutes • Min 150 words",
            focus: "Describe a visual diagram (pie chart, line graph, bar chart, or process diagram), highlighting key trends and making comparisons where relevant."
          },
          {
            section: "Part 2: Opinion Essay (Task 2)",
            timing: "40 minutes • Min 250 words",
            focus: "Give your opinion on a topic and discuss the opposite side clearly using structured body paragraphs and examples."
          }
        ],
        totalTiming: "Total Writing Test: 60 minutes (Part 1: 20 mins / 150+ words • Part 2: 40 mins / 250+ words)"
      }
    },
    part2: {
      title: "Part 2 (1b): Writing a Strong 3-Sentence Introduction",
      videoUrl: `${R2_WRITING_BASE}lesson1B.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Every IELTS Part 2 introduction should follow a clean 3-sentence formula so the examiner immediately understands the topic and your position.",
        structureSteps: [
          { step: "Sentence 1 — Background", detail: "Introduce the topic and state that there is a debate about it." },
          { step: "Sentence 2 — Reword the Prompt", detail: "Paraphrase the question using natural synonyms instead of copying the exact wording." },
          { step: "Sentence 3 — GIVE YOUR OPINION", detail: "State your own position clearly and directly." }
        ],
        sampleIntro: {
          prompt: "Some people believe university is a waste of time while others believe it is essential to a brighter future. Discuss both views and give your opinion.",
          sample: "The usefulness of university level education has sparked fierce debate in recent years. Some people think university is pointless whilst others think it is critical for students to improve their futures. In my opinion, university is absolutely necessary, provided it is for the right careers."
        }
      }
    },
    exercise: {
      title: "Practice: Write 3 Part 2 Introductions",
      minWords: 90,
      instructions: [
        "Write 3 separate introductions (3 sentences each) for the three prompts below using the 3-sentence structure.",
        "Follow the exact order for each introduction: (1) Background, (2) Reword the prompt with synonyms, (3) Give your opinion.",
        "Aim for at least 90 words total across all three introductions."
      ],
      prompts: [
        "1. Some people think students should do homework every day, while others believe homework is unnecessary. Discuss both views and give your own opinion.",
        "2. Nowadays, many people use the internet for learning and communication, but others use it to waste time and commit crimes. Do the advantages of the internet outweigh its disadvantages?",
        "3. Some people believe that protecting the environment is the government's most important responsibility, whilst others believe they should focus on driving economic growth. Discuss both views and give your own opinion."
      ]
    }
  },
  {
    id: "writing-lesson-2",
    number: 2,
    title: "Part 2 Essay Structure & Full Model Essay",
    taskType: "Task 2 Essay",
    duration: "22 mins",
    part1: {
      title: "Part 1: The 4-Paragraph Part 2 Structure",
      videoUrl: `${R2_WRITING_BASE}lesson2A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Overall, an IELTS Part 2 opinion essay has 4 clear paragraphs that keep your ideas organized and easy to follow.",
        paragraphs: [
          {
            label: "Paragraph 1 — Introduction",
            detail: "Background sentence + Reword the prompt + Give your opinion."
          },
          {
            label: "Paragraph 2 — Body 1 (On the one hand…)",
            detail: "Use the P, E, P, E pattern: Point 1 (Firstly…), Example 1 (For example…), Point 2 (Secondly…), Example 2 (For instance…)."
          },
          {
            label: "Paragraph 3 — Body 2 (On the other hand…)",
            detail: "Use the P, E, P, E pattern: Point 1 (Firstly…), Example 1 (For example…), Point 2 (Secondly…), Example 2 (To illustrate…)."
          },
          {
            label: "Paragraph 4 — Conclusion",
            detail: "Start with 'In conclusion,' and clearly repeat your opinion in fresh words."
          }
        ]
      }
    },
    part2: {
      title: "Part 2 (2b): Full Model Essay — University Education",
      videoUrl: `${R2_WRITING_BASE}lesson2B.mp4`,
      duration: "7 mins",
      notes: {
        summary: "Read this complete 4-paragraph model essay carefully and notice how each body paragraph uses Point + Example twice (P, E, P, E).",
        prompt: "Some people believe university is a waste of time while others believe it is essential to a brighter future. Discuss both views and give your opinion.",
        modelEssay: [
          {
            section: "Introduction",
            text: "The usefulness of university level education has sparked fierce debate in recent years. Some people think university is pointless whilst others think it is critical for students to improve their futures. In my opinion, university is absolutely necessary, provided it is for the right careers."
          },
          {
            section: "Body 1 — Unlocking Careers & Skills Beyond School",
            text: "On the one hand, university education is really important. Firstly, university education can unlock lots of doors for a person's future career. For example, people who want to be doctors, engineers, teachers, bankers and other such professions need university degrees, and once they have received one they can begin to earn a lot of money. Secondly, university teaches a lot of skills students don't learn at school. For instance, university requires people to debate and engage with different ideas, teaching critical thinking and also social skills people don't learn at school."
          },
          {
            section: "Body 2 — Not Necessary for Everyone & Expensive / Time-Consuming",
            text: "On the other hand, university education is not necessary for everyone. Firstly, many successful careers do not require a university degree. For example, people who want to become electricians, plumbers, mechanics or business owners can learn their skills through practical training and work experience, allowing them to start earning money earlier. Secondly, university education can be extremely expensive and time-consuming. To illustrate, students often spend three or four years studying and paying tuition fees, only to discover that they cannot find a well-paid job after graduating."
          },
          {
            section: "Conclusion",
            text: "In conclusion, university is an important part of modern society and must be kept, as long as people use it for the right careers."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Write Your Full University Education Essay",
      minWords: 250,
      instructions: [
        "Write a complete 4-paragraph essay in your own words (do not copy the model answer word-for-word).",
        "Use the P, E, P, E structure inside Body 1 ('On the one hand…') and Body 2 ('On the other hand…').",
        "Write at least 250 words."
      ],
      prompt: "Some people believe university is a waste of time while others believe it is essential to a brighter future. Discuss both views and give your opinion."
    }
  },
  {
    id: "writing-lesson-3",
    number: 3,
    title: "Essential Synonyms & Essay Planning",
    taskType: "Task 2 Vocabulary & Plan",
    duration: "20 mins",
    part1: {
      title: "Part 1: High-Frequency Essay Synonyms",
      videoUrl: `${R2_WRITING_BASE}lesson3A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Avoid repeating the same basic words throughout your essay. Memorize these essential synonym groups to boost your Lexical Resource score.",
        synonyms: [
          { word: "For example", alternatives: ["For instance", "To illustrate", "This can be seen in"] },
          { word: "Important", alternatives: ["Crucial", "Vital", "Essential", "Imperative"] },
          { word: "Positive", alternatives: ["Beneficial", "Helpful", "Advantageous"] },
          { word: "Effect", alternatives: ["Impact", "Influence"] },
          { word: "Negative", alternatives: ["Harmful", "Detrimental", "Disadvantageous", "Adverse"] }
        ]
      }
    },
    part2: {
      title: "Part 2 (3b): 4-Paragraph Planning Blueprint",
      videoUrl: `${R2_WRITING_BASE}lesson3B.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Always spend 5 minutes planning your essay before you begin writing. Follow this exact checklist for every 'Discuss both views' essay.",
        paragraphs: [
          {
            label: "Introduction",
            detail: "Background → Rewrite prompt (with synonyms) → Opinion."
          },
          {
            label: "Body 1 — On the one hand",
            detail: "Firstly (Point 1) → For example (Example 1) → Secondly (Point 2) → For example / For instance (Example 2)."
          },
          {
            label: "Body 2 — On the other hand",
            detail: "Firstly (Point 1) → For example (Example 1) → Secondly (Point 2) → For example / To illustrate (Example 2)."
          },
          {
            label: "Conclusion",
            detail: "Repeat your opinion clearly in one or two concise sentences."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Plan & Write an Essay on the Internet",
      minWords: 250,
      instructions: [
        "Spend 5 minutes planning your 2 positive points and 2 negative points with clear examples first.",
        "Write a complete 4-paragraph essay using at least 4 synonyms from Part 1 (e.g., beneficial, detrimental, impact, crucial).",
        "Write at least 250 words."
      ],
      prompt: "Some people believe the internet has a positive effect on society while others believe it is mostly negative. Discuss both views and give your opinion."
    }
  },
  {
    id: "writing-lesson-4",
    number: 4,
    title: "Task 1 — Pie Charts",
    taskType: "Task 1 Visuals",
    duration: "22 mins",
    part1: {
      title: "Part 1: Reading & Understanding Pie Charts",
      videoUrl: `${R2_WRITING_BASE}lesson4A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "In Task 1 Pie Charts, each slice represents a percentage (proportion) of a whole group. Always describe what the numbers actually mean in clear English.",
        diagram: {
          src: "/writing/lesson-4-pie-charts.png",
          alt: "Pie charts showing boys' and girls' cultural and leisure activities",
          caption: "Figure 4.1 — Boys' and Girls' Cultural and Leisure Activities"
        },
        prompt: "The Pie Chart shows the breakdown of boys' and girls' cultural and leisure activity as a proportion of their time. Analyse the pie charts, making comparisons where relevant. Write at least 150 words.",
        examples: [
          "26% basketball means that boys spent 26% of their leisure (free) time playing basketball.",
          "21% reading means girls spent 21% of their leisure time reading."
        ]
      }
    },
    part2: {
      title: "Part 2 (4b): 4-Paragraph Pie Chart Structure & Model Essay",
      videoUrl: `${R2_WRITING_BASE}lesson4B.mp4`,
      duration: "7 mins",
      notes: {
        summary: "Use a clear 4-paragraph structure for Task 1 comparisons: (1) Rewrite the prompt, (2) Overall summary of highest/lowest/biggest gaps, (3) Body 1 — Similarities, (4) Body 2 — Differences.",
        diagram: {
          src: "/writing/lesson-4-pie-charts.png",
          alt: "Pie charts showing boys' and girls' cultural and leisure activities",
          caption: "Reference Diagram — Boys' and Girls' Cultural and Leisure Activities"
        },
        structureSteps: [
          { step: "1. Rewrite", detail: "Paraphrase the chart title in one clear sentence." },
          { step: "2. Overall", detail: "Highlight the highest, lowest, identical, and most notable differences without listing every single number." },
          { step: "3. Body 1 — Similarities", detail: "Group categories that appear in both charts or share close proportions." },
          { step: "4. Body 2 — Differences", detail: "Contrast major differences and activities unique to one group." }
        ],
        modelEssay: [
          {
            section: "Introduction",
            text: "The two pie charts illustrate the proportions of boys and girls who participate in six different cultural and leisure activities."
          },
          {
            section: "Overall",
            text: "Overall, computer games were the most popular activity among boys, accounting for 34%, whereas dancing was the leading choice among girls, at 27%. In contrast, reading was by far the least popular activity among boys, representing just 2%, while listening to music was the least common among girls, at 10%. Interestingly, listening to music accounted for an identical proportion in both groups. Furthermore, girls were significantly more interested in reading than boys, with a difference of 19 percentage points."
          },
          {
            section: "Body 1 – Similarities",
            text: "Regarding similarities, both boys and girls participated in computer games, reading and listening to music, although their levels of participation varied. Most notably, listening to music accounted for an identical 10% in both groups. Additionally, computer games were relatively popular among both genders, representing 34% of boys' activities and 16% of girls' activities."
          },
          {
            section: "Body 2 – Differences",
            text: "Turning to differences, reading was considerably more popular among girls, accounting for 21%, compared to a mere 2% among boys. Furthermore, basketball and soccer represented 26% and 17% of boys' activities respectively, whereas dancing (27%) and gymnastics (11%) were exclusive to girls. Finally, skateboarding accounted for 11% of boys' activities, while netball represented 15% among girls."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Pie Chart Analysis Essay",
      minWords: 150,
      diagram: {
        src: "/writing/lesson-4-pie-charts.png",
        alt: "Pie charts showing boys' and girls' cultural and leisure activities",
        caption: "Task 1 Diagram — Boys' and Girls' Cultural and Leisure Activities"
      },
      instructions: [
        "Follow the 4-paragraph Task 1 structure: Introduction, Overall, Similarities, and Differences.",
        "Include accurate percentages and make clear comparisons between boys and girls.",
        "Write at least 150 words (target 20 minutes)."
      ],
      prompt: "Analyse the pie charts showing boys' and girls' cultural and leisure activities, making comparisons where relevant."
    }
  },
  {
    id: "writing-lesson-5",
    number: 5,
    title: "Task 1 — Line Graphs & Trend Vocabulary",
    taskType: "Task 1 Visuals",
    duration: "22 mins",
    part1: {
      title: "Part 1: Reading Line Graphs Accurately",
      videoUrl: `${R2_WRITING_BASE}lesson5A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Line graphs show how numbers change over time. Before writing, always check the vertical axis (what is measured), horizontal axis (years/time), and the legend (each colored line).",
        diagram: {
          src: "/writing/lesson-5-line-graph.png",
          alt: "Line graph showing hospital admissions for five hospitals from 2004 to 2018",
          caption: "Figure 5.1 — Hospital Admissions for Five Hospitals (2004–2018)"
        },
        prompt: "The graph below shows the hospital admissions for five hospitals in a European country from 2004 to 2018.",
        examples: [
          "250 means 250 admissions (people going to hospital).",
          "2012 means the year on the horizontal timeline.",
          "The dark black line represents Bardley, which is the name of the hospital."
        ]
      }
    },
    part2: {
      title: "Part 2 (5b): Essential Line Graph Trend Vocabulary",
      videoUrl: `${R2_WRITING_BASE}lesson5B.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Vary your verbs when describing upward, downward, and stable trends so your Task 1 essay reads naturally and accurately.",
        trendVocabulary: [
          { category: "Increased", words: ["rose", "grew", "climbed", "went up"] },
          { category: "Increased a lot", words: ["surged", "soared", "jumped", "shot up", "doubled", "tripled"] },
          { category: "Increased a little", words: ["inched up", "edged up"] },
          { category: "Decreased", words: ["fell", "dropped", "declined", "went down"] },
          { category: "Decreased a lot", words: ["dipped", "plunged", "plummeted", "slumped", "halved"] },
          { category: "Decreased a little", words: ["edged down", "inched down"] },
          { category: "Stayed the same", words: ["remained stable", "stayed constant", "remained unchanged", "stayed the same", "remained steady", "showed no significant change"] },
          { category: "Rose or fell, then stayed the same", words: ["levelled off", "plateaued", "stabilised", "flattened out"] }
        ]
      }
    },
    exercise: {
      title: "Practice: Hospital Admissions Comparison Sentences",
      minWords: 150,
      diagram: {
        src: "/writing/lesson-5-line-graph.png",
        alt: "Line graph showing hospital admissions for five hospitals from 2004 to 2018",
        caption: "Task 1 Diagram — Hospital Admissions (2004–2018)"
      },
      instructions: [
        "Look closely at the hospital admissions line graph and complete each comparison sentence below with real hospitals, numbers, and years.",
        "Replace basic verbs like 'increased' and 'decreased' with trend vocabulary from Part 2 (e.g., surged, edged up, plummeted, remained stable).",
        "Expand your completed sentences into a cohesive 150+ word description."
      ],
      prompts: [
        "1. While X increased from ______ to ______, Y decreased from ______ to ______ between the years ______ and ______.",
        "2. While X increased a lot from ______ to ______, Y increased a little from ______ to ______ between the years ______ and ______.",
        "3. Whereas X increased from ______ to ______, Y remained stable at ______ between the years ______ and ______.",
        "4. Whereas X decreased from ______ to ______, Y remained stable at ______ between the years ______ and ______.",
        "5. In contrast to X, which increased from ______ to ______, Y decreased from ______ to ______ between the years ______ and ______."
      ]
    }
  },
  {
    id: "writing-lesson-6",
    number: 6,
    title: "Task 1 — Bar Charts (Respectively & Compared To)",
    taskType: "Task 1 Visuals",
    duration: "22 mins",
    part1: {
      title: "Part 1: Reading Bar Charts & Full Model Answer",
      videoUrl: `${R2_WRITING_BASE}lesson6A.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Bar charts compare quantities across categories. Read the legend carefully, identify the highest and lowest values, and group similarities and differences clearly.",
        diagram: {
          src: "/writing/lesson-6-bar-chart-classes.png",
          alt: "Bar chart showing the number of men and women taking Drama, Painting, Sculpture, and Language classes",
          caption: "Figure 6.1 — Number of Men and Women Taking Different Kinds of Classes"
        },
        prompt: "The BAR CHART below shows the number of men and women taking different kinds of classes. Describe the data, making comparisons where relevant. You must write at least 150 words.",
        examples: [
          "Drama green bar = 20 women.",
          "Sculpture blue bar = 10 men."
        ],
        modelEssay: [
          {
            section: "Introduction",
            text: "The bar chart displays the number of men and women involved in a variety of classes."
          },
          {
            section: "Overall",
            text: "Overall, language was the most popular subject with women, accounting for 40 students, while painting was more popular with men, at 25 students. Sculpture was the lowest attended class overall with only 5 female students. Three of the classes were attended by more women — Drama, Painting and Language — whilst Sculpture actually had 5 more men than women."
          },
          {
            section: "Body 1 – Similarities",
            text: "With regards to similarities, the same number of men attended drama and sculpture, at 10 each respectively. A similar amount also attended language and painting, at 20 and 25 respectively. The number of men and women who attended Drama, Painting and Sculpture were also very similar, as the difference between the two in each case is only 5 students."
          },
          {
            section: "Body 2 – Differences",
            text: "Turning to differences, there was a big difference between the total number of men and women who attended the classes. 95 women were in attendance, compared to only 65 men. The female classes also had a much wider spread of attendees: 40 women studied language compared to only 5 who studied sculpture."
          }
        ],
        synonymHighlights: [
          "shows → displays",
          "people → students → attendees"
        ]
      }
    },
    part2: {
      title: "Part 2 (6b): Using 'RESPECTIVELY' & 'COMPARED TO'",
      videoUrl: `${R2_WRITING_BASE}lesson6B.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Mastering 'respectively' and 'compared to' lets you report two numbers in a single clean, high-scoring sentence.",
        diagram: {
          src: "/writing/lesson-6-bar-chart-classes.png",
          alt: "Bar chart showing the number of men and women taking different classes",
          caption: "Reference Diagram — Men and Women Attending Classes"
        },
        comparisonExamples: [
          {
            phrase: "RESPECTIVELY",
            explanation: "Matches two items to two numbers in the exact same order.",
            sentences: [
              "\"A similar amount also attended language and painting, at 20 and 25 respectively.\"",
              "\"There was a big difference between men and women studying language, at 20 and 40 respectively.\"",
              "\"Sculpture was attended by half the amount of women as men, at 5 and 10 respectively.\""
            ]
          },
          {
            phrase: "COMPARED TO",
            explanation: "Creates a direct, clear contrast between two figures.",
            sentences: [
              "\"95 women were in attendance, compared to only 65 men.\"",
              "\"40 women studied language compared to only 5 who studied sculpture.\""
            ]
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Café Average Daily Sales Bar Chart",
      minWords: 150,
      diagram: {
        src: "/writing/lesson-6-bar-chart-cafe.png",
        alt: "Bar chart showing average daily sales at a café in Winter and Summer",
        caption: "Task 1 Diagram — Average Daily Sales at a Café (Winter vs. Summer)"
      },
      instructions: [
        "Write a clear 4-paragraph Task 1 description (Introduction, Overall, Similarities, Differences).",
        "Use 'respectively' at least once and 'compared to' at least once when comparing Winter and Summer sales.",
        "Write at least 150 words."
      ],
      prompt: "The bar chart below shows the average daily sales at a café. Describe the data, making comparisons where relevant."
    }
  },
  {
    id: "writing-lesson-7",
    number: 7,
    title: "Task 1 — Process Diagrams & Passive Voice",
    taskType: "Task 1 Process",
    duration: "22 mins",
    part1: {
      title: "Part 1: Process Diagram Structure & Full Model Answer",
      videoUrl: `${R2_WRITING_BASE}lesson7A.mp4`,
      duration: "6 mins",
      notes: {
        summary: "When describing a process diagram, follow the steps in order from start to finish using a clear 4-paragraph layout.",
        diagram: {
          src: "/writing/lesson-7-brick-process.png",
          alt: "Diagram illustrating the brick manufacturing process from clay excavation to delivery",
          caption: "Figure 7.1 — The Brick Manufacturing Process"
        },
        structureSteps: [
          { step: "1. Reword the Prompt", detail: "Introduce what the process illustrates from start to finish." },
          { step: "2. Overview", detail: "Summarize the 4–5 key phases/stages in the process." },
          { step: "3. Body Paragraph 1", detail: "Describe the first half of the diagram in sequence." },
          { step: "4. Body Paragraph 2", detail: "Describe the second half of the diagram up to the final stage." }
        ],
        modelEssay: [
          {
            section: "Introduction",
            text: "The diagram illustrates the process of manufacturing bricks, from the initial extraction of clay to the transportation of the finished products."
          },
          {
            section: "Overview",
            text: "Overall, brick production is a linear process consisting of several stages, beginning with the extraction of clay. The main stages involve preparing and shaping the raw material in a mould, firing the bricks at different temperatures in a kiln, and packaging and transporting them."
          },
          {
            section: "Body Paragraph 1 (Clay Excavation to Drying Oven)",
            text: "Initially, clay is excavated from the ground using a mechanical digger before being passed through a metal grid to remove larger pieces. It is then transported along a conveyor belt by a roller, after which sand and water are added to the material. The resulting mixture is shaped into individual bricks using either a mould or a wire cutter. Once formed, the bricks are placed in a drying oven, where they remain for between 24 and 48 hours."
          },
          {
            section: "Body Paragraph 2 (Kiln Firing, Cooling, Packaging & Delivery)",
            text: "Following the drying stage, the bricks are transferred to a kiln, where they are initially exposed to moderate temperatures ranging from 200°C to 980°C before being subjected to higher temperatures of between 870°C and 1,300°C. Once the firing process is complete, the bricks are moved to a cooling chamber, where they are left for approximately 48 to 72 hours. In the final stages, the cooled bricks are packaged and loaded onto lorries for delivery."
          }
        ]
      }
    },
    part2: {
      title: "Part 2 (7b): Using Passive Voice & Past Participles in Processes",
      videoUrl: `${R2_WRITING_BASE}lesson7B.mp4`,
      duration: "5 mins",
      notes: {
        summary: "In process diagrams, the focus is on what happens to the material—not on the workers. Using the passive voice (is/are/was + past participle) makes your description sound natural and academic.",
        passiveVoicePairs: [
          {
            active: "The people heat the bricks in the kiln.",
            passive: "The bricks are heated in the kiln."
          },
          {
            active: "The digger excavated the clay from the ground.",
            passive: "The clay was excavated from the ground."
          },
          {
            active: "People load the bricks into the lorry.",
            passive: "The bricks are loaded into the lorry."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Describe the Brick Manufacturing Process",
      minWords: 150,
      diagram: {
        src: "/writing/lesson-7-brick-process.png",
        alt: "Diagram illustrating the brick manufacturing process",
        caption: "Task 1 Diagram — Process of Making Bricks"
      },
      instructions: [
        "Follow the 4-part structure: Reword prompt → Overview → First half of diagram → Second half of diagram.",
        "Use passive voice verbs (is excavated, is passed, are shaped, are heated, are packaged, are loaded) and sequence markers (Initially, Next, Following this, Finally).",
        "Write at least 150 words."
      ],
      prompt: "The diagram below shows the process of making bricks. Describe the process. You must write at least 150 words."
    }
  },
  {
    id: "writing-lesson-8",
    number: 8,
    title: "Two-Part Essays & Environment Vocabulary",
    taskType: "Task 2 Two-Part Essay",
    duration: "22 mins",
    part1: {
      title: "Part 1: Structuring Two-Part Part 2 Questions",
      videoUrl: `${R2_WRITING_BASE}lesson8A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Some IELTS Part 2 prompts ask two direct questions. Dedicate Body Paragraph 1 entirely to the first question, and Body Paragraph 2 entirely to the second question.",
        prompt: "Climate change is an increasing problem in today's society. Why is global warming occurring? What can be done to reduce it?",
        paragraphs: [
          {
            label: "Introduction",
            detail: "Background sentence + Reword the prompt + Give your overall opinion."
          },
          {
            label: "Body 1 — Answer the 1st Question (Why is global warming occurring?)",
            detail: "Point 1: Increased carbon emissions (Example: flights and cars). Point 2: Rainforests being felled (Example: the Amazon)."
          },
          {
            label: "Body 2 — Answer the 2nd Question (What can be done to reduce it?)",
            detail: "Point 1: Invest in green energy (Example: solar and hydroelectric power do not generate emissions when producing electricity). Point 2: Reduce our carbon footprint (Example: fly less and use cleaner transport)."
          },
          {
            label: "Conclusion",
            detail: "Repeat your opinion and summarize the key solution clearly."
          }
        ]
      }
    },
    part2: {
      title: "Part 2 (8b): Essential Environment Vocabulary",
      videoUrl: `${R2_WRITING_BASE}lesson8B.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Learn these 10 core environmental words with clear definitions and real-world examples so you can write confidently about climate and nature.",
        vocabList: [
          {
            term: "Environment",
            def: "The natural world around us (trees, plants, nature, mountains, temperature).",
            ex: "We must protect the environment."
          },
          {
            term: "Climate change",
            def: "Changes in global temperatures and long-term weather patterns.",
            ex: "Right now the world is experiencing climate change."
          },
          {
            term: "Global warming",
            def: "Rising global temperatures, largely caused by pollution and greenhouse gases.",
            ex: "Because of global warming, this summer was really hot."
          },
          {
            term: "Urbanization",
            def: "The increasing size and number of cities as populations move from rural areas.",
            ex: "Urbanization is increasing in Tajikistan as more people move to the city."
          },
          {
            term: "Pollution",
            def: "Things that ruin or harm the environment (harmful emissions, trash, smoke).",
            ex: "In Dushanbe right now there is a lot of pollution—you can see it."
          },
          {
            term: "Green energy",
            def: "Energy or electricity generated from renewable natural sources rather than oil and gas (e.g., hydroelectric power, wind-turbine power).",
            ex: "Tajikistan is using more and more green energy."
          },
          {
            term: "Emissions",
            def: "The harmful gases and chemicals released by cars, factories, and planes.",
            ex: "Gas cars emit lots of harmful emissions."
          },
          {
            term: "Conservation",
            def: "Actions taken to protect and preserve the natural environment.",
            ex: "We must conserve the environment by throwing away less trash."
          },
          {
            term: "Sustainability",
            def: "Using resources in a way that does not harm the environment for future generations (e.g., sustainable energy).",
            ex: "We need to make our company more sustainable by doing more recycling."
          },
          {
            term: "Ecosystem",
            def: "The natural environmental system where plants, animals, and living things interact.",
            ex: "Wolves and bears live in a mountainous ecosystem."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Climate Change Two-Part Essay",
      minWords: 250,
      instructions: [
        "Answer BOTH questions clearly: explain why global warming is occurring in Body 1, and what can be done to reduce it in Body 2.",
        "Use at least 4 vocabulary words from Part 2 (e.g., emissions, green energy, conservation, sustainability, urbanization).",
        "Write at least 250 words."
      ],
      prompt: "Climate change is an increasing problem in today's society. Why is global warming occurring? What can be done to reduce it? You must write at least 250 words."
    }
  },
  {
    id: "writing-lesson-9",
    number: 9,
    title: "Marking Criteria, Idioms & Economy Vocabulary",
    taskType: "Task 2 Polish & Vocab",
    duration: "24 mins",
    part1: {
      title: "Part 1: Marking Criteria & 6 Useful Idioms",
      videoUrl: `${R2_WRITING_BASE}lesson9A.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Examiners evaluate your writing using clear criteria—and using natural idiomatic expressions accurately helps elevate your Lexical Resource score.",
        markingCriteria: [
          {
            criterion: "Task Achievement",
            detail: "Answer every part of the question fully, present a clear opinion, and meet the minimum word count."
          },
          {
            criterion: "Coherence and Cohesion",
            detail: "Organize ideas into 4 clear paragraphs with smooth linking words (Firstly, On the other hand, In conclusion)."
          },
          {
            criterion: "Lexical Resource (including spelling)",
            detail: "Use accurate topic vocabulary, natural synonyms, correct spelling, and some less common or idiomatic expressions."
          }
        ],
        idiomsList: [
          {
            idiom: "1. A double-edged sword",
            meaning: "Something that has both advantages and disadvantages.",
            example: "Social media is a double-edged sword, as it facilitates communication but can also contribute to social isolation."
          },
          {
            idiom: "2. The tip of the iceberg",
            meaning: "A small, visible part of a much bigger problem.",
            example: "Rising unemployment is merely the tip of the iceberg, reflecting deeper economic problems."
          },
          {
            idiom: "3. A blessing in disguise",
            meaning: "Something that initially seems negative but eventually turns out to be positive.",
            example: "Losing his job proved to be a blessing in disguise, as it encouraged him to start his own business."
          },
          {
            idiom: "4. A pressing issue",
            meaning: "An urgent or important problem that requires immediate attention.",
            example: "Environmental pollution has become a pressing issue in many developing countries."
          },
          {
            idiom: "5. A vicious cycle",
            meaning: "A situation in which one problem causes another, making the original problem worse.",
            example: "Unemployment and poverty can create a vicious cycle that is difficult to break."
          },
          {
            idiom: "6. The root cause",
            meaning: "The fundamental underlying reason behind a problem.",
            example: "Poverty is often the root cause of crime and social instability."
          }
        ]
      }
    },
    part2: {
      title: "Part 2 (9b): Essential Economy Vocabulary",
      videoUrl: `${R2_WRITING_BASE}lesson9B.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Use these 8 core economic terms accurately when writing essays about jobs, governments, cities, and national development.",
        vocabList: [
          {
            term: "Infrastructure",
            def: "The underlying structure behind a city or country (roads, pipes, internet, electricity cables).",
            ex: "Modern roads, water pipes, internet, and electricity cables are vital parts of national infrastructure."
          },
          {
            term: "Economic growth",
            def: "The rate at which an economy becomes wealthier and produces more goods and services.",
            ex: "The country experienced rapid economic growth of 10%."
          },
          {
            term: "Inflation",
            def: "When the prices of everyday goods and services increase over time.",
            ex: "The economy saw rapid inflation of 15%."
          },
          {
            term: "Unemployment rate",
            def: "The percentage of people who want to work but do not have a job.",
            ex: "The economy has a low unemployment rate of just 2%."
          },
          {
            term: "Efficiency",
            def: "When someone or something works quickly and at high quality using few resources.",
            ex: "He is a very efficient worker."
          },
          {
            term: "Modernize",
            def: "When a country makes its technology, culture, or infrastructure more modern.",
            ex: "Tajikistan is modernizing its government systems by using AI."
          },
          {
            term: "Government expenditure (spending)",
            def: "How much money a government spends on public services and projects.",
            ex: "Government expenditure in Saudi Arabia on infrastructure is very high."
          },
          {
            term: "Economic inequality",
            def: "The wealth gap between rich and poor people in a country.",
            ex: "India has very high economic inequality; the gap between rich and poor people is very wide."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Economy vs. Environment Essay",
      minWords: 250,
      instructions: [
        "Write a 4-paragraph essay discussing both views and clearly stating your own opinion.",
        "Include at least 1–2 idioms from Part 1 (e.g., a pressing issue, a double-edged sword) and 3+ economy or environment vocabulary words.",
        "Check your spelling carefully and write at least 250 words."
      ],
      prompt: "Some people believe the economy is the most important global issue whilst others believe the environment is more important. Discuss both views and give your opinion. You must write at least 250 words."
    }
  },
  {
    id: "writing-lesson-10",
    number: 10,
    title: "Part 1 — Comparing Diagrams and Maps",
    taskType: "Task 1 Maps & Education Vocab",
    duration: "22 mins",
    part1: {
      title: "Part 10a: Comparing Diagrams and Maps — Essay Structure",
      videoUrl: `${R2_WRITING_BASE}lesson10A.mp4`,
      duration: "5 mins",
      notes: {
        summary: "When comparing two maps from different time periods, follow a clear 4-paragraph structure that highlights what stayed the same and what changed.",
        diagram: {
          src: "/writing/lesson-10-kingsley-maps.png", // Local asset or Cloudflare R2 URL
          alt: "Maps showing the town of Kingsley in 1950 and the modern day",
          caption: "Figure 10.1 — Kingsley in 1950 vs. Kingsley Today"
        },
        prompt: "The maps below show the town of Kingsley in 1950 and the modern day. Describe the maps, making comparisons where relevant.",
        paragraphs: [
          {
            label: "Introduction",
            detail: "Reword the prompt (1 sentence)."
          },
          {
            label: "Overall",
            detail: "Summarize 4 key pieces of information about the biggest changes and continuities."
          },
          {
            label: "Body 1",
            detail: "Similarities — describe features that remained in the same place or stayed mostly unchanged."
          },
          {
            label: "Body 2",
            detail: "Differences — describe new developments, replacements, and major layout changes."
          }
        ]
      }
    },
    part2: {
      title: "Part 10b: Vocabulary for Education",
      videoUrl: `${R2_WRITING_BASE}lesson10B.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Study these 9 essential education terms to write clearly and accurately about schools, universities, and public policy.",
        vocabList: [
          {
            term: "1. Curriculum",
            def: "The subjects and content taught at a school or university.",
            ex: "Schools should include financial education in the curriculum."
          },
          {
            term: "2. Compulsory education",
            def: "Education that children are required by law to receive.",
            ex: "Compulsory education should be free for all children."
          },
          {
            term: "3. Vocational training",
            def: "Education that teaches practical skills for a specific job.",
            ex: "Vocational training can prepare young people for careers in construction or engineering."
          },
          {
            term: "4. Critical thinking",
            def: "The ability to analyze information and form your own opinion.",
            ex: "Schools should develop students' critical-thinking skills."
          },
          {
            term: "5. Rote learning",
            def: "Learning by repeating and memorizing information.",
            ex: "Rote learning can help students pass exams, but it does not always lead to real understanding."
          },
          {
            term: "6. Educational inequality",
            def: "Differences in access to good-quality education.",
            ex: "Governments should invest in rural schools to reduce educational inequality."
          },
          {
            term: "7. Tuition fees",
            def: "Money students pay to attend a school, college, or university.",
            ex: "High tuition fees can make university unaffordable for poorer students."
          },
          {
            term: "8. Private school",
            def: "A school where you pay money to attend."
          },
          {
            term: "9. State school",
            def: "A school which the government pays for."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Comparing the Kingsley Maps (1950 vs. Today)",
      minWords: 150,
      diagram: {
        src: "/writing/lesson-10-kingsley-maps.png", // Local asset or Cloudflare R2 URL
        alt: "Maps showing the town of Kingsley in 1950 and the modern day",
        caption: "Task 1 Map — Kingsley in 1950 vs. Kingsley Today"
      },
      instructions: [
        "Follow the 4-paragraph map comparison structure: Introduction (1 sentence), Overall (4 key pieces of information), Body 1 (Similarities), and Body 2 (Differences).",
        "Use clear location and comparison language (north, south, east, west, replaced by, remained unchanged, expanded).",
        "Write at least 150 words."
      ],
      prompt: "The maps below show the town of Kingsley in 1950 and the modern day. Describe the maps, making comparisons where relevant. You must write at least 150 words."
    }
  },
  {
    id: "writing-lesson-11",
    number: 11,
    title: "Technology Vocabulary & Grammar Structures",
    taskType: "Task 2 Vocab & Grammar",
    duration: "22 mins",
    part1: {
      title: "Part 11a: Technology Vocabulary",
      videoUrl: `${R2_WRITING_BASE}lesson11A.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Master these 6 high-frequency technology terms to express clear, natural ideas in modern IELTS Writing essays.",
        vocabList: [
          {
            term: "1. Innovation",
            def: "A new idea, method, or technology that improves something.",
            ex: "Technological innovation has transformed the way people communicate."
          },
          {
            term: "2. Obsolete",
            def: "No longer useful because something newer or better has replaced it.",
            ex: "Many traditional mobile phones have become obsolete because of smartphones."
          },
          {
            term: "3. Cutting-edge",
            def: "Extremely modern and advanced.",
            ex: "The company is developing cutting-edge technology for the healthcare industry."
          },
          {
            term: "4. Efficiency",
            def: "The ability to do something well without wasting time, money, or energy.",
            ex: "Technology can improve efficiency by allowing employees to complete tasks more quickly."
          },
          {
            term: "5. Accessibility",
            def: "How easy it is for people to use or access something.",
            ex: "The internet has improved accessibility to education for people living in remote areas."
          },
          {
            term: "6. Virtual",
            def: "Happening online or through a computer rather than in a physical place.",
            ex: "Virtual meetings allow employees to work together without being in the same office."
          }
        ],
        referenceLinks: [
          {
            label: "IELTS IDP Scoring Reference",
            url: "https://ielts.idp.com/results/scores/spe",
            isTruncated: true,
            note: "Flagged: This reference URL appears truncated and should be verified before publishing."
          }
        ]
      }
    },
    part2: {
      title: "Part 11b: Three Easy Grammar Structures to Improve Your Writing",
      videoUrl: `${R2_WRITING_BASE}lesson11B.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Using these clean, practical sentence structures boosts your Grammatical Range and Accuracy without making your writing feel forced or overly complicated.",
        grammarStructures: [
          {
            pattern: "Not only… but it also…",
            usage: "Add two connected points in one strong sentence.",
            example: "Secondly, not only is AI turning people into zombies, it is also bad for the environment."
          },
          {
            pattern: "The more… the more…",
            usage: "Show a clear cause-and-effect relationship.",
            example: "The more people rely on AI, the more they lose their own critical-thinking skills."
          },
          {
            pattern: "What makes… particularly… is…",
            usage: "Emphasize your strongest point clearly.",
            example: "What makes AI particularly dangerous is that it can think by itself."
          },
          {
            pattern: "Provided that (for your opinion)",
            usage: "Give a balanced, conditional opinion in your introduction or conclusion.",
            example: "AI will help society, provided that there are adequate controls."
          }
        ]
      }
    },
    exercise: {
      title: "Practice: Advantages & Disadvantages of AI Essay",
      minWords: 250,
      instructions: [
        "Write a 4-paragraph essay discussing both the advantages and disadvantages of artificial intelligence and state which side is more significant.",
        "Include at least 3 technology vocabulary words from Part 11a and at least 2 grammar structures from Part 11b.",
        "Write at least 250 words."
      ],
      prompt: "AI is popular in some circles, but others highly criticize it. Discuss both the advantages and disadvantages of AI and give your opinion on which side is more significant. You must write at least 250 words."
    }
  },
  {
    id: "writing-lesson-12",
    number: 12,
    title: "Final Review & Practice Exam",
    taskType: "Final Review & Exam",
    isExam: true,
    duration: "60 mins Practice Exam",
    part1: {
      title: "Part 12a: Review of Structure (Task 1) & Key Vocabulary",
      videoUrl: `${R2_WRITING_BASE}lesson12A.mp4`,
      duration: "6 mins",
      notes: {
        summary: "Review the 4-part Task 1 essay structure, trend verbs from Lessons 5 & 6, and comparison connectors before starting your final practice exam.",
        structureSteps: [
          { step: "1. Reword", detail: "Paraphrase the prompt clearly in 1 sentence." },
          { step: "2. Overall", detail: "Summarize 4–5 key facts or major pieces of information." },
          { step: "3. Body 1", detail: "Group and describe similarities." },
          { step: "4. Body 2", detail: "Group and contrast differences." }
        ],
        trendVocabulary: [
          { category: "Increased", words: ["rose", "grew", "climbed", "went up"] },
          { category: "Increased a lot", words: ["surged", "soared", "jumped", "shot up", "doubled", "tripled"] },
          { category: "Increased a little", words: ["inched up", "edged up"] },
          { category: "Decreased", words: ["fell", "dropped", "declined", "went down"] },
          { category: "Decreased a lot", words: ["dipped", "plunged", "plummeted", "slumped", "halved"] },
          { category: "Decreased a little", words: ["edged down", "inched down"] },
          { category: "Stayed the same", words: ["remained stable", "stayed constant", "remained unchanged", "stayed the same", "remained steady", "showed no significant change"] },
          { category: "Rose or fell then stayed the same", words: ["levelled off", "plateaued", "stabilised", "flattened out"] }
        ],
        comparisonExamples: [
          {
            phrase: "RESPECTIVELY",
            explanation: "Match two categories to two figures in the same order.",
            sentences: [
              "\"Sculpture was attended by half the amount of women as men, at 5 and 10 respectively.\""
            ]
          },
          {
            phrase: "COMPARED TO",
            explanation: "Highlight a clear direct contrast between totals or groups.",
            sentences: [
              "\"95 women were in attendance, compared to only 65 men.\" (Total)"
            ]
          }
        ]
      }
    },
    part2: {
      title: "Part 12b: Review of Structure (Task 2)",
      videoUrl: `${R2_WRITING_BASE}lesson12B.mp4`,
      duration: "5 mins",
      notes: {
        summary: "Review the complete 4-paragraph Task 2 essay structure before writing Part 2 of your Practice Exam.",
        paragraphs: [
          {
            label: "Introduction",
            detail: "Background sentence + Reword question + Give your opinion."
          },
          {
            label: "Body 1",
            detail: "On the one hand… (P, E, P, E — Point 1, Example 1, Point 2, Example 2)."
          },
          {
            label: "Body 2",
            detail: "On the other hand… (P, E, P, E — Point 1, Example 1, Point 2, Example 2)."
          },
          {
            label: "Conclusion",
            detail: "Repeat your opinion clearly in fresh words."
          }
        ]
      }
    },
    exercise: {
      title: "Practice Exam — Full IELTS Writing Simulation",
      minWords: 400,
      instructions: [
        "Complete both Part 1 (20 minutes, minimum 150 words) and Part 2 (40 minutes, minimum 250 words) below.",
        "Each part has its own live word counter and auto-saved draft box.",
        "Check spelling, paragraph structure, trend/topic vocabulary, and grammar before finishing."
      ],
      examParts: [
        {
          id: "writing-lesson-12-part1",
          badge: "Part 1 • Task 1",
          title: "Part 1: Average Monthly Temperatures Line Graph",
          minWords: 150,
          timing: "20 minutes",
          diagram: {
            src: "/writing/lesson-12-city-temperatures.png", // Local asset or Cloudflare R2 URL
            alt: "Line graph showing Average Monthly Temperatures in Three Cities (°C), 2024 for London, New York, and Sydney",
            caption: "Average Monthly Temperatures in Three Cities (°C), 2024 — London, New York, Sydney"
          },
          prompt: "The line graph shows the average temperature throughout the year in three cities. Describe the graph, making comparisons between the cities where relevant. You must write at least 150 words."
        },
        {
          id: "writing-lesson-12-part2",
          badge: "Part 2 • Task 2",
          title: "Part 2: Mobile Phones in the Modern World Essay",
          minWords: 250,
          timing: "40 minutes",
          prompt: "In the modern world everybody owns a mobile phone. Has this had an overall positive or negative effect on society? Discuss both sides and give your opinion. You must write at least 250 words."
        }
      ]
    }
  }
];
