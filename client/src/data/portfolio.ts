/**
 * Signal & Structure design reminder: keep content factual, project-led, and
 * calmly technical. Update personal links, the profile asset, and portfolio
 * information here rather than in individual pages.
 */

export type ProjectCategory =
  | "Backend"
  | "Full-Stack"
  | "AI / ML"
  | "Computer Vision"
  | "NLP"
  | "Frontend"
  | "Other";

export type Project = {
  title: string;
  slug: string;
  category: ProjectCategory;
  eyebrow: string;
  description: string;
  technologies: string[];
  github: string;
  liveDemo: string | null;
  image: string;
  featured: boolean;
  goal?: string;
  solution?: string;
  features?: string[];
  approach?: string;
  learned?: string;
  evidence?: Array<{ label: string; detail: string }>;
};

export const personal = {
  name: "Suman Karki",
  initials: "SK",
  title: "Full-Stack Developer & AI/ML Enthusiast",
  shortTitle: "Full-Stack Developer",
  secondaryTitle: "Java • Spring Boot • React • Node.js • Python",
  heroLabel: "FULL-STACK DEVELOPER · AI/ML ENTHUSIAST",
  heroStatement: "I build web applications, backend systems, and intelligent software.",
  intro:
    "I’m Suman Karki, a Computer Science student and full-stack developer working across Java, Spring Boot, React, Node.js, Python, databases, and machine learning.",
  about: [
    "I’m a Computer Science student and full-stack developer with experience building web applications, backend systems, and machine learning projects.",
    "My current focus is Java and Spring Boot backend development, where I’m interested in REST APIs, authentication, microservices, database design, and scalable application architecture.",
    "I’ve also worked with the MERN stack, Node.js, Express.js, MongoDB, PostgreSQL, Python, data science, machine learning, deep learning, computer vision, and NLP.",
  ],
  // Replace this single URL if Suman updates the profile portrait in future.
  profileImage: "/assets/original/suman-profile-color.png",
  profileImageNote: "Color editorial portrait treatment based on Suman’s supplied photo.",
};

export const social = {
  github: "https://github.com/sumankarkii897",
  linkedin: "https://www.linkedin.com/in/suman-karki-a6967825a",
  email: "sumankarkii897@gmail.com",
};

export const education = {
  degree: "BSc. CSIT",
  school: "Tribhuvan University",
  period: "2022 — 2026",
};

export const experience = [
  {
    title: "Data Science Internship",
    company: "Index IT Hub",
    duration: "3 months",
    dates: "[DATA SCIENCE START DATE] — [DATA SCIENCE END DATE]",
    focus: ["Data Science", "Python", "Data Analysis", "Machine Learning", "Deep Learning", "Artificial Intelligence"],
    responsibilities: ["Worked with Python and data science workflows.", "Worked on data analysis / machine learning related tasks."],
  },
  {
    title: "Vue.js / Nuxt.js Internship",
    company: "Saauzi Smart Solutions Pvt. Ltd.",
    duration: "3 months",
    dates: "[VUE.JS START DATE] — [VUE.JS END DATE]",
    focus: ["Vue.js", "Nuxt.js", "Frontend Development", "Web Applications"],
    responsibilities: ["Developed frontend interfaces using Vue.js and Nuxt.js.", "Worked on web application/frontend development."],
  },
];

export const skills = [
  {
    name: "Backend Engineering",
    index: "01",
    items: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Cloud",
      "REST APIs",
      "Microservices",
      "JPA / Hibernate",
      "Node.js",
      "Express.js",
    ],
  },
  {
    name: "Frontend",
    index: "02",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite", "Vue.js", "Nuxt.js"],
  },
  {
    name: "Databases",
    index: "03",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    name: "AI / Machine Learning",
    index: "04",
    items: [
      "Python",
      "Data Science",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
      "TensorFlow",
      "Keras",
      "YOLOv8",
      "SVM",
      "Streamlit",
    ],
  },
  {
    name: "Tools",
    index: "05",
    items: ["Git", "GitHub", "Docker", "Postman", "IntelliJ IDEA"],
  },
];

