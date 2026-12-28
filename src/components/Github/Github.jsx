import { Component } from "react";
import GitHubCalendar from "react-github-calendar";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import { useTheme } from "../../context/ThemeContext";

const GITHUB_USERNAME = "swarajphalke";
const CALENDAR_THEME = {
  light: ["#e8edf5", "#bfdbfe", "#60a5fa", "#2563eb", "#4338ca"],
  dark: ["#111827", "#1e3a8a", "#2563eb", "#60a5fa", "#818cf8"],
};

class CalendarErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="py-8 text-center text-slate-600 dark:text-slate-400 text-sm">
          Unable to load GitHub contributions right now.{" "}
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-500"
          >
            View profile on GitHub
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

const Github = () => {
  const { theme } = useTheme();

  return (
    <section
      id="github"
      className="relative py-20 sm:py-24 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto"
    >
      <SectionHeading
        index="05"
        eyebrow="Open Source"
        title="GitHub Contributions"
        subtitle="Consistent coding activity and shipping habits over the past year."
      />

      <Reveal>
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-blue-500/40 via-slate-300/60 dark:via-slate-700/40 to-indigo-500/40 shadow-[0_20px_50px_-24px_rgba(37,99,235,0.28)]">
          <div className="rounded-2xl bg-white/95 dark:bg-[#0b101e]/95 backdrop-blur-xl text-slate-700 dark:text-slate-200 p-5 sm:p-8 overflow-x-auto flex justify-center transition-colors duration-250">
            <CalendarErrorBoundary>
              <GitHubCalendar
                username={GITHUB_USERNAME}
                blockSize={13}
                blockMargin={5}
                fontSize={13}
                colorScheme={theme}
                theme={CALENDAR_THEME}
                showWeekdayLabels
              />
            </CalendarErrorBoundary>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Github;
