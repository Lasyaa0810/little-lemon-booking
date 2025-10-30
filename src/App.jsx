import React from "react";
import Header from "./Header";
import BookingForm from "./BookingForm";
import Footer from "./Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main className="main-content">
        <section className="booking-section">
          <h2>Reserve a Table</h2>
          <p>Book your table easily using the form below.</p>
          <BookingForm />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
