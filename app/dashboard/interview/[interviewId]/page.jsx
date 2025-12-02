"use client";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { eq } from "drizzle-orm";
import { Lightbulb, WebcamIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Webcam from "react-webcam";
import Link from "next/link";
import { useContext } from 'react';
import { WebCamContext } from "../../layout";

const Interview = ({ params }) => {
  const { webCamEnabled, setWebCamEnabled } = useContext(WebCamContext);
  const [interviewData, setInterviewData] = useState();
  // const [webCamEnabled, setWebCamEnebled] = useState(false);
  useEffect(() => {
    console.log(params.interviewId);
    GetInterviewDetails();
  }, []);
  
  const GetInterviewDetails = async () => {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, params.interviewId));
      
    setInterviewData(result[0]);
  };
  return (
    <div className="my-8">
      <h2 className="font-extrabold text-2xl text-center mb-6 text-slate-900 dark:text-white">Let's Get Started</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-5">
          <div className="rounded-xl p-6 bg-white/80 dark:bg-slate-800/60 border border-orange-100/20 dark:border-orange-900 shadow-md">
            <h2 className="text-lg text-slate-800 dark:text-slate-100">
              <strong>Job Role/Job Position: </strong>
              {interviewData?.jobPosition}
            </h2>
            <h2 className="text-lg text-slate-800 dark:text-slate-100">
              <strong>Job Description/Job Stack: </strong>
              {interviewData?.jobDesc}
            </h2>
            <h2 className="text-lg text-slate-800 dark:text-slate-100">
              <strong>Years of Experience: </strong>
              {interviewData?.jobExperience}
            </h2>
          </div>

          <div className="rounded-xl p-5 mt-2 bg-white/70 dark:bg-slate-800/50 border border-yellow-100/20 shadow-sm">
            <h2 className="flex gap-2 items-center text-yellow-700 mb-2">
              <Lightbulb />
              <strong>Information</strong>
            </h2>
            <h2 className="mt-3 text-yellow-500">
              {process.env.NEXT_PUBLIC_INFORMATION}
            </h2>
          </div>
        </div>

        <div>
          {webCamEnabled ? (
            <div className="flex items-center justify-center p-6 rounded-xl bg-white/80 dark:bg-slate-800/60 border border-orange-100/20 shadow-md">
              <Webcam
                onUserMedia={() => setWebCamEnabled(true)}
                onUserMediaError={() => setWebCamEnabled(false)}
                height={300}
                width={300}
                mirrored={true}
              />
            </div>
          ) : (
            <div>
              <div className="rounded-xl p-6 bg-white/80 dark:bg-slate-800/60 border border-orange-100/20 shadow-md">
                <WebcamIcon className="h-72 w-full my-6 p-20 text-orange-400/40" />
              </div>
            </div>
          )}

          <div className="mt-4">
            <Button
              className={`w-full`}
              onClick={() => setWebCamEnabled((prev) => !prev)}
            >
              {webCamEnabled ? "Close WebCam" : "Enable WebCam"}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8 md:justify-end md:items-end">
        <Link href={'/dashboard/interview/' + params.interviewId + '/start'}>
          <Button className="bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff9966] text-white shadow-md hover:brightness-105">Start Interview</Button>
        </Link>
      </div>
    </div>
  );
};

export default Interview;
