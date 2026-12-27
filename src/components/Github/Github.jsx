import { Component } from "react";
import GitHubCalendar from "react-github-calendar";

const GITHUB_USERNAME = "swarajphalke";
const CALENDAR_THEME = {
  dark: ["#1a1a2e", "#5a189a", "#7b2cbf", "#9d4edd", "#c77dff"],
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
        <div className="py-8 text-center text-gray-400 text-sm">
          Unable to load GitHub contributions right now.{" "}
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 underline hover:text-purple-300"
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
      className="py-12 sm:py-16 px-[4vw] md:px-[8vw] lg:px-[12vw] font-sans"
    >
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          GITHUB CONTRIBUTIONS
        </h2>
        <div className="w-16 sm:w-20 h-1 bg-purple-500 mx-auto mt-2 rounded-full" />
        <p className="text-gray-400 mt-3 text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-4">
          My coding journey visualized through recent GitHub activity.
        </p>
      </div>

      <div className="flex justify-center">
        <div className="relative rounded-2xl bg-gradient-to-r from-purple-600/30 via-transparent to-pink-600/30 p-[2px] sm:p-[3px] shadow-[0_0_20px_rgba(130,69,236,0.4)] hover:shadow-[0_0_35px_rgba(130,69,236,0.6)] transition-shadow duration-300 w-full max-w-full md:max-w-[90%]">
          <div className="rounded-2xl bg-[#0a0a1a] text-slate-200 p-4 sm:p-6 overflow-x-auto flex justify-center">
            <CalendarErrorBoundary>
              <GitHubCalendar
                username={GITHUB_USERNAME}
                blockSize={14}
                blockMargin={5}
                fontSize={14}
                theme={CALENDAR_THEME}
                showWeekdayLabels
              />
            </CalendarErrorBoundary>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Github;
