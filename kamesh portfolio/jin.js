// Dark Mode Toggle
const toggleBtn = document.getElementById("toggle-dark");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

// Typing Animation
const phrases = ["Creative Developer", "coder", "Freelancer", "programmer", "Web Designer"];
let phraseIndex = 0, charIndex = 0;
let isDeleting = false;
const typedSpan = document.getElementById("typed");

function type() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typedSpan.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, 50);
    }
  } else {
    typedSpan.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(type, 1500);
    } else {
      setTimeout(type, 100);
    }
  }
}
if (typedSpan) type();

// Contact Form Validation
const form = document.getElementById("contact-form");
const formMsg = document.getElementById("form-msg");

if (form && formMsg) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      formMsg.textContent = "Please fill all fields.";
      formMsg.style.color = "red";
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      formMsg.textContent = "Invalid email format.";
      formMsg.style.color = "red";
      return;
    }

    formMsg.textContent = "Message sent successfully!";
    formMsg.style.color = "green";
    form.reset();
  });
}

// Back to Top Button (for .cp)
const backToTopBtn = document.querySelector(".cp");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.style.opacity = "1";
      backToTopBtn.style.pointerEvents = "auto";
    } else {
      backToTopBtn.style.opacity = "0.5";
      backToTopBtn.style.pointerEvents = "none";
    }
  });
}

// Animate sections on scroll (if using ScrollReveal)
if (window.ScrollReveal) {
  ScrollReveal().reveal('.animate-on-scroll', {
    distance: '40px',
    duration: 800,
    easing: 'ease',
    origin: 'bottom',
    interval: 100,
    reset: false
  });
}

// Scroll to Top Button
const scrollToTopBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  });
});
// Responsive Navigation Menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
// Close Navigation Menu on Link Click
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});
// Image Gallery Lightbox
const galleryImages = document.querySelectorAll(".gallery img");
galleryImages.forEach(image => {
  image.addEventListener("click", () => {
    const lightbox = document.createElement("div");
    lightbox.classList.add("lightbox");
    const img = document.createElement("img");
    img.src = image.src;
    lightbox.appendChild(img);
    document.body.appendChild(lightbox);
    
    lightbox.addEventListener("click", () => {
      document.body.removeChild(lightbox);
    });
  });
});
// Fetch and Display Projects from JSON

async function fetchProjects() {
    try {
        const response = await fetch("projects.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const projects = await response.json();
        const projectsContainer = document.getElementById("projects");
        
        projects.forEach(project => {
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project");
        projectDiv.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}" target="_blank">View Project</a>
        `;
        projectsContainer.appendChild(projectDiv);
        });
    } catch (error) {
        console.error("Error fetching projects:", error);
    }
    }
fetchProjects();
// Fetch and Display Testimonials from JSON
async function fetchTestimonials() {
    try {
        const response = await fetch("testimonials.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const testimonials = await response.json();
        const testimonialsContainer = document.getElementById("testimonials");
        
        testimonials.forEach(testimonial => {
            const testimonialDiv = document.createElement("div");
            testimonialDiv.classList.add("testimonial");
            testimonialDiv.innerHTML = `
                <p>"${testimonial.text}"</p>
                <h4>- ${testimonial.author}</h4>
            `;
            testimonialsContainer.appendChild(testimonialDiv);
        });
    } catch (error) {
        console.error("Error fetching testimonials:", error);
    }
}
fetchTestimonials();
// Fetch and Display Skills from JSON
async function fetchSkills() {  
    try {
        const response = await fetch("skills.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const skills = await response.json();
        const skillsContainer = document.getElementById("skills");
        
        skills.forEach(skill => {
            const skillDiv = document.createElement("div");
            skillDiv.classList.add("skill");
            skillDiv.innerHTML = `
                <h3>${skill.name}</h3>
                <p>${skill.description}</p>
            `;
            skillsContainer.appendChild(skillDiv);
        });
    } catch (error) {
        console.error("Error fetching skills:", error);
    }
}
fetchSkills();
// Fetch and Display Blog Posts from JSON
async function fetchBlogPosts() {
    try {
        const response = await fetch("blog.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const posts = await response.json();
        const blogContainer = document.getElementById("blog");
        
        posts.forEach(post => {
            const postDiv = document.createElement("div");
            postDiv.classList.add("post");
            postDiv.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="${post.link}" target="_blank">Read More</a>
            `;
            blogContainer.appendChild(postDiv);
        });
    } catch (error) {
        console.error("Error fetching blog posts:", error);
    }
    const skillsContainer = document.getElementById("skills-list");
    const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];
    skills.forEach(skill => {
        const skillItem = document.createElement("li");
        skillItem.textContent = skill;
        skillsContainer.appendChild(skillItem);
    });
    const projectsContainer = document.getElementById("projects-list");
    const projects = [
        { title: "Project One", description: "Description of project one." },
        { title: "Project Two", description: "Description of project two." },
        { title: "Project Three", description: "Description of project three." }
    ];
    projects.forEach(project => {
        const projectItem = document.createElement("li");
        projectItem.innerHTML = `<strong>${project.title}</strong>: ${project.description}`;
        projectsContainer.appendChild(projectItem);
    });
    const testimonialsContainer = document.getElementById("testimonials-list");
  

}

