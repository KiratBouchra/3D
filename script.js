// Theme management
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check saved user preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeIcon.className = 'fas fa-sun';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if (document.body.classList.contains('dark-mode')) {
    themeIcon.className = 'fas fa-sun';
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.className = 'fas fa-moon';
    localStorage.setItem('theme', 'light');
  }
});

// Form submission handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for your message! I'll get back to you very soon.");
  this.reset();
});

// Navbar animation on scroll
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = document.body.classList.contains('dark-mode') 
      ? "rgba(26, 26, 26, 0.98)" 
      : "rgba(255, 249, 242, 0.98)";
  } else {
    header.style.background = document.body.classList.contains('dark-mode')
      ? "rgba(26, 26, 26, 0.95)"
      : "rgba(255, 249, 242, 0.95)";
  }
});

// Element appearance animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements to animate
document.querySelectorAll(".project-card, .about-content, .contact-form").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Create falling leaves
function createFallingLeaf() {
  const leaf = document.createElement("div");
  leaf.innerHTML = '<i class="fas fa-leaf" style="color: ' +
    ["#D35400", "#E67E22", "#F39C12", "#C0392B"][Math.floor(Math.random() * 4)] +
    '; font-size: ' + (Math.random() * 20 + 10) + 'px"></i>';
  leaf.style.position = "fixed";
  leaf.style.top = "-50px";
  leaf.style.left = Math.random() * 100 + "vw";
  leaf.style.opacity = "0.7";
  leaf.style.zIndex = "1";
  leaf.style.pointerEvents = "none";
  leaf.style.animation = `leafFall ${Math.random() * 10 + 10}s linear forwards`;
  document.body.appendChild(leaf);

  setTimeout(() => {
    leaf.remove();
  }, 15000);
}

// Create some leaves on load
for (let i = 0; i < 15; i++) {
  setTimeout(() => createFallingLeaf(), i * 1000);
}

// SIMPLE FILE MANAGER - Opens files directly with download option
class FileManager {
  constructor() {
    this.initEventListeners();
  }

