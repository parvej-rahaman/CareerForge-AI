
import {
  FileSearch,
  Target,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "AI Resume Analysis",
    description:
      "Upload your resume and let AI understand your skills, experience, projects, and qualifications.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: Target,
    title: "Job Match Score",
    description:
      "Compare your resume with a job description and discover how closely your profile matches the role.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Sparkles,
    title: "AI Resume Builder",
    description:
      "Generate tailored, ATS-friendly resumes using your real experience and relevant job requirements.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: GraduationCap,
    title: "Personalized Learning",
    description:
      "Identify skill gaps and get a practical roadmap to improve your career readiness.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 px-6 relative"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase">
            Powerful Features
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Everything You Need to{" "}
            <span className="gradient-text">
              Get Hired
            </span>
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            From resume analysis to personalized career
            guidance, CareerForge AI helps you prepare
            smarter for your next opportunity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-7
                hover:border-purple-500/40
                hover:-translate-y-2
                transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${feature.bg}
                  flex items-center justify-center mb-6
                  group-hover:scale-110 transition`}
                >
                  <Icon
                    size={27}
                    className={feature.color}
                  />
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;