const experience = document.getElementById("experience");
const experiences = [
    { title: "Software Engineer", company: "Tech Corp", duration: "Jan 2021 - Present", description: "Developed scalable web applications using modern frameworks." },
    { title: "Web Developer", company: "Tech Solutions", duration: "Jan 2020 - Present", description: "Developed and maintained web applications." },               
    { title: "UI/UX Designer", company: "Creative Agency", duration: "Jun 2018 - Dec 2019", description: "Designed user interfaces and improved user experience." },
    { title: "Frontend Developer", company: "Startup Inc.", duration: "Jan 2017 - May 2018", description: "Implemented responsive web designs and optimized performance." }
];
experiences.forEach(exp => {        
    const expDiv = document.createElement("div");
    expDiv.classList.add("experience-item");
    expDiv.innerHTML = `

        <h3>${exp.title}</h3>   
        <p><strong>${exp.company}</strong> (${exp.duration})</p>
        <p>${exp.description}</p>
    `;
    experience.appendChild(expDiv);
});
experiences.forEach(testimonial => {
        const testimonialItem = document.createElement("li");
        testimonialItem.innerHTML = `<strong>${testimonial.author}</strong>: "${testimonial.text}"`;
        testimonialsContainer.appendChild(testimonialItem);
    });
document.addEventListener("DOMContentLoaded", () => {    fetchProjects();
    fetchTestimonials();
    fetchSkills();
    fetchBlogPosts();
    fetchContactInfo();
    fetchSocialLinks();
    fetchAchievements();
    fetchFAQs();
    fetchSkills();
    fetchExperience();
    fetchTestimonials();
});







