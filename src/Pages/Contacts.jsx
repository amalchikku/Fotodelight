import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contacts() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_lpjy00c",
        "contact_form",
        formRef.current,
        "nPzGtjGokTg8aGHbm"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          alert("Failed to send message");
          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Get In Touch
        </h2>

        <form ref={formRef} onSubmit={sendEmail} className="grid gap-6">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="p-4 rounded bg-gray-800 focus:outline-none"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="p-4 rounded bg-gray-800 focus:outline-none"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="p-4 rounded bg-gray-800 focus:outline-none"
          ></textarea>

          <button className="bg-indigo-600 hover:bg-indigo-700 py-4 rounded font-semibold transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contacts;
