import React, { useState } from "react";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    diners: "",
    name: "",
    contact: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.date || !formData.time || !formData.diners || !formData.name || !formData.contact) {
      setMessage("Please fill in all fields.");
      return;
    }
    setMessage(`Reservation confirmed for ${formData.name} at ${formData.time} on ${formData.date}.`);
    setFormData({ date: "", time: "", diners: "", name: "", contact: "" });
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Table reservation form">
      <label htmlFor="date">Date</label>
      <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />

      <label htmlFor="time">Time</label>
      <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required />

      <label htmlFor="diners">Number of Diners</label>
      <input type="number" id="diners" name="diners" value={formData.diners} onChange={handleChange} min="1" required />

      <label htmlFor="name">Full Name</label>
      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />

      <label htmlFor="contact">Contact Info</label>
      <input type="email" id="contact" name="contact" value={formData.contact} onChange={handleChange} placeholder="email@example.com" required />

      <button type="submit">Reserve Table</button>

      {message && <p className="confirmation">{message}</p>}
    </form>
  );
};

export default BookingForm;
