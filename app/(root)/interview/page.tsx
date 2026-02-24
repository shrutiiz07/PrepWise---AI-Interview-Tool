import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Page = async () => {
  const user = await getCurrentUser();

  return (
    <div className="space-y-8 animate-slide-in-bottom">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-100 to-primary-200 bg-clip-text text-transparent">
          Interview Generation
        </h1>
        <p className="text-lg text-light-400 max-w-2xl mx-auto">
          Our AI will generate a personalized interview based on your preferences. 
          Get ready to practice with realistic questions and receive detailed feedback.
        </p>
      </div>

      {/* Interview Setup Info */}
      <div className="bg-gradient-to-r from-primary-200/10 to-primary-300/10 rounded-2xl p-6 border border-primary-200/20 max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-dark-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-primary-100">AI-Powered Interview</h3>
            <p className="text-sm text-light-400">Dynamic question generation based on your responses</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success-100 rounded-full"></div>
            <span className="text-light-400">Real-time feedback</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-200 rounded-full"></div>
            <span className="text-light-400">Adaptive questions</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-200 rounded-full"></div>
            <span className="text-light-400">Instant analysis</span>
          </div>
        </div>
      </div>

      {/* Agent Component */}
      <div className="animate-slide-in-bottom" style={{ animationDelay: '0.2s' }}>
        <Agent
          userName={user?.name!}
          userId={user?.id}
          type="generate"
        />
      </div>
    </div>
  );
};

export default Page;
