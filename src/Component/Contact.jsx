import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-section">
        <h1>Get in Touch</h1>
        <p className="contact-subtitle">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
        
        <div className="contact-card">
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="Enter your full name" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                placeholder="Enter your email address" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                placeholder="What is this about?" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                placeholder="Write your message here..." 
                rows="5"
                required 
              ></textarea>
            </div>
            
            <button type="submit" className="contact-submit-btn">
              Send Message
              <span className="btn-icon">→</span>
            </button>
          </form>
          
          <div className="contact-info">
            <div className="contact-info-item">
              <span className="info-icon">📍</span>
              <span>Kigali, Rwanda</span>
            </div>
            <div className="contact-info-item">
              <span className="info-icon">📧</span>
              <span>info@uwimbabazi-jeanne.com</span>
            </div>
            <div className="contact-info-item">
              <span className="info-icon">📱</span>
              <span>+250 788 000 000</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
