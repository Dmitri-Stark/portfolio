import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  starbucks,
  shopify,
  threejs,
  everydayesentials,
  AngularProject,
  rouven,
  tal,
  anton,
  eraGym,
  HuntTheAce,
  DogGame,
  FightingGame,
  noam
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Automation Developer",
    company_name: "Tuttnauer",
    icon: shopify,
    iconBg: "#383E56",
    date: "Jan 2018 - Jan 2020",
    points: [
      "I developed and maintained automated test cases for a medical company utilizing high-tech autoclave systems. Working with Java and C#",
      "I implemented Selenium for test automation, ensuring efficient and reliable testing of critical processes. My work involved creating and optimizing automation scripts from scratch",
      "streamlining workflows, and enhancing the overall testing process. This initiative significantly improved accuracy and reduced manual testing time",
      "contributing to the smooth operation of the company's advanced technology systems.",
    ],
  },
  {
    title: "Web Developer and BackEnd",
    company_name: "Flow Interactive",
    icon: shopify,
    iconBg: "#383E56",
    date: "Jan 2020 - Jan 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
      "Also specialize in backend development, with a focus on building and maintaining robust REST APIs. Leveraging modern frameworks and best practices",
      "I create scalable , secure, and high-performance APIs that ensure smooth communication between systems and enhance overall application efficiency.",
    ],
  },
  {
    title: "React.js Developer and BackEnd",
    company_name: "Circles",
    icon: starbucks,
    iconBg: "#383E56",
    date: "March 2022 - 2024",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
      "Experienced in backend development with SQL, MySQL, PostgreSQL, and cloud systems like AWS.",
      "Proficient in solving complex challenges efficiently and effectively.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Living Pixels/Ad Media Tech",
    icon: starbucks, // Assuming you have this icon defined elsewhere
    iconBg: "#383E56", // Using the same background color as previous entry
    date: "2024 - Present",
    points: [
      "Developing and maintaining web applications using Vue.js, React, TypeScript, and JavaScript.",
      "Working on 50/50 frontend and backend tasks, with expertise in Sequalize ORM and large-scale ClickHouse databases.",
      "Implementing tracking systems utilizing MixPanel, Redis, and other performance monitoring tools.",
      "Collaborating with cross-functional teams to deliver high-performance advertising technology solutions.",
      "Managing complex data workflows and optimizing database operations for advertising analytics.",
      "Contributing to system architecture decisions and implementing scalable backend solutions.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Dmitri is an exceptionally quick learner with tremendous potential. His contributions have been instrumental in moving our project forward, and thanks to his efforts, we achieved what seemed impossible.",
    name: "Rouven Zaev",
    designation: "CFO",
    company: "Egged",
    image: rouven,
  },
  {
    testimonial:
      "Dmitri is an exceptional programmer with a strong ability to quickly learn and adapt. His expertise and efficiency significantly contributed to the progress of our project, driving it forward with remarkable results.",
    name: "Tal Rosenberger",
    designation: "COO",
    company: "Circles",
    image: tal,
  },
  {
    testimonial:
      "My time working with Dmitri was incredibly valuable. He consistently demonstrated his expertise as one of the best full-stack developers, excelling in both backend and frontend development with exceptional skill and professionalism.",
    name: "Anton Slonkin",
    designation: "CTO",
    company: "Flow interactive",
    image: anton,
  },
  {
    testimonial: "Dmitri demonstrated exceptional technical skills and problem-solving abilities during our time working together. His ability to quickly grasp complex concepts and implement elegant solutions consistently impressed our entire team. He's a dedicated professional who goes above and beyond to deliver quality work, making him an invaluable asset to any development team.",
    name: "Noam Reches",
    designation: "Team Lead / living pixels",
    company: "Living Pixels",
    image: noam, 
  },
];

const projects = [
  {
    name: "Era Gym",
    description:
      "Era Gym is a modern React and TypeScript project showcasing sleek UI with Tailwind CSS. Designed to highlight coding expertise, it demonstrates advanced frontend skills in building dynamic, responsive web apps.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typeScript",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: eraGym,
    source_code_link: "https://github.com/DmitriStark/Gym-React",
    page_link: "https://era-gym.vercel.app/",
  },
  {
    name: "Hunt The Ace",
    description:
      "Hunt The Ace is a card game built with HTML, CSS, and JavaScript. Players track the Ace after shuffling, using dynamic DOM manipulation, animations, and event handling to guess its position. A fun showcase of web development skills!",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "JAVASCRIPT",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
    ],
    image: HuntTheAce,
    source_code_link: "https://github.com/Dmitri-Stark/Hunt_the_ace",
    page_link: "https://dmitri-stark.github.io/Hunt_the_ace/",
  },
  {
    name: "Jumping Game",
    description:
      "Jumping Game is a dynamic browser game built with HTML5 Canvas and JavaScript. It features smooth animations, collision detection, and responsive controls, showcasing skills in game loops, rendering, and interactive animations for an engaging experience.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "JAVASCRIPT",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
    ],
    image: DogGame,
    source_code_link: "https://github.com/Dmitri-Stark/Jmping_Game",
    page_link: "https://dmitri-stark.github.io/Jmping_Game/",
  },
  {
    name: "Fighting Game",
    description:
      "Fighting Game is an action-packed game built using JavaScript and HTML5 Canvas. It showcases smooth animations, real-time combat mechanics, collision detection, and responsive controls, highlighting expertise in game loops, rendering, and interactive gameplay.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "JAVASCRIPT",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
    ],
    image: FightingGame,
    source_code_link: "https://github.com/Dmitri-Stark/Fighting-game",
    page_link: "https://dmitri-stark.github.io/Fighting-game/",
  },
  {
    name: "Little Linguist",
    description:
      "'Little Linguist' is an Angular-based website featuring a game designed to teach basic programming concepts. Using Firebase for database management and deployment, this self-learning project showcases my success in combining Angular and Firebase for interactive educational experiences.",
    tags: [
      {
        name: "Angular",
        color: "blue-text-gradient",
      },
      {
        name: "FireBase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: AngularProject,
    source_code_link: "https://github.com/",
    page_link: "https://linquistic-2d342.web.app/main",
  },
  {
    name: "Every Day Essentials",
    description:
      "Every Day Essentials is a fast, scalable e-commerce platform built with Next.js 16, utilizing server-side rendering, direct API requests, and MongoDB for seamless product and user management.",
    tags: [
      {
        name: "Nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "MongoDB",
        color: "green-text-gradient",
      },
      {
        name: "Tailwiind",
        color: "pink-text-gradient",
      },
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Stripe",
        color: "green-text-gradient",
      },
      {
        name: "Prisma",
        color: "blue-text-gradient",
      },
    ],
    image: everydayesentials,
    source_code_link:
      "https://github.com/DmitriStark/EveryDay-Essentials-Front",
    page_link: "https://every-day-essentials.vercel.app/",
  },
];

export { services, technologies, experiences, testimonials, projects };
