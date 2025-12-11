import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, ExternalLink, BookOpen, Award, Briefcase, Code, GraduationCap, FileText } from 'lucide-react';
import './App.css';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">Devansh Maru</div>
          <ul className="nav-links">
            <li><a onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a onClick={() => scrollToSection('about')}>About</a></li>
            <li><a onClick={() => scrollToSection('education')}>Education</a></li>
            <li><a onClick={() => scrollToSection('experience')}>Experience</a></li>
            <li><a onClick={() => scrollToSection('projects')}>Projects</a></li>
            <li><a onClick={() => scrollToSection('publications')}>Publications</a></li>
            <li><a onClick={() => scrollToSection('skills')}>Skills</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Devansh Maru</span>
            </h1>
            <p className="hero-subtitle">Computer Science Graduate Student & Research Enthusiast</p>
            <p className="hero-description">
              Passionate about Graph Clustering, Machine Learning, and Building Scalable Applications
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="#projects" className="btn btn-secondary">View Projects</a>
            </div>
            <div className="social-links">
              <a href="mailto:marudevansh25111@gmail.com" target="_blank" rel="noopener noreferrer">
                <Mail size={24} />
              </a>
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/devanshmaru" target="_blank" rel="noopener noreferrer">
                <Linkedin size={24} />
              </a>
              <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer">
                <BookOpen size={24} />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card">
              <img 
                src={require('./Dev.jpeg')} 
                alt="Devansh Maru" 
                className="profile-image-inside"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a Master's student in Computer Science and Engineering at the National Institute of Technology, Rourkela, 
                with a strong academic record (CGPA: 8.65). My research interests lie in graph clustering, self-supervised learning, 
                and machine learning optimization techniques.
              </p>
              <p>
                With research experience at ISRO's Space Applications Centre and multiple publications at prestigious conferences 
                like ACM IKDD CODS 2025, ACM SAC 2026, and IEEE IC2SDT 2025, I'm dedicated to advancing the field of data science 
                and artificial intelligence.
              </p>
              <p>
                I have successfully qualified GATE CS with 97.4 percentile (2024) and 96.8 percentile (2023), demonstrating 
                strong fundamentals in computer science. Beyond research, I enjoy building practical applications using modern 
                web technologies and creating tools that solve real-world problems.
              </p>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">8.65</div>
                <div className="stat-label">M.Tech CGPA</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">97.4</div>
                <div className="stat-label">GATE Percentile</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">5+</div>
                <div className="stat-label">Publications</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">8+</div>
                <div className="stat-label">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-icon">
                <GraduationCap size={24} />
              </div>
              <div className="timeline-content">
                <h3>Master of Technology in Computer Science and Engineering</h3>
                <h4>National Institute of Technology, Rourkela</h4>
                <p className="timeline-date">September 2024 – Present</p>
                <p className="timeline-desc">CGPA: 8.65 (till Sem-2) | Rourkela, Odisha</p>
                <p className="timeline-courses">
                  <strong>Key Coursework:</strong> Natural Language Processing, Data Structures and Algorithms, 
                  Database Management, Operating Systems, Computer Networks
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">
                <GraduationCap size={24} />
              </div>
              <div className="timeline-content">
                <h3>Bachelor of Technology in Computer Science and Engineering</h3>
                <h4>Faculty of Technology, Dharamsinh Desai University, Nadiad</h4>
                <p className="timeline-date">2019 – 2023</p>
                <p className="timeline-desc">CGPA: 8.63 | Nadiad, Gujarat</p>
                <p className="timeline-courses">
                  <strong>Key Coursework:</strong> Software Engineering, Object-Oriented Programming, 
                  Computer Architecture, Database Management Systems
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">
                <GraduationCap size={24} />
              </div>
              <div className="timeline-content">
                <h3>Higher Secondary Certificate (HSC) - Science (PCM)</h3>
                <h4>Shri K.G. Dholakiya, Rajkot</h4>
                <p className="timeline-date">2017 – 2019</p>
                <p className="timeline-desc">Percentage: 87.07% | GSEB | Rajkot, Gujarat</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="experience-grid">
            <div className="experience-card">
              <div className="experience-header">
                <Briefcase className="experience-icon" />
                <div>
                  <h3>Research Intern</h3>
                  <h4>Space Applications Centre, ISRO</h4>
                  <p className="date">December 2022 – May 2023 | Ahmedabad, Gujarat</p>
                </div>
              </div>
              <p className="experience-desc">
                Designed and implemented a prototype web-based model for internal use at India's premier space research 
                organization. Leveraged graph databases to handle complex spatial relationships and utilized advanced 
                JavaScript libraries for interactive data visualization. The project involved working with satellite data 
                processing systems and creating intuitive interfaces for scientific researchers to analyze and visualize 
                geospatial information efficiently.
              </p>
              <div className="tech-tags">
                <span>Graph Databases</span>
                <span>JavaScript</span>
                <span>Web Development</span>
                <span>Data Visualization</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <Briefcase className="experience-icon" />
                <div>
                  <h3>Research Student</h3>
                  <h4>National Institute of Technology, Rourkela</h4>
                  <p className="date">May 2025 – July 2025 | NIT Rourkela</p>
                </div>
              </div>
              <p className="experience-desc">
                Conducted cutting-edge research on optimized self-supervised graph clustering techniques. Applied enhanced 
                contrastive learning methods to improve training stability and convergence in large-scale graph neural networks. 
                Demonstrated expertise in algorithm design, implementation of deep learning architectures, and handling massive 
                graph datasets with millions of nodes. The research contributed to multiple publications at international conferences 
                and advanced the state-of-the-art in unsupervised graph learning.
              </p>
              <div className="tech-tags">
                <span>Graph Clustering</span>
                <span>Contrastive Learning</span>
                <span>PyTorch</span>
                <span>Deep Learning</span>
                <span>Algorithm Design</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <Briefcase className="experience-icon" />
                <div>
                  <h3>Devloper Intern</h3>
                  <h4>Samsung R&D Institute India-Bangalore (SRIB)</h4>
                  <p className="date">Jan 2026 – Present | Bangalore</p>
                </div>
              </div>
              <p className="experience-desc">
                Contributed to cutting-edge research and development projects at Samsung's premier R&D facility in India. Collaborated with cross-functional teams to develop innovative solutions, gaining hands-on experience with industry-standard development practices and agile methodologies. Worked on real-world problems impacting millions of Samsung users globally.
              </p>
              <div className="tech-tags">
                {/* <span>Graph Clustering</span>
                <span>Contrastive Learning</span>
                <span>PyTorch</span>
                <span>Deep Learning</span>
                <span>Algorithm Design</span> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            
            {/* Project 1 */}
            <div className="project-card">
              <div className="project-header">
                <Code className="project-icon" />
                <h3>Blood Shell Counter</h3>
              </div>
              <p className="project-desc">
                An advanced image processing application designed for medical diagnostics. Uses computer vision techniques 
                and machine learning algorithms to automatically detect, count, and classify different types of blood cells 
                from microscopic images. Features include automated cell segmentation, morphological analysis, and statistical 
                reporting for healthcare professionals.
              </p>
              <div className="tech-tags">
                <span>Python</span>
                <span>OpenCV</span>
                <span>Image Processing</span>
                <span>Machine Learning</span>
              </div>
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div className="project-header">
                <Code className="project-icon" />
                <h3>Distributed Event Manager with Real-Time Sync</h3>
              </div>
              <p className="project-desc">
                A sophisticated cross-platform client-server application built with C++ and Qt Framework. Implements WebSocket 
                protocol for real-time event synchronization across multiple devices. Features include automated reminder 
                notifications, conflict resolution for concurrent edits, persistent storage, and seamless offline-to-online 
                synchronization. Perfect for teams managing events across distributed systems.
              </p>
              <div className="tech-tags">
                <span>C++</span>
                <span>Qt Framework</span>
                <span>WebSocket</span>
                <span>Real-Time Sync</span>
              </div>
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <div className="project-header">
                <Code className="project-icon" />
                <h3>TuneTune - Guitar Chord Search App</h3>
              </div>
              <p className="project-desc">
                A full-stack MERN application that revolutionizes how musicians discover and learn songs. Users can search 
                for specific guitar chords and instantly find songs that contain those progressions. Features an intelligent 
                recommendation system powered by collaborative filtering, chord progression analysis, user preferences, and 
                difficulty ratings. Includes interactive chord diagrams and audio playback capabilities.
              </p>
              <div className="tech-tags">
                <span>MongoDB</span>
                <span>Express.js</span>
                <span>React</span>
                <span>Node.js</span>
                <span>REST API</span>
              </div>
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

            {/* Project 4 */}
            <div className="project-card">
              <div className="project-header">
                <Code className="project-icon" />
                <h3>PDFToolkit</h3>
              </div>
              <p className="project-desc">
                A comprehensive desktop application for PDF manipulation built with Python and PyQt5. Provides professional-grade 
                tools for merging multiple PDFs while preserving metadata, splitting documents by page ranges or bookmarks, 
                compressing files using advanced algorithms to reduce size without quality loss, and converting PDFs to 
                editable Word format with layout preservation. Packaged with PyInstaller for easy distribution.
              </p>
              <div className="tech-tags">
                <span>Python</span>
                <span>PyQt5</span>
                <span>PyInstaller</span>
                <span>PDF Processing</span>
              </div>
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

            {/* Project 5 */}
            <div className="project-card">
              <div className="project-header">
                <Code className="project-icon" />
                <h3>Tourism Portal</h3>
              </div>
              <p className="project-desc">
                A comprehensive web-based tourism management system that streamlines travel planning and booking. Features include 
                destination discovery with rich multimedia content, integrated booking system for hotels and activities, 
                personalized itinerary planning, user reviews and ratings, interactive maps with points of interest, and 
                secure payment gateway integration. Built with modern web technologies for optimal performance and user experience.
              </p>
              <div className="tech-tags">
                <span>Full Stack</span>
                <span>Database Design</span>
                <span>Payment Integration</span>
                <span>Responsive Design</span>
              </div>
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer" className="project-link">
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="section">
        <div className="container">
          <h2 className="section-title">Publications & Research</h2>
          <div className="publications-grid">
            
            {/* ACM IKDD CODS 2025 */}
            <div className="publication-card">
              <div className="publication-header">
                <Award className="publication-icon" />
                <span className="publication-badge">ACM IKDD CODS 2025</span>
              </div>
              <h3>Multi-Scale Diffusion Enhancement for Graph Clustering with Heat and PPR Kernels</h3>
              <p className="publication-venue">
                13th International Conference on Data Science (ACM IKDD CODS 2025)
              </p>
              <p className="publication-date">Accepted October 2025</p>
              <p className="publication-desc">
                This paper introduces a novel multi-scale approach to graph clustering by combining Heat kernel and 
                Personalized PageRank (PPR) diffusion methods. The proposed technique enhances cluster quality by 
                capturing both local and global graph structures through adaptive diffusion scales. Experimental 
                results on benchmark datasets demonstrate significant improvements in clustering accuracy and 
                robustness compared to single-scale methods.
              </p>
              <div className="tech-tags">
                <span>Graph Clustering</span>
                <span>Diffusion Methods</span>
                <span>Heat Kernel</span>
                <span>PageRank</span>
              </div>
            </div>

            <div className="publication-card">
              <div className="publication-header">
                <Award className="publication-icon" />
                <span className="publication-badge">ACM IKDD CODS 2025</span>
              </div>
              <h3>Attributed Modularity Loss for Improved Graph Clustering</h3>
              <p className="publication-venue">
                13th International Conference on Data Science (ACM IKDD CODS 2025)
              </p>
              <p className="publication-date">Accepted October 2025</p>
              <p className="publication-desc">
                Proposes a novel loss function that integrates node attributes with traditional modularity-based 
                clustering. The attributed modularity loss enables graph neural networks to learn community structures 
                that consider both topological properties and node features. This hybrid approach significantly 
                improves clustering performance on attributed graphs and provides better interpretability of discovered 
                communities.
              </p>
              <div className="tech-tags">
                <span>Graph Neural Networks</span>
                <span>Modularity</span>
                <span>Loss Functions</span>
                <span>Community Detection</span>
              </div>
            </div>

            {/* ACM SAC 2026 */}
            <div className="publication-card">
              <div className="publication-header">
                <Award className="publication-icon" />
                <span className="publication-badge">ACM SAC 2026</span>
              </div>
              <h3>Graph Clustering via Similarity Aware Embeddings with an MLP-based Learning Strategy</h3>
              <p className="publication-venue">
                ACM Symposium on Applied Computing 2026
              </p>
              <p className="publication-date">Accepted 2025</p>
              <p className="publication-desc">
                one research paper have been accepted at the prestigious ACM SAC 2026, 
                showcasing contributions to graph-based machine learning and clustering algorithms. These works 
                address fundamental challenges in unsupervised learning on graph-structured data and propose 
                innovative solutions with strong theoretical foundations and empirical validation.
              </p>
              <div className="tech-tags">
                <span>Machine Learning</span>
                <span>Graph Theory</span>
                <span>Unsupervised Learning</span>
              </div>
            </div>

            {/* IEEE IC2SDT */}
            <div className="publication-card">
              <div className="publication-header">
                <Award className="publication-icon" />
                <span className="publication-badge">IEEE IC2SDT 2025</span>
              </div>
              <h3>G-DMoNLite: A Novel Modularity-Based Approach for Graph Clustering</h3>
              <p className="publication-venue">
                IEEE International Conference on Communication, Computing and Sustainable Digital Technologies
              </p>
              <p className="publication-date">Accepted 2025</p>
              <p className="publication-desc">
                Introduces G-DMoNLite, a lightweight yet powerful graph clustering algorithm based on modularity 
                optimization. The method employs efficient community detection techniques with reduced computational 
                complexity, making it suitable for large-scale graphs. G-DMoNLite demonstrates competitive performance 
                with state-of-the-art methods while requiring significantly less memory and processing time. The 
                algorithm is particularly effective for sparse graphs and networks with hierarchical community structures.
              </p>
              <div className="tech-tags">
                <span>Graph Clustering</span>
                <span>Modularity Optimization</span>
                <span>Scalable Algorithms</span>
                <span>Community Detection</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skill-tags">
                <span className="skill-tag">C</span>
                <span className="skill-tag">C++</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">JavaScript</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Web Technologies</h3>
              <div className="skill-tags">
                <span className="skill-tag">React.js</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Express.js</span>
                <span className="skill-tag">HTML/CSS</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Databases</h3>
              <div className="skill-tags">
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">Graph Databases</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Tools & Frameworks</h3>
              <div className="skill-tags">
                <span className="skill-tag">Git</span>
                <span className="skill-tag">GitHub</span>
                <span className="skill-tag">Qt Framework</span>
                <span className="skill-tag">PyQt</span>
                <span className="skill-tag">VS Code</span>
                <span className="skill-tag">Jupyter</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Operating Systems</h3>
              <div className="skill-tags">
                <span className="skill-tag">Windows</span>
                <span className="skill-tag">macOS</span>
                <span className="skill-tag">Linux</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Specializations</h3>
              <div className="skill-tags">
                <span className="skill-tag">Graph Clustering</span>
                <span className="skill-tag">Machine Learning</span>
                <span className="skill-tag">Data Structures</span>
                <span className="skill-tag">Algorithms</span>
                <span className="skill-tag">NLP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section">
        <div className="container">
          <h2 className="section-title">Achievements & Certifications</h2>
          <div className="achievements-grid">
            <div className="achievement-card">
              <Award className="achievement-icon" />
              <h3>GATE Computer Science - 2024</h3>
              <p>Qualified with <strong>97.4 percentile</strong></p>
              <p className="achievement-desc">
                Demonstrated exceptional knowledge in computer science fundamentals, algorithms, and theoretical concepts.
              </p>
            </div>
            <div className="achievement-card">
              <Award className="achievement-icon" />
              <h3>GATE Data Science & AI - 2024</h3>
              <p>Successfully qualified</p>
              <p className="achievement-desc">
                Showcased expertise in emerging fields of data science and artificial intelligence.
              </p>
            </div>
            <div className="achievement-card">
              <Award className="achievement-icon" />
              <h3>Multiple Conference Publications</h3>
              <p>5+ papers accepted at prestigious conferences</p>
              <p className="achievement-desc">
                Research contributions at ACM IKDD CODS, ACM SAC YRS, and IEEE IC2SDT conferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <p className="contact-intro">
              I'm always open to discussing new projects, research opportunities, or potential collaborations. 
              Feel free to reach out!
            </p>
            <div className="contact-grid">
              {/* <a href="mailto:marudevansh25111@gmail.com" className="contact-card">
                <Mail size={32} />
                <h3>Email</h3>
                <p>marudevansh25111@gmail.com</p>
              </a> */}
              <a href="https://github.com/marudevansh25111" target="_blank" rel="noopener noreferrer" className="contact-card">
                <Github size={32} />
                <h3>GitHub</h3>
                <p>@marudevansh25111</p>
              </a>
              <a href="https://linkedin.com/in/devanshmaru" target="_blank" rel="noopener noreferrer" className="contact-card">
                <Linkedin size={32} />
                <h3>LinkedIn</h3>
                <p>/in/devanshmaru</p>
              </a>
              <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="contact-card">
                <BookOpen size={32} />
                <h3>Google Scholar</h3>
                <p>View Publications</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Devansh Maru. All rights reserved.</p>
          {/* <p>Built with React & ❤️</p> */}
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
