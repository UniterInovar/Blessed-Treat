"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-secondary/5 to-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">
            Get In Touch
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Contact & Visit Us
          </h2>
          <p className="text-lg text-foreground/70">
            We&apos;d love to hear from you. Reach out or visit our bakery.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl border border-secondary/10 text-center">
            <p className="text-2xl mb-4">📍</p>
            <h3 className="font-serif text-xl text-foreground mb-2">Location</h3>
            <p className="text-foreground/70">Fajol, Obantoko, Abeokuta</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-secondary/10 text-center">
            <p className="text-2xl mb-4">📞</p>
            <h3 className="font-serif text-xl text-foreground mb-2">Phone</h3>
            <p className="text-foreground/70">+234 (0) XXX XXX XXXX</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-secondary/10 text-center">
            <p className="text-2xl mb-4">🕐</p>
            <h3 className="font-serif text-xl text-foreground mb-2">Hours</h3>
            <p className="text-foreground/70">Daily: 7am - 7pm</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-accent/10 to-secondary/10 p-8 md:p-12 rounded-2xl border border-secondary/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-foreground font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-foreground font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-foreground font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your custom order or inquiry..."
                rows={6}
                className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-accent hover:bg-primary text-white px-8 py-3 rounded-lg font-medium text-lg transition-all hover:shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
