'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const projects = [
    {
      title: "Sistem Manajemen Inventory",
      description: "Backend API untuk sistem inventory toko online. Fitur lengkap dengan manajemen produk, kategori, stok barang, dan laporan. Pakai Laravel dengan authentication JWT, database optimization, dan caching Redis untuk performa lebih cepat.",
      tech: ["Laravel", "MySQL", "Redis", "JWT"],
      year: "2025",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "RESTful API E-Commerce",
      description: "Membangun backend e-commerce lengkap dari nol. Ada sistem cart, checkout, payment gateway integration, order management, dan email notification. Implementasi pagination, filtering, dan sorting untuk handling data besar.",
      tech: ["Laravel", "PostgreSQL", "Midtrans", "Queue"],
      year: "2025",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Sistem Absensi Karyawan",
      description: "Backend untuk aplikasi absensi berbasis lokasi GPS. Fitur check-in/out, cuti, izin, dan dashboard admin untuk monitoring kehadiran. Pakai Laravel Sanctum untuk auth dan implementasi role-based access control.",
      tech: ["Laravel", "MySQL", "Sanctum", "API"],
      year: "2024",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "API Blog Multi-User",
      description: "REST API blog dengan fitur multi-author. Ada sistem role (admin, editor, writer), media upload, comment system, dan full-text search. Dokumentasi API pakai Swagger dan unit testing dengan PHPUnit.",
      tech: ["Laravel", "MySQL", "Elasticsearch", "Swagger"],
      year: "2024",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Authentication Service",
      description: "Microservice khusus untuk authentication dan authorization. Implement JWT, refresh token, OAuth2, dan two-factor authentication. Dipakai sebagai central auth untuk beberapa aplikasi lain.",
      tech: ["Laravel", "Redis", "OAuth2", "2FA"],
      year: "2024",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      title: "API Integration Dashboard",
      description: "Backend untuk dashboard yang mengintegrasikan berbagai third-party API. Implement rate limiting, caching strategy, dan error handling yang proper. Ada job queue untuk proses async dan webhook handler.",
      tech: ["Laravel", "MySQL", "Queue", "Webhook"],
      year: "2024",
      gradient: "from-cyan-500 to-teal-500"
    }
  ];

  const skills = [
    { name: "Laravel Framework", level: 90 },
    { name: "PHP", level: 85 },
    { name: "MySQL / PostgreSQL", level: 85 },
    { name: "REST API Development", level: 90 },
    { name: "Git & GitHub", level: 80 },
    { name: "Redis & Caching", level: 75 },
    { name: "API Authentication (JWT/OAuth)", level: 85 },
    { name: "Database Design", level: 80 }
  ];

  const heroSlides = [
    {
      title: "Backend Developer",
      subtitle: "Membangun Sistem Backend yang Robust & Scalable",
      gradient: "from-purple-400 via-pink-400 to-cyan-400"
    },
    {
      title: "API Specialist",
      subtitle: "Mengembangkan RESTful API yang Efisien",
      gradient: "from-cyan-400 via-blue-400 to-purple-400"
    },
    {
      title: "Database Architect",
      subtitle: "Merancang Database yang Optimal",
      gradient: "from-pink-400 via-purple-400 to-cyan-400"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 relative overflow-hidden">
      {/* Animated Background Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "4s" }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="space-y-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-zinc-400">Terbuka untuk Kesempatan</span>
          </div>

          {/* Profile Photo */}
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-zinc-900">
                <Image
                  src="/PAS FOTO 3X4 - DIMAS SYAHRUL SETIAJI.jpeg"
                  alt="Dimas Syahrul Setiaji"
                  width={160}
                  height={160}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
          
          {/* Main Title with Gradient */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Dimas Syahrul Setiaji
              </span>
            </h1>
            
            {/* Animated Slider for Role */}
            <div className="relative h-16 md:h-20 overflow-hidden">
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  <p className="text-2xl md:text-3xl font-medium text-zinc-300">
                    {slide.title}
                  </p>
                  <p className="text-lg md:text-xl text-zinc-400 mt-2">
                    {slide.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* Slide Indicators */}
            <div className="flex gap-2 justify-center pt-2">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-8 bg-gradient-to-r from-purple-500 to-pink-500'
                      : 'w-1.5 bg-zinc-600 hover:bg-zinc-500'
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Membangun sistem backend yang <span className="text-purple-400 font-semibold">robust</span>, 
            <span className="text-cyan-400 font-semibold"> scalable</span>, dan 
            <span className="text-pink-400 font-semibold"> efisien</span> dengan teknologi terkini
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a 
              href="#projects" 
              className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="flex items-center gap-2 justify-center">
                Lihat Project
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
            <a 
              href="#contact" 
              className="group px-8 py-4 glass border border-purple-500/30 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="flex items-center gap-2 justify-center">
                Hubungi Saya
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center pt-8">
            <a href="https://github.com/DimasSyahrul17" target="_blank" rel="noopener noreferrer" 
               className="w-12 h-12 flex items-center justify-center glass rounded-full hover:scale-110 hover:bg-white/10 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://linkedin.com/in/dimassyahrul" target="_blank" rel="noopener noreferrer"
               className="w-12 h-12 flex items-center justify-center glass rounded-full hover:scale-110 hover:bg-white/10 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://instagram.com/dimsstj" target="_blank" rel="noopener noreferrer"
               className="w-12 h-12 flex items-center justify-center glass rounded-full hover:scale-110 hover:bg-white/10 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="mailto:dimassyahrul1710@gmail.com"
               className="w-12 h-12 flex items-center justify-center glass rounded-full hover:scale-110 hover:bg-white/10 transition-all duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <h2 className="text-4xl md:text-5xl font-bold mb-2">
                Tentang <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Saya</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            </div>
            
            <div className="space-y-4 text-zinc-300 leading-relaxed text-lg">
              <p>
                Mulai belajar coding sejak SMK, berkat bimbingan guru yang mengajari sampai lulus. Awalnya tertarik web development dari konten di TikTok yang sering muncul di beranda. 
                Selain belajar di sekolah, saya juga otodidak melalui YouTube, dokumentasi, dan berbagai platform online. Ternyata seru banget, jadi konsisten terus sampai akhirnya bisa bikin project sendiri.
              </p>
              <p>
                Sekarang fokus di <span className="text-purple-400 font-semibold">backend development</span>, 
                terutama framework Laravel karena powerful, dokumentasinya lengkap, dan ecosystem-nya mature. 
                Senang explore tentang database optimization, API design pattern, caching strategy, dan sistem arsitektur yang scalable.
              </p>
              <p>
                Untuk backend, saya comfortable dengan REST API, authentication system, database design, dan integration dengan berbagai third-party services. 
                Saat ini lagi ngulik tentang <span className="text-cyan-400 font-semibold">microservices architecture</span> dan 
                <span className="text-pink-400 font-semibold"> cloud deployment</span> buat skill berikutnya.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="glass rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-purple-400">2+</div>
                <div className="text-sm text-zinc-400 mt-1">Tahun</div>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-cyan-400">10+</div>
                <div className="text-sm text-zinc-400 mt-1">Proyek</div>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-pink-400">5+</div>
                <div className="text-sm text-zinc-400 mt-1">Tech Stack</div>
              </div>
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className="relative">
            <div className="glass rounded-2xl p-8 hover:scale-105 transition-transform duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="font-mono text-sm space-y-2 text-zinc-400">
                  <div><span className="text-purple-400">const</span> <span className="text-cyan-400">developer</span> = {"{"}</div>
                  <div className="pl-4">nama: <span className="text-green-400">"Dimas Syahrul Setiaji"</span>,</div>
                  <div className="pl-4">peran: <span className="text-green-400">"Backend Developer"</span>,</div>
                  <div className="pl-4">lokasi: <span className="text-green-400">"Yogyakarta, Indonesia"</span>,</div>
                  <div className="pl-4">stack: <span className="text-green-400">"Laravel & MySQL"</span>,</div>
                  <div className="pl-4">semangat: <span className="text-green-400">"Build API & Database"</span>,</div>
                  <div className="pl-4">moto: <span className="text-green-400">"Code, Test, Deploy"</span></div>
                  <div>{"}"}</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -z-10 -top-4 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute -z-10 -bottom-4 -left-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Keahlian</span> & Kemampuan
          </h2>
          <p className="text-zinc-400 mt-4 text-lg">Teknologi yang saya kuasai</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={skill.name}
              className="glass rounded-xl p-6 hover:scale-105 transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-zinc-200 group-hover:text-white transition-colors">
                  {skill.name}
                </h3>
                <span className="text-purple-400 font-semibold">{skill.level}%</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Icons/Badges */}
        <div className="mt-12 text-center">
          <p className="text-zinc-400 mb-6">Juga berpengalaman dengan</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {["Postman", "Docker", "Composer", "PHPUnit", "Swagger", "Elasticsearch", "Nginx"].map((tech) => (
              <div 
                key={tech}
                className="px-4 py-2 glass rounded-full text-sm hover:bg-white/10 transition-colors cursor-default"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold inline-block">
            Proyek <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Unggulan</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-lg">Beberapa karya terbaru saya</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>
              
              {/* Content */}
              <div className="relative space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <span className="text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded-md">{project.year}</span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 text-xs bg-zinc-900 text-zinc-400 rounded-full border border-zinc-800 group-hover:border-purple-500/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Link */}
                <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-2 text-sm text-purple-400 font-semibold">
                    Lihat Proyek 
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 glass rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 group">
            <span className="flex items-center gap-2">
              Lihat Semua Proyek
              <svg className="w-5 h-5 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </span>
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10"></div>
          
          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            {/* Left: CTA */}
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Mari Bekerja <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Bersama</span>
                </h2>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Lagi cari kolaborasi atau mau ngobrol tentang proyek? 
                  Jangan ragu untuk menghubungi saya. Saya selalu terbuka untuk diskusi ide-ide baru! 
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <a 
                  href="mailto:dimassyahruls@gmail.com"
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-zinc-500">Email</p>
                    <p className="font-semibold group-hover:text-purple-400 transition-colors">dimassyahrul1710@gmail.com</p>
                  </div>
                  <svg className="w-5 h-5 text-zinc-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>

                <a 
                  href="https://github.com/DimasSyahrul17"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-zinc-500">GitHub</p>
                    <p className="font-semibold group-hover:text-cyan-400 transition-colors">github.com/DimasSyahrul17</p>
                  </div>
                  <svg className="w-5 h-5 text-zinc-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>

                <a 
                  href="https://linkedin.com/in/dimassyahrul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-zinc-500">LinkedIn</p>
                    <p className="font-semibold group-hover:text-blue-400 transition-colors">linkedin.com/in/dimassyahrul</p>
                  </div>
                  <svg className="w-5 h-5 text-zinc-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right: Quick Contact Form Teaser */}
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Pesan Cepat</h3>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Nama Anda"
                  className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Email Anda"
                  className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                />
                <textarea 
                  placeholder="Pesan Anda"
                  rows={4}
                  className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg focus:border-purple-500 focus:outline-none transition-colors resize-none"
                ></textarea>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300">
                  Kirim Pesan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-zinc-800/50 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                Dimas Syahrul
              </h3>
              <p className="text-zinc-500 text-sm">
                Membangun sistem backend yang robust dan scalable dengan Laravel & MySQL.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-300">Tautan Cepat</h4>
              <div className="space-y-2 text-sm">
                <a href="#projects" className="block text-zinc-500 hover:text-purple-400 transition-colors">Proyek</a>
                <a href="#contact" className="block text-zinc-500 hover:text-purple-400 transition-colors">Kontak</a>
                <a href="https://github.com/DimasSyahrul17" target="_blank" rel="noopener noreferrer" className="block text-zinc-500 hover:text-purple-400 transition-colors">GitHub</a>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-300">Tetap Update</h4>
              <p className="text-zinc-500 text-sm mb-3">Dapatkan notifikasi tentang proyek dan update terbaru.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email"
                  className="flex-1 px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                  Berlangganan
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-zinc-800/50">
            <p className="text-zinc-500 text-sm">
              © 2025 Dimas Syahrul Setiaji. Dibuat dengan Next.js & Tailwind CSS.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/DimasSyahrul17" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-purple-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://linkedin.com/in/dimassyahrul" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-purple-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
