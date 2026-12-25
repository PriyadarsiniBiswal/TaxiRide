import React, { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    time: "",
    service: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setSuccess("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.pickup.trim()) {
      newErrors.pickup = "Pickup location is required";
    }

    if (!formData.destination.trim()) {
      newErrors.destination = "Destination is required";
    }

    if (!formData.date) {
      newErrors.date = "Please select a date";
    }

    if (!formData.time) {
      newErrors.time = "Please select a time";
    }

    if (!formData.service) {
      newErrors.service = "Please select a service";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess("");
      return;
    }

    setErrors({});

    setSuccess(
      "Your ride booking request has been submitted successfully!"
    );

    setFormData({
      name: "",
      phone: "",
      pickup: "",
      destination: "",
      date: "",
      time: "",
      service: "",
    });
  };

  return (
    <div className="page-container">

      <section className="page-header">
        <h1>Book a Ride</h1>
        <p>Enter your ride details below.</p>
      </section>

      <section className="booking-section">

        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />

            {errors.name && (
              <span className="error">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
            />

            {errors.phone && (
              <span className="error">{errors.phone}</span>
            )}
          </div>

          <div className="form-group">
            <label>Pickup Location</label>

            <input
              type="text"
              name="pickup"
              value={formData.pickup}
              onChange={handleChange}
              placeholder="Enter pickup location"
            />

            {errors.pickup && (
              <span className="error">{errors.pickup}</span>
            )}
          </div>

          <div className="form-group">
            <label>Destination</label>

            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Enter destination"
            />

            {errors.destination && (
              <span className="error">{errors.destination}</span>
            )}
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Date</label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />

              {errors.date && (
                <span className="error">{errors.date}</span>
              )}
            </div>

            <div className="form-group">
              <label>Time</label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />

              {errors.time && (
                <span className="error">{errors.time}</span>
              )}
            </div>

          </div>

          <div className="form-group">
            <label>Service Type</label>

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="">Select a service</option>
              <option value="City Taxi">City Taxi</option>
              <option value="Airport Transfer">
                Airport Transfer
              </option>
              <option value="Outstation Ride">
                Outstation Ride
              </option>
              <option value="Scheduled Ride">
                Scheduled Ride
              </option>
            </select>

            {errors.service && (
              <span className="error">{errors.service}</span>
            )}
          </div>

          <button type="submit" className="submit-button">
            Book Ride
          </button>

          {success && (
            <div className="success-message">
              {success}
            </div>
          )}

        </form>

      </section>

    </div>
  );
}

export default Booking;