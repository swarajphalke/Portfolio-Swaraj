import { Component } from "react";
import GitHubCalendar from "react-github-calendar";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const GITHUB_USERNAME = "swarajphalke";
const CALENDAR_THEME = {
  dark: ["#0f172a", "#0e4f5e", "#0e7490", "#06b6d4", "#34d399"],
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
        <div className="py-8 text-center text-slate-400 text-sm">
          Unable to load GitHub contributions right now.{" "}
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 underline hover:text-cyan-300"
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
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-cyan-400/40 via-slate-700/40 to-emerald-400/40 shadow-[0_24px_60px_-20px_rgba(6,182,212,0.25)]">
          <div className="rounded-2xl bg-[#090f1d]/95 backdrop-blur-xl text-slate-200 p-5 sm:p-8 overflow-x-auto flex justify-center">
            <CalendarErrorBoundary>
              <GitHubCalendar
                username={GITHUB_USERNAME}
                blockSize={13}
                blockMargin={5}
                fontSize={13}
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
