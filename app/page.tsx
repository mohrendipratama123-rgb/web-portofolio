"use client";

import React, { useState, useEffect } from 'react';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Sun, 
  Moon, 
  ChevronRight, 
  Send, 
  MessageCircle, 
  CheckCircle, 
  Menu, 
  X, 
  Sparkles, 
  ArrowRight, 
  Monitor, 
  Video, 
  FileText 
} from 'lucide-react';

// Kustom SVG LinkedIn yang aman dari pembaruan versi library lucide
const LinkedInIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<any>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  const personalData = {
    name: "Moh Rendi Pratama",
    title: "IT Support & Management Student",
    location: "Bandung, Jawa Barat",
    phone: "085798436029",
    email: "mohrendipratama123@gmail.com",
    linkedin: "https://www.linkedin.com/in/moh-rendi-pratama",
    about: "Mahasiswa S1 Manajemen di Digitech University (Universitas Teknologi Digital) dengan latar belakang pendidikan vokasi di bidang Teknik Komputer dan Jaringan (TKJ). Memiliki pengalaman praktis sebagai Teknisi IT selama masa magang serta menguasai administrasi perkantoran dan penyuntingan media digital. Dikenal sebagai pribadi yang komunikatif, adaptif terhadap lingkungan baru, dan mampu bekerja sama secara efektif dalam tim. Berkomitmen untuk terus berkembang dan memberikan kontribusi positif.",
    skills: [
      { name: "Teknik Komputer & Jaringan", category: "IT", icon: Monitor },
      { name: "IT Troubleshooting & Maintenance", category: "IT", icon: Monitor },
      { name: "Administrasi Perkantoran", category: "Management", icon: FileText },
      { name: "Penyuntingan Video & Media Digital", category: "Creative", icon: Video },
      { name: "Komunikasi & Kolaborasi Tim", category: "Soft Skill", icon: User }
    ],
    education: [
      {
        institution: "Digitech University (Universitas Teknologi Digital)",
        degree: "S1 Manajemen",
        period: "Sedang Berlangsung",
        details: "Mengembangkan kompetensi dalam manajemen strategis, administrasi perkantoran, komunikasi bisnis, serta kepemimpinan operasional."
      },
      {
        institution: "Pendidikan Vokasi (SMK)",
        degree: "Teknik Komputer dan Jaringan (TKJ)",
        period: "Lulus",
        details: "Mempelajari infrastruktur jaringan, instalasi sistem operasi, administrasi server, serta troubleshooting perangkat lunak."
      }
    ],
    experience: [
      {
        role: "Teknisi IT (Magang)",
        company: "Instansi / Perusahaan Partner Vokasi",
        period: "Periode Magang",
        description: "Melakukan instalasi sistem operasi, konfigurasi jaringan lokal wifi (LAN), serta memberikan dukungan teknis (IT support) harian untuk pengguna kantor."
      }
    ],
    certifications: [
      {
        title: "Sertifikat Kompetensi TOEIC English",
        issuer: "PT Internasional Test Center",
        year: "2024",
        type: "Bahasa Inggris"
      },
      {
        title: "Bimbingan Teknis Pelatihan dan Pembuatan Editing Video",
        issuer: "Badan Riset dan Inovasi Nasional (BRIN)",
        year: "2025",
        type: "Kreatif & Media"
      },
      {
        title: "Pelatihan Smartdoc",
        issuer: "Lembaga Pelatihan",
        year: "2025 / Terbaru",
        type: "Administrasi Digital"
      }
    ]
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'experience', 'certifications', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(id);
        }
      }, { threshold: 0.4 });

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach(obs => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormState({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  const handleCopyEmail = () => {
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = personalData.email;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    try {
      document.execCommand('copy');
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 3000);
    } catch (err) {
      console.error('Gagal menyalin teks', err);
    }
    document.body.removeChild(tempTextArea);
  };

  return (
    <div className={`${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} min-h-screen font-sans transition-colors duration-300 selection:bg-teal-500 selection:text-white relative overflow-x-hidden`}>
      
      {/* Interactive Custom Cursor Backdrop Effect */}
      <div 
        className="hidden md:block fixed pointer-events-none z-50 transition-transform duration-75 ease-out rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          width: isHovering ? '60px' : '30px',
          height: isHovering ? '60px' : '30px',
          backgroundColor: isHovering ? 'rgba(20, 184, 166, 0.15)' : 'transparent',
          border: '2px solid rgba(20, 184, 166, 0.6)',
          mixBlendMode: 'difference'
        }}
      />

      {/* Decorative Radial Gradients for Premium Look */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/70 dark:bg-slate-950/75 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <a href="#hero" className="flex items-center space-x-2 group focus:outline-none" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">R</div>
            <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              {personalData.name.split(' ').slice(0,2).join(' ')}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 bg-slate-100/80 dark:bg-slate-900/80 p-1.5 rounded-full border border-slate-200/40 dark:border-slate-800/40">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'about', label: 'Tentang' },
              { id: 'skills', label: 'Keahlian' },
              { id: 'experience', label: 'Pengalaman' },
              { id: 'certifications', label: 'Sertifikasi' },
              { id: 'contact', label: 'Kontak' }
            ].map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className={`px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-300 ${
                  activeSection === tab.id 
                    ? 'bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-sm' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                {tab.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-500"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a href="#contact" className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900">
              Hubungi Saya
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[calc(100vh-64px)] flex items-center justify-center py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 text-xs sm:text-sm font-medium border border-teal-500/20">
              <Sparkles className="w-4 h-4 text-teal-500" />
              <span>Mahasiswa S1 Manajemen & Praktisi IT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Halo, Saya <br />
              <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">
                {personalData.name}
              </span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
              Menyatukan keahlian teknis operasional <strong className="text-teal-500 font-semibold">Teknik Komputer & Jaringan (TKJ)</strong> dengan pemikiran strategis dari <strong className="text-blue-500 font-semibold">S1 Manajemen</strong>.
            </p>

            <div className="flex gap-4 justify-center lg:justify-start">
              <a href="#about" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold shadow-lg">
                Mulai Jelajah
              </a>
              <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800">
                Hubungi Kontak
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-slate-900 p-3 shadow-2xl border border-slate-800 flex flex-col items-center justify-center text-center">
              <Monitor className="w-12 h-12 text-teal-400 mb-4" />
              <h3 className="text-lg font-bold text-white">{personalData.name}</h3>
              <p className="text-xs text-teal-400 font-medium mt-1">TKJ Vokasi x S1 Manajemen</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-2">Tentang Saya</h2>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">Profil Profesional</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                {personalData.about}
              </p>
            </div>
            <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-3"><MapPin className="w-5 h-5 text-teal-500" /><span>{personalData.location}</span></div>
              <div className="flex items-center space-x-3"><Phone className="w-5 h-5 text-teal-500" /><span>{personalData.phone}</span></div>
              <div className="flex items-center space-x-3"><Mail className="w-5 h-5 text-teal-500" /><span className="break-all">{personalData.email}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-100 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-2">Keahlian</h2>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">Layanan & Kompetensi</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <Monitor className="w-8 h-8 text-teal-500 mb-4" />
              <h3 className="text-lg font-bold mb-2">IT Support & Jaringan</h3>
              <p className="text-sm text-slate-500">Instalasi jaringan, troubleshooting hardware komputer, perakitan, dan sistem operasi.</p>
            </div>
            <div className="p-6 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <FileText className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="text-lg font-bold mb-2">Administrasi Kantor</h3>
              <p className="text-sm text-slate-500">Pengorganisasian arsip, pencatatan data, korespondensi digital berbekal S1 Manajemen.</p>
            </div>
            <div className="p-6 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <Video className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-bold mb-2">Penyuntingan Video</h3>
              <p className="text-sm text-slate-500">Bersertifikasi resmi dari BRIN dalam pelatihan pembuatan editing video kreatif.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Pengalaman Kerja</h3>
            {personalData.experience.map((exp, i) => (
              <div key={i} className="p-6 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-teal-500">{exp.period}</span>
                <h4 className="text-lg font-bold mt-2">{exp.role}</h4>
                <p className="text-sm text-slate-500">{exp.company}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Riwayat Pendidikan</h3>
            {personalData.education.map((edu, i) => (
              <div key={i} className="p-6 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 mb-4">
                <span className="text-xs font-bold text-blue-500">{edu.period}</span>
                <h4 className="text-lg font-bold mt-2">{edu.degree}</h4>
                <p className="text-sm text-slate-500">{edu.institution}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 bg-slate-100 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-2">Sertifikasi</h2>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">Kredensial Resmi</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personalData.certifications.map((cert, i) => (
              <div key={i} className="p-6 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <Award className="w-6 h-6 text-teal-500 mb-3" />
                  <h4 className="font-bold text-slate-900 dark:text-white">{cert.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">Penerbit: {cert.issuer}</p>
                </div>
                <span className="text-xs text-slate-400 mt-4 block">Tahun: {cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-2">Kontak</h2>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">Mari Berkolaborasi</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="p-8 bg-slate-100 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-bold mb-4">Kirim Pesan</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm outline-none text-slate-900 dark:text-white"
                />
                <input
                  type="email"
                  required
                  placeholder="Alamat Email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm outline-none text-slate-900 dark:text-white"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Isi Pesan Anda..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm outline-none text-slate-900 dark:text-white resize-none"
                />
                <button type="submit" className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl text-sm transition-all">
                  Kirim Pesan
                </button>
              </form>
            </div>
            
            {/* Map Column & Social media links */}
            <div className="flex flex-col justify-between space-y-6">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden h-64 shadow-sm relative">
                <iframe
                  title="Lokasi Bandung"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m10!1m3!1d126748.56347862248!2d107.57311644321356!3d-6.903444331427518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a168a7efd1d52!2sBandung%2C%20Kota%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="grayscale dark:contrast-125"
                ></iframe>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center space-y-2 hover:border-teal-500 transition-all"
                >
                  <LinkedInIcon className="w-6 h-6 text-[#0077B5]" />
                  <span className="text-xs font-bold">LinkedIn</span>
                </a>
                <a
                  href={`https://wa.me/62${personalData.phone.substring(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center space-y-2 hover:border-teal-500 transition-all"
                >
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  <span className="text-xs font-bold">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} {personalData.name}. Built with React, Next.js & Tailwind CSS.</p>
      </footer>

    </div>
  );
}