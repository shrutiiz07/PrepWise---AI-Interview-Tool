"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { vapi } from "@/lib/vapi.sdk";
import { interviewer } from "@/constants";
import { createFeedback } from "@/lib/actions/general.action";

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

const Agent = ({
  userName,
  userId,
  interviewId,
  feedbackId,
  type,
  questions,
}: AgentProps) => {
  const router = useRouter();
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastMessage, setLastMessage] = useState<string>("");
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    const onCallStart = () => {
      setCallStatus(CallStatus.ACTIVE);
    };

    const onCallEnd = () => {
      setCallStatus(CallStatus.FINISHED);
    };

    const onMessage = (message: Message) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { role: message.role, content: message.transcript };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const onSpeechStart = () => {
      console.log("speech start");
      setIsSpeaking(true);
    };

    const onSpeechEnd = () => {
      console.log("speech end");
      setIsSpeaking(false);
    };

    const onError = (error: Error) => {
      console.log("Error:", error);
    };

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("error", onError);
    };
  }, []);

  // Call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === CallStatus.ACTIVE) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1].content);
    }

    const handleGenerateFeedback = async (messages: SavedMessage[]) => {
      console.log("handleGenerateFeedback");

      const { success, feedbackId: id } = await createFeedback({
        interviewId: interviewId!,
        userId: userId!,
        transcript: messages,
        feedbackId,
      });

      if (success && id) {
        router.push(`/interview/${interviewId}/feedback`);
      } else {
        console.log("Error saving feedback");
        router.push("/");
      }
    };

    if (callStatus === CallStatus.FINISHED) {
      if (type === "generate") {
        router.push("/");
      } else {
        handleGenerateFeedback(messages);
      }
    }
  }, [messages, callStatus, feedbackId, interviewId, router, type, userId]);

  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);

    if (type === "generate") {
      await vapi.start(process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID!, {
        variableValues: {
          username: userName,
          userid: userId,
        },
      });
    } else {
      let formattedQuestions = "";
      if (questions) {
        formattedQuestions = questions
          .map((question) => `- ${question}`)
          .join("\n");
      }

      await vapi.start(interviewer, {
        variableValues: {
          questions: formattedQuestions,
        },
      });
    }
  };

  const handleDisconnect = () => {
    setCallStatus(CallStatus.FINISHED);
    vapi.stop();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Call Status Header */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-4 bg-gradient-to-r from-dark-200 to-dark-300 rounded-full px-6 py-3 border border-primary-200/20">
          <div className={cn(
            "w-3 h-3 rounded-full",
            callStatus === CallStatus.INACTIVE && "bg-light-400",
            callStatus === CallStatus.CONNECTING && "bg-primary-200 animate-pulse",
            callStatus === CallStatus.ACTIVE && "bg-success-100 animate-pulse",
            callStatus === CallStatus.FINISHED && "bg-destructive-100"
          )}></div>
          <span className="text-sm font-medium text-primary-100">
            {callStatus === CallStatus.INACTIVE && "Ready to Start"}
            {callStatus === CallStatus.CONNECTING && "Connecting..."}
            {callStatus === CallStatus.ACTIVE && `Live Interview - ${formatDuration(callDuration)}`}
            {callStatus === CallStatus.FINISHED && "Interview Complete"}
          </span>
        </div>
      </div>

      <div className="call-view">
        {/* AI Interviewer Card */}
        <div className="card-interviewer">
          <div className="avatar">
            <Image
              src="/ai-avatar.png"
              alt="AI Interviewer"
              width={70}
              height={58}
              className="object-cover relative z-10"
            />
            {isSpeaking && <span className="animate-speak" />}
            {callStatus === CallStatus.ACTIVE && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-success-100 to-success-200 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            )}
          </div>
          <h3 className="text-xl font-semibold">AI Interviewer</h3>
          <p className="text-sm text-light-400 text-center">
            {callStatus === CallStatus.ACTIVE ? "Listening and responding..." : "Ready to conduct your interview"}
          </p>
        </div>

        {/* User Profile Card */}
        <div className="card-border">
          <div className="card-content">
            <div className="relative">
              <Image
                src="/user-avatar.png"
                alt="Your Profile"
                width={120}
                height={120}
                className="rounded-full object-cover size-[120px] border-2 border-primary-200/30"
              />
              {callStatus === CallStatus.ACTIVE && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-primary-200 to-primary-300 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </div>
            <h3 className="text-xl font-semibold">{userName}</h3>
            <p className="text-sm text-light-400">Interview Candidate</p>
          </div>
        </div>
      </div>

      {/* Live Transcript */}
      {messages.length > 0 && (
        <div className="transcript-border">
          <div className="transcript">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 bg-gradient-to-r from-primary-200 to-primary-300 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-primary-100">Live Transcript</span>
            </div>
            <p
              key={lastMessage}
              className={cn(
                "transition-all duration-500 opacity-0",
                "animate-fadeIn opacity-100 text-base leading-relaxed"
              )}
            >
              {lastMessage}
            </p>
          </div>
        </div>
      )}

      {/* Call Controls */}
      <div className="flex flex-col items-center gap-6">
        {callStatus !== "ACTIVE" ? (
          <button 
            className={cn(
              "relative btn-call group",
              callStatus === CallStatus.CONNECTING && "animate-pulse"
            )} 
            onClick={() => handleCall()}
            disabled={callStatus === CallStatus.CONNECTING}
          >
            <span
              className={cn(
                "absolute animate-ping rounded-full opacity-75",
                callStatus !== "CONNECTING" && "hidden"
              )}
            />

            <span className="relative flex items-center gap-2">
              {callStatus === "INACTIVE" || callStatus === "FINISHED" ? (
                <>
                  <Image src="/robot.png" alt="Start" width={20} height={20} />
                  Start Interview
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  Connecting...
                </>
              )}
            </span>
          </button>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <button className="btn-disconnect group" onClick={() => handleDisconnect()}>
              <span className="flex items-center gap-2">
                <Image src="/window.svg" alt="End" width={20} height={20} />
                End Interview
              </span>
            </button>
            <p className="text-sm text-light-400">Interview in progress - Speak clearly and naturally</p>
          </div>
        )}

        {/* Interview Tips */}
        {callStatus === CallStatus.INACTIVE && (
          <div className="bg-gradient-to-r from-primary-200/10 to-primary-300/10 rounded-2xl p-6 border border-primary-200/20 max-w-md">
            <h4 className="text-lg font-semibold text-primary-100 mb-3">Interview Tips</h4>
            <ul className="space-y-2 text-sm text-light-400">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-200 rounded-full mt-2"></div>
                Speak clearly and at a moderate pace
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-200 rounded-full mt-2"></div>
                Take time to think before answering
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-200 rounded-full mt-2"></div>
                Provide specific examples when possible
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Agent;
