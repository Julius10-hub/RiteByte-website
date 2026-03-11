import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './About.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
    window.scrollTo(0, 0);
  }, []);

  const team = [
    {
      name: 'Lead Developer',
      role: 'Technical Lead',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: 'Expert architect with 10+ years experience'
    },
    {
      name: 'Lead Graphics Designer',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Award-winning designer with visual expertise'
    },
    {
      name: 'Frontend Developer',
      role: 'UI Expert',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      bio: 'Specialist in creating stunning interfaces'
    },
    {
      name: 'Backend Developer',
      role: 'Systems Architect',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'Master of scalable systems architecture'
    },
    {
      name: 'UI/UX Developer',
      role: 'Experience Designer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: 'Passionate about user-centered design'
    }
  ];

  return (
    <div className="about-page">
      <section className="about-header">
        <div className="container">
          <h1 data-aos="fade-up">About RiteByte</h1>
          <p data-aos="fade-up" data-aos-delay="100">Building digital infrastructure for modern businesses</p>
        </div>
      </section>

      <section className="section about-content">
        <div className="container">
          <div className="about-intro" data-aos="fade-up">
            <h2>Our Story</h2>
            <p>RiteByte was founded with a mission to deliver exceptional digital solutions that help businesses thrive in the modern landscape. With a team of dedicated professionals, we bring expertise, creativity, and innovation to every project.</p>
          </div>

          <div className="mission-vision">
            <div className="card" data-aos="fade-right">
              <h3>Our Mission</h3>
              <p>To help businesses grow through reliable digital solutions and modern technology.</p>
            </div>
            <div className="card" data-aos="fade-left">
              <h3>Our Vision</h3>
              <p>To become a trusted technology partner for companies looking to scale through digital infrastructure.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section parent-section">
        <div className="container">
          <div className="parent-info" data-aos="zoom-in">
            <h2>Backed by Cpace Technologies Limited</h2>
            <div className="parent-card card">
              <p>RiteByte operates as a subsidiary of <strong>Cpace Technologies Limited</strong>, a leading technology company focused on building innovative digital infrastructure and software solutions for global markets.</p>
              <p>This partnership ensures our clients benefit from enterprise-grade expertise, cutting-edge technology, and a commitment to excellence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Team</h2>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card card" data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                  <p className="bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
