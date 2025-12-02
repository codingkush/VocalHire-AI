"use client";
import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import { db } from "@/utils/db";
import { Question } from "@/utils/schema";
import { desc, eq } from "drizzle-orm";
import QuestionItemCard from "./QuestionItemCard";
import { Skeleton } from "@/components/ui/skeleton";

const QuestionList = () => {
  const { user } = useUser();
  const [questionList, setQuestionList] = useState([]);
  const [loading, setLoading] = useState(true); //kushg
 
  // const GetQuestionList = async () => {
  //   const result = await db
  //     .select()
  //     .from(Question)
  //     .where(eq(Question.createdBy, user?.primaryEmailAddress?.emailAddress))
  //     .orderBy(desc(Question.id));

  //   console.log(result);
  //   setQuestionList(result);
  // };

  //kushg
  //  Fetch list (used by others too)
  const refreshQuestions = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const result = await db
        .select()
        .from(Question)
        .where(eq(Question.createdBy, user?.primaryEmailAddress?.emailAddress))
        .orderBy(desc(Question.id));

      setQuestionList(result);
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
    setLoading(false);
  };


   useEffect(() => {
    // user && GetQuestionList();
    user && refreshQuestions();
  }, [user]);




  // return (
  //   <div>
  //     <h2 className="font-medium text-xl mb-3">Previous Mock Interview</h2>

  //     {/*  While loading, show skeletons */}
  //     {loading ? (
  //       <div className="my-10 flex flex-col gap-5">
  //         <Skeleton className="w-full sm:w-[20rem] h-10 rounded-full animate-pulse bg-gray-300" />
  //         <Skeleton className="w-full sm:w-[20rem] h-10 rounded-full animate-pulse bg-gray-300" />
  //       </div>
  //     ) : questionList.length > 0 ? (
  //       //  When data exists
  //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
  //         {questionList.map((question, index) => (
  //           <QuestionItemCard
  //             key={index}
  //             question={question}
  //             refreshQuestions={refreshQuestions}
  //           />
  //         ))}
  //       </div>
  //     ) : (
  //       //  When no data found
  //       <div className="my-10 flex flex-col items-center justify-center text-center text-gray-500">
  //         <p className="text-lg font-semibold">No Questions Found</p>
  //         <p className="text-sm">Start by adding a new question above.</p>
  //       </div>
  //     )}
  //   </div>
  // );


  return (
    <div>
      {questionList.length > 0 ? (
        <>
          <h2 className="font-extrabold text-2xl text-slate-900 dark:text-white">Your AI-Powered Interview Practice Sets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-3">
            {questionList.map((question, index) => (
              <QuestionItemCard 
              key={index} 
              question={question} 
              refreshQuestions = {refreshQuestions} // refresh ; kushg
              />
            ))}
          </div>
        </>
      ) : (
        <div className="my-10 flex flex-col gap-5">
          <Skeleton className="w-full sm:w-[20rem] h-10 rounded-full animate-pulse bg-gray-300" />
          <Skeleton className="w-full sm:w-[20rem] h-10 rounded-full animate-pulse bg-gray-300" />
        </div>
      )}
    </div>
  );
};

export default QuestionList;
