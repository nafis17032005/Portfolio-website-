import React from 'react'

import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaReact, FaNodeJs } from "react-icons/fa"; // React & Node icons
import { FaReact as FaReactIcon, FaNodeJs as FaNodeIcon } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiTailwindcss, SiJavascript } from 'react-icons/si';
import nafis from '../assets/images/nafis.jpeg'
import nafis2 from '../assets/images/nafis2.jpeg'

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import reaslEstate from '../assets/images/real_estate.jpg'
import sevenclothhing from '../assets/images/sevenclothhing.png'
import auth_image from '../assets/images/auth.png'

import {
    FiMapPin,
    FiSend,
} from "react-icons/fi";
import { useState } from 'react';
import emailjs from "@emailjs/browser";
import { Toaster, toast } from "react-hot-toast";

const Homepage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const projects = [
        {
            title: "Seven Clothing",
            description:
                "A B2B clothing platform for shirts, t-shirts, and corporate uniforms.",
            tech: ["React", "Tailwind CSS", "JavaScript"],
            image: sevenclothhing,
            live: "https://www.sevenclothing.in/",
            github: "#",
        },
        {
            title: "Real Estate Platform",
            description:
                "A responsive real estate application for browsing and exploring properties.",
            tech: ["React", "Tailwind CSS", "JavaScript"],
            image: reaslEstate,
            live: "",
            github: "https://github.com/nafis17032005/Real_Estate_website.git",
        },
        {
            title: "Authentication System",
            description:
                "A full-stack authentication system implementing secure user login and logout functionality with a React frontend and Node.js/Express backend.",
            tech: ["React", "Node.js", "Express", "MongoDB",],
            image: auth_image,
            live: "#",
            github: "https://github.com/nafis17032005/MERN_Project.git",
        },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {

            const response = await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formData,
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
                }
            )

            if (response.status === 200) {
                toast.success("Message sent successfully!");
            }
        } catch (error) {
            console.error(error)
            toast.error("Failed to send message. Please try again later.");
        }
    }

    return (
        <>
            <Toaster position="top-right" />

            {/* hero section  */}
            <section
                id="home"
                className="relative bg-slate-950 text-white min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
                {/* Background Decorative Blur Highlights */}
                <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">

                    {/* Left Column: Info & Action Buttons */}
                    <div className="lg:col-span-7 space-y-6 text-left">

                        {/* Availability Badge */}
                        <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-slate-300">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                            <span>Based in India • Available for Remote Work / Freelance</span>
                        </div>

                        {/* Main Title */}
                        <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                            Full-Stack <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400">
                                MERN Developer
                            </span>
                        </h1>

                        <h2 className="text-lg sm:text-xl font-medium text-slate-300">
                            Building scalable web applications with clean architecture & modern UI.
                        </h2>

                        <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
                            Hands-on experience in building full-stack applications using
                            <strong className="text-slate-200 font-semibold"> MongoDB, Express.js, React, Node.js,</strong> and <strong className="text-slate-200 font-semibold">Tailwind CSS</strong>. Focused on writing modular backend code and responsive user interfaces.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4 pt-2">
                            <a
                                href="#projects"
                                className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 group"
                            >
                                <span>View Projects</span>
                                <FiArrowUpRight className="text-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>

                            {/* <a
              href="/resume.pdf"
              download
              className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium px-6 py-3 rounded-xl transition-colors"
            >
              <FiDownload className="text-lg text-slate-400" />
              <span>Get Resume</span>
            </a> */}
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center space-x-5 pt-4 border-t border-slate-800/80 max-w-md">
                            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Socials</span>
                            <div className="flex space-x-4 text-slate-400">
                                <a
                                    href="https://github.com/nafis17032005"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    <FiGithub className="text-xl" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/nafis-rashdi-a5269933a/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-indigo-400 transition-colors"
                                >
                                    <FiLinkedin className="text-xl" />
                                </a>
                                <a href="mailto:your.email@example.com" className="hover:text-emerald-400 transition-colors">
                                    <FiMail className="text-xl" />
                                </a>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Experience Card & Tech Badges */}
                    <div className="lg:col-span-5 flex justify-center">
                        <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl relative space-y-6">

                            {/* Developer Card Header */}
                            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                                <div className="flex items-center space-x-3">
                                    <div className="h-8 w-8 md:w-10 md:h-10 rounded-full p-2 bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center font-bold text-indigo-400 text-[10px] md:text-sm">
                                        DEV
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-200">Full-Stack Profile</h3>
                                        <p className="text-xs text-slate-400">MERN Stack Specialist</p>
                                    </div>
                                </div>
                                <span className="text-xs font-mono bg-indigo-500/10 text-indigo-400 px-2.5 py-1 rounded-md border border-indigo-500/20">
                                    6 Months Exp.
                                </span>
                            </div>

                            {/* Quick Stats Grid */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                                    <p className="text-2xl font-bold text-indigo-400">6+</p>
                                    <p className="text-xs text-slate-400 mt-1">Months Building Apps</p>
                                </div>
                                <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                                    <p className="text-2xl font-bold text-emerald-400">100%</p>
                                    <p className="text-xs text-slate-400 mt-1">MERN Focused</p>
                                </div>
                            </div>

                            {/* Tech Stack List */}
                            <div>
                                <span className="text-xs font-semibold text-slate-500 block mb-3 uppercase tracking-wider">
                                    Core Technologies
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    <span className="inline-flex items-center space-x-1.5 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                                        <FaReactIcon className="text-sky-400 text-sm" />
                                        <span>React</span>
                                    </span>
                                    <span className="inline-flex items-center space-x-1.5 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                                        <FaNodeIcon className="text-emerald-400 text-sm" />
                                        <span>Node.js</span>
                                    </span>
                                    <span className="inline-flex items-center space-x-1.5 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                                        <SiExpress className="text-slate-300 text-sm" />
                                        <span>Express</span>
                                    </span>
                                    <span className="inline-flex items-center space-x-1.5 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                                        <SiMongodb className="text-emerald-500 text-sm" />
                                        <span>MongoDB</span>
                                    </span>
                                    <span className="inline-flex items-center space-x-1.5 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                                        <SiTailwindcss className="text-sky-400 text-sm" />
                                        <span>Tailwind CSS</span>
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            {/* about section  */}
            <section
                id="about"
                className="min-h-screen bg-slate-800 px-6 py-16 md:py-20 text-white"
            >
                <div className="mx-auto max-w-6xl">
                    {/* Heading */}
                    <div className="mb-5 md:mb-12">
                        <p className="mb-2 text-center text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
                            About Me
                        </p>

                        <h2 className="text-2xl text-center font-bold md:text-5xl">
                            A little bit about me
                        </h2>
                    </div>

                    {/* Content */}
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">
                        {/* Left Side */}
                        <div>
                            <h3 className="mb-1.5 md:mb-5 text-lg md:text-3xl font-semibold">
                                MERN Stack Developer
                            </h3>

                            <p className="mb-5 leading-8 text-sm md:text-base text-slate-300">
                                I’m a MERN Stack Developer with 6 months of hands-on
                                experience, primarily focused on building responsive and
                                user-friendly web applications.
                            </p>

                            <p className="mb-5 leading-8 text-sm md:text-base text-slate-300">
                                My strongest area is frontend development, where I work with
                                modern technologies to create clean, scalable, and engaging
                                user interfaces.
                            </p>

                            <p className="leading-8 text-sm md:text-base text-slate-300">
                                I’m passionate about turning ideas into practical web
                                experiences and continuously improving my development skills.
                            </p>
                        </div>

                        {/* Right Side */}
                        <div>
                            <div className="flex gap-2 md:gap-4 justify-center md:justify-start">
                                <div className="h-35 w-35 md:h-40 md:w-40 mb-6 rounded-xl md:ml-4 overflow-hidden border border-slate-700 ">
                                    <img src={nafis} alt="Nafis" />
                                </div>
                                <div className="h-35 w-35 md:h-40 md:w-40 mb-6 rounded-xl md:ml-4 overflow-hidden border border-slate-700 ">
                                    <img src={nafis2} alt="Nafis2" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
                                <h3 className="mb-6 text-2xl font-semibold">
                                    Education
                                </h3>

                                <div className="border-l-2 border-blue-500 pl-5">
                                    <h4 className="text-xl font-semibold">
                                        Bachelor of Computer Applications
                                    </h4>

                                    <p className="mt-2 text-slate-400">
                                        Kurukshetra University
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* project section  */}
            <section
                id="projects"
                className="bg-slate-950 px-6 p-16 md:py-20 text-white"
            >
                <div className="mx-auto max-w-6xl">

                    {/* Section Heading */}
                    <div className="mb-12 text-center">
                        <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
                            My Work
                        </p>

                        <h2 className="text-4xl font-bold md:text-5xl">
                            Projects
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
                            Some of the projects I have worked on using modern web
                            technologies.
                        </p>
                    </div>

                    {/* Slider */}
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop
                        breakpoints={{
                            768: {
                                slidesPerView: 2,
                            },
                            1024: {
                                slidesPerView: 3,
                            },
                        }}
                        className="pb-12"
                    >
                        {projects.map((project) => (
                            <SwiperSlide key={project.title}>
                                <div className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900  hover:border-slate-700">

                                    {/* Project Image */}
                                    <div className="h-30 md:h-52 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-6">
                                        <h3 className="mb-2 md:mb-3 text-xl md:text-2xl font-semibold">
                                            {project.title}
                                        </h3>

                                        <p className="mb-5 min-h-[72px] text-sm leading-6 text-slate-400">
                                            {project.description}
                                        </p>

                                        {/* Technologies */}
                                        <div className="mb-6 flex flex-wrap gap-2">
                                            {project.tech.map((technology) => (
                                                <span
                                                    key={technology}
                                                    className="rounded-full bg-slate-800 px-3 py-1 text-[10px] md:text-xs font-medium text-slate-300"
                                                >
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Buttons */}
                                        {project.title === "Seven Clothing" ? (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium transition hover:bg-blue-600"
                                            >
                                                Live Demo
                                            </a>
                                        ) : (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium transition hover:bg-slate-800"
                                            >
                                                GitHub
                                            </a>
                                        )
                                        }
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            {/* contact section  */}
            <section
                id="contact"
                className="bg-slate-950 px-6 pb-20 text-white"
            >
                <div className="mx-auto max-w-6xl">
                    {/* Heading */}
                    <div className="mb-14 text-center">
                        <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-indigo-400">
                            Get In Touch
                        </p>

                        <h2 className="text-4xl font-bold md:text-5xl">
                            Contact Me
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
                            Have a project in mind or want to discuss an opportunity?
                            Feel free to get in touch with me.
                        </p>
                    </div>

                    {/* Contact Content */}
                    <div className="grid gap-10 md:grid-cols-2">
                        {/* Left Side */}
                        <div>
                            <h3 className="mb-4 text-2xl font-semibold">
                                Let's work together
                            </h3>

                            <p className="mb-8 leading-7 text-slate-400">
                                I'm always open to discussing new projects, development
                                opportunities, or ideas. You can reach me through the
                                following platforms.
                            </p>

                            {/* Email */}
                            <a
                                // href="mailto:yourmail@gmail.com"
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=nafisrashdi10@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mb-5 flex items-center gap-4 text-slate-300 transition-colors hover:text-indigo-400"
                            >
                                <span className="rounded-lg bg-slate-900 p-3">
                                    <FiMail className="text-xl" />
                                </span>

                                <span>
                                    <span className="block text-sm text-slate-500">
                                        Email
                                    </span>
                                    nafisrashdi10@gmail.com
                                </span>
                            </a>

                            {/* Location */}
                            <div className="mb-5 flex items-center gap-4 text-slate-300">
                                <span className="rounded-lg bg-slate-900 p-3">
                                    <FiMapPin className="text-xl" />
                                </span>

                                <span>
                                    <span className="block text-sm text-slate-500">
                                        Location
                                    </span>
                                    India
                                </span>
                            </div>

                            {/* Social Links */}
                            <div className="mt-8 flex gap-4">
                                <a
                                    href="https://github.com/nafis17032005"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-lg border border-slate-800 bg-slate-900 p-3 transition hover:border-slate-700 hover:text-white"
                                >
                                    <FiGithub className="text-xl" />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/nafis-rashdi-a5269933a/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-lg border border-slate-800 bg-slate-900 p-3 transition hover:border-indigo-500 hover:text-indigo-400"
                                >
                                    <FiLinkedin className="text-xl" />
                                </a>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-2xl border border-slate-800 bg-slate-900 p-4 md:p-8">
                            {/* Name */}
                            <div className="mb-5">
                                <label
                                    htmlFor="name"
                                    className=" mb-1 md:mb-2 block text-[12px] md:text-sm font-medium text-slate-300"
                                >
                                    Name
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-1.5 md:py-3 text-white outline-none transition focus:border-indigo-500"
                                />
                            </div>

                            {/* Email */}
                            <div className="mb-5">
                                <label
                                    htmlFor="email"
                                    className=" mb-1 md:mb-2 block text-[12px] md:text-sm font-medium text-slate-300"
                                >
                                    Email
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-1.5 md:py-3 text-white outline-none transition focus:border-indigo-500"
                                />
                            </div>

                            {/* Message */}
                            <div className="mb-6">
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-[12px] md:text-sm font-medium text-slate-300"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    rows={5}
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full resize-none rounded-lg border border-slate-800 bg-slate-950 px-4 py-1.5 md:py-3 text-white outline-none transition focus:border-indigo-500"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 font-medium text-white transition hover:bg-indigo-600"
                            >
                                Send Message
                                <FiSend />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

        </>


    );
}

export default Homepage
