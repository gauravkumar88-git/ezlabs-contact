import { useState } from "react";

const API = "https://vernanbackend.ezlab.in/api/contact-us/";
export default function ContactSection() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    //  Front-end validation
    if (!data.name || !data.email || !data.phone || !data.message) {
      setMsg(" Please fill all fields.");
      return;
    }

    if (!validateEmail(data.email)) {
      setMsg(" Enter a valid email address.");
      return;
    }

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setData({ ...data, message: "Form Submitted" });
        setMsg(" Form Submitted Successfully!");
      } else {
        setMsg(" Submission failed. Try again.");
      }
    } catch {
      setMsg(" Network error. Please try again later.");
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <h2>Join the Story</h2>
          <p>Ready to bring your vision to life? Let’s talk.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your name*"
            value={data.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your email*"
            value={data.email}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={data.phone}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your message*"
            value={data.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">Submit</button>
        </form>

        <p className="status-text">{msg}</p>

      </div>
    </section>
  );
}
