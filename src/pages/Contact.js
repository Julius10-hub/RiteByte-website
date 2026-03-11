import React, { useState, useEffect } from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [submitStatus, setSubmitStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
      setIsLoading(false);

      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="contact-page">
      <section className="contact-header">
        <div className="container">
          <h1 data-aos="fade-up">Get In Touch</h1>
          <p data-aos="fade-up" data-aos-delay="100">We'd love to hear about your project</p>
        </div>
      </section>

      <section className="section contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-section" data-aos="fade-right">
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    placeholder="your@email.com"
                  />
                </div>

                <div className="form-group">
                  <label>Company Name</label>
                  <input 
                    type="text" 
                    name="company" 
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                  />
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    required 
                    rows="6"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>

                {submitStatus === 'success' && (
                  <div className="success-message">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>

            <div className="contact-info-section" data-aos="fade-left">
              <h2>Contact Information</h2>

              <div className="info-card card">
                <FiMail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:hello@ritebyte.com">hello@ritebyte.com</a></p>
                  <p><a href="mailto:support@ritebyte.com">support@ritebyte.com</a></p>
                </div>
              </div>

              <div className="info-card card">
                <FiPhone className="info-icon" />
                <div>
                  <h4>Phone</h4>
                  <p><a href="tel:+256708345678">+256 708 345 678</a></p>
                  <p className="hours">Mon - Fri, 9:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="info-card card">
                <FiMapPin className="info-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Uganda</p>
                  <p className="hours">Central Africa</p>
                </div>
              </div>

              <div className="whatsapp-section">
                <h4>Chat with us</h4>
                <a href="https://wa.me/256708345678" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                  WhatsApp Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section free-audit">
        <div className="container">
          <div className="audit-content" data-aos="zoom-in">
            <h2>Free Website Audit</h2>
            <p>Get a comprehensive review of your digital presence and recommendations for improvement. No commitment required.</p>
            <button className="btn btn-primary">Request Your Free Audit</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