export const projectVisuals = {
  systems: "/assets/original/backend-system-visual.webp",
  vision: "/assets/original/vision-lab-visual.webp",
};

export const projects: Project[] = [
  // {
  //   title: "FinFlow",
  //   slug: "finflow",
  //   category: "Full-Stack",
  //   eyebrow: "Full-Stack / Backend Engineering",
  //   description: "A full-stack fintech application built with Spring Boot and React.",
  //   technologies: ["Java", "Spring Boot", "Spring Security", "React", "MySQL", "JWT", "REST APIs"],
  //   github: "https://github.com/sumankarkii897/FinFlow",
  //   liveDemo: null,
  //   image: projectVisuals.systems,
  //   featured: true,
  //   goal: "Build a full-stack fintech application with a secure backend foundation and a React interface.",
  //   solution: "FinFlow combines Spring Boot and React for a full-stack application centered on Java.",
  //   features: [
  //     "Authentication and authorization",
  //     "JWT-based security",
  //     "Account management and transactions",
  //     "Password reset and email notifications",
  //     "Exception handling and secure backend architecture",
  //   ],
  //   approach: "Spring Boot, Spring Security, JWT, MySQL, REST APIs, and React are used across the application.",
  //   learned: "An active full-stack project that concentrates backend security, application structure, and Java-focused development.",
  //   evidence: [
  //     { label: "Secure flows", detail: "Authentication, authorization, JWT, password reset, and email notifications are within the stated project scope." },
  //     { label: "Application domain", detail: "Account management and transactions define the core fintech feature set." },
  //     { label: "System layers", detail: "Spring Boot, Spring Security, MySQL, REST APIs, and React connect the backend and interface concerns." },
  //     { label: "Repository context", detail: "The public repository is the source for implementation detail; no usage or performance metrics are asserted here." },
  //   ],
  // },
  {
  title: "FinFlow",
  slug: "finflow",
  category: "Full-Stack",
  eyebrow: "Full-Stack / Fintech Application",
  description:
    "A full-stack fintech application built with Spring Boot and React for secure account management, authentication, and financial transactions.",
  technologies: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "React",
    "MySQL",
    "JWT",
    "REST APIs"
  ],
  github: "https://github.com/sumankarkii897/FinFlow",
  liveDemo: "https://finflow-frontend-delta.vercel.app/",
  image: projectVisuals.systems,
  featured: true,
  goal:
    "Build a secure full-stack fintech application with authentication, account management, transactions, and role-based access control.",
  solution:
    "FinFlow combines a Spring Boot backend with a React frontend to provide secure authentication, account management, financial transactions, and administrative functionality.",
  features: [
    "User registration and authentication",
    "JWT-based authentication and authorization",
    "Role-based access control",
    "Account management",
    "Deposit, withdrawal, and fund transfer",
    "Transaction history and pagination",
    "Password reset and email notifications",
    "Profile management with image upload",
    "Admin and auditor functionality",
    "Secure REST API architecture"
  ],
  approach:
    "The application uses Spring Boot, Spring Security, JWT, MySQL, REST APIs, and React. The backend handles authentication, authorization, account operations, transactions, and business logic, while the React frontend provides the user interface.",
  learned:
    "Completed as a full-stack fintech project focused on secure backend development, REST API design, authentication, database relationships, transaction workflows, and React frontend integration.",
  evidence: [
    {
      label: "Authentication",
      detail:
        "JWT-based authentication and Spring Security are used to secure application access and protect API endpoints."
    },
    {
      label: "Financial operations",
      detail:
        "The application supports account management, deposits, withdrawals, transfers, and transaction history."
    },
    {
      label: "Authorization",
      detail:
        "Role-based access control separates functionality for different application roles."
    },
    {
      label: "Full-stack architecture",
      detail:
        "React provides the frontend interface while Spring Boot exposes REST APIs backed by MySQL."
    },
    {
      label: "Deployment",
      detail:
        "The React frontend is deployed on Vercel and is available through the live demo."
    }
  ]
},
  {
    title: "Spring Boot Microservices",
    slug: "spring-boot-microservices",
    category: "Backend",
    eyebrow: "Backend / Microservices",
    description: "A project exploring backend architecture and microservices with Spring Boot and Spring Cloud.",
    technologies: ["Java", "Spring Boot", "Spring Cloud", "Microservices", "REST APIs"],
    github: "https://github.com/sumankarkii897/springboot-microservices-project",
    liveDemo: null,
    image: "",
    featured: true,
    goal: "Explore backend architecture and microservices with Spring Boot.",
    solution: "A Spring Boot and Spring Cloud project focused on microservices and REST APIs.",
    evidence: [
      { label: "Focus", detail: "The supplied project information centers on Java, Spring Boot, Spring Cloud, microservices, and REST APIs." },
      { label: "Repository context", detail: "Additional service-specific behavior should be documented from the repository before being added as a portfolio claim." },
    ],
  },
  {
  title: "E-Commerce Backend API",
  slug: "ecommerce-backend-api",
  category: "Backend",
  eyebrow: "Backend / Spring Boot",
  description:
    "A production-style e-commerce REST API built with Spring Boot, featuring JWT authentication, role-based authorization, product and category management, shopping carts, order processing, payment integration, and Cloudinary image uploads.",
  technologies: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "JWT",
    "Spring Data JPA",
    "Hibernate",
    "MySQL",
    "Docker",
    "Cloudinary",
    "Swagger",
    "Maven"
  ],
  github: "https://github.com/sumankarkii897/ecommere_backend_springboot",
  liveDemo:
    "https://ecommere-backend-springboot.onrender.com/api/v1/swagger-ui/index.html",
  image: projectVisuals.systems,
  featured: true,
  goal:
    "Build a secure and production-style backend for an e-commerce platform with authentication, product management, cart operations, order processing, and payment workflows.",
  solution:
    "Developed a layered Spring Boot REST API with JWT-based authentication, role-based access control, CRUD operations for products and categories, shopping cart and order management, payment integration, Cloudinary image uploads, validation, exception handling, and interactive Swagger documentation.",
  approach:
    "The application uses a Controller-Service-Repository architecture with Spring Data JPA and Hibernate for persistence, Spring Security and JWT for stateless authentication and authorization, Cloudinary for image storage, Docker for containerization, and Render for cloud deployment.",
  evidence: [
    {
      label: "Authentication",
      detail:
        "JWT-based stateless authentication with BCrypt password encryption and Admin/User role-based authorization."
    },
    {
      label: "E-Commerce features",
      detail:
        "Includes product and category management, product search, pagination and sorting, shopping cart operations, order placement, order history, and order status management."
    },
    {
      label: "Integrations",
      detail:
        "Integrates Cloudinary for product image storage and provides a payment API with order verification."
    },
    {
      label: "Deployment",
      detail:
        "Dockerized Spring Boot application deployed on Render with interactive Swagger/OpenAPI documentation."
    }
  ],
},
{
  title: "Hospital Management System",
  slug: "hospital-management-system",
  category: "Backend",
  eyebrow: "Backend / Spring Boot",
  description:
    "A hospital management backend built with Spring Boot, providing secure REST APIs for managing hospital data and operations.",
  technologies: [
    "Java",
    "Spring Boot",
    "Spring Data JPA",
    "Hibernate",
    "Spring Security",
    "JWT",
    "MySQL",
    "ModelMapper",
    "REST APIs"
  ],
  github: "https://github.com/sumankarkii897/Hospital-Management-System",
  liveDemo: null,
  image: "",
  featured: false,
  goal:
    "Build a backend system for managing hospital operations using a structured Spring Boot application and relational database.",
  solution:
    "Developed a Spring Boot REST API using Spring Data JPA and MySQL for persistence, with Spring Security and JWT-based authentication for securing application access.",
  approach:
    "The application follows a layered backend architecture using Spring Boot, Spring Data JPA, ModelMapper, MySQL, and Spring Security. JWT is used for authentication and authorization, while REST APIs expose the application's functionality.",
  evidence: [
    {
      label: "Backend",
      detail:
        "Built with Java 21 and Spring Boot using Spring Data JPA and REST APIs."
    },
    {
      label: "Database",
      detail:
        "Uses MySQL with Hibernate/JPA for relational data persistence."
    },
    {
      label: "Security",
      detail:
        "Includes Spring Security and JWT-based authentication and authorization."
    },
    {
      label: "Architecture",
      detail:
        "Uses a structured Spring Boot backend with ModelMapper for object mapping between application models."
    }
  ],
},
  {
    title: "YOLOv8 Object Detection",
    slug: "yolov8-object-detection",
    category: "Computer Vision",
    eyebrow: "AI / Computer Vision",
    description: "Computer vision application for video object detection using YOLOv8 with annotated outputs and report generation.",
    technologies: ["Python", "YOLOv8", "Computer Vision", "Streamlit", "Unsplash API"],
    github: "https://github.com/sumankarkii897/Object_Detection_YOLOv8",
    liveDemo: null,
    image: projectVisuals.vision,
    featured: true,
    goal: "Create a machine-learning utility for video object detection.",
    solution: "A Streamlit web application using YOLOv8 for video object detection, annotated output, CSV reports, and automated image dataset generation using the Unsplash API.",
    features: ["YOLOv8 video object detection", "Annotated output", "CSV reports", "Automated image dataset generation"],
    approach: "Python, YOLOv8, Streamlit, computer vision, and the Unsplash API.",
    evidence: [
      { label: "Detection workflow", detail: "The project describes YOLOv8 video object detection and annotated outputs." },
      { label: "Outputs", detail: "CSV reporting and automated image dataset generation using the Unsplash API are part of the stated utility." },
    ],
  },
  {
    title: "Pneumonia Detection using CNN",
    slug: "pneumonia-detection-cnn",
    category: "AI / ML",
    eyebrow: "Deep Learning",
    description: "Deep learning application for pneumonia detection from chest X-ray images using CNN models.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "Streamlit", "Deep Learning"],
    github: "https://github.com/sumankarkii897/Pneumonia-Detection-CNN",
    liveDemo: null,
    image: "",
    featured: false,
    goal: "Explore CNN-based chest X-ray prediction through a Streamlit interface.",
    solution: "A TensorFlow/Keras CNN-based pneumonia detection system with a Streamlit interface for chest X-ray prediction.",
    approach: "Python, TensorFlow, Keras, CNN, and Streamlit.",
    evidence: [
      { label: "Model scope", detail: "The repository describes a TensorFlow/Keras CNN-based system with a Streamlit chest X-ray prediction interface." },
      { label: "Important constraint", detail: "This portfolio does not make medical-accuracy or clinical-use claims for the project." },
    ],
  },
 {
  title: "Nepali Sentiment Analysis with SVM",
  slug: "nepali-sentiment-analysis-svm",
  category: "NLP",
  eyebrow: "Machine Learning / NLP",
  description:
    "A machine learning project for classifying Nepali-language sentences into positive, neutral, and negative sentiment categories using Support Vector Machines.",
  technologies: [
    "Python",
    "Pandas",
    "Scikit-learn",
    "SVM",
    "NLP",
    "TF-IDF",
    "Indic NLP"
  ],
  github: "https://github.com/sumankarkii897/Sentimental_Analysis",
  liveDemo: null,
  image: "",
  featured: false,
  goal:
    "Build a machine learning pipeline for classifying Nepali-language text into positive, neutral, and negative sentiment categories.",
  solution:
    "Implemented a text classification pipeline using data cleaning, tokenization, stop-word processing, TF-IDF feature extraction, class-weight balancing, and a Support Vector Machine classifier.",
  approach:
    "The project uses nearly 4,200 labeled Nepali sentences. Text is preprocessed and tokenized with Indic NLP, transformed into TF-IDF features, and classified using a Support Vector Machine with class-weight balancing.",
  evidence: [
    {
      label: "Dataset",
      detail:
        "Nearly 4,200 labeled Nepali-language sentences categorized as positive, neutral, or negative."
    },
    {
      label: "Model",
      detail:
        "Support Vector Machine trained on TF-IDF text features with class-weight balancing."
    },
    {
      label: "Accuracy",
      detail:
        "Achieved 81% classification accuracy on the project evaluation."
    },
    {
      label: "Evaluation",
      detail:
        "Model evaluation includes accuracy, precision, recall, and F1-score."
    }
  ],
}
  ,
  {
    title: "Movie Recommendation System",
    slug: "movie-recommendation-system",
    category: "AI / ML",
    eyebrow: "Machine Learning",
    description: "Content-based movie recommendation system using Python, Streamlit, TMDb metadata, and poster retrieval through the TMDb API.",
    technologies: ["Python", "Streamlit", "TMDb API", "TF-IDF", "Cosine Similarity"],
    github: "https://github.com/sumankarkii897/Movie_Recommendation_System",
    liveDemo: null,
    image: "",
    featured: false,
    goal: "Recommend movies similar to a selected title using movie metadata.",
    solution: "A content-based Python and Streamlit recommendation workflow using movie genres, keywords, cast, and crew metadata.",
    features: ["Case-insensitive movie search", "TMDb poster retrieval", "Top-ten recommendations", "Streamlit web interface"],
    approach: "Relevant movie metadata is combined into tags, vectorized with TF-IDF, and compared using cosine similarity.",
    evidence: [
      { label: "Metadata", detail: "The repository identifies genres, keywords, top cast, crew, and overview as the source features for recommendations." },
      { label: "Recommendation flow", detail: "The stated implementation uses TF-IDF and cosine similarity to find related titles." },
    ],
  },
  {
    title: "Movie Sentiment Analyzer",
    slug: "movie-sentiment-analyzer",
    category: "NLP",
    eyebrow: "Machine Learning / NLP",
    description: "Sentiment-analysis application for classifying movie reviews or text as positive or negative with Python, NLTK, and Streamlit.",
    technologies: ["Python", "NLTK", "Naive Bayes", "Streamlit", "Sentiment Analysis"],
    github: "https://github.com/sumankarkii897/movie-sentiment-analyzer",
    liveDemo: null,
    image: "",
    featured: true,
    goal: "Explore an approachable text-classification workflow for movie reviews and short input text.",
    solution: "A Streamlit application built around NLTK movie-review data and a Naive Bayes classifier.",
    features: ["Positive or negative sentiment prediction", "NLTK movie-review dataset", "Tokenization and stopword removal", "Interactive Streamlit testing interface"],
    approach: "Python, NLTK, a Naive Bayes classifier, joblib, and Streamlit form the documented project stack.",
    evidence: [
      { label: "Classifier", detail: "The README identifies an NLTK Naive Bayes classifier trained on the NLTK movie-review dataset." },
      { label: "User interaction", detail: "The Streamlit interface enables direct testing with a movie review or new text sentence." },
    ],
  },
  {
    title: "Company Incorporation Tool",
    slug: "company-incorporation-tool",
    category: "Full-Stack",
    eyebrow: "Full-Stack / Business Workflow",
    description: "Full-stack company-incorporation application for company and shareholder management with an admin dashboard.",
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "REST APIs"],
    github: "https://github.com/sumankarkii897/company-incorporation-tool",
    liveDemo: null,
    image: "",
    featured: false,
    goal: "Streamline company-incorporation records and shareholder administration in a full-stack web application.",
    solution: "A React frontend and Node.js/Express backend connected to relational storage for company and shareholder data.",
    features: ["Create and manage company records", "Add and manage company shareholders", "Admin dashboard", "RESTful API architecture"],
    approach: "React, Vite, Tailwind CSS, Node.js, Express, and MySQL are listed in the public README.",
    evidence: [
      { label: "Frontend", detail: "The repository documents a React/Vite/Tailwind frontend with dedicated services and components." },
      { label: "Backend", detail: "The repository documents controllers, models, routes, and a Node.js/Express server using relational storage." },
    ],
  },
  {
    title: "URL Shortener App",
    slug: "url-shortener-app",
    category: "Full-Stack",
    eyebrow: "Full-Stack / API Engineering",
    description: "Full-stack URL shortener with authentication, protected analytics, click tracking, and rate limiting.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS", "Vite"],
    github: "https://github.com/sumankarkii897/url-shortener-app",
    liveDemo: null,
    image: "",
    featured: false,
    goal: "Build a short-link workflow with authentication, analytics, and guarded URL creation.",
    solution: "A React frontend and Express/MongoDB backend with JWT-authenticated APIs for URL shortening and analytics.",
    features: ["Authentication and JWT tokens", "Short-link creation", "Protected analytics", "Click history and source tracking", "Rate limiting"],
    approach: "The README documents a Node.js/Express/MongoDB/JWT backend and a React/Tailwind/Vite frontend.",
    evidence: [
      { label: "API scope", detail: "The repository documents routes for registration, login, link shortening, analytics, and redirects." },
      { label: "Guardrails", detail: "Rate limiting, password hashing, token expiration, and protected analytics are documented in the README." },
    ],
  },
  {
    title: "Human Activity Recognition",
    slug: "human-activity-recognition",
    category: "AI / ML",
    eyebrow: "Machine Learning",
    description: "Machine-learning project for activity recognition using sensor data and a Random Forest model trained on the UCI HAR dataset.",
    technologies: ["Python", "Random Forest", "UCI HAR Dataset", "Machine Learning"],
    github: "https://github.com/sumankarkii897/human-activity-recognition",
    liveDemo: null,
    image: "",
    featured: false,
    goal: "Explore activity prediction from sensor data.",
    solution: "A Random Forest workflow with preprocessing, evaluation, predictions, and saved model/scaler artifacts for future deployment.",
  },
  {
    title: "Spam Email Detector",
    slug: "spam-email-detector",
    category: "NLP",
    eyebrow: "Machine Learning / NLP",
    description: "Machine-learning email classifier using Python, scikit-learn, Logistic Regression, and the Spambase dataset.",
    technologies: ["Python", "scikit-learn", "Logistic Regression", "Spambase", "Streamlit"],
    github: "https://github.com/sumankarkii897/Spam-Email-Detector",
    liveDemo: null,
    image: "",
    featured: false,
    goal: "Classify email as spam or not spam using a supervised machine-learning workflow.",
    solution: "A Python and scikit-learn Logistic Regression project with a Streamlit interface for interactive testing.",
  },
];

