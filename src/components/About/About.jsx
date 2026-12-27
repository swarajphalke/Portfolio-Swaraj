import { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile.png";

const ROLES = [
  ".NET Developer",
  "ASP.NET Core Developer",
  "C# Backend Developer",
  "Full-Stack .NET Developer",
];

const TypingText = ({
  words,
  typeSpeed = 90,
  eraseSpeed = 50,
  pauseDelay = 1800,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.slice(0, prev.length - 1)
              : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? eraseSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typeSpeed, eraseSpeed, pauseDelay]);

  return (
    <span className="text-[#8245ec]">
      {text}
      <span className="animate-cursor-blink ml-0.5" aria-hidden="true">
        |
      </span>
    </span>
  );
};

const About = () => {
  return (
    <section
      id="about"
      className="py-8 px-6 sm:px-12 md:px-16 lg:px-20 xl:px-32 font-sans pt-24"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-10 md:gap-16">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-snug">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-snug">
            Swaraj Phalke
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-snug min-h-[2.25rem]">
            <span className="text-white">I am a </span>
            <TypingText words={ROLES} />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg text-gray-400 mt-6 mb-8 leading-relaxed">
            I am a .NET developer with over 2 years of experience in building
            scalable web applications. Skilled in both back-end and front-end
            development, I specialize in C#, ASP.NET Core, SQL Server, and
            modern web technologies like React to create seamless user
            experiences and reliable enterprise solutions.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1jynsTi4EyYbwoi4O0kSOpBcvYWPCJKxw/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition-transform duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            scale={1.04}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Swaraj Phalke"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
