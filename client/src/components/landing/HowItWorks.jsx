
import {
  UploadCloud,
  BriefcaseBusiness,
  BrainCircuit,
  FileCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UploadCloud,
    title: "Upload Your Resume",
    description:
      "Upload your existing resume in PDF or DOCX format. Our AI extracts your skills, experience, education and projects.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "Add Job Description",
    description:
      "Paste the job description of your target position. Our system identifies the skills and qualifications employers expect.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Get AI Analysis",
    description:
      "Receive a detailed match report with your strengths, missing skills, experience alignment and improvement suggestions.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    number: "04",
    icon: FileCheck,
    title: "Improve and Apply",
    description:
      "Create a tailored, ATS-friendly resume using your real qualifications and follow a personalized learning roadmap.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
            Simple Workflow
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Your Journey to{" "}
            <span className="gradient-text">
              Your Next Job
            </span>
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            Four simple steps to understand your strengths,
            close your skill gaps and become job-ready.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative glass-card rounded-2xl p-7
                group hover:-translate-y-2
                hover:border-purple-500/40
                transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div
                    className={`w-14 h-14 rounded-xl ${step.bg}
                    flex items-center justify-center`}
                  >
                    <Icon size={27} className={step.color} />
                  </div>

                  <span className="text-4xl font-bold text-white/10">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block absolute
                    -right-5 top-12 z-10 text-purple-400/50"
                    size={22}
                  />
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;