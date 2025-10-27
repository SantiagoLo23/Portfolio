export const aboutData = {
  name: "Santiago Fernández López",
  title: "Mechatronics Engineer",
  bio: "Mechatronics Engineering student focused on programming with expertise in Python, C++, C#, and JavaScript. I'm characterized by leadership skills, teamwork, flexibility, and adaptability, which drive me to explore new areas with proactivity and curiosity. I seek to contribute to innovative projects that represent a technical challenge and foster continuous learning.",
  email: "santiagolopez20020523@gmail.com",
  phone: "+57 305-339-8361",
  location: "El Retiro, Antioquia, Colombia",
  linkedin: "http://www.linkedin.com/in/santiago-fernandez-lopez-",
  profilepic: "/images/profile.jpg",
  github: "https://github.com/SantiagoLo23",
  education: [
    {
      institution: "Universidad EIA",
      degree: "Mechatronics Engineering",
      gpa: "4.4 / 5.0",
      period: "2020 - 2025",
    },
    {
      institution: "Colegio Benedictino de Santa María",
      degree: "High School",
      gpa: "4.6 / 5.0",
      period: "2014 - 2019",
    },
  ],
  experience: [
    {
      company: "Kiwibot",
      position: "Maintenance Analyst",
      location:
        "San Francisco, Miami, Boston, Maine, Baltimore, Washington, USA",
      period: "Jul. 2024 - Dec. 2024",
      responsibilities: [
        "Participated in technical onboarding in Medellín, including training in welding, electronics, and mechanics for robot maintenance.",
        "Complete assembly of robots (mechanical and electronic) for clients like GXO, Intel, Amazon, and Nickelytics.",
        "Preventive and corrective maintenance of robots at events and universities (UMaine, Morgan, Howard, Curry, Framingham).",
        "Support in robotic fleet assembly lines (4F and 4E) and unit testing before deployment.",
        "Workspace organization and technical support in launching operations on university campuses.",
        "Personnel training in kitchens for robot use and problem-solving during operations.",
      ],
      achievements: [
        "Direct contribution to the successful launch of operations on Howard campus.",
        "Technical documentation of maintenance and configuration of robotic fleets.",
        "Quick adaptation to multicultural and technical environments in different cities.",
      ],
    },
  ],
  skills: {
    programming: ["Python", "C++", "C#", "JavaScript", "TypeScript"],
    frameworks: ["NestJS", "NodeJS", "React"],
    tools: ["Git", "GitHub", "Docker", "Linux CLI", "SSH"],
    embedded: ["Arduino", "PlatformIO", "NI Labview"],
    engineering: ["MATLAB", "Simulink", "Autodesk Inventor", "Multisim"],
    other: ["LaTeX", "OverLeaf", "VS Code", "Microsoft Office"],
  },
  languages: [
    { language: "English", level: "C2 (Native - TOEIC)" },
    { language: "Spanish", level: "Native" },
  ],
  achievements: [
    {
      title: "Leadership Recognition",
      organization: "Universidad EIA",
      year: "2024",
    },
    {
      title: "Student Program Representative",
      organization: "Universidad EIA",
      period: "2023 - 2024",
    },
    {
      title: "VIQC Slapshot Head Referee Certification",
      organization: "Vex IQ Competition",
      year: "2023",
    },
    {
      title: "VRC Spin Up Head Referee Certification",
      organization: "Vex U Robotics Competition",
      year: "2023",
    },
  ],
  References: [
    {
      name: "Georffrey Acevedo González",
      position: "Universidad EIA / Program Director",
      number: "+57 305-365-2005",
      email: "georffrey.acevedo@eia.edu.co",
    },
    {
      name: "Juan Jose Niño Cardenas",
      position: "Universidad EIA / Laboratory Assistant",
      number: "+57 301-768-6027",
      email: "juanjo.cardan@eia.edu.co",
    },
    {
      name: "Edgar Virgilio Rincón",
      position: "Universidad EIA / Mechatronics Professor",
      number: "+57 319-558-4744",
      email: "edgar.virgilio@eia.edu.co",
    },
  ],
};

