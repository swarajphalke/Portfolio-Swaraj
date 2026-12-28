import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiSend,
  FiMapPin,
  FiArrowUpRight,
  FiMail,
  FiCopy,
  FiCheck,
  FiUser,
  FiTag,
  FiMessageSquare,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import { socialLinks } from "../../constants";
import { useTheme } from "../../context/ThemeContext";

const CONTACT_EMAIL = "swarajphalke555@gmail.com";
const MAX_MESSAGE_LENGTH = 500;

const socialIconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
};

const initialValues = {
  user_name: "",
  user_email: "",
  subject: "",
  message: "",
};

const buildMailtoUrl = ({ user_name, user_email, subject, message }) => {
  const formattedBody = [
    message.trim(),
    "",
    "---",
    `From: ${user_name.trim()}`,
    `Email: ${user_email.trim()}`,
  ].join("\n");

  const params = new URLSearchParams({
    subject: subject.trim(),
    body: formattedBody,
  });

  // URLSearchParams encodes spaces as '+', which some mail clients display literally
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
};

const Contact = () => {
  const { theme } = useTheme();

  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState(null); // "sent" | "error" | null
  const [errorMessage, setErrorMessage] = useState("");
  const [lastMailto, setLastMailto] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MAX_MESSAGE_LENGTH) return;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus(null);
      setErrorMessage("");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard!", {
        position: "top-right",
        autoClose: 2000,
        theme,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(`Email: ${CONTACT_EMAIL}`, {
        position: "top-right",
        autoClose: 3000,
        theme,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !values.user_name.trim() ||
      !values.user_email.trim() ||
      !values.subject.trim() ||
      !values.message.trim()
    ) {
      setStatus("error");
      setErrorMessage("Please fill in all fields before sending.");
      return;
    }

    const mailtoUrl = buildMailtoUrl(values);
    setLastMailto(mailtoUrl);
    setStatus("sent");
    window.location.href = mailtoUrl;

    toast.success("Opening your email app...", {
      position: "top-right",
      autoClose: 3000,
      theme,
    });
  };

  const handleReset = () => {
    setValues(initialValues);
    setStatus(null);
    setErrorMessage("");
    setLastMailto("");
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto"
    >
      <ToastContainer theme={theme} />

      <SectionHeading
        index="06"
        eyebrow="Get In Touch"
        title="Let's Build Something"
        subtitle="Have an opportunity, collaboration idea, or question about .NET and full-stack engineering? Send me an email directly."
      />

      <Reveal>
        <div className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Info Panel */}
          <div className="lg:col-span-5 relative p-6 sm:p-10 bg-gradient-to-br from-blue-500/10 via-slate-50/70 dark:via-slate-900/70 to-indigo-500/10 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-xs mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open to conversations</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
                Connect with <span className="text-gradient">Swaraj</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                Currently working as a Software Developer Trainee at Senwell
                Solutions in Pune. Always happy to connect with fellow
                developers, teams, and recruiters.
              </p>

              {/* Quick Email Copy Card */}
              <div className="mt-6 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 min-w-0 text-xs sm:text-sm text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
                >
                  <FiMail
                    className="text-blue-600 dark:text-blue-400 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate font-mono">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-blue-500/10 transition-colors flex-shrink-0"
                >
                  {copied ? (
                    <FiCheck className="text-emerald-500" size={15} />
                  ) : (
                    <FiCopy size={15} />
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                <FiMapPin
                  className="text-blue-600 dark:text-blue-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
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
                    className="group flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/45 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300 transition-all"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <Icon size={17} aria-hidden="true" />
                      <span>{social.name}</span>
                    </span>
                    <FiArrowUpRight
                      className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            {status === "sent" ? (
              <div className="text-center py-10 animate-modal-in">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-5">
                  <FiCheckCircle
                    className="text-emerald-500 text-3xl"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Email Draft Ready!
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-sm mx-auto">
                  Your default email app should open with your message
                  pre-filled. Hit send there and I&apos;ll reply soon.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={lastMailto}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.5)] transition-all"
                  >
                    <FiMail size={15} aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="user_name"
                      className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <FiUser
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        size={16}
                        aria-hidden="true"
                      />
                      <input
                        id="user_name"
                        type="text"
                        name="user_name"
                        autoComplete="name"
                        placeholder="Swaraj Phalke"
                        value={values.user_name}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="user_email"
                      className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Your Email
                    </label>
                    <div className="relative">
                      <FiMail
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        size={16}
                        aria-hidden="true"
                      />
                      <input
                        id="user_email"
                        type="email"
                        name="user_email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.user_email}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <FiTag
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      size={16}
                      aria-hidden="true"
                    />
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      placeholder="Role opportunity, project, or question"
                      value={values.subject}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="message"
                      className="block font-mono text-xs text-slate-600 dark:text-slate-400"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                      {values.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <div className="relative">
                    <FiMessageSquare
                      className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                      size={16}
                      aria-hidden="true"
                    />
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell me a little about the role, project, or how we can work together..."
                      rows="5"
                      value={values.message}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all resize-y text-sm"
                    />
                  </div>
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-300 text-xs sm:text-sm"
                  >
                    <FiAlertCircle className="flex-shrink-0 mt-0.5" size={16} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-white font-semibold rounded-xl hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.5)] hover:scale-[1.01] transition-all duration-300"
                >
                  <FiSend size={17} aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                <p className="text-center font-mono text-[11px] text-slate-500">
                  Opens your default email client pre-filled with your message.
                </p>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
