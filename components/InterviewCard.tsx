import dayjs from "dayjs";
import Link from "next/link";
import Image from "next/image";

import { Button } from "./ui/button";
import DisplayTechIcons from "./DisplayTechIcons";

import { cn, getRandomInterviewCover } from "@/lib/utils";
import { getFeedbackByInterviewId } from "@/lib/actions/general.action";

const InterviewCard = async ({
  interviewId,
  userId,
  role,
  type,
  techstack,
  createdAt,
}: InterviewCardProps) => {
  const feedback =
    userId && interviewId
      ? await getFeedbackByInterviewId({
          interviewId,
          userId,
        })
      : null;

  const normalizedType = /mix/gi.test(type) ? "Mixed" : type;

  const badgeColor =
    {
      Behavioral: "bg-gradient-to-r from-light-400 to-light-600",
      Mixed: "bg-gradient-to-r from-light-600 to-light-800",
      Technical: "bg-gradient-to-r from-light-800 to-dark-200",
    }[normalizedType] || "bg-gradient-to-r from-light-600 to-light-800";

  const formattedDate = dayjs(
    feedback?.createdAt || createdAt || Date.now()
  ).format("MMM D, YYYY");

  const score = feedback?.totalScore;
  const scoreColor = score 
    ? score >= 80 
      ? "text-success-100" 
      : score >= 60 
        ? "text-primary-200" 
        : "text-destructive-100"
    : "text-light-400";

  return (
    <div className="card-border w-[380px] max-sm:w-full min-h-[420px] group">
      <div className="card-interview">
        <div className="space-y-6">
          {/* Type Badge */}
          <div
            className={cn(
              "absolute top-0 right-0 w-fit px-4 py-2 rounded-bl-2xl transition-all duration-300 group-hover:scale-105",
              badgeColor
            )}
          >
            <p className="badge-text text-white">{normalizedType}</p>
          </div>

          {/* Cover Image with Glow Effect */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-200/20 to-primary-300/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <Image
              src={getRandomInterviewCover()}
              alt="cover-image"
              width={100}
              height={100}
              className="relative rounded-full object-cover size-[100px] border-2 border-primary-200/30 transition-all duration-300 group-hover:scale-110 group-hover:border-primary-200/50"
            />
          </div>

          {/* Interview Role */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold capitalize text-primary-100 group-hover:text-primary-200 transition-colors duration-300">
              {role} Interview
            </h3>
            
            {/* Progress Indicator */}
            {feedback && (
              <div className="w-full bg-dark-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="progress h-full transition-all duration-1000 ease-out"
                  style={{ width: `${score}%` }}
                ></div>
              </div>
            )}
          </div>

          {/* Date & Score */}
          <div className="flex flex-row gap-6">
            <div className="flex flex-row gap-2 items-center">
              <div className="w-6 h-6 bg-gradient-to-br from-primary-200/20 to-primary-300/20 rounded-full flex items-center justify-center">
                <Image
                  src="/calendar.svg"
                  width={14}
                  height={14}
                  alt="calendar"
                  className="opacity-70"
                />
              </div>
              <p className="text-sm text-light-400">{formattedDate}</p>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <div className="w-6 h-6 bg-gradient-to-br from-primary-200/20 to-primary-300/20 rounded-full flex items-center justify-center">
                <Image src="/star.svg" width={14} height={14} alt="star" className="opacity-70" />
              </div>
              <p className={cn("text-sm font-semibold", scoreColor)}>
                {score ? `${score}/100` : "---"}
              </p>
            </div>
          </div>

          {/* Feedback or Placeholder Text */}
          <div className="min-h-[60px] flex items-center">
            <p className="line-clamp-2 text-sm leading-relaxed">
              {feedback?.finalAssessment ||
                "You haven't taken this interview yet. Take it now to improve your skills and get detailed feedback."}
            </p>
          </div>
        </div>

        <div className="flex flex-row justify-between items-end">
          <DisplayTechIcons techStack={techstack} />

          <Button className="btn-primary group-hover:scale-105 transition-transform duration-300">
            <Link
              href={
                feedback
                  ? `/interview/${interviewId}/feedback`
                  : `/interview/${interviewId}`
              }
              className="flex items-center gap-2"
            >
              {feedback ? (
                <>
                  <Image src="/star.svg" alt="Feedback" width={16} height={16} />
                  View Feedback
                </>
              ) : (
                <>
                  <Image src="/robot.png" alt="Start" width={16} height={16} />
                  Start Interview
                </>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewCard;
