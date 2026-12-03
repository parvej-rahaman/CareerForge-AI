
import {
  FileText,
  Target,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
  BriefcaseBusiness,
} from "lucide-react";

import Card from "../common/Card";

const matchedSkills = [
  "React.js",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "REST APIs",
  "Git",
];

const missingSkills = [
  "Docker",
  "AWS",
  "TypeScript",
];

const DashboardPreview = () => {
  return (
    <section
      id="dashboard-preview"
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase">
            Product Preview
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Your Career Insights,
            <br />
            <span className="gradient-text">
              All in One Dashboard.
            </span>
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            Get a clear picture of your career readiness.
            Understand your strengths, identify skill gaps,
            and discover opportunities to improve.
          </p>

        </div>

        {/* Dashboard Window */}
        <div className="glass-card rounded-3xl p-4 md:p-7 glow-purple">

          {/* Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-7">

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-500/15">
                <Sparkles className="text-purple-400" size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  CareerForge Dashboard
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Resume Analysis Overview
                </p>
              </div>
            </div>

            <span className="text-xs px-3 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Demo Preview
            </span>

          </div>

          {/* Statistics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">

            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
              <div className="flex justify-between items-center">
                <FileText className="text-purple-400" size={22} />
                <ArrowUpRight className="text-gray-500" size={18} />
              </div>
              <h3 className="text-3xl font-bold mt-5">04</h3>
              <p className="text-sm text-gray-400 mt-1">
                Resumes Uploaded
              </p>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
              <div className="flex justify-between items-center">
                <Target className="text-cyan-400" size={22} />
                <ArrowUpRight className="text-gray-500" size={18} />
              </div>
              <h3 className="text-3xl font-bold mt-5">12</h3>
              <p className="text-sm text-gray-400 mt-1">
                Jobs Analyzed
              </p>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
              <div className="flex justify-between items-center">
                <TrendingUp className="text-emerald-400" size={22} />
                <ArrowUpRight className="text-gray-500" size={18} />
              </div>
              <h3 className="text-3xl font-bold mt-5">78%</h3>
              <p className="text-sm text-gray-400 mt-1">
                Average Match Score
              </p>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
              <div className="flex justify-between items-center">
                <BriefcaseBusiness className="text-pink-400" size={22} />
                <ArrowUpRight className="text-gray-500" size={18} />
              </div>
              <h3 className="text-3xl font-bold mt-5">08</h3>
              <p className="text-sm text-gray-400 mt-1">
                Applications Tracked
              </p>
            </div>

          </div>

          {/* Analysis Content */}
          <div className="grid lg:grid-cols-3 gap-5">

            {/* Match Score */}
            <Card className="lg:col-span-1">
              <h3 className="font-semibold text-white mb-6">
                Resume Match Score
              </h3>

              <div className="flex justify-center py-5">
                <div className="relative w-44 h-44 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "conic-gradient(#9333EA 0% 78%, #29243B 78% 100%)",
                  }}
                >
                  <div className="absolute inset-3 rounded-full bg-[#11131B] flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold gradient-text">
                      78%
                    </span>
                    <span className="text-xs text-gray-400 mt-2">
                      Match Score
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-emerald-400 text-sm mt-4">
                <TrendingUp size={16} />
                <span>Good alignment</span>
              </div>

              <p className="text-center text-xs text-gray-500 mt-3">
                Illustrative demo score, not a real analysis.
              </p>
            </Card>

            {/* Skills Analysis */}
            <Card className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-white">
                  Skills Analysis
                </h3>
                <span className="text-xs text-gray-500">
                  Sample job profile
                </span>
              </div>

              {/* Matched Skills */}
              <div className="mb-7">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 size={17} className="text-emerald-400" />
                  <h4 className="text-sm font-medium text-emerald-400">
                    Matched Skills
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {matchedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills to Improve */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle size={17} className="text-amber-400" />
                  <h4 className="text-sm font-medium text-amber-400">
                    Not Yet Evidenced
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {missingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  These skills are not demonstrated in this sample
                  resume. They do not necessarily mean the candidate
                  lacks these skills.
                </p>
              </div>
            </Card>

          </div>

          {/* AI Recommendation */}
          <div className="mt-5 rounded-2xl border border-purple-500/20 bg-purple-500/[0.06] p-5 md:p-6">

            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="text-purple-400" size={21} />
              <h3 className="font-semibold text-white">
                AI Career Recommendation
              </h3>
            </div>

            <p className="text-sm text-gray-400 leading-7">
              Your sample profile demonstrates a good foundation
              in frontend and backend development. Consider adding
              evidence of cloud deployment and containerization
              experience if you have these skills. Strengthen your
              project descriptions with measurable outcomes.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DashboardPreview;