  initEventListeners() {
    // Project action buttons - ONLY ONE EVENT LISTENER
    document.querySelectorAll('.action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const project = e.currentTarget.dataset.project;
        const type = e.currentTarget.dataset.type;
        this.handleFileAction(type, project);
      });
    });
  }

  handleFileAction(type, project) {
    const fileConfig = this.getFileConfig(type, project);
    
    if (type === 'render') {
      // For images - open in new tab and show download option
      this.openImage(fileConfig);
    } else if (type === 'blender') {
      // For Blender files - offer download directly
      this.downloadBlenderFile(fileConfig);
    } else if (type === 'report') {
      // For reports - open in new tab and show download option
      this.openReport(fileConfig);
    }
  }

  getFileConfig(type, project) {
    const projectNames = {
      'table': 'table',
      'Tea_cup': 'Tea_cup', 
      'migratory-birds': 'Migratory Birds'
    };

    const configs = {
      report: {
        title: 'Project Report',
        projectName: projectNames[project],
        url: `assets/documents/${project}/report.pdf`,
        fileSize: this.getFileSize(project, 'report'),
        format: 'PDF'
      },
      blender: {
        title: 'Blender File',
        projectName: projectNames[project],
        url: `assets/blender_file/${project}/main-scene.blend`,
        fileSize: this.getFileSize(project, 'blender'),
        format: 'BLEND'
      },
    render: {
     title: 'High-Quality Render',
     projectName: projectNames[project],
     url: `assets/images/${project}/render.png`,  
     fileSize: this.getFileSize(project, 'render'),
     format: 'PNG'
            }
    };

    return configs[type];
  }

  getFileSize(project, type) {
    const sizes = {
      'table': { report: '2.5 MB', blender: '15.8 MB', render: '8.3 MB' },
      'Tea_cup': { report: '2.1 MB', blender: '12.3 MB', render: '7.8 MB' },
      'migratory-birds': { report: '3.2 MB', blender: '18.5 MB', render: '9.1 MB' }
    };
    return sizes[project][type];
  }

  openImage(fileConfig) {
    // Open image in new tab
    window.open(fileConfig.url, '_blank');
    
    // Show download option after a short delay
    setTimeout(() => {
      this.showDownloadOption(fileConfig);
    }, 500);
  }

 downloadBlenderFile(fileConfig) {
  // For Blender files, we need to force download since browsers can't open .blend files
  const link = document.createElement('a');
  link.href = fileConfig.url;
  link.download = this.generateFileName(fileConfig);
  
  // Trigger download immediately
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Show success message
  this.showSuccessMessage();
  
  // Also show the download option modal for user confirmation
  setTimeout(() => {
    this.showDownloadOption(fileConfig);
  }, 100);
}

  openReport(fileConfig) {
    // Open PDF in new tab
    window.open(fileConfig.url, '_blank');
    
    // Show download option after a short delay
    setTimeout(() => {
      this.showDownloadOption(fileConfig);
    }, 500);
  }

  showDownloadOption(fileConfig) {
    // Remove any existing modal first
    const existingModal = document.querySelector('.download-modal');
    if (existingModal) {
      existingModal.remove();
    }

    // Create simple download modal
    const modal = document.createElement('div');
    modal.className = 'download-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      backdrop-filter: blur(5px);
    `;

    modal.innerHTML = `
      <div class="modal-content" style="
        background: white;
        padding: 30px;
        border-radius: 20px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      ">
        <h3 style="color: var(--primary); margin-bottom: 15px; font-size: 1.3rem;">
          <i class="fas fa-download"></i>
          Download ${fileConfig.title}
        </h3>
        
        <p style="margin-bottom: 20px; color: #666;">
          Would you like to download the ${fileConfig.format.toLowerCase()} file?
        </p>
        
        <div style="
          background: rgba(211, 84, 0, 0.1);
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 20px;
          text-align: left;
        ">
          <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
            <span style="font-weight: 500;">Project:</span>
            <span style="font-weight: 600; color: var(--primary);">${fileConfig.projectName}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
            <span style="font-weight: 500;">File Size:</span>
            <span style="font-weight: 600; color: var(--primary);">${fileConfig.fileSize}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="font-weight: 500;">Format:</span>
            <span style="font-weight: 600; color: var(--primary);">${fileConfig.format}</span>
          </div>
        </div>

        <div style="
          background: rgba(46, 204, 113, 0.1);
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 0.85rem;
          color: #27ae60;
          border-left: 4px solid #27ae60;
        ">
          <i class="fas fa-shield-alt"></i>
          Download permission granted for personal use
        </div>
        
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button class="download-confirm" style="
            background: linear-gradient(45deg, var(--primary), var(--primary-dark));
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 50px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
          ">
            <i class="fas fa-download"></i>
            Download File
          </button>
          <button class="download-cancel" style="
            background: transparent;
            border: 2px solid #ccc;
            color: #666;
            padding: 12px 25px;
            border-radius: 50px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
          ">
            Close
          </button>
        </div>
      </div>
    `;

    // Add styles for dark mode
    if (document.body.classList.contains('dark-mode')) {
      modal.querySelector('.modal-content').style.background = '#2d2d2d';
      modal.querySelector('.modal-content').style.color = '#e8e6e3';
      modal.querySelector('p').style.color = '#8a8a8a';
      modal.querySelector('.download-cancel').style.color = '#e8e6e3';
      modal.querySelector('.download-cancel').style.borderColor = '#8a8a8a';
    }

    document.body.appendChild(modal);

    // Add animation
    modal.querySelector('.modal-content').style.animation = 'modalSlideIn 0.3s ease-out';

    // Event listeners for modal buttons
    modal.querySelector('.download-confirm').addEventListener('click', () => {
      this.downloadFile(fileConfig);
      modal.remove();
    });

    modal.querySelector('.download-cancel').addEventListener('click', () => {
      modal.remove();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }

  downloadFile(fileConfig) {
    // Create temporary download link
    const link = document.createElement('a');
    link.href = fileConfig.url;
    link.download = this.generateFileName(fileConfig);
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success message
    this.showSuccessMessage();
  }

  generateFileName(fileConfig) {
    const project = fileConfig.projectName.toLowerCase().replace(/\s+/g, '-');
    const type = fileConfig.title.toLowerCase().replace(/\s+/g, '-');
    const extension = fileConfig.format.toLowerCase();
    
    return `${project}-${type}.${extension}`;
  }

  showSuccessMessage() {
    // Remove any existing notification first
    const existingNotification = document.querySelector('.download-success');
    if (existingNotification) {
      existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'download-success';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(45deg, #27ae60, #2ecc71);
      color: white;
      padding: 15px 25px;
      border-radius: 50px;
      box-shadow: 0 5px 15px rgba(39, 174, 96, 0.4);
      z-index: 3000;
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 500;
    `;
    notification.innerHTML = `
      <i class="fas fa-check-circle"></i>
      <span>Download started successfully!</span>
    `;
    
    document.body.appendChild(notification);
    
    // Add animation
    notification.style.animation = 'slideInRight 0.3s ease-out';
    
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes modalSlideIn {
    from {
      opacity: 0;
      transform: translateY(-30px) scale(0.9);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  .download-confirm:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(211, 84, 0, 0.3);
  }
  
  .download-cancel:hover {
    background: #ccc !important;
    color: white !important;
  }
  
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize file manager when page loads
document.addEventListener('DOMContentLoaded', () => {
  new FileManager();
});