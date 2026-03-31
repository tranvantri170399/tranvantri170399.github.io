/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Tran Van Tri",
  title: "Hi all, I'm Tri",
  subTitle: emoji(
    "A passionate Fullstack Software Developer 🚀 with 5+ years of experience building applications, including POS systems for nail salon businesses. Experienced in Flutter mobile development, RESTful APIs, and SQL databases."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1z8V-3borL3nXAHBcRKCsxikbJzmiFq9a/view?usp=sharing",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/tranvantri170399",
  linkedin: "https://www.linkedin.com/in/tri-tran-2baa821b3/",
  gmail: "tranvantri.170399@gmail.com",
  // gitlab: "https://gitlab.com/tranvantri170399", // Uncomment if you have GitLab
  // facebook: "https://www.facebook.com/tranvantri.170399", // Uncomment if you want to add Facebook
  // medium: "https://medium.com/@tranvantri170399", // Uncomment if you have Medium
  // Instagram, Twitter and Kaggle are also supported in the links!
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "FULLSTACK SOFTWARE DEVELOPER WITH EXPERTISE IN MOBILE & WEB DEVELOPMENT",
  skills: [
    emoji(
      "⚡ Develop cross-platform mobile applications using Flutter for Android and iOS"
    ),
    emoji("⚡ Build robust RESTful APIs and backend services with Java/Spring Boot"),
    emoji(
      "⚡ Create responsive web applications using Vue.js, ReactJS and modern JavaScript"
    ),
    emoji(
      "⚡ Design and optimize SQL databases with MySQL, PostgreSQL and SQL Server"
    ),
    emoji(
      "⚡ Implement end-to-end systems from frontend UI to backend services"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "vuejs",
      fontAwesomeClassname: "fab fa-vuejs"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "flutter",
      fontAwesomeClassname: "fas fa-mobile-alt"
    },
    {
      skillName: "android",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "apple",
      fontAwesomeClassname: "fab fa-apple"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "spring",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "mysql",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "kotlin",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "FPT Polytechnic College",
      logo: require("./assets/images/FPT_Polytechnic.png"),
      subHeader: "Bachelor of Software Engineering",
      duration: "August 2018 - January 2021",
      desc: "GPA: 8.0/10. Students with Good Academic Records (2018-2021)",
      descBullets: [
        "Focused on Software Engineering and Web Development",
        "Strong foundation in programming languages and database management"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Mobile Development",
      progressPercentage: "95%"
    },
    {
      Stack: "Backend Development",
      progressPercentage: "85%"
    },
    {
      Stack: "Frontend Development",
      progressPercentage: "80%"
    },
    {
      Stack: "Database Management",
      progressPercentage: "75%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full-Stack Developer",
      company: "Level 3 Tek",
      companylogo: require("./assets/images/level3tek.jpg"),
      date: "January 2021 – February 2026",
      desc: "Developed and maintained POS application for nail salons using Flutter, implemented native Android modules in Kotlin with MVVM architecture.",
      descBullets: [
        "Released and maintained apps on Google Play and Apple App Store",
        "Implemented native iOS features and platform-specific functionality through Swift integration",
        "Integrated Bluetooth receipt printers and iOS device capabilities",
        "Built POS features: appointment booking, billing, receipt printing, payment management",
        "Implemented state management using Provider, Bloc, and GetX",
        "Debugged and enhanced Java-based backend APIs, improving data flow and system reliability"
      ]
    },
    {
      role: "Java Developer",
      company: "Education Management System Project",
      companylogo: require("./assets/images/educationSystem.png"),
      date: "August 2020 – October 2020",
      desc: "Built web application using Spring Boot with SQL Server and Hibernate database.",
      descBullets: [
        "Developed backend services using Spring Boot framework",
        "Implemented database using SQL Server and Hibernate ORM",
        "Created frontend using HTML5, CSS3, Bootstrap, and JavaScript"
      ]
    },
    {
      role: "Front-End Developer Intern",
      company: "Datviet Software",
      companylogo: require("./assets/images/datviet.png"),
      date: "August 2020 – October 2020",
      desc: "Built a website sales MEKO using modern web technologies.",
      descBullets: [
        "Developed responsive frontend using HTML, CSS, Bootstrap, and JavaScript",
        "Implemented e-commerce features and user interface components"
      ]
    },
    {
      role: "Tutor - SQL Server",
      company: "FPT Polytechnic College",
      logo: require("./assets/images/FPT_Polytechnic.png"),
      date: "January 2020 – April 2020",
      desc: "Teaching Assistant for SQL Server courses.",
      descBullets: [
        "Supported students in learning SQL Server database concepts",
        "Assisted with database design and query optimization"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "MAJOR PROJECTS THAT I HELPED TO CREATE AND MAINTAIN",
  projects: [
    {
      image: require("./assets/images/posSystem.webp"), // Temporary using existing image
      projectName: "POS System for Nail Salons",
      projectDesc: "A comprehensive Point of Sale system built with Flutter for nail salon businesses, featuring appointment booking, payment processing, and receipt printing.",
      footerLink: [
        {
          name: "View Project",
          url: "https://www.level3tek.com/" // Update with actual project link
        }
      ]
    },
    {
      image: require("./assets/images/educationSystem.png"),
      projectName: "Education Management System",
      projectDesc: "Web-based education management system built with Spring Boot, featuring student management, course tracking, and administrative tools.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/tranvantri170399" // Update with actual project link
        }
      ]
    },
    {
      image: require("./assets/images/thiet-ke-landing-page-spa-2.jpg"),
      projectName: "MEKO E-commerce Platform",
      projectDesc: "E-commerce website for MEKO sales, built with modern frontend technologies and responsive design.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/tranvantri170399" // Update with actual project link
        }
      ]
    }
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Academic Excellence and Professional Achievements",

  achievementsCards: [
    {
      title: "Students with Good Academic Records",
      subtitle:
        "Recognized for outstanding academic performance at FPT Polytechnic College from 2018-2021 with GPA of 8.0/10.",
      image: require("./assets/images/codeInLogo.webp"), // Temporary using existing image
      imageAlt: "FPT Academic Achievement",
      footerLink: [
        {
          name: "Certificate",
          url: "#" // Update with actual certificate link
        }
      ]
    },
    {
      title: "Full-Stack Development Excellence",
      subtitle:
        "Successfully delivered multiple full-stack projects including POS systems, e-commerce platforms, and education management systems.",
      image: require("./assets/images/googleAssistantLogo.webp"), // Temporary using existing image
      imageAlt: "Full-Stack Development",
      footerLink: [
        {
          name: "View Projects",
          url: "https://github.com/tranvantri170399"
        }
      ]
    },
    {
      title: "Mobile App Development",
      subtitle: "Published and maintained mobile applications on both Google Play Store and Apple App Store with positive user feedback.",
      image: require("./assets/images/pwaLogo.webp"), // Temporary using existing image
      imageAlt: "Mobile Development",
      footerLink: [
        {
          name: "App Store",
          url: "#" // Update with actual app store link
        },
        {
          name: "Google Play",
          url: "#" // Update with actual play store link
        }
      ]
    }
  ],
  display: false
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Interested in collaboration or have a project in mind? Feel free to reach out!",
  number: "+84-968866851",
  email_address: "tranvantri.170399@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "tranvantri170399", //Replace with your twitter username without @
  display: false // Set to true if you want to display Twitter section
};

const isHireable = true; // Set true if you are looking for a job

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
