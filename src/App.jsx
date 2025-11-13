import React, { useState } from "react";
import odam1 from "./assets/odamnirasmi1.png";
import rasm2 from "./assets/rasm2.png";
import rasm3 from "./assets/rasm3.png";
import rasm4 from "./assets/rasm4.png";
function App() {
  const skills = [
    { name: "HTML", level: "4 Years Experience" },
    { name: "CSS", level: "4 Years Experience" },
    { name: "JavaScript", level: "4 Years Experience" },
    { name: "React", level: "3 Years Experience" },
    { name: "Accessibility", level: "3 Years Experience" },
    { name: "SASS", level: "2 Years Experience" },
  ];
  const projects = [
    { title: "DESIGN PORTFOLIO", tech: "HTML CSS", img: rasm2 },
    { title: "E-LEARNING LANDING PAGE", tech: "HTML CSS", img: rasm3 },
    { title: "TODO WEB APP", tech: "HTML CSS JAVASCRIPT", img: rasm4 },
    { title: "ENTERTAINMENT WEB APP", tech: "HTML CSS JAVASCRIPT", img: rasm2 },
    { title: "MEMORY GAME", tech: "HTML CSS JAVASCRIPT", img: rasm3 },
    { title: "WEATHER APP", tech: "REACT TAILWIND API", img: rasm4 },
  ];
  const [formData, setFormData] = useState({ name: "", email: "", message: "", });
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form yuborildi:", formData);
    setFormData({ name: "", email: "", message: "" });
  };
  return (
    <div className="bg-black text-white min-h-screen font-sans flex flex-col items-center">
      <nav className="w-full max-w-6xl flex justify-between items-center p-6">
        <h1 className="text-2xl font-bold">adamkeyes</h1>
        <div className="flex gap-6 text-gray-300 text-2xl">
          <i className="fa-brands fa-github"></i>
          <i className="fa-brands fa-linkedin"></i>
          <i className="fa-brands fa-square-twitter"></i>
          <i className="fa-brands fa-telegram"></i>
        </div>
      </nav>
      <section className="flex flex-col md:flex-row justify-between items-center max-w-6xl w-full px-6 py-10 md:py-20 gap-12">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Nice to meet you! <br />
            <span className=""> I’m  <span className="border-b-2 border-green-400">Adam Keyes.</span></span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto md:mx-0">  Based in the UK, I'm a front-end developer passionate about building accessible web apps that users love. </p>
          <button className="border-b-2 border-green-400 text-lg hover:text-green-400">  Contact Me </button>
        </div>
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={odam1}
            alt="Adam Keyes"
            className="w-[320px] h-[400px] object-cover border-2 border-gray-700 rounded-md shadow-lg" />
        </div>
      </section>
      <section className="w-full max-w-6xl border-t border-gray-700 py-16 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center md:text-left">
        {skills.map((skill, e) => (
          <div key={e}>
            <h3 className="text-3xl font-bold mb-2">{skill.name}</h3>
            <p className="text-gray-400">{skill.level}</p>
          </div>
        ))}
      </section>
      <section className="w-full max-w-6xl border-t border-gray-700 py-16 px-6">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">Projects</h2>
          <button className="border-b-2 border-green-400 hover:text-green-400">  CONTACT ME </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <div key={i}>
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-[280px] object-cover rounded-md border border-gray-700"
              />
              <h3 className="text-xl font-bold mt-4">{project.title}</h3>
              <p className="text-gray-400 text-sm">{project.tech}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="w-full max-w-4xl border-t border-gray-700 py-16 px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6">Contact</h2>
            <p className="text-gray-400 text-lg">
              I would love to hear about your project and how I could help. Please fill in the form, and I'll get back to you as soon as possible.
            </p>
          </div>
          <div className="flex-1 w-full">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <label htmlFor="name" className="w-24 text-sm font-bold uppercase tracking-wider text-gray-300 whitespace-nowrap"> NAME </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="flex-1 bg-transparent border-b border-gray-600 py-2 text-white focus:outline-none focus:border-green-400 transition-colors"
                  required />
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <label htmlFor="email" className="w-24 text-sm font-bold uppercase tracking-wider text-gray-300 whitespace-nowrap"> EMAIL   </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="flex-1 bg-transparent border-b border-gray-600 py-2 text-white focus:outline-none focus:border-green-400 transition-colors"
                  required />
              </div>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <label htmlFor="message" className="w-24 text-sm font-bold uppercase tracking-wider text-gray-300 whitespace-nowrap mt-2"> MESSAGE  </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="flex-1 bg-transparent border-b border-gray-600 py-2 text-white focus:outline-none focus:border-green-400 transition-colors resize-none"
                  required />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="border-b-2 border-green-400 py-2 px-1 text-lg font-bold hover:text-green-400 transition-colors"  >SEND MESSAGE  </button>
              </div>
            </form>
            <div className="mt-16 pt-8 border-t border-gray-600">
              <div className="flex flex-col sm:flex-row  justify-between items-center gap-6">
                <p className="text-2xl font-bold sm:mr-10">adamkeyes</p>
                <div className="flex gap-6 text-gray-300 text-2xl">
                  <i class="fa-brands fa-github"></i>
                  <i class="fa-brands fa-linkedin"></i>
                  <i class="fa-brands fa-square-twitter"></i>
                  <i class="fa-brands fa-telegram"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
export default App;