export const projects = [
  {
    id: 1,
    title: "SPI Memory Protocol with ESP32",
    description:
      "Implementation of SPI communication between two ESP32 WROOM devices, where the slave device simulates a 32-byte memory with read, write, erase, fill, and sum operations.",
    technologies: ["PlatformIO", "Arduino", "C++", "SPI"],
    role: "Embedded Developer",
    achievements: [
      "Stable communication",
      "Modular design",
      "Successful testing of custom commands",
    ],
    github: "#",
    demo: "#",
    image: "/images/projects/spi-memory.jpg",
  },
  {
    id: 2,
    title: "Backend for Case and Victim Management",
    description:
      "Development of a RESTful API with NestJS to manage entities related to police cases, including victims, suspects, weapons, and detectives. Implementation of relationships, validations, and testing with Postman.",
    technologies: ["NestJS", "TypeScript", "Postman", "Node.js", "MongoDB"],
    role: "Backend Developer",
    achievements: [
      "Modular architecture",
      "Robust error handling",
      "Advanced search by name and family",
      "Integration with relational database",
    ],
    github: "#",
    demo: "#",
    image: "/images/projects/backend-api.jpg",
  },
  {
    id: 3,
    title: "GUI with OpenCV for Piece Detection",
    description:
      "Creation of a Python GUI with OpenCV that shows real-time video, piece detection in the center of the frame, counting by type, and result visualization.",
    technologies: ["Python", "OpenCV", "Tkinter"],
    role: "GUI Developer",
    achievements: [
      "Functional interface with custom resolution",
      "Computer vision integration",
    ],
    github: "#",
    demo: "#",
    image: "/images/projects/opencv-gui.jpg",
  },
  {
    id: 4,
    title: "Server Infrastructure with Docker and SSH",
    description:
      "Configuration of a server network using old computers connected via SSH, with Docker containers to facilitate communication and service deployment.",
    technologies: ["Docker", "SSH", "Linux", "Git"],
    role: "System Administrator / Junior DevOps",
    achievements: [
      "Functional server network reusing obsolete hardware",
      "Deployment automation",
      "Improved distributed testing efficiency",
    ],
    github: "#",
    demo: "#",
    image: "/images/projects/docker-infrastructure.jpg",
  },
  {
    id: 5,
    title: "Vehicle Classification with AI (Cars vs Trucks)",
    description:
      "Development of an artificial intelligence system capable of differentiating between cars and trucks using computer vision and deep learning techniques. The model was trained with labeled images and evaluated in real-time.",
    technologies: ["Python", "OpenCV", "TensorFlow", "Keras", "NVIDIA CUDA"],
    role: "Computer Vision Developer",
    achievements: [
      "Successful implementation of high-precision classification model",
      "GPU-accelerated training",
      "Real-time camera integration",
      "Result visualization in graphical interface",
    ],
    github: "#",
    demo: "#",
    image: "/images/projects/vehicle-ai.jpg",
  },
];

export const hobbies = [
  {
    id: 1,
    title: "AI Experiments",
    description:
      "I enjoy building small AI tools and assistants just to test new ideas — from chatbots to voice-controlled systems. It’s my favorite way to keep learning about machine learning and automation.",
    importance:
      "Exploring AI for fun helps me stay creative and discover new ways to merge technology with real-life applications.",
    image: "/images/hobbies/ai_experiments.jpg",
  },
  {
    id: 2,
    title: "Computer Vision",
    description:
      "I like experimenting with artificial vision projects — teaching computers to understand images and recognize objects using my laptop’s camera.",
    importance:
      "These side projects improve my problem-solving mindset and sharpen my coding and analytical thinking.",
    image: "/images/hobbies/computer_vision.jpg",
  },
  {
    id: 3,
    title: "DIY Electronics",
    description:
      "I often tinker with circuits, sensors, and microcontrollers just to see what I can make work together. I enjoy debugging hardware and learning through trial and error.",
    importance:
      "Hands-on experimentation with hardware keeps my mechatronics skills sharp and fuels my curiosity for how things really work.",
    image: "/images/hobbies/diy_electronics.jpg",
  },
  {
    id: 4,
    title: "Playing Guitar",
    description:
      "Music has always been a way for me to unwind. I enjoy playing guitar, exploring different genres, and occasionally composing short riffs.",
    importance:
      "Playing guitar balances my technical side with creativity, helping me relax and stay inspired.",
    image: "/images/hobbies/guitar.jpg",
  },
  {
    id: 5,
    title: "Playing Video Games",
    description:
      "I enjoy playing video games, as they challenge my ability to think critically, plan ahead, and adapt to new situations.",
    importance:
      "Gaming strengthens my problem-solving mindset and inspires me to explore how music, scenery, narratives and gameplay mechanics influence user experience.",
    image: "/images/hobbies/video_games.jpg",
  },
];
