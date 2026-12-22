const projects = {
  'streaming-chat-ui': {
    title: 'Streaming Chat UI',
    category: 'personal',
    kicker: 'Personal project · Frontend engineering',
    summary: 'A React chat interface that streams AI responses in real time, with live token speed and cancellation.',
    intro: 'A chat interface built around real-time response streaming. Responses appear incrementally as tokens arrive over a live Server-Sent Events (SSE) connection, rather than through a simulated typing animation.',
    role: 'Developer',
    tags: ['React', 'Vite', 'SSE', 'Edge Functions'],
    visual: 'streaming',
    demo: 'https://streaming-chat-ui-ten.vercel.app/',
    demoLabel: 'Try the live demo',
    github: 'https://github.com/phidel24/streaming-chat-ui',
    galleryTitle: 'Exploring streaming responses',
    gallery: [
      [
        'assets/images/streaming-chat-ui-image.png',
        'The chat interface streams AI responses in real time, with live token speed and cancellation.'],
    ],
    sections: [
      [
        'What I built',
        'A React-based chat interface connected to an Edge Function. It renders incoming response tokens as they arrive, displays live tokens per second, and gives users the ability to stop generation.'
      ],
      [
        'Engineering decisions',
        'I used Server-Sent Events to deliver incremental response data to the frontend. The interface handles streaming state, cancellation and errors so that the conversation remains responsive even when a request is interrupted.'
      ]
    ]
  },
  porsche: {
    title: 'Porsche Digital Campus Challenge',
    category: 'team',
    summary: 'An award-winning AI-powered Customer Relations Hub designed to improve support experiences.',
    kicker: 'Team project · CODE University',
    intro:
      'From research to an award-winning prototype: an AI-powered Customer Relations Hub designed to provide Porsche customers with contextual support and help service teams resolve requests more efficiently.',
    role: 'Frontend Developer & Product Design Contributor',
    tags: ['Python', 'AWS', 'AI Agent', 'Design Thinking'],
    visual: 'porsche',
    team: 'Barilla',
    teamSize: '5 interdisciplinary members',
    timeline: 'Oct 2024 — Jan 2025',
    status: 'Prototype',
    award: 'Winner — Customer Relations Category',
    sections: [
      [
        'The challenge',
        'Porsche customers expect fast, personalised, luxury-grade service. Fragmented knowledge, limited personalisation and the need to repeat information can make support difficult. Customer Relations teams also need access to the full context of a request to resolve it efficiently.'
      ],
      [
        'Our process',
        'We used the Double Diamond as our design thinking framework, moving from research and problem definition to ideation, development and validation. Our process combined primary and secondary research, synthesis, How Might We questions and collaborative ideation. We also developed a value pyramid and an agile roadmap to align the solution with customer needs and guide its development.',
        {
          image: ['assets/images/barilla-double-diamond.png', 'Our Double Diamond framework, from research and problem definition to development and validation.']
        }
      ],
      [
        'The solution',
        'We designed an AI-powered Customer Relations Hub combining a customer-facing assistant with a dashboard for service teams. The assistant supports text, image and audio input, retrieves relevant context through semantic search and escalates requests to human support when needed, preserving conversation context for handover.',
        {
          image: ['assets/images/barilla-data-flow.png', 'Data-flow diagram for the Customer Relations Hub prototype.']
        }
      ],
      [
        'My contribution',
        'As part of a five-person interdisciplinary team, I contributed across the product development lifecycle, from research and ideation to design, development, validation and the final presentation.',
        {
          details: [
            ['Research & problem definition', 'Conducted primary and secondary research and participated in synthesising findings and defining the problem.'],
            ['Design & product strategy', 'Collaborated on ideation, the value pyramid, the agile roadmap and applying the Double Diamond framework. I also participated in the design and validation of our solution.'],
            ['Frontend development', 'Implemented the multimodal input features for text, audio and image interactions in the customer-facing prototype.'],
            ['Presentation & demonstration', 'During our shared team presentation, I presented the customer-facing solution, demonstrated how the prototype was intended to work and explained our secondary research findings and the sources behind them.']
          ]
        }
      ],
      [
        'Outcome & reflections',
        'Team Barilla won the Customer Relations category of the Porsche Digital Campus Challenge. This project reinforced how research, design and engineering inform one another, and the importance of communicating technical and product decisions clearly within an interdisciplinary team.'
      ]
    ],
    galleryTitle: 'Team Barilla',
    gallery: [
      ['assets/images/team-barilla-01.jpg', 'Team Barilla — Porsche Digital Campus Challenge.'],
      ['assets/images/team-barilla-02.png', 'A moment with our interdisciplinary project team.']
    ],
    certificateImages: [
      ['assets/images/PDC-certificate-of-appreciation.png', 'Porsche Digital Campus Challenge certificate.'],
      ['assets/images/PDC-certificate-of-participation.png', 'Porsche Digital Campus Challenge certificate.']
    ]
  },
  'metrics-dashboard': {
    title: 'Metrics Dashboard',
    category: 'professional',
    summary: 'A production dashboard helping support teams understand activity and performance across product verticals.',
    kicker: 'Professional project · Remarkable AI(Chatdesk)',
    intro: 'Turning operational data into something teams could actually use.',
    role: 'Software Engineer',
    tags: ['React', 'Groovy', 'REST APIs'],
    visual: 'metrics',
    note: 'This was professional work completed at Remarkable AI. The case study intentionally excludes proprietary information, internal screenshots, customer data and private implementation details.',
    sections: [
      [
        'The problem',
        'Support activity can be difficult to understand when information is spread across different product verticals. The dashboard was designed to make operational metrics easier to see and reason about.',
      ],
      [
        'My contribution',
        'I worked across the frontend and backend pieces of the feature, including the React interface, REST API integration and backend controller/service work.',
      ],
      [
        'Engineering decisions',
        'The work gave me practical experience thinking about how data should be shaped for a UI, how API responses affect component design, and how to keep responsibilities separated between the frontend and backend.',
      ],
      [
        'What I learned',
        'Professional engineering is not only about writing code. It is also about understanding the product context, communicating with teammates and making decisions that another engineer can maintain later.',
      ],
    ],
  },
  'expense-tracker': {
    title: 'Expense Tracker',
    category: 'personal',
    summary: 'A full-stack expense tracker with CRUD workflows, server-rendered views and relational data.',
    kicker: 'Personal project · Full-stack',
    intro:
      'A small application that became a surprisingly useful lesson in data, APIs and application structure.',
    role: 'Designer · Developer',
    tags: ['Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'EJS'],
    visual: 'expense',
    github: 'https://github.com/phidel24/My-Expense-Tracker',
    sections: [
      [
        'The problem',
        'I wanted a practical project where I could work through the full lifecycle of storing, retrieving, editing and deleting real data rather than stopping at a frontend mockup.',
      ],
      [
        'What I built',
        'A full-stack expense tracker with CRUD workflows, server-rendered views, PostgreSQL persistence and Sequelize migrations.',
      ],
      [
        'Engineering decisions',
        'I used Express for the HTTP layer, Sequelize for database access and migrations, and PostgreSQL for relational persistence. The project helped me understand where validation, business logic and persistence concerns should live.',
      ],
      [
        'What I learned',
        'A “simple CRUD app” quickly exposes real engineering questions: schema changes, environment variables, validation, error handling and what happens when the data does not behave like your happy-path example.',
      ],
    ],
  },
  reverseask: {
    title: 'ReverseAsk',
    category: 'personal',
    kicker: 'Solo project · XDesign Hackathon',
    summary: 'An AI companion that helps people test assumptions before making everyday decisions.',
    intro: 'Instead of handing you an answer, ReverseAsk helps you uncover what you are taking for granted and find a small way to test it.',
    role: 'Solo builder · Product design',
    tags: ['AI', 'Lovable', 'ElevenLabs', 'ChatGPT'],
    visual: 'reverseask',
    timeline: '3.5 hours',
    status: 'Working prototype',
    demo: 'https://decision-flipbook.lovable.app/',
    demoLabel: 'Try the live prototype',
    sections: [
      ['The idea', 'Most big decisions rest on things we never check. I wanted to build a companion that surfaces the assumptions behind a decision rather than giving people another answer.'],
      ['How I built it', 'I shaped the concept and prompts with ChatGPT, built the working prototype in Lovable, and integrated ElevenLabs speech-to-text so people could describe decisions by speaking as well as typing. The experience suggests small, low-risk experiments and lets people reflect on what they find.'],
      ['What I learned', 'I built ReverseAsk solo in 3.5 hours at the XDesign Hackathon at CODE. I learned how quickly an idea can move from concept to prototype when design thinking and AI tools work together. Next time, I would also set aside time to prepare the pitch.']
    ]
  },
  'firewatch': {
  title: 'Firewatch — Website Recreation',
  category: 'personal',
  kicker: 'Early frontend project · 2017',
  summary: 'A recreation of Campo Santo’s Firewatch website, exploring multi-layer parallax scrolling and visual storytelling.',
  intro: 'One of my earliest web development projects, born out of a fascination with how a visually captivating website was built.',
  role: 'Frontend Developer',
  timeline: '2017',
  status: 'Completed',
  tags: ['HTML', 'CSS', 'Parallax', 'JavaScript'],
  visual: 'firewatch',
  demo: 'https://firewatchgame-remake-phidel.netlify.app/',
  demoLabel: 'Explore the live website',
  github: 'https://github.com/Fideludu/Firewatch-Campo-Santo-game',
  galleryTitle: 'Exploring layered parallax',
  gallery: [
    [
      'assets/images/firewatch-cover.png',
      'Multiple image layers forming a single landscape.'
    ],
  ],
  video: {
  src: 'assets/videos/firewatch-parallax.mp4',
  title: 'The parallax in motion',
  caption: 'A demonstration of the layered landscape as the visitor scrolls through the page. The landscape during scrolling, creating an illusion of depth.'
  },
  sections: [
    [
      'The challenge',
      'As my final web development course project in 2017, I was tasked with recreating Campo Santo’s Firewatch website. I immediately fell in love with its parallax effect, but figuring out how to recreate it was a different story.'
    ],
    [
      'Figuring it out',
      'What initially appeared to be a single landscape was actually a composition of multiple image layers moving at different speeds. I started inspecting the website to understand how the layers were structured and how their movement created a sense of depth.'
    ],
    [
      'What I learned',
      'This project taught me to look beyond what I see on a screen and investigate how an experience is built. It was an early lesson in reverse engineering, browser developer tools, CSS positioning and understanding the relationship between scrolling and visual interactions.'
    ],
    [
      'Looking back',
      'Years later, I still find myself inspecting websites that catch my attention, trying to understand what makes them work. This project captures an early moment in the development of that curiosity.'
    ]
  ],
  note: 'An educational website recreation. Original design, branding and artwork belong to their respective owners. This project is not affiliated with Campo Santo.'
},
};
