
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../common/Button";

const FinalCTA = () => {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/60 via-[#11131B] to-cyan-950/30 p-10 md:p-16 text-center">

        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-7">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-purple-300 text-sm">
              Your next opportunity starts here
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Ready to Take Your
            <span className="gradient-text"> Career Forward?</span>
          </h2>

          <p className="text-gray-400 mt-6 leading-8">
            Understand your potential, improve your resume
            and prepare for your next opportunity with
            CareerForge AI.
          </p>

          <a href="/register" className="inline-block mt-9">
            <Button className="flex items-center gap-3">
              Get Started Now
              <ArrowRight size={18} />
            </Button>
          </a>

          <p className="text-xs text-gray-500 mt-5">
            Start building a stronger career profile.
          </p>

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
