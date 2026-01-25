// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  mobileMenuBtn.innerHTML = navLinks.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Work Links Handling
const workLinks = document.querySelectorAll(".work-link");
const modal = document.getElementById("projectModal");
const modalVideo = document.getElementById("modalVideo");
const modalImage = document.getElementById("modalImage");
const modalInfo = document.getElementById("modalInfo");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalDownload = document.getElementById("modalDownload");
const closeModal = document.getElementById("closeModal");

// Function to force download
function forceDownload(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Handle different video formats
function getVideoSource(src) {
  const formats = ["mp4", "webm", "ogg", "mkv"];
  const videoSrc = src.toLowerCase();

  // Check if the source is already a video file
  if (formats.some((format) => videoSrc.endsWith("." + format))) {
    return src;
  }

  // Try different formats
  for (const format of formats) {
    const testSrc = src.replace(/\.\w+$/, "") + "." + format;
    if (testSrc.toLowerCase().endsWith("." + format)) {
      return testSrc;
    }
  }

  return src;
}

workLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    // Pour les liens "Live Demo" du projet Three.js,
    // on ne veut pas empêcher le comportement par défaut
    // car ils ouvrent une nouvelle page
    const linkType = link.getAttribute("data-type");
    const href = link.getAttribute("href");

    // Si c'est un lien direct vers une page HTML (comme threejs-demo/index.html)
    // et qu'il a un target="_blank", on le laisse ouvrir normalement
    if (href && linkType === "demo" && href.includes(".html")) {
      // On laisse le lien s'ouvrir normalement dans un nouvel onglet
      return;
    }

    e.preventDefault();

    const linkSrc = link.getAttribute("data-src");
    const filename = link.getAttribute("data-filename");
    const downloadAttr = link.getAttribute("download");

    // Handle .blend file downloads
    if (link.classList.contains("blend-download") && href) {
      forceDownload(href, downloadAttr || filename);
      return;
    }

    // Handle PDF downloads
    if (linkType === "pdf" && href && href !== "#") {
      if (downloadAttr) {
        forceDownload(href, downloadAttr);
      } else {
        window.open(href, "_blank");
      }
      return;
    }

    // Get work card info for modal
    const workCard = link.closest(".work-card");
    const workTitle = workCard.querySelector(".work-title").textContent;
    const workDescription =
      workCard.querySelector(".work-description").textContent;

    // Hide all modal content first
    modalVideo.style.display = "none";
    modalImage.style.display = "none";
    modalInfo.style.display = "none";

    if (linkType === "video") {
      modalVideo.style.display = "block";
      const videoSource = getVideoSource(linkSrc);
      modalVideo.innerHTML = `<source src="${videoSource}" type="video/mp4">
                             <source src="${videoSource.replace(".mkv", ".webm")}" type="video/webm">
                             <source src="${videoSource.replace(".mkv", ".ogg")}" type="video/ogg">
                             Your browser does not support the video tag.`;
      modalVideo.load();
      modalVideo.play().catch((e) => console.log("Video autoplay failed:", e));
    } else if (linkType === "image") {
      modalImage.style.display = "block";
      modalImage.src = linkSrc || "";
      modalImage.alt = workTitle;
    } else if (linkType === "pdf" || linkType === "blend") {
      // Show download information for files
      modalInfo.style.display = "block";
      modalTitle.textContent = workTitle;
      modalDescription.textContent = `Download: ${filename}`;

      if (href && href !== "#") {
        modalDownload.href = href;
        modalDownload.download = filename;
        modalDownload.style.display = "inline-block";
      } else {
        modalDownload.style.display = "none";
      }
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

// Close Modal
closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
  if (modalVideo) {
    modalVideo.pause();
    modalVideo.currentTime = 0;
  }
  document.body.style.overflow = "auto";
});

// Close modal when clicking outside or pressing Escape
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.currentTime = 0;
    }
    document.body.style.overflow = "auto";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    modal.classList.remove("active");
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.currentTime = 0;
    }
    document.body.style.overflow = "auto";
  }
});

// Form Submission
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form values
  const name = contactForm.querySelector('input[type="text"]').value;
  const email = contactForm.querySelector('input[type="email"]').value;

  // In a real project, you would send this data to a server
  alert(
    `Thank you ${name}! Your message has been sent. I will reply to ${email} as soon as possible.`,
  );
  contactForm.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    if (this.getAttribute("href") === "#") return;

    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// Scroll effect on header
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.backgroundColor = "rgba(10, 10, 10, 0.98)";
    header.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.3)";
  } else {
    header.style.backgroundColor = "rgba(10, 10, 10, 0.95)";
    header.style.boxShadow = "none";
  }
});

// Skill bars animation on scroll
const skillBars = document.querySelectorAll(".skill-progress");

function animateSkillBars() {
  skillBars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0";

    setTimeout(() => {
      bar.style.transition = "width 1.5s ease-in-out";
      bar.style.width = width;
    }, 300);
  });
}

// Check if skills section is in view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateSkillBars();
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

const skillsSection = document.querySelector(".skills");
if (skillsSection) {
  observer.observe(skillsSection);
}

// Initialize with skills already animated if section is in view
window.addEventListener("load", () => {
  if (skillsSection) {
    const skillsRect = skillsSection.getBoundingClientRect();
    if (skillsRect.top < window.innerHeight && skillsRect.bottom > 0) {
      animateSkillBars();
    }
  }
});

// Work cards hover effect enhancement
const workCards = document.querySelectorAll(".work-card");
workCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});
