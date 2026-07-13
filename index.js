const logo = {
  html: "skills logo/html-5.png",
  css: "skills logo/css-3.png",
  js: "skills logo/js.png",
  python: "skills logo/python.png",
  pandas: "skills logo/icons8-pandas-48.png",
  numpy: "skills logo/icons8-numpy-48.png",
  matplotlib: "skills logo/icons8-matplotlib-48.png",
  scikitlearn: "skills logo/scikit-learn.png",
  streamlit: "skills logo/Streamlit.png",
};

const projects = {
  ai: {
    name: "AI Datalyze",
    overview: `An AI-powered web application designed to simplify data analysis and machine learning for users without requiring extensive programming knowledge. 
      The application enables users to upload datasets, explore insights, clean data, create visualizations, and generate predictions through an interactive interface.`,
    features: [
      "Upload CSV and Excel datasets ",
      "Data preview and summary",
      "Missing value detection and handling",
      "Interactive data visualizations",
      "Machine learning model training",
      "Regression and classification predictions",
      "Download processed datasets",
    ],
    techStack: [
      "python",
      "pandas",
      "numpy",
      "matplotlib",
      "scikitlearn",
      "streamlit",
    ],
    screenshots: [
      "project-ss/ai/ai-home.png",
      "project-ss/ai/ai-perview.png",
      "project-ss/ai/ai-summary.png",
      "project-ss/ai/ai-visualization.png",
      "project-ss/ai/ai-prediction-1.png",
      "project-ss/ai/ai-prediction-2.png",
    ],
    liveLink: "https://ai-datalyze.streamlit.app/",
    githubLink: "https://github.com/Akashram2007/AI-Datalyze",
  },

  chat: {
    name: "Chat Application",
    overview: `A desktop-based real-time group chat application that enables multiple users to communicate over a local network. 
      The application provides an intuitive graphical interface and supports simultaneous messaging using socket programming.`,
    features: [
      "Multi-user group chat",
      "Real-time messaging",
      "Graphical user interface",
      "Client-server architecture",
      "Multithreaded communication",
      "User-friendly interface",
    ],
    techStack: ["python"],
    screenshots: [
      "project-ss/chatapp/chat-login.png",
      "project-ss/chatapp/chat-msg.png",
    ],
    liveLink: null,
    githubLink: "https://github.com/Akashram2007/tkinter-chat-app",
  },

  portfolio: {
    name: "Portfolio",
    overview: `A modern and responsive portfolio website developed to showcase my skills, projects, certifications, and achievements. 
      The website provides recruiters with an overview of my technical background and development experience.`,
    features: [
      "Responsive design",
      "Interactive user interface",
      "Smooth scrolling navigation",
      "Project showcase",
      "Skills and certifications",
      "Contact section",
    ],
    techStack: ["html", "css", "js"],
    screenshots: [
      "project-ss/portfolio/home-page.png",
      "project-ss/portfolio/about-page.png",
      "project-ss/portfolio/skills-page.png",
      "project-ss/portfolio/projects-page.png",
      "project-ss/portfolio/certificates-page.png",
      "project-ss/portfolio/contact-page.png",
    ],
    liveLink: "https://akashram2007.github.io/Portfolio/",
    githubLink: "https://github.com/Akashram2007/Portfolio",
  },
};

const certificates = {
  dataScience: {
    title: "Python for Data Science",
    url: "certificats/data-science.png",
    organization: "NPTEL - IIT Madras",
    duration: "4 Weeks",
    year: 2025,
    score: "67%",
    skillGained: [
      "Python Programming",
      "NumPy & Pandas",
      "Data Analysis",
      "Data Visualization",
      "Data Preprocessing",
    ],
  },
  dsa: {
    title: "Programming, Data Structures and Algorithms using Python",
    url: "certificats/dsa.png",
    organization: "NPTEL - IIT Madras",
    duration: "8 Weeks",
    year: 2026,
    score: "61%",
    skillGained: [
      "Python Programming",
      "Data Structures",
      "Algorithms",
      "Recursion",
      "Searching & Sorting",
    ],
  },
  pythonIntern: {
    title: "Python Developer Internship",
    url: "certificats/python-intern.png",
    organization: "Elevate Labs",
    duration: "1 Month",
    year: 2025,
    score: false,
    skillGained: [
      "Python Development",
      "GUI Development (Tkinter)",
      "Socket Programming",
      "Multithreading",
      "Git & GitHub",
    ],
  },
};

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    threshold: 0.2,
  },
);

sections.forEach((section) => observer.observe(section));