export const archiveProjects = [
  { title: "Bookstore", github: "https://github.com/sumankarkii897/Bookstore" },
  { title: "FullStack EMS", github: "https://github.com/sumankarkii897/FullStack-EMS" },
  { title: "jobPortal", github: "https://github.com/sumankarkii897/jobPortal" },
  { title: "Hotel Management Website", github: "https://github.com/sumankarkii897/HotelManagementWebsite" },
  { title: "E-commerce Backend Spring Boot", github: "https://github.com/sumankarkii897/ecommere_backend_springboot" },
  { title: "Hospital Management System", github: "https://github.com/sumankarkii897/Hospital-Management-System" },
  { title: "Bank Management System", github: "https://github.com/sumankarkii897/bank-management-system" },
  { title: "Chess Game", github: "https://github.com/sumankarkii897/ChessGame" },
  { title: "React Todo List", github: "https://github.com/sumankarkii897/react-todo-list" },
  { title: "Password Creator", github: "https://github.com/sumankarkii897/react-password-creator" },
  { title: "Nuxt application", github: "https://github.com/sumankarkii897/nuxt_app" },
  { title: "Bone Fracture Detection", github: "https://github.com/sumankarkii897/BoneFractureDetection" },
  { title: "CIFAR-10 Image Classification", github: "https://github.com/sumankarkii897/cifar10-image-classification" },
  { title: "Predefined Chatbot", github: "https://github.com/sumankarkii897/predefined-chatbot" },
];

export const buildFocus = [
  {
    index: "01",
    title: "Build",
    label: "Backend Systems",
    description: "A growing focus on backend architecture, secure APIs, and Java/Spring Boot applications.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Microservices", "REST APIs"],
  },
  {
    index: "02",
    title: "Engineer",
    label: "Full-Stack Applications",
    description: "Complete applications across React, Node.js, Express, and databases—designed to work as a whole.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL"],
  },
  {
    index: "03",
    title: "Explore",
    label: "Intelligent Applications",
    description: "Practical projects across data science, machine learning, computer vision, and natural language processing.",
    technologies: ["Python", "Machine Learning", "Deep Learning", "Computer Vision", "NLP"],
  },
];


