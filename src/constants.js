// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Education Section Logo's
import sabooLogo from "./assets/education_logo/sabu.jpeg"
import smShettyLogo from "./assets/education_logo/smsheety.jpeg"
import littleStarLogo from "./assets/education_logo/little.jpeg"

// Project Section Logo's
import job from  "./assets/work_logo/job.png";
import lms from  "./assets/work_logo/lms.jpg";
import eCom from  "./assets/work_logo/e-com.jpeg";
import exp from  "./assets/work_logo/exp.jpeg";


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

 
  
  export const education = [


  {
    id: 1,
    img: sabooLogo, // replace with your engineering college logo
    school: "M.H. Saboo Siddik College Of Engineering",
    date: "Aug 2018 - Jul 2022",
    grade: "9.50 CGPA",
    desc: "Completed my Bachelor's in Engineering with specialization in Computer Engineering. I gained strong knowledge in Data Structures, Algorithms, Databases, and Full Stack Development, and also worked on several academic and personal projects.",
    degree: "Bachelor of Engineering - Computer Engineering",
  },
   {
    id: 2,
    img: smShettyLogo, // replace with SM Shetty logo
    school: "SM Shetty College, Mumbai",
    date: "Aug 2016 - Apr 2018",
    grade: "90%",
    desc: "Completed my Higher Secondary Certificate (HSC) in Science stream with 90%.",
    degree: "HSC (XII) - Science",
  },
  
  {
    id: 3,
    img: littleStarLogo, // replace with Little Star school logo
    school: "Little Star English High School",
    date: "Apr 2014 - Mar 2016",
    grade: "75%",
    desc: "Completed my Class 10 education with Science and Computer Applications at Little Star English High School.",
    degree: "CBSE (X) - Science with Computer Applications",
  },
];

  
  export const projects = [
      {
    id: 0,
    title: "job Portal ",
    description:
     " A full-stack web application designed to connect job seekers with recruiters. The platform allows users to create profiles, upload resumes, search for jobs by category or location, and apply directly. Recruiters can post job listings, manage applicants, and track hiring progress.",
    image: job, // add your logo/image asset
    tags: ["MERN Stack", "Tailwind", "Deployment"],
    github: "https://github.com/shaikhweb01/jobmarshal", // if public
    webapp: "https://madinatravels.com/",
  },
  {
    id: 1,
    title: "LMS Platform (Learning Management System)",
    description:
      "A full-stack LMS website with features like course creation, video upload, authentication, and role-based dashboards for students and instructors.",
    image: lms,
    tags: ["MERN Stack", "Redux Toolkit", "Cloudinary", "JWT Auth"],
    github: "https://github.com/shaikhweb01/lms", // if public
    webapp: "https://lms-demo.netlify.app/",
  },
  {
    id: 2,
    title: "Multi-Vendor E-Commerce",
    description:
      "A scalable multi-vendor e-commerce platform supporting multiple sellers, product management, cart system, and secure payments.",
    image: eCom,
    tags: ["MERN Stack", "Stripe", "MongoDB", "Node.js"],
    github: "https://github.com/shaikhweb01/multitender-ecommerce", // if public
    webapp: "https://ecom-demo.netlify.app/",
  },
  {
    id: 3,
    title: "Expense Tracker Pro",
    description:
      "An advanced expense tracker app built with MERN for individuals and businesses, offering analytics, categories, and export options.",
    image: exp,
    tags: ["MERN Stack", "Charts", "Node.js", "MongoDB"],
    github: "https://github.com/codingmastr/expense-tracker", // if public
    webapp: "https://expensetracker-demo.netlify.app/",
  },


  ];  