import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Portfolio.css';

const Portfolio = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Property Management Platform',
      category: 'Web App',
      industry: 'Real Estate',
      image: 'https://images.unsplash.com/photo-1486325212207-dba0f99b72f0?w=500&h=500&fit=crop',
      problem: 'Properties were being managed manually with spreadsheets',
      solution: 'Built a comprehensive web platform to manage listings, inquiries, and transactions',
      results: '300% increase in inquiries, 50% faster sales cycle'
    },
    {
      id: 2,
      title: 'E-Commerce Mobile App',
      category: 'Mobile App',
      industry: 'Retail',
      image: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=500&h=500&fit=crop',
      problem: 'Limited mobile presence reducing customer reach',
      solution: 'Developed iOS and Android app with seamless shopping experience',
      results: '200% increase in mobile sales, 4.8 star rating'
    },
    {
      id: 3,
      title: 'Marketing Campaign Dashboard',
      category: 'Digital Ads',
      industry: 'SaaS',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=500&fit=crop',
      problem: 'Campaign data scattered across multiple platforms',
      solution: 'Created unified dashboard for campaign management and analytics',
      results: '45% improvement in ROI, real-time insights'
    },
    {
      id: 4,
      title: 'School Management System',
      category: 'Web App',
      industry: 'Education',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&h=500&fit=crop',
      problem: 'Manual student records and communication challenges',
      solution: 'Integrated platform for students, teachers, and parents',
      results: '100% digital record keeping, improved parent engagement'
    },
    {
      id: 5,
      title: 'Logistics Tracking System',
      category: 'Web App',
      industry: 'Logistics',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=500&fit=crop',
      problem: 'No real-time visibility into shipments',
      solution: 'Built real-time tracking and management system',
      results: '99.2% on-time delivery, improved customer satisfaction'
    },
    {
      id: 6,
      title: 'Corporate Digital Platform',
      category: 'Web App',
      industry: 'Corporate',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop',
      problem: 'Inefficient internal processes and communication',
      solution: 'Custom intranet and process automation system',
      results: '40% increase in productivity, centralized communication'
    }
  ];

  return (
    <div className="portfolio-page">
      <section className="portfolio-header">
        <div className="container">
          <h1 data-aos="fade-up">Our Portfolio</h1>
          <p data-aos="fade-up" data-aos-delay="100">Showcase of successful projects and real results</p>
        </div>
      </section>

      <section className="section portfolio-projects">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={project.id} className="project-card card" data-aos="zoom-in" data-aos-delay={index * 50}>
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <span className="category-badge">{project.category}</span>
                  </div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p className="industry">{project.industry}</p>
                  <div className="project-details">
                    <div className="detail">
                      <h5>Problem</h5>
                      <p>{project.problem}</p>
                    </div>
                    <div className="detail">
                      <h5>Solution</h5>
                      <p>{project.solution}</p>
                    </div>
                    <div className="detail">
                      <h5>Results</h5>
                      <p className="results">{project.results}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
