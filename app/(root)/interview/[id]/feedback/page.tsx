import dayjs from "dayjs";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";

import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.action";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { cn } from "@/lib/utils";

const Feedback = async ({ params }: RouteParams) => {
  const { id } = await params;
  const user = await getCurrentUser();

  const interview = await getInterviewById(id);
  if (!interview) redirect("/");

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user?.id!,
  });

  const score = feedback?.totalScore || 0;
  const scoreColor = score >= 80 ? "text-success-100" : score >= 60 ? "text-primary-200" : "text-destructive-100";
  const scoreLevel = score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Needs Improvement";

  return (
    <div className="space-y-8 animate-slide-in-bottom">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-100 to-primary-200 bg-clip-text text-transparent">
          Interview Feedback
        </h1>
        <p className="text-lg text-light-400">
          Detailed analysis of your <span className="capitalize font-semibold text-primary-100">{interview.role}</span> interview performance
        </p>
      </div>

      {/* Score Overview */}
      <div className="bg-gradient-to-r from-primary-200/10 to-primary-300/10 rounded-3xl p-8 border border-primary-200/20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-primary-100 mb-2">Overall Score</h2>
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-200/20 to-primary-300/20 rounded-full flex items-center justify-center border-4 border-primary-200/30">
                  <span className={cn("text-3xl font-bold", scoreColor)}>{score}</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-primary-200 to-primary-300 rounded-full flex items-center justify-center">
                  <Image src="/star.svg" alt="Score" width={16} height={16} />
                </div>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary-100">/100</p>
                <p className={cn("text-lg font-semibold", scoreColor)}>{scoreLevel}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-2">
              <Image src="/calendar.svg" width={20} height={20} alt="calendar" className="opacity-70" />
              <p className="text-light-400">
                {feedback?.createdAt
                  ? dayjs(feedback.createdAt).format("MMM D, YYYY h:mm A")
                  : "N/A"}
              </p>
            </div>
            <div className="flex items-center justify-center md:justify-end gap-2">
              <Image src="/robot.png" width={20} height={20} alt="AI" className="opacity-70" />
              <p className="text-light-400">AI-Powered Analysis</p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Assessment */}
      {feedback?.finalAssessment && (
        <div className="bg-gradient-to-r from-dark-200 to-dark-300 rounded-2xl p-6 border border-primary-200/20">
          <h3 className="text-xl font-semibold text-primary-100 mb-4 flex items-center gap-2">
            <Image src="/star.svg" alt="Assessment" width={20} height={20} />
            Final Assessment
          </h3>
          <p className="text-light-100 leading-relaxed">{feedback.finalAssessment}</p>
        </div>
      )}

      {/* Category Breakdown */}
      {feedback?.categoryScores && feedback.categoryScores.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-primary-100">Performance Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feedback.categoryScores.map((category, index) => (
              <div key={index} className="bg-gradient-to-r from-dark-200 to-dark-300 rounded-2xl p-6 border border-primary-200/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-primary-100">
                    {index + 1}. {category.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className={cn("text-xl font-bold", 
                      category.score >= 80 ? "text-success-100" : 
                      category.score >= 60 ? "text-primary-200" : "text-destructive-100"
                    )}>
                      {category.score}
                    </span>
                    <span className="text-light-400">/100</span>
                  </div>
                </div>
                <div className="w-full bg-dark-200 rounded-full h-2 mb-4">
                  <div 
                    className="progress h-full transition-all duration-1000 ease-out"
                    style={{ width: `${category.score}%` }}
                  ></div>
                </div>
                <p className="text-light-400 text-sm leading-relaxed">{category.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths and Areas for Improvement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-gradient-to-r from-success-100/10 to-success-200/10 rounded-2xl p-6 border border-success-100/20">
          <h3 className="text-xl font-semibold text-success-100 mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-success-100 rounded-full"></div>
            Strengths
          </h3>
          <ul className="space-y-3">
            {feedback?.strengths?.map((strength, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-success-100 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-light-100 text-sm leading-relaxed">{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas for Improvement */}
        <div className="bg-gradient-to-r from-primary-200/10 to-primary-300/10 rounded-2xl p-6 border border-primary-200/20">
          <h3 className="text-xl font-semibold text-primary-100 mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-200 rounded-full"></div>
            Areas for Improvement
          </h3>
          <ul className="space-y-3">
            {feedback?.areasForImprovement?.map((area, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary-200 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-light-100 text-sm leading-relaxed">{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild className="btn-secondary flex-1 max-w-xs">
          <Link href="/" className="flex items-center justify-center gap-2">
            <Image src="/robot.png" alt="Dashboard" width={16} height={16} />
            Back to Dashboard
          </Link>
        </Button>

        <Button asChild className="btn-primary flex-1 max-w-xs">
          <Link href={`/interview/${id}`} className="flex items-center justify-center gap-2">
            <Image src="/star.svg" alt="Retake" width={16} height={16} />
            Retake Interview
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default Feedback;
