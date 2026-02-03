const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "Jan 20, 2026",
    title: "GSAP Explained: What It Is, Why It Matters, and How to Master It",
    image: "/images/blog1.png",
    link: "https://medium.com/@fahadasfaque0786/gsap-explained-what-it-is-why-it-matters-and-how-to-master-it-b489f8558cd4",
  },
  {
    id: 2,
    date: "Jan 21, 2026",
    title: "The Ultimate Guide to Mastering Three.js for 3D Development",
    image: "/images/blog3.png",
    link: "https://medium.com/@fahadasfaque0786/the-ultimate-guide-to-mastering-three-js-for-3d-development-35de2f0582ad",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    title:
      "Create a Stunning Liquid Effect Background in React (Using Three.js)",
    image: "/images/blog2.png",
    link: "https://medium.com/@fahadasfaque0786/create-a-stunning-liquid-effect-background-in-react-using-three-js-5a58aadd3852",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    category: "Styling",
    items: ["Tailwind", "CSS", "Material_UI", "ShadCN"],
  },
  {
    category: "language",
    items: ["Python", "C", "C++", "JAVA"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NextJS"],
  },
  {
    category: "Database",
    items: ["MongoDB", "SQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub"],
  },
  {
    category: "Other",
    items: ["GSAP", "Three.js", "Framer Motion"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/Fahadasfaque",
  },
  // {
  //   id: 2,
  //   text: "Platform",
  //   icon: "/icons/atom.svg",
  //   bg: "#4bcb63",
  //   link: "https://jsmastery.com/",
  // },
  // {
  //   id: 3,
  //   text: "Twitter/X",
  //   icon: "/icons/twitter.svg",
  //   bg: "#ff866b",
  //   link: "https://x.com/jsmasterypro",
  // },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/fahad-asfaque/",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Photos",
  },

  {
    id: 3,
    icon: "/icons/file1.svg",
    title: "Certificates",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Activities",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/me.jpg",
  },
  {
    id: 2,
    img: "/images/me4.jpeg",
  },
  {
    id: 3,
    img: "/images/me4.jpg",
  },
  {
    id: 4,
    img: "/images/me3.png",
  },
];

const Activities = [
  {
    id: 1,
    img: "/images/Activities1.jpg",
  },
  {
    id: 2,
    img: "/images/Activities2.png",
  },
  {
    id: 3,
    img: "/images/Activities3.jpg",
  },
  {
    id: 4,
    img: "/images/Activities4.jpg",
  },
];

