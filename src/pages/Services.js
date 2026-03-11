import React, { useEffect } from 'react';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Services.css';

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      id: 1,
      title: 'Website Development',
      description: 'Professional websites built with modern technology to establish your online presence',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Mobile-First'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'App Development',
      description: 'Native and cross-platform mobile applications designed for optimal user experience',
      features: ['iOS & Android', 'Native Performance', 'User-Friendly UI', 'App Store Ready'],
      image: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=600&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Digital Advertising',
      description: 'Strategic campaigns on Google, Facebook, and Instagram to reach your target audience',
      features: ['Campaign Strategy', 'Google Ads', 'Social Media Ads', 'Analytics & Reporting'],
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Business Automation',
      description: 'Custom dashboards and systems to automate operations and improve productivity',
      features: ['Custom Dashboards', 'Process Automation', 'Data Integration', 'Real-time Monitoring'],
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=600&fit=crop'
    }
  ];

  const process = [
    { step: '01', title: 'Consultation', description: 'Understanding your business needs and goals' },
    { step: '02', title: 'Planning', description: 'Creating comprehensive project strategy' },
    { step: '03', title: 'Design', description: 'Designing stunning mockups and prototypes' },
    { step: '04', title: 'Development', description: 'Building with latest technologies' },
    { step: '05', title: 'Testing', description: 'Ensuring quality and performance' },
    { step: '06', title: 'Deployment', description: 'Launching and supporting your project' }
  ];

  return (
    <div className="services-page">
      {/* Header */}
      <section className="services-header">
        <div className="container">
          <h1 data-aos="fade-up">Our Services</h1>
          <p data-aos="fade-up" data-aos-delay="100">Comprehensive digital solutions tailored to your business needs</p>
        </div>
      </section>

      {/* Services Details */}
      <section className="section services-details">
        <div className="container">
          {services.map((service, index) => (
            <div key={service.id} className={`service-detail ${index % 2 === 0 ? 'left' : 'right'}`} data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}>
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="features">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="feature">
                      <FiCheck className="feature-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="btn btn-secondary">Learn More <FiArrowRight /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Development Process</h2>
          </div>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-card card" data-aos="zoom-in" data-aos-delay={index * 50}>
                <div className="process-step">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
