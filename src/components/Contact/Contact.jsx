import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiSend, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import { socialLinks } from "../../constants";

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_xh9zej7";
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_7g4cnsm";
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "eyTP4r1sBX6hAaHhO";

const socialIconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
};

const Contact = () => {
  const form = useRef(null);
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    if (isSending || !form.current) return;

    setIsSending(true);

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          form.current?.reset();
          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        },
        (error) => {
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto"
    >
      <ToastContainer />

      <SectionHeading
        index="06"
        eyebrow="Get In Touch"
        title="Let's Build Something"
        subtitle="Have an opportunity, collaboration idea, or question about .NET and full-stack engineering? Drop a message."
      />

      <Reveal>
        <div className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-slate-700/60">
          {/* Left Info Panel */}
          <div className="lg:col-span-5 relative p-7 sm:p-10 bg-gradient-to-br from-cyan-500/12 via-slate-900/70 to-emerald-500/10 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 font-mono text-xs mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open to conversations</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50 leading-tight">
                Connect with <span className="text-gradient">Swaraj</span>
              </h3>
              <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                Currently working as a Software Developer Trainee at Senwell
                Solutions in Pune. Always happy to connect with fellow
                developers, teams, and recruiters.
              </p>

              <div className="mt-6 flex items-center gap-2.5 text-sm text-slate-300">
                <FiMapPin className="text-cyan-400 flex-shrink-0" aria-hidden="true" />
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-3">
                Find me online
              </p>
              {socialLinks.map((social) => {
                const Icon = socialIconMap[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-all"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <Icon size={17} aria-hidden="true" />
                      <span>{social.name}</span>
                    </span>
                    <FiArrowUpRight
                      className="text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10">
            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block font-mono text-xs text-slate-400 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="user_name"
                    type="text"
                    name="user_name"
                    autoComplete="name"
                    placeholder="John Doe"
                    required
                    disabled={isSending}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 text-slate-100 placeholder:text-slate-600 border border-slate-800 focus:outline-none focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/15 disabled:opacity-60 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="user_email"
                    className="block font-mono text-xs text-slate-400 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="user_email"
                    type="email"
                    name="user_email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    disabled={isSending}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 text-slate-100 placeholder:text-slate-600 border border-slate-800 focus:outline-none focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/15 disabled:opacity-60 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block font-mono text-xs text-slate-400 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Opportunity / Collaboration"
                  required
                  disabled={isSending}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/70 text-slate-100 placeholder:text-slate-600 border border-slate-800 focus:outline-none focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/15 disabled:opacity-60 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs text-slate-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me a little about what you're building or looking for..."
                  rows="5"
                  required
                  disabled={isSending}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/70 text-slate-100 placeholder:text-slate-600 border border-slate-800 focus:outline-none focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/15 disabled:opacity-60 transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 py-3.5 text-slate-950 font-semibold rounded-xl hover:shadow-[0_0_28px_rgba(34,211,238,0.4)] hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <FiSend size={17} aria-hidden="true" />
                <span>{isSending ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
