import { motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  ShieldCheck,
  Database,
  Cpu,
  BarChart3,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    desc: "AI agents, automation, GenAI, and enterprise intelligence platforms.",
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    desc: "Scalable cloud-native infrastructure and Kubernetes modernization.",
  },
  {
    title: "Cyber Security",
    icon: ShieldCheck,
    desc: "Enterprise-grade security, compliance, and zero-trust solutions.",
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    desc: "Business intelligence, dashboards, and real-time analytics systems.",
  },
];

const technologies = [
  "React",
  ".NET Core",
  "Azure",
  "Kubernetes",
  "Docker",
  "Python",
  "OpenAI",
  "MongoDB",
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f9ff] text-slate-900 overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 via-white to-cyan-50"></div>
        <div className="absolute top-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-200px] left-[-100px] w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-3xl"></div>
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl font-black shadow-xl">
              V
            </div>

            <div>
              <h1 className="text-3xl font-black text-blue-700 tracking-wide">
                VHLN
              </h1>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 -mt-1">
                Technologies
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10 font-semibold">
            <a href="#services" className="hover:text-blue-600 transition">
              Services
            </a>

            <a href="#technology" className="hover:text-blue-600 transition">
              Technology
            </a>

            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>

            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </nav>

          <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition text-white px-7 py-3 rounded-full font-semibold shadow-2xl">
            Get In Touch
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-5 py-3 rounded-full text-sm font-bold mb-8">
              Welcome to VHLN Technologies
            </div>

            <h2 className="text-6xl lg:text-8xl font-black leading-[0.95] tracking-tight">
              Innovate.
              <br />
              <span className="text-blue-600">Integrate.</span>
              <br />
              Elevate.
            </h2>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed max-w-2xl">
              Empowering businesses with AI-driven innovation, cloud transformation,
              intelligent automation, and enterprise modernization.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-5 rounded-2xl font-bold shadow-2xl flex items-center gap-2 hover:scale-105 transition">
                Explore Services
                <ChevronRight size={18} />
              </button>

              <button className="border border-blue-200 hover:border-blue-500 bg-white/70 px-8 py-5 rounded-2xl font-bold transition">
                About Us
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

            <div className="relative bg-white/80 backdrop-blur-xl rounded-[40px] border border-white p-10 shadow-[0_25px_80px_rgba(59,130,246,0.25)]">
              <div className="h-[450px] rounded-[35px] bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,white,transparent_60%)]"></div>

                <div className="w-52 h-52 rounded-full border-[10px] border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-xl shadow-2xl">
                  <div className="text-center">
                    <div className="text-7xl font-black text-white tracking-widest">
                      VHLN
                    </div>

                    <div className="mt-3 text-blue-100 uppercase tracking-[0.4em] text-sm">
                      Technologies
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-10 text-white text-lg tracking-[0.4em] uppercase">
                  Innovate • Integrate • Elevate
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-blue-600 font-bold text-sm">
            What We Do
          </p>

          <h2 className="text-5xl lg:text-6xl font-black mt-5">
            Our Core Services
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white/80 backdrop-blur-xl border border-blue-100 rounded-[32px] p-8 shadow-xl hover:shadow-blue-200/40 transition"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-xl mb-8">
                <service.icon size={36} />
              </div>

              <h3 className="text-2xl font-black">
                {service.title}
              </h3>

              <p className="mt-5 text-slate-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gradient-to-r from-blue-700 to-cyan-500 rounded-[40px] p-14 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl"></div>

            <p className="uppercase tracking-[0.4em] text-blue-100 text-sm font-bold">
              About Us
            </p>

            <h2 className="text-5xl lg:text-6xl font-black mt-6 leading-tight">
              Building Intelligent Solutions for the Future
            </h2>

            <p className="mt-8 text-blue-100 text-lg leading-relaxed max-w-3xl">
              VHLN Technologies delivers AI, cloud, DevOps, cybersecurity,
              enterprise modernization, and intelligent automation solutions
              for global digital transformation.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8">
                <div className="text-5xl font-black">20+</div>
                <div className="mt-3 text-blue-100">
                  Projects Delivered
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8">
                <div className="text-5xl font-black">99.9%</div>
                <div className="mt-3 text-blue-100">
                  Uptime & Reliability
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-xl border border-blue-100 rounded-[40px] p-10 shadow-2xl">
            <div className="w-36 h-36 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto flex items-center justify-center text-white text-6xl font-black shadow-2xl">
              V
            </div>

            <div className="text-center mt-8">
              <h3 className="text-4xl font-black">
                Vijay Shinde
              </h3>

              <p className="mt-2 text-blue-600 font-bold">
                CEO & Founder
              </p>

              <p className="mt-6 text-slate-600 leading-relaxed">
                Driving enterprise innovation through AI transformation,
                cloud-native systems, automation, and scalable technology platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section id="technology" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-blue-600 font-bold text-sm">
            Technology Stack
          </p>

          <h2 className="text-5xl lg:text-6xl font-black mt-5">
            Technologies We Work With
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {technologies.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white border border-blue-100 rounded-[28px] p-10 text-center shadow-xl"
            >
              <Database className="mx-auto text-blue-600 mb-5" size={38} />

              <div className="text-xl font-black">
                {item}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-700 to-cyan-500 rounded-[45px] p-16 text-center text-white shadow-[0_25px_80px_rgba(59,130,246,0.35)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_40%)]"></div>

          <h2 className="text-5xl lg:text-6xl font-black relative">
            Ready to Transform Your Business?
          </h2>

          <p className="mt-8 text-blue-100 text-xl max-w-3xl mx-auto relative">
            Let’s build scalable AI, cloud, and enterprise solutions together.
          </p>

          <button className="mt-10 bg-white text-blue-700 px-10 py-5 rounded-2xl font-black text-lg shadow-2xl hover:scale-105 transition relative">
            Get Started Today
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#07152e] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl font-black">
                V
              </div>

              <div>
                <h3 className="text-3xl font-black">
                  VHLN
                </h3>

                <p className="text-xs uppercase tracking-[0.3em] text-blue-300">
                  Technologies
                </p>
              </div>
            </div>

            <p className="mt-6 text-blue-200 leading-relaxed">
              Enterprise AI and cloud solutions for next-generation businesses.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-5">Services</h4>

            <ul className="space-y-3 text-blue-200">
              <li>AI Solutions</li>
              <li>Cloud & DevOps</li>
              <li>Cyber Security</li>
              <li>Automation</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-5">Technology</h4>

            <ul className="space-y-3 text-blue-200">
              <li>React</li>
              <li>.NET Core</li>
              <li>Kubernetes</li>
              <li>Azure</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-5">Contact</h4>

            <ul className="space-y-3 text-blue-200">
              <li>info@vhlntechnologies.com</li>
              <li>Global Digital Services</li>
              <li>AI • Cloud • Security</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-900 py-6 text-center text-blue-300 text-sm">
          © 2026 VHLN Technologies. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}