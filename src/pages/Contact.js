import React from "react";

function Contact() {
  return (
    <div className="page-container">

      <section className="page-header">
        <h1>Contact Us</h1>
        <p>We would love to hear from you.</p>
      </section>

      <section className="contact-section">

        <div className="contact-card">
          <h2>Get In Touch</h2>

          <p>
            If you have questions about our taxi booking
            service, feel free to contact us.
          </p>

          <p>
            <strong>Email:</strong> support@bookataxi.com
          </p>

          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>

          <p>
            <strong>Address:</strong> India
          </p>
        </div>

      </section>

    </div>
  );
}

export default Contact;