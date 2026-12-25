import React from "react";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      title: "City Taxi",
      description:
        "Convenient taxi rides for travelling within the city."
    },
    {
      title: "Airport Transfer",
      description:
        "Book a ride for travelling to or from the airport."
    },
    {
      title: "Outstation Ride",
      description:
        "Plan comfortable trips between different locations."
    },
    {
      title: "Scheduled Ride",
      description:
        "Provide your pickup details and schedule your ride."
    }
  ];

  return (
    <div className="page-container">

      <section className="page-header">
        <h1>Our Services</h1>
        <p>Choose a service according to your travel needs.</p>
      </section>

      <section className="service-grid">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <Link to="/booking" className="secondary-button">
              Book This Service
            </Link>

          </div>
        ))}

      </section>

    </div>
  );
}

export default Services;