import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";

import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

async function Home() {
  const user = await getCurrentUser();

  const [userInterviews, allInterview] = await Promise.all([
    getInterviewsByUserId(user?.id!),
    getLatestInterviews({ userId: user?.id! }),
  ]);

  const hasPastInterviews = userInterviews?.length! > 0;
  const hasUpcomingInterviews = allInterview?.length! > 0;

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section animate-slide-in-bottom">
        <div className="floating-elements">
          <div className="floating-element" style={{ top: '10%', left: '10%', animationDelay: '0s' }}></div>
          <div className="floating-element" style={{ top: '20%', right: '15%', animationDelay: '2s' }}></div>
          <div className="floating-element" style={{ bottom: '15%', left: '20%', animationDelay: '4s' }}></div>
          <div className="floating-element" style={{ bottom: '25%', right: '10%', animationDelay: '1s' }}></div>
        </div>
        
        <div className="flex flex-col gap-8 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-100 to-primary-200 bg-clip-text text-transparent">
              Master Your Interviews
            </h1>
            <p className="text-xl text-light-100 leading-relaxed">
              Practice with AI-powered interviews and get instant, detailed feedback to improve your skills and confidence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="btn-primary text-lg px-8 py-4">
              <Link href="/interview">Start Interview Now</Link>
            </Button>
            <Button asChild className="btn-secondary text-lg px-8 py-4">
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </div>

        <div className="relative max-sm:hidden">
          <Image
            src="/robot.png"
            alt="AI Interviewer"
            width={500}
            height={500}
            className="animate-float"
          />
          <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-primary-200 to-primary-300 rounded-full animate-pulse-slow"></div>
          <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-success-100 to-success-200 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="flex flex-wrap gap-6 mt-12 animate-slide-in-left">
        <div className="stats-card flex-1 min-w-[200px]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center">
              <Image src="/star.svg" alt="Score" width={24} height={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-100">
                {userInterviews?.length || 0}
              </p>
              <p className="text-sm text-light-400">Interviews Taken</p>
            </div>
          </div>
        </div>

        <div className="stats-card flex-1 min-w-[200px]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-success-100 to-success-200 rounded-full flex items-center justify-center">
              <Image src="/calendar.svg" alt="Calendar" width={24} height={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-success-100">
                {allInterview?.length || 0}
              </p>
              <p className="text-sm text-light-400">Available Interviews</p>
            </div>
          </div>
        </div>

        <div className="stats-card flex-1 min-w-[200px]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center">
              <Image src="/tech.svg" alt="Tech" width={24} height={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-100">
                {userInterviews?.reduce((acc, interview) => acc + interview.techstack.length, 0) || 0}
              </p>
              <p className="text-sm text-light-400">Technologies Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Your Interviews Section */}
      <section className="mt-16 animate-slide-in-right">
        <div className="section-header">
          <h2 className="section-title">Your Interview History</h2>
          {hasPastInterviews && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-success-100 to-success-200 rounded-full"></div>
              <span className="text-sm text-light-400">Active Progress</span>
            </div>
          )}
        </div>

        <div className="interviews-section">
          {hasPastInterviews ? (
            userInterviews?.map((interview, index) => (
              <div key={interview.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-slide-in-bottom">
                <InterviewCard
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                />
              </div>
            ))
          ) : (
            <div className="empty-state w-full">
              <div className="empty-state-icon">
                <Image src="/robot.png" alt="No interviews" width={32} height={32} />
              </div>
              <h3 className="text-xl font-semibold text-primary-100 mb-2">No Interviews Yet</h3>
              <p className="text-light-400 mb-6 max-w-md">
                Start your interview journey by taking your first AI-powered practice interview.
              </p>
              <Button asChild className="btn-primary">
                <Link href="/interview">Start Your First Interview</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Available Interviews Section */}
      <section className="mt-16 animate-slide-in-left">
        <div className="section-header">
          <h2 className="section-title">Available Interviews</h2>
          {hasUpcomingInterviews && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-primary-200 to-primary-300 rounded-full animate-pulse"></div>
              <span className="text-sm text-light-400">Ready to Start</span>
            </div>
          )}
        </div>

        <div className="interviews-section">
          {hasUpcomingInterviews ? (
            allInterview?.map((interview, index) => (
              <div key={interview.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-slide-in-bottom">
                <InterviewCard
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                />
              </div>
            ))
          ) : (
            <div className="empty-state w-full">
              <div className="empty-state-icon">
                <Image src="/calendar.svg" alt="No interviews" width={32} height={32} />
              </div>
              <h3 className="text-xl font-semibold text-primary-100 mb-2">No Interviews Available</h3>
              <p className="text-light-400 mb-6 max-w-md">
                Check back later for new interview opportunities or start a custom interview.
              </p>
              <Button asChild className="btn-primary">
                <Link href="/interview">Generate Custom Interview</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mt-16 animate-slide-in-bottom">
        <div className="section-header">
          <h2 className="section-title">Why Choose PrepWise?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="feature-card">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center mb-4">
              <Image src="/robot.png" alt="AI" width={24} height={24} />
            </div>
            <h3 className="text-xl font-semibold text-primary-100 mb-2">AI-Powered Interviews</h3>
            <p className="text-light-400">Practice with intelligent AI interviewers that adapt to your responses and provide realistic scenarios.</p>
          </div>

          <div className="feature-card">
            <div className="w-12 h-12 bg-gradient-to-br from-success-100 to-success-200 rounded-full flex items-center justify-center mb-4">
              <Image src="/star.svg" alt="Feedback" width={24} height={24} />
            </div>
            <h3 className="text-xl font-semibold text-primary-100 mb-2">Instant Feedback</h3>
            <p className="text-light-400">Get detailed feedback on your performance, including strengths, areas for improvement, and actionable tips.</p>
          </div>

          <div className="feature-card">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center mb-4">
              <Image src="/tech.svg" alt="Tech" width={24} height={24} />
            </div>
            <h3 className="text-xl font-semibold text-primary-100 mb-2">Multiple Technologies</h3>
            <p className="text-light-400">Practice interviews for various technologies and roles, from frontend to backend development.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
