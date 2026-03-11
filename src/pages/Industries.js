import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Industries.css';

const Industries = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
    window.scrollTo(0, 0);
  }, []);

  const industries = [
    {
      name: 'Real Estate',
      description: 'Transform property listings with stunning digital solutions. We help real estate companies showcase properties, manage inquiries, and close more deals.',
      image: 'https://images.unsplash.com/photo-1486325212207-dba0f99b72f0?w=600&h=600&fit=crop',
      benefits: ['Property Showcase Websites', 'Virtual Tours', 'CRM Integration', 'Lead Management']
    },
    {
      name: 'Startups & SMEs',
      description: 'Launch and grow your business with digital tools. We provide cost-effective solutions that scale with your growth.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop',
      benefits: ['Affordable Solutions', 'Growth-Ready Platform', 'Marketing Tools', 'Customer Portal']
    },
    {
      name: 'Schools & Institutions',
      description: 'Enhance learning experiences with digital platforms. Our solutions connect educators, students, and parents.',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=600&fit=crop',
      benefits: ['Learning Management System', 'Student Portal', 'Parent App', 'Digital Content']
    },
    {
      name: 'Corporate Organizations',
      description: 'Enterprise solutions for large-scale operations. Streamline processes and improve productivity.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop',
      benefits: ['Enterprise Portals', 'Workflow Automation', 'Analytics Dashboard', 'Security Compliance']
    }
  ];

  return (
    <div className="industries-page">
      <section className="industries-header">
        <div className="container">
          <h1 data-aos="fade-up">Industries We Serve</h1>
          <p data-aos="fade-up" data-aos-delay="100">Custom digital solutions for every industry</p>
        </div>
      </section>

      <section className="section industries-showcase">
        <div className="container">
          {industries.map((industry, index) => (
            <div key={index} className={`industry-showcase ${index % 2 === 0 ? 'left' : 'right'}`} data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}>
              <div className="industry-img">
                <img src={industry.image} alt={industry.name} />
              </div>
              <div className="industry-details">
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
                <div className="benefits-list">
                  {industry.benefits.map((benefit, idx) => (
                    <div key={idx} className="benefit">
                      <span className="check">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Industries;