let overlay = document.querySelector(".overlay");
let viewProject = document.querySelector(".view-project");

let title = document.getElementById("title");
let description = document.getElementById("description");
let features = document.getElementById("features");
let tech = document.getElementById("tech");
let techStack = document.getElementById("techstack");
let timer;

function projectPopup(project) {
  overlay.style.display = "block";
  viewProject.style.display = "block";
  document.body.style.overflow = "hidden";
  title.innerText = projects[project].name;
  description.innerText = projects[project].overview;

  let feature = projects[project].features;
  features.innerHTML = "";
  feature.forEach((element) => {
    let li = document.createElement("li");
    li.innerText = element;
    features.appendChild(li);
  });

  let techImages = projects[project].techStack;
  techStack.innerHTML = "";
  techImages.forEach((element) => {
    let img = document.createElement("img");
    img.src = logo[element];
    img.style.width = "30px";
    techStack.appendChild(img);
  });

  let slides = document.querySelector(".slides");
  let screenshots = projects[project].screenshots;
  slides.innerHTML = "";

  function closePopup() {
    overlay.style.display = "none";
    viewProject.style.display = "none";
    document.body.style.overflow = "auto";
    clearInterval(timer);
    slides.style.transform = "translateX(0px)";
  }

  let back = document.querySelector(".back");
  back.addEventListener("click", closePopup);

  screenshots.forEach((url) => {
    let img = document.createElement("img");
    img.setAttribute("src", url);
    slides.appendChild(img);
  });

  let index = 0;
  const width = document.querySelector(".slides img").clientWidth;

  let prev = document.querySelector(".prev");
  let next = document.querySelector(".next");

  function slideShow() {
    slides.style.transform = `translateX(-${index * width}px)`;
  }

  let timer = setInterval(nextSlide, 3000);

  function resetStartTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 3000);
  }

  function nextSlide() {
    index++;
    index = index === screenshots.length ? 0 : index;
    slideShow();
  }

  function prevSlide() {
    index--;
    index = index === -1 ? screenshots.length - 1 : index;
    slideShow();
  }

  next.addEventListener("click", () => {
    nextSlide();
    resetStartTimer();
  });

  prev.addEventListener("click", () => {
    prevSlide();
    resetStartTimer();
  });

  let btnContainer = document.querySelector(".btns");
  btnContainer.innerHTML = "";
  if (projects[project].liveLink !== null) {
    let liveBtn = document.createElement("button");
    liveBtn.classList.add("live");
    liveBtn.innerHTML = `<a href = "${projects[project].liveLink}" target ="_blank"><i class="fa-solid fa-globe"></i> Live Demo</a>`;
    btnContainer.append(liveBtn);
  }
  let gitBtn = document.createElement("button");
  gitBtn.classList.add("github");
  gitBtn.innerHTML = `<a href = "${projects[project].githubLink}" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>`;
  btnContainer.append(gitBtn);
}

let CertificatePopup = document.querySelector(".view-certificate");
let details = document.querySelector(".details");

function viewCertificate(topic) {
  overlay.style.display = "block";
  CertificatePopup.style.display = "block";
  document.body.style.overflow = "hidden";
  CertificatePopup.style.display = "flex";
  let img = document.getElementById("cert");
  img.setAttribute("src", certificates[topic].url);

  if (certificates[topic].score !== false) {
    details.innerHTML = `
    <h2>${certificates[topic].title}</h2>
    <h3><span>Organization : </span>${certificates[topic].organization}</h3>
    <h3><span>Duration     : </span>${certificates[topic].duration}</h3>
    <h3><span>Year         : </span>${certificates[topic].year}</h3>
    <h3><span>Score        : </span>${certificates[topic].score}</h3>
    <h3><span>Skills Gained: </span></h3>
    <ol></ol>
  `;
  } else {
    details.innerHTML = `
    <h2>${certificates[topic].title}</h2>
    <h3><span>Organization : </span>${certificates[topic].organization}</h3>
    <h3><span>Duration     :</span> ${certificates[topic].duration}</h3>
    <h3><span>Year         : </span>${certificates[topic].year}</h3>
    <h3><span>Skills Gained: </span></h3> 
    <ol></ol>
  `;
  }

  let skillList = document.querySelector(".details ol");
  let skillGained = certificates[topic].skillGained;
  skillGained.forEach((skill) => {
    let list = document.createElement("li");
    list.innerText = skill;
    skillList.append(list);
  });
}

function closeCertificate() {
  overlay.style.display = "none";
  CertificatePopup.style.display = "none";
  document.body.style.overflow = "auto";
}