const certificates = [
  {
    id: 1,
    img: "/images/Certificate.jpg",
  },
  {
    id: 2,
    img: "/images/Certificate1.png",
  },
  {
    id: 3,
    img: "/images/Certificate2.png",
  },
  {
    id: 4,
    img: "/images/Certificate3.png",
  },
  {
    id: 5,
    img: "/images/Certificate5.jpg",
  },
  {
    id: 6,
    img: "/images/Certificate4.jpg",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
  Activities,
  certificates,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    // {
    //   id: 5,
    //   name: "Nike Ecommerce Website Application",
    //   icon: "/images/folder.png",
    //   kind: "folder",
    //   position: "top-10 left-5", // icon position inside Finder
    //   windowPosition: "top-[50vh] right-20", // optional: Finder window position
    //   children: [
    //     {
    //       id: 1,
    //       name: "Nike Project.txt",
    //       icon: "/images/txt.png",
    //       kind: "file",
    //       fileType: "txt",
    //       position: "top-5 left-10",
    //       description: [
    //         "The Nike eCommerce website is a sleek and modern platform designed for shopping the latest Nike collections.",
    //         "Instead of a simple online store, it delivers an immersive experience with bold visuals, interactive product displays, and smooth navigation.",
    //         "Think of it like walking into a flagship Nike store—but right from your phone or laptop.",
    //         "It's built with Next.js and Tailwind, ensuring fast performance, responsive design, and a clean, premium look.",
    //       ],
    //     },
    //     {
    //       id: 2,
    //       name: "nike.com",
    //       icon: "/images/safari.png",
    //       kind: "file",
    //       fileType: "url",
    //       href: "https://youtu.be/fZdTYswuZjU?si=Awjl-pIst9e09_UU",
    //       position: "top-10 right-20",
    //     },
    //     {
    //       id: 4,
    //       name: "nike.png",
    //       icon: "/images/image.png",
    //       kind: "file",
    //       fileType: "img",
    //       position: "top-52 right-80",
    //       imageUrl: "/images/project-1.png",
    //     },
    //     {
    //       id: 5,
    //       name: "Design.fig",
    //       icon: "/images/plain.png",
    //       kind: "file",
    //       fileType: "fig",
    //       href: "https://google.com",
    //       position: "top-60 right-20",
    //     },
    //   ],
    // },

    // ▶ Project 2
    // {
    //   id: 6,
    //   name: "AI Resume Analyzer",
    //   icon: "/images/folder.png",
    //   kind: "folder",
    //   position: "top-52 right-80",
    //   windowPosition: "top-[70vh] right-20",
    //   children: [
    //     {
    //       id: 1,
    //       name: "AI Resume Analyzer Project.txt",
    //       icon: "/images/txt.png",
    //       kind: "file",
    //       fileType: "txt",
    //       position: "top-5 right-10",
    //       description: [
    //         "AI Resume Analyzer is a smart tool that helps you perfect your resume with instant feedback.",
    //         "Instead of guessing what recruiters want, you get AI-powered insights on keywords, formatting, and overall impact.",
    //         "Think of it like having a career coach—pointing out strengths, fixing weaknesses, and boosting your chances of landing interviews.",
    //         "It's built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
    //       ],
    //     },
    //     {
    //       id: 2,
    //       name: "ai-resume-analyzer.com",
    //       icon: "/images/safari.png",
    //       kind: "file",
    //       fileType: "url",
    //       href: "https://youtu.be/iYOz165wGkQ?si=R1hs8Legl200m0Cl",
    //       position: "top-20 left-20",
    //     },
    //     {
    //       id: 4,
    //       name: "ai-resume-analyzer.png",
    //       icon: "/images/image.png",
    //       kind: "file",
    //       fileType: "img",
    //       position: "top-52 left-80",
    //       imageUrl: "/images/project-2.png",
    //     },
    //     {
    //       id: 5,
    //       name: "Design.fig",
    //       icon: "/images/plain.png",
    //       kind: "file",
    //       fileType: "fig",
    //       href: "https://google.com",
    //       position: "top-60 left-5",
    //     },
    //   ],
    // },

    // ▶ Project 3
    {
      id: 7,
      name: "Blog application",
      icon: "/images/folder.png",
      kind: "folder", 
      position: "top-10 left-80",
      windowPosition: "top-[30vh] right-20",
      children: [
        {
          id: 1,
          name: "AI Powered Blog Application.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-1",
          description: [
            "Bloggy AI is a smart blogging website that makes writing easier by using artificial intelligence.",
            " It helps users create high-quality blog posts quickly by suggesting content and improving their writing. The platform also lets readers enjoy articles in a clean, beautiful layout while allowing them to comment and interact.",
            "For website owners, it provides a simple dashboard to manage all posts and comments effortlessly. Essentially, it removes the 'writer's block and handles the technical side of blogging so you can focus on sharing ideas.",
            "Instead of a traditional blog, it offers intelligent features like AI-assisted content generation, smart topic suggestions, and automated SEO optimization.",
          ],
        },
        {
          id: 2,
          name: "github_link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/Fahadasfaque/AI-Powered-Blog-Application.git",
          position: "top-5 right-70",
        },
        {
          id: 3,
          name: "Screenshot1.png",
          icon: "/images/Bloogy-1.png",
          kind: "file",
          fileType: "img",
          position: "top-5 right-35",
          imageUrl: "/images/Bloogy-1.png",
        },
        {
          id: 4,
          name: "Screenshot2.png",
          icon: "/images/Bloogy-2.png",
          kind: "file",
          fileType: "img",
          position: "top-5 right-5",
          imageUrl: "/images/Bloogy-2.png",
        },
        {
          id: 5,
          name: "Screenshot3.png",
          icon: "/images/Bloogy-3.png",
          kind: "file",
          fileType: "img",
          position: "top-40 right-100",
          imageUrl: "/images/Bloogy-3.png",
        },
        {
          id: 6,
          name: "Screenshot4.png",
          icon: "/images/Bloogy-4.png",
          kind: "file",
          fileType: "img",
          position: "top-40 right-60",
          imageUrl: "/images/Bloogy-4.png",
        },
        {
          id: 7,
          name: "Screenshot5.png",
          icon: "/images/Bloogy-5.png",
          kind: "file",
          fileType: "img",
          position: "top-40 right-20",
          imageUrl: "/images/Bloogy-5.png",
        },

        // {
        //   id: 5,
        //   name: "Design.fig",
        //   icon: "/images/plain.png",
        //   kind: "file",
        //   fileType: "fig",
        //   href: "https://google.com",
        //   position: "top-60 right-20",
        // },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5 cursor-pointer",
      imageUrl: "/images/me.jpg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-60 cursor-pointer",
      imageUrl: "/images/me5.jpeg",
    },
    {
      id: 3,
      name: "old-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80 cursor-pointer",
      imageUrl: "/images/me3.png",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-40 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/me.jpg",
      description: [
        "Hey! I’m Fahad 👋, a web developer who loves building clean, interactive websites that actually kaam karein properly.",
        "I mostly work with JavaScript, React, and Next.js, and I enjoy making things fast, smooth, aur thoda sa impressive.",
        "I care a lot about clean UI, good UX, and writing code jo baad mein khud mujhe bhi samajh aa jaye 😅",
        "When I’m not coding, you’ll probably find me late night layouts fix karte hue, chai ya coffee ke saath, ya phir koi new gadget bina soche samjhe order karte hue.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl:
        "https://png.pngtree.com/png-vector/20220401/ourmid/pngtree-day-web-master-oops-error-404-banner-support-internet-vector-png-image_24119436.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl:
        "https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
