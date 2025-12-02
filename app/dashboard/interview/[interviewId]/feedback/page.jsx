"use client";
import { db } from "@/utils/db";
import { UserAnswer } from "@/utils/schema";
import { eq } from "drizzle-orm";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

const Feedback = ({ params }) => {
  const router = useRouter();
  const [feedbackList, setFeedbackList] = useState([]);

  useEffect(() => {
    GetFeedback();
  }, []);

  const GetFeedback = async () => {
    const result = await db
      .select()
      .from(UserAnswer)
      .where(eq(UserAnswer.mockIdRef, params.interviewId))
      .orderBy(UserAnswer.id);

    console.log(result);
    setFeedbackList(result);
  };

  // const overallRating = useMemo(() => {
  //   if (feedbackList && feedbackList.length > 0) {
  //     const totalRating = feedbackList.reduce(
  //       (sum, item) => sum + Number(item.rating),
  //       0
  //     );
  //     // console.log("total",totalRating);
  //     // console.log("length",feedbackList.length);
  //     return (totalRating / feedbackList.length).toFixed(1);
  //   }
  //   return 0;
  // }, [feedbackList]);

  //kushg latest update
  const overallRating = useMemo(() => {
  if (feedbackList && feedbackList.length > 0) {
    // Ensure all ratings are valid numbers
    const validRatings = feedbackList
      .map((item) => parseFloat(item.rating))
      .filter((num) => !isNaN(num));

    if (validRatings.length === 0) return 0; // no valid ratings

    const totalRating = validRatings.reduce((sum, num) => sum + num, 0);
    const avgRating = totalRating / validRatings.length;

    //  Prevent NaN and format to one decimal place
    const fixedRating = isNaN(avgRating) ? 0 : avgRating.toFixed(1);
    return fixedRating;
  }
  return 0;
}, [feedbackList]);


  return (
    <div className="p-8">
      {feedbackList?.length == 0 ? (
        <h2 className="font-bold text-xl text-slate-500 dark:text-slate-300 my-5">
          No Interview feedback Record Found
        </h2>
      ) : (
        <>
         <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Congratulations</h2>
         <h2 className="font-bold text-2xl text-slate-700 dark:text-slate-200">Here is your interview feedback</h2>
          <h2 className="text-lg my-3 text-slate-700 dark:text-slate-200">
            Your overall interview rating{" "}
            <strong
              className={`${
                overallRating >= 5 ? "text-green-500" : "text-red-600"
              }`}
            >
              {overallRating}
              <span className="text-slate-400 dark:text-slate-300">/10</span>
            </strong>
          </h2>
          <h2 className="text-sm text-slate-500 dark:text-slate-300">
            Find below interview question with correct answer, Your answer and
            feedback for improvement
          </h2>
          {feedbackList &&
            feedbackList.map((item, index) => (
              <Collapsible key={index} className="mt-6 premium-question-card">
                <div className="card-inner">
                  <CollapsibleTrigger className="p-3 rounded-xl my-2 text-left flex justify-between gap-7 w-full border border-orange-100/30 dark:border-orange-900 shadow-sm hover:shadow-[0_6px_20px_rgba(249,115,22,0.06)] premium-collapsible-trigger">
                    <span className="text-slate-800 dark:text-slate-100 font-semibold">{item.question}</span>
                    <ChevronDown className="h-5 w-5 text-slate-600 dark:text-slate-300" />{" "}
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="flex flex-col gap-3 mt-3">
                      <h2 className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-200">
                        Rating: {item.rating}
                      </h2>
                      <div className="p-3 border rounded-lg bg-red-50 dark:bg-red-900/10 text-sm text-red-900 dark:text-red-200">
                        <strong>Your Answer: </strong>
                        {item.userAns}
                      </div>
                      <div className="p-3 border rounded-lg bg-green-50 dark:bg-green-900/10 text-sm text-green-900 dark:text-green-200">
                        <strong>Correct Answer: </strong>
                        {item.correctAns}
                      </div>
                      <div className="p-3 border rounded-lg bg-white/50 dark:bg-slate-900/20 text-sm text-slate-800 dark:text-slate-200">
                        <strong>Feedback: </strong>
                        {item.feedback}
                      </div>
                    </div>
                  </CollapsibleContent>
                </div>
              </Collapsible>
            ))}
        </>
      )}

    <div className="mt-6">
  <Button onClick={() => router.replace("/dashboard")} className="bg-gradient-to-r from-[#a855f7] via-[#6366f1] to-[#3b82f6] text-white shadow-md hover:brightness-105 transition-all duration-200 dark:shadow-sm go-home-btn">Go Home</Button>
    </div>
    </div>
  );
};

export default Feedback;
