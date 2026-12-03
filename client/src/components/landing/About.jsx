
import { BrainCircuit, ShieldCheck, Target, Zap } from "lucide-react";

const benefits = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Intelligence",
    description:
      "Use AI to understand job requirements and discover how your experience aligns with them.",
  },
  {
    icon: Target,
    title: "Career-Focused Insights",
    description:
      "Get actionable feedback about your skills, projects and professional experience.",
  },
  {
    icon: ShieldCheck,
    title: "Truthful Resume Building",
    description:
      "Create tailored resumes based on your actual qualifications, without fabricated achievements.",
  },
  {
    icon: Zap,
    title: "Smarter Preparation",
    description:
      "Focus your learning efforts on the skills and knowledge relevant to your target roles.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>
          <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase">
            About CareerForge AI
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-5 leading-tight">
            Your Career Deserves
            <span className="gradient-text"> More Than Just a Resume.</span>
          </h2>

          <p className="text-gray-400 mt-7 leading-8">
            CareerForge AI is an intelligent career preparation
            platform designed to help job seekers understand
            their professional strengths, identify skill gaps
            and prepare better applications.
          </p>

          <p className="text-gray-400 mt-4 leading-8">
            By combining resume analysis, job description
            matching and personalized learning recommendations,
            we help you make more informed career decisions.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center">
              <BrainCircuit className="text-purple-400" size={25} />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Build. Improve. Succeed.
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Your journey, powered by intelligence.
              </p>
            </div>
          </div>
        </div>

        {/* Right Benefits */}
        <div className="grid sm:grid-cols-2 gap-5">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 hover:border-purple-500/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5">
                  <Icon className="text-purple-400" size={24} />
                </div>

                <h3 className="font-semibold text-white mb-3">
                  {benefit.title}
                </h3>

                <p className="text-sm text-gray-400 leading-7">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