fetchBlogPosts();
// Fetch and Display Contact Information from JSON
async function fetchContactInfo() {
    try {
        const response = await fetch("contact.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const contactInfo = await response.json();
        const contactContainer = document.getElementById("contact-info");
        
        contactInfo.forEach(info => {
            const infoDiv = document.createElement("div");
            infoDiv.classList.add("contact-item");
            infoDiv.innerHTML = `
                <h3>${info.type}</h3>
                <p>${info.value}</p>
            `;
            contactContainer.appendChild(infoDiv);
        });
    } catch (error) {
        console.error("Error fetching contact information:", error);
    }
}
fetchContactInfo();
// Fetch and Display Social Media Links from JSON
async function fetchSocialLinks() {
    try {
        const response = await fetch("social.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const socialLinks = await response.json();
        const socialContainer = document.getElementById("social-links");
        
        socialLinks.forEach(link => {
            const linkDiv = document.createElement("div");
            linkDiv.classList.add("social-item");
            linkDiv.innerHTML = `
                <a href="${link.url}" target="_blank">
                    <i class="${link.icon}"></i> ${link.name}
                </a>
            `;
            socialContainer.appendChild(linkDiv);
        });
    } catch (error) {
        console.error("Error fetching social links:", error);
    }
}
fetchSocialLinks();
// Fetch and Display Achievements from JSON
async function fetchAchievements() {
    try {
        const response = await fetch("achievements.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const achievements = await response.json();
        const achievementsContainer = document.getElementById("achievements");
        
        achievements.forEach(achievement => {
            const achievementDiv = document.createElement("div");
            achievementDiv.classList.add("achievement");
            achievementDiv.innerHTML = `
                <h3>${achievement.title}</h3>
                <p>${achievement.description}</p>
            `;
            achievementsContainer.appendChild(achievementDiv);
        });
    } catch (error) {
        console.error("Error fetching achievements:", error);
    }
}


const education = document.getElementById("education");
const educations = [    
    { degree: "Bachelor of Science in Computer Science", institution: "University A", duration: "2015 - 2019", description: "Studied computer science fundamentals and software development." },
    { degree: "Master of Science in Software Engineering", institution: "University B", duration: "2020 - 2022", description: "Specialized in software engineering practices and methodologies." }
];
educations.forEach(edu => {
    const eduDiv = document.createElement("div");
    eduDiv.classList.add("education-item");
    eduDiv.innerHTML = `
        <h3>${edu.degree}</h3>
        <p><strong>${edu.institution}</strong> (${edu.duration})</p>
        <p>${edu.description}</p>
    `;
    education.appendChild(eduDiv);
});

const certifications = document.getElementById("certifications");
const certs = [
    { title: "Certified Web Developer", institution: "Certification Body A", year: "2021", description: "Certified in web development best practices." },
    { title: "JavaScript Specialist", institution: "Certification Body B", year: "2022", description: "Specialized certification in JavaScript programming." }
];
certs.forEach(cert => {
    const certDiv = document.createElement("div");
    certDiv.classList.add("certification-item");
    certDiv.innerHTML = `
        <h3>${cert.title}</h3>
        <p><strong>${cert.institution}</strong> (${cert.year})</p>
        <p>${cert.description}</p>
    `;
    certifications.appendChild(certDiv);

});
const achievements = document.getElementById("achievements");
const achievementList = [   
    { title: "Top 10 Web Developer", description: "Recognized as one of the top 10 web developers in the region." },
    { title: "Hackathon Winner", description: "Won first place in a regional hackathon for innovative web solutions." },
    { title: "Open Source Contributor", description: "Contributed to several open source projects, enhancing community-driven development." }
];  
achievementList.forEach(achievement => {
    const achievementDiv = document.createElement("div");
    achievementDiv.classList.add("achievement-item");
    achievementDiv.innerHTML = `
        <h3>${achievement.title}</h3>
        <p>${achievement.description}</p>
    `;
    achievements.appendChild(achievementDiv);
});






fetchAchievements();
// Fetch and Display FAQs from JSON
async function fetchFAQs() {
    try {
        const response = await fetch("faqs.json");
        if (!response.ok) throw new Error("Network response was not ok");
        const faqs = await response.json();
        const faqsContainer = document.getElementById("faqs");
        
        faqs.forEach(faq => {
            const faqDiv = document.createElement("div");
            faqDiv.classList.add("faq");
            faqDiv.innerHTML = `
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
            `;
            faqsContainer.appendChild(faqDiv);
        });
    } catch (error) {
        console.error("Error fetching FAQs:", error);
    }
}







var aboutSection = document.getElementById("about");
var aboutContent = `
    <h2>About Me</h2>
    <p>I am a passionate web developer with a love for creating beautiful and functional websites. I have experience in various technologies and enjoy learning new skills.</p>
    <h3>Skills</h3>
    <ul>
        <li>HTML, CSS, JavaScript</li>
        <li>React, Node.js</li>
        <li>Responsive Design</li>
        <li>Version Control (Git)</li>
    </ul>
`;

// Show/hide scroll button on scroll
jquery("backtotop").click(function() {
    jquery("html, body").animate({ scrollTop: 0 }, 800);
    return false;
});




jquery(window).scroll(function() {
    if (jquery(window).scrollTop() > 150) {
        jquery("#backtotop").addClass("visible");
    }
    else {
        jquery("#backtotop").removeClass("visible");
    } 
});
