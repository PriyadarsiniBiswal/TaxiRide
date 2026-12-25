import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <h1>Book Your Ride With Book A Taxi</h1>

          <p>
            Your convenient and reliable taxi booking service.
            Book a ride quickly and travel comfortably.
          </p>

          <Link to="/booking" className="primary-button">
            Book a Ride
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Book A Taxi?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>Easy Booking</h3>
            <p>
              Book your taxi through a simple and user-friendly
              booking form.
            </p>
          </div>

          <div className="feature-card">
            <h3>Comfortable Rides</h3>
            <p>
              Enjoy a convenient and comfortable travelling
              experience.
            </p>
          </div>

          <div className="feature-card">
            <h3>Reliable Service</h3>
            <p>
              Our service is designed to make taxi booking
              simple and convenient.
            </p>
          </div>

        </div>
      </section>

      <section className="cta">
        <h2>Ready to Book Your Ride?</h2>

        <p>
          Enter your trip details and request your taxi today.
        </p>

        <Link to="/booking" className="primary-button">
          Book Now
        </Link>
      </section>

    </div>
  );
}

export default Home;