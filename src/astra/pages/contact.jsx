import "../pages/pages.css";

function Contact() {
  return (
    <div className="page-container">
      <h2>Contact Us</h2>

      <p>
        Have a question, feedback, or partnership idea? We're here to help!
        Reach out using the details below.
      </p>

      <div className="page-card">
        <h3>Contact Information</h3>
        <ul className="contact-details">
          <li><strong>Email:</strong> support@example.com</li>
          <li><strong>Phone:</strong> +91 98765 43210</li>
          <li><strong>Location:</strong> Chennai, Tamil Nadu, India</li>
        </ul>
      </div>

      <div className="page-card">
        <h3>Support Hours</h3>
        <p>
          Monday – Friday: <strong>9:00 AM – 6:00 PM</strong><br />
          Saturday: <strong>10:00 AM – 4:00 PM</strong><br />
          Sunday: <strong>Closed</strong>
        </p>
      </div>

      <div className="page-card">
        <h3>Send Us a Message</h3>
        <p>Name • Email • Subject • Your Message</p>
        <p>We usually respond within 24–48 hours.</p>
      </div>

      <hr />
    </div>
  );
}

export default Contact;
