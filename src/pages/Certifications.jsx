import Tilt from "react-parallax-tilt";

// Import certification images (kept here so route-level lazy loading keeps them out of the main bundle)
import cloudCert from "../assets/certifications/cloud_computing.png";
import mlCert from "../assets/certifications/machine_learning_coursera.png";
import reactCert from "../assets/certifications/react_udemy.png";
import tailwindCert from "../assets/certifications/tailwindcss_udemy.png";
import webDevCert from "../assets/certifications/web_dev_coursera.png";
import jsCourseraCert from "../assets/certifications/javascript_coursera.png";
import jsUdemyCert from "../assets/certifications/javascript_udemy.png";
import uxCert from "../assets/certifications/ux_coursera.png";
import figmaCert from "../assets/certifications/figma_coursera.png";

const certifications = [
  {
    title: "Cloud Computing",
    provider: "NPTEL",
    year: "2024",
    image: cloudCert,
  },
  {
    title: "Machine Learning",
    provider: "Coursera",
    year: "2024",
    image: mlCert,
  },
  {
    title: "React Certification",
    provider: "Udemy",
    year: "2024",
    image: reactCert,
  },
  {
    title: "Tailwind CSS",
    provider: "Udemy",
    year: "2024",
    image: tailwindCert,
  },
  {
    title: "Web Development (HTML, CSS, JS)",
    provider: "Coursera",
    year: "2023",
    image: webDevCert,
  },
  {
    title: "JavaScript Certification",
    provider: "Coursera",
    year: "2024",
    image: jsCourseraCert,
  },
  {
    title: "JavaScript Certification",
    provider: "Udemy",
    year: "2024",
    image: jsUdemyCert,
  },
  {
    title: "UX Design Certification",
    provider: "Coursera",
    year: "2024",
    image: uxCert,
  },
  {
    title: "Figma Certification",
    provider: "Coursera",
    year: "2024",
    image: figmaCert,
  },
];

const Certifications = () => (
  <main className="flex flex-col min-h-screen text-white font-sans pt-24">
    <section className="flex-grow py-12 px-[6vw] md:px-[10vw] lg:px-[14vw]">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold">CERTIFICATIONS</h1>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-2 rounded-full" />
        <p className="text-gray-400 mt-3 text-sm md:text-base max-w-2xl mx-auto">
          Recognized certifications that validate my skills and continuous
          learning journey
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {certifications.map((cert) => (
          <Tilt
            key={`${cert.title}-${cert.provider}`}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1200}
            scale={1.03}
            transitionSpeed={800}
            className="h-full"
          >
            <div className="h-full bg-gray-900/90 border border-gray-700 rounded-2xl p-6 shadow-xl hover:shadow-purple-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <div className="overflow-hidden rounded-xl mb-4 bg-gray-800 flex items-center justify-center p-2">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate from ${cert.provider}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 object-contain transition-transform duration-300 hover:scale-105 rounded-md"
                />
              </div>
              <div className="mt-auto">
                <h2 className="text-lg font-semibold text-purple-400 mb-1">
                  {cert.title}
                </h2>
                <p className="text-gray-300 text-sm">{cert.provider}</p>
                <p className="text-gray-400 text-xs mt-1">{cert.year}</p>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  </main>
);

export default Certifications;
