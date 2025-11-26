// App.jsx - Enhanced with Resume Information
import React, { useEffect } from "react";
import "./Portfolio.css";
import IphoneImg from './profile.jpg';

const projects = [
  {
    id: 1,
    title: "Breakthrough Broker - Real Estate Platform",
    duration: "Jun 2022 – Present",
    description: "Industry-leading Realtor resource platform serving 500,000+ professionals. Led frontend development for 150+ client websites with custom branding, implementing dynamic templates and real-time MLS data integration.",
    image: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    link: "#",
    tags: ["React.js", "Redux Toolkit", "Tailwind CSS", "REST APIs", "MLS Integration"],
    achievements: [
      "Managed 150+ client subprojects with custom themes and branding",
      "Implemented lazy loading, improving performance by 40%",
      "Built dynamic landing pages with real-time property data",
      "Developed profile management for multiple agent workflows"
    ]
  },
  {
    id: 2,
    title: "Multi-Tenant Marketing Platform",
    duration: "2022 – 2024",
    description: "Scalable marketing platform supporting real estate professionals with customizable templates, property management, and automated content distribution.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    link: "#",
    tags: ["React.js", "JavaScript ES6+", "Bootstrap", "PHP", "MySQL"],
    achievements: [
      "Supported 150+ client websites with unique branding",
      "Enhanced editor stability and responsiveness",
      "Collaborated with UI/UX for pixel-perfect designs",
      "Integrated RESTful APIs for data management"
    ]
  },
  {
    id: 3,
    title: "Performance Dashboard & Analytics",
    duration: "2023",
    description: "High-performance analytics dashboard featuring real-time data visualization, code splitting, and optimization techniques that reduced load time by 45%.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    link: "#",
    tags: ["React", "D3.js", "Performance", "Code Splitting"],
    achievements: [
      "Reduced initial load time by 45%",
      "Implemented lazy loading and virtualization",
      "Built real-time data visualization components",
      "Optimized bundle size and performance"
    ]
  },
];

const experience = [
  {
    company: "Riftuxyss Softwares Pvt Ltd",
    role: "Software Developer",
    duration: "Jun 2022 – Present",
    location: "Chennai",
    achievements: [
      "Maintained and enhanced multi-tenant real-estate marketing platform using React.js, Redux Toolkit, and Tailwind CSS",
      "Supported 150+ client websites with unique branding and customization",
      "Built dynamic landing pages and property templates with real-time MLS data integration",
      "Developed profile management module for multiple agent workflows",
      "Implemented performance optimizations including lazy loading for templates and media assets",
      "Resolved user-reported issues and enhanced editor stability and responsiveness",
      "Collaborated with UI/UX teams to deliver pixel-perfect, responsive designs"
    ]
  }
];

const SkillBadge = ({ name }) => <span className="badge">{name}</span>;

const ProjectCard = ({ p }) => (
  <article className="card" aria-labelledby={`proj-${p.id}-title`}>
    <div className="card-media">
      <img src={p.image} alt={p.title} loading="lazy" />
    </div>
    <div className="card-body">
      <div>
        <h3 id={`proj-${p.id}-title`}>{p.title}</h3>
        <small className="muted">{p.duration}</small>
      </div>
      <p className="desc">{p.description}</p>
      
      <div className="achievements">
        <h4>Key Achievements:</h4>
        <ul>
          {p.achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </div>
      
      <div className="tags">
        {p.tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="card-actions">
        <a className="btn primary small" href={p.link} target="_blank" rel="noopener noreferrer">
          View Project
        </a>
      </div>
    </div>
  </article>
);

const ExperienceCard = ({ exp }) => (
  <div className="experience-card">
    <div className="exp-header">
      <h3>{exp.company}</h3>
      <div className="exp-meta">
        <span className="exp-role">{exp.role}</span>
        <span className="exp-duration">{exp.duration}</span>
        <span className="exp-location">{exp.location}</span>
      </div>
    </div>
    <ul className="exp-achievements">
      {exp.achievements.map((achievement, index) => (
        <li key={index}>{achievement}</li>
      ))}
    </ul>
  </div>
);

const Portfolio = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.card, .experience-card, .stats-grid').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <div className="container">
          <div className="brand">
            <span className="brand-title">B. Mageshkannan</span>
            <span className="brand-sub"> Software Developer - React.js Specialist</span>
          </div>
        </div>
      </header>

      <main className="layout">
        <aside className="profile">
          <div className="photo-wrap">
            <img src={IphoneImg} alt="B. Mageshkannan" className="photo" />
          </div>

          <h1 className="name">B. Mageshkannan</h1>
          <p className="role">Software Developer</p>

          <p className="summary">
            Experienced Software Developer with 3.7 years of expertise, including 3 years in React.js 
            frontend development. Skilled in building responsive, high-performance SPAs using modern 
            technologies. Proven track record in scalable web applications and seamless user experiences.
          </p>

          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">3.7</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">150+</div>
              <div className="stat-label">Client Websites</div>
            </div>
            <div className="stat">
              <div className="stat-number">100K+</div>
              <div className="stat-label">Users Served</div>
            </div>
          </div>

          <ul className="meta">
            <li><strong>Location:</strong> Guindy, Chennai</li>
            <li><strong>Phone:</strong> +91 89398 94377</li>
            <li><strong>Email:</strong> <a href="mailto:mageshkannan.b@gmail.com">mageshkannan.b@gmail.com</a></li>
            <li><strong>Education:</strong> BCA - Prist University</li>
          </ul>

          <div className="skills">
            <h4>Technical Skills</h4>
            <div className="skill-badges">
              {["React.js", "Redux Toolkit", "JavaScript ES6+", "TypeScript", "HTML5", "CSS3", 
                "Tailwind CSS", "Bootstrap", "PHP", "MySQL", "RESTful APIs", "Git", "Jira", 
                "Next.js", "Context API", "Postman"].map(s => (
                <SkillBadge key={s} name={s} />
              ))}
            </div>
          </div>

          <div className="cta">
            <a className="btn primary" href="#projects">
              View Projects
            </a>
            <a className="btn secondary" href="#experience">
              Work Experience
            </a>
          </div>
        </aside>

        <section className="content">
          <section id="experience" className="experience-section">
            <h2 className="section-title">Professional Experience</h2>
            <p className="lead">
              3.7 years of hands-on experience in software development, with focus on React.js, 
              scalable applications, and delivering high-quality user experiences.
            </p>

            <div className="experience-list">
              {experience.map((exp, index) => (
                <ExperienceCard key={index} exp={exp} />
              ))}
            </div>
          </section>

          <section id="projects" className="projects-section">
            <h2 className="section-title">Featured Projects</h2>
            <p className="lead">
              A curated selection of projects showcasing expertise in React.js development, 
              performance optimization, and scalable architecture for real-world applications.
            </p>

            <div className="projects-grid" role="list">
              {projects.map((p) => (
                <div role="listitem" key={p.id}>
                  <ProjectCard p={p} />
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="contact-section">
            <h2 className="section-title">Ready to Collaborate?</h2>
            <p className="lead">
              Looking for a dedicated React.js developer to bring your projects to life? 
              Let's discuss how I can contribute to your team's success.
            </p>
            <div className="contact-actions">
              <a className="btn primary" href="mailto:mageshkannan.b@gmail.com">
                Email Me
              </a>
              <a className="btn secondary" href="tel:+918939894377">
                Call Now
              </a>
            </div>
          </section>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <small>
            © {new Date().getFullYear()} B. Mageshkannan. Crafted with React and modern web technologies.
          </small>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
