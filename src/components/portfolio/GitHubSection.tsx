import { Github, GitCommit, Star, GitFork, ExternalLink } from "lucide-react";

// 🔧 UPDATE THIS with your actual GitHub username
const GITHUB_USERNAME = "vikas-jadav";

const GitHubSection = () => {
  return (
    <section id="github" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-72 h-72 -top-20 -left-20" />
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Open Source</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            GitHub Activity
          </h2>
        </div>

        {/* GitHub profile card */}
        <div className="fade-up glass-card p-6 md:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Github className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <p className="font-medium text-sm">@{GITHUB_USERNAME}</p>
                <p className="text-xs text-muted-foreground">Contributions & Activity</p>
              </div>
            </div>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-2 px-4"
            >
              View Profile
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Contribution graph */}
          <div className="w-full overflow-x-auto">
            <img
              src={`https://ghchart.rshah.org/${GITHUB_USERNAME}`}
              alt={`${GITHUB_USERNAME}'s GitHub contribution graph`}
              className="w-full min-w-[680px] rounded-md dark:invert dark:hue-rotate-180 dark:brightness-90"
            />
          </div>
        </div>

        {/* GitHub stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="fade-up glass-card-hover p-6 text-center">
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&hide_border=true&bg_color=00000000&text_color=888&title_color=fff&icon_color=fff&count_private=true&hide_title=true&hide_rank=true`}
              alt="GitHub Stats"
              className="w-full dark:block hidden"
            />
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&hide_border=true&bg_color=00000000&text_color=666&title_color=111&icon_color=111&count_private=true&hide_title=true&hide_rank=true`}
              alt="GitHub Stats"
              className="w-full dark:hidden block"
            />
          </div>

          <div className="fade-up glass-card-hover p-6 text-center">
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&hide_border=true&bg_color=00000000&text_color=888&title_color=fff`}
              alt="Top Languages"
              className="w-full dark:block hidden"
            />
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&hide_border=true&bg_color=00000000&text_color=666&title_color=111`}
              alt="Top Languages"
              className="w-full dark:hidden block"
            />
          </div>

          <div className="fade-up glass-card-hover p-6 text-center">
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&hide_border=true&background=00000000&stroke=333&ring=fff&fire=fff&currStreakLabel=888&sideLabels=888&currStreakNum=fff&sideNums=fff&dates=555`}
              alt="GitHub Streak"
              className="w-full dark:block hidden"
            />
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&hide_border=true&background=00000000&stroke=ddd&ring=111&fire=111&currStreakLabel=666&sideLabels=666&currStreakNum=111&sideNums=111&dates=999`}
              alt="GitHub Streak"
              className="w-full dark:hidden block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
