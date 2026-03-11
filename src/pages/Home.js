import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCode, FiSmartphone, FiTrendingUp, FiZap, FiCheck } from 'react-icons/fi';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Home.css';

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const services = [
    {
      id: 1,
      icon: <FiCode size={40} />,
      title: 'Website Development',
      description: 'Professional websites built with modern technology to establish your online presence',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop'
    },
    {
      id: 2,
      icon: <FiSmartphone size={40} />,
      title: 'App Development',
      description: 'Native and cross-platform mobile applications designed for optimal user experience',
      image: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=500&h=500&fit=crop'
    },
    {
      id: 3,
      icon: <FiTrendingUp size={40} />,
      title: 'Digital Advertising',
      description: 'Strategic campaigns on Google, Facebook, and Instagram to reach your target audience',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=500&fit=crop'
    },
    {
      id: 4,
      icon: <FiZap size={40} />,
      title: 'Business Automation',
      description: 'Custom dashboards and systems to automate operations and improve productivity',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=500&fit=crop'
    }
  ];

  const industries = [
    {
      name: 'Real Estate',
      icon: '🏢',
      description: 'Transform property listings with stunning digital solutions',
      image: 'https://images.unsplash.com/photo-1486325212207-dba0f99b72f0?w=500&h=500&fit=crop'
    },
    {
      name: 'Startups & SMEs',
      icon: '🚀',
      description: 'Launch and grow your business with digital tools',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop'
    },
    {
      name: 'Schools & Institutions',
      icon: '📚',
      description: 'Enhance learning experiences with digital platforms',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&h=500&fit=crop'
    },
    {
      name: 'Corporate Organizations',
      icon: '🏛️',
      description: 'Enterprise solutions for large-scale operations',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <h1>Digital Infrastructure for Modern Businesses</h1>
            <p>We build websites, apps, and digital systems that help businesses grow faster.</p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">Request a Consultation</Link>
              <Link to="/services" className="btn btn-secondary">Get a Free Website Audit</Link>
            </div>
          </div>
          <div className="hero-image" data-aos="fade-up" data-aos-delay="200">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop" alt="Team working on digital solutions" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={service.id} className="service-card card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="service-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section industries-section">
        <div className="container">
          <div className="section-title">
            <h2>Industries We Serve</h2>
          </div>
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div key={index} className="industry-card card" data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="industry-icon">{industry.icon}</div>
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section why-choose-section">
        <div className="container">
          <div className="why-choose-content">
            <div className="why-choose-image" data-aos="fade-right">
              <img src="https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&h=600&fit=crop" alt="Why choose RiteByte" />
            </div>
            <div className="why-choose-text" data-aos="fade-left">
              <h2>Why Choose RiteByte?</h2>
              <div className="benefits-list">
                <div className="benefit-item">
                  <FiCheck className="benefit-icon" />
                  <div>
                    <h4>Professional Modern Design</h4>
                    <p>Creating stunning, user-centered interfaces</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FiCheck className="benefit-icon" />
                  <div>
                    <h4>Scalable Software Solutions</h4>
                    <p>Systems built to grow with your business</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FiCheck className="benefit-icon" />
                  <div>
                    <h4>Business-Focused Technology</h4>
                    <p>Solutions aligned with your goals</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FiCheck className="benefit-icon" />
                  <div>
                    <h4>Reliable Support</h4>
                    <p>Dedicated team ready to help</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FiCheck className="benefit-icon" />
                  <div>
                    <h4>Efficient Development</h4>
                    <p>Fast delivery without compromising quality</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Company Section */}
      <section className="section parent-company-section">
        <div className="container">
          <div className="parent-content" data-aos="fade-up">
            <h2>Backed by Cpace Technologies Limited</h2>
            <div className="parent-card card">
              <p>RiteByte operates as a subsidiary of <strong>Cpace Technologies Limited</strong>, a technology company focused on building innovative digital infrastructure and software solutions for global markets.</p>
              <p>This partnership ensures that our clients benefit from enterprise-grade expertise and cutting-edge technology solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content" data-aos="zoom-in">
            <h2>Ready to Transform Your Business Digitally?</h2>
            <p>Let RiteByte build the technology that powers your business growth.</p>
            <Link to="/contact" className="btn btn-primary">Get Started Today</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
