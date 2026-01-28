import { useState, useEffect } from 'react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.',
    image: 'https://via.placeholder.com/600x400/1e293b/3b82f6?text=E-Commerce',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    longDescription: 'Built a comprehensive e-commerce solution featuring user authentication, product management, shopping cart functionality, secure payment processing with Stripe, and an admin dashboard for managing orders and inventory. Implemented responsive design and optimized performance for fast loading times.',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Real-time collaborative task management application with drag-and-drop functionality.',
    image: 'https://via.placeholder.com/600x400/1e293b/8b5cf6?text=Task+Manager',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    longDescription: 'Developed a real-time task management application that allows teams to collaborate effectively. Features include drag-and-drop task boards, real-time updates using Firebase, user authentication, and team management. The application provides an intuitive interface for managing projects and tracking progress.',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Interactive weather dashboard with location search, forecasts, and beautiful data visualizations.',
    image: 'https://via.placeholder.com/600x400/1e293b/f59e0b?text=Weather+App',
    technologies: ['React', 'OpenWeather API', 'Chart.js'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    longDescription: 'Created an elegant weather dashboard that displays current weather conditions and forecasts for any location. Integrated with OpenWeather API to fetch real-time weather data. Implemented data visualizations using Chart.js to display temperature trends, precipitation, and other weather metrics in an easy-to-understand format.',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <button 
                  className="btn btn-primary btn-small"
                  onClick={() => openModal(project)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close modal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="modal-content">
              <div className="modal-image">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>
              <h3 className="modal-title">{selectedProject.title}</h3>
              <p className="modal-description">{selectedProject.longDescription}</p>
              <div className="modal-technologies">
                <h4>Technologies Used:</h4>
                <div className="project-technologies">
                  {selectedProject.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="modal-links">
                <a href={selectedProject.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                  View Code
                </a>
                <a href={selectedProject.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
