// "use client";
// import { db } from "@/utils/db";
// import { MockInterview } from "@/utils/schema";
// import { eq } from "drizzle-orm";
// import React, { useState } from "react";
// import { useEffect } from "react";
// import QuestionSection from "./_components/QuestionSection";
// import RecordAnswerSection from "./_components/RecordAnswerSection";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";

// const StartInterview = ({ params }) => {
//   const [interviewData, setInterviewData] = useState();
//   const [mockInterviewQuestion, setMockInterviewQuestion] = useState();
//   const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
//   useEffect(() => {
//     GetInterviewDetails();
//   }, []);

//   const GetInterviewDetails = async () => {
//     const result = await db
//       .select()
//       .from(MockInterview)
//       .where(eq(MockInterview.mockId, params.interviewId));

//     const jsonMockResp = JSON.parse(result[0].jsonMockResp);
//     console.log(jsonMockResp);
//     setMockInterviewQuestion(jsonMockResp);
//     setInterviewData(result[0]);
//   };

//   return (
//     <div>
//       <div className="grid grid-cols-1 md:grid-cols-2 my-10">
//         {/* Questin Section */}
//         <QuestionSection
//           mockInterviewQuestion={mockInterviewQuestion}
//           activeQuestionIndex={activeQuestionIndex}
//         />

//         {/* Video/audio Recording */}
//         <RecordAnswerSection
//           mockInterviewQuestion={mockInterviewQuestion}
//           activeQuestionIndex={activeQuestionIndex}
//           interviewData={interviewData}
//         />
//       </div>
//       <div className="flex gap-3 my-5 md:my-0 md:justify-end md:gap-6">
//         {activeQuestionIndex > 0 && (
//           <Button
//             onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}
//           >
//             Previous Question
//           </Button>
//         )}
//         {activeQuestionIndex != mockInterviewQuestion?.length - 1 && (
//           <Button
//             onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}
//           >
//             Next Question
//           </Button>
//         )}
//         {activeQuestionIndex == mockInterviewQuestion?.length - 1 && (
//           <Link
//             href={"/dashboard/interview/" + interviewData?.mockId + "/feedback"}
//           >
//             <Button>End Interview</Button>
//           </Link>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StartInterview;


"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { eq } from "drizzle-orm";

import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";

import QuestionSection from "./_components/QuestionSection";
import RecordAnswerSection from "./_components/RecordAnswerSection";
import { Button } from "@/components/ui/button";

/* Safe parser:
   - Accepts object/array (already parsed from DB json/jsonb)
   - Handles strings that may be double-encoded or wrapped in ```json fences
   - Tries to extract the main JSON block if logs/noise were saved around it
*/
function safeParseJson(raw) {
  if (raw == null) return null;
  if (typeof raw === "object") return raw; // already parsed (json/jsonb column)
  if (typeof raw !== "string") return null;

  let s = raw.trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    const once = JSON.parse(s);
    if (typeof once === "object") return once; // array/object—done
    if (typeof once === "string") s = once.trim(); // unbox a nested JSON string
  } catch (_) {
    // fallthrough
  }

  const start = Math.min(
    ...["{", "["].map((ch) => (s.indexOf(ch) === -1 ? Infinity : s.indexOf(ch)))
  );
  const end = Math.max(s.lastIndexOf("}"), s.lastIndexOf("]"));
  if (start !== Infinity && end > start) s = s.slice(start, end + 1);

  return JSON.parse(s); // final attempt (may throw)
}

// Normalize to an array in case shape is { questions: [...] }
function normalizeQuestions(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object" && Array.isArray(parsed.questions)) {
    return parsed.questions;
  }
  return null;
}

const StartInterview = ({ params }) => {
  const [interviewData, setInterviewData] = useState(null);
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState(null);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setLoading(true);
        setErr("");

        const result = await db
          .select()
          .from(MockInterview)
          .where(eq(MockInterview.mockId, params.interviewId));

        if (!alive) return;

        if (!result?.length) {
          setErr("No interview found for this ID.");
          return;
        }

        const raw = result[0].jsonMockResp;

        let parsed;
        try {
          parsed = safeParseJson(raw);
        } catch (e) {
          console.error("❌ JSON parse error:", e);
          console.log("Raw jsonMockResp:", raw);
          setErr("Interview questions are malformed (JSON parse failed).");
          return;
        }

        const questions = normalizeQuestions(parsed);
        if (!questions || questions.length === 0) {
          console.error("Parsed but invalid questions:", parsed);
          setErr("Interview questions are missing or malformed.");
          return;
        }

        setMockInterviewQuestion(questions);
        setInterviewData(result[0]);
        setActiveQuestionIndex(0);
      } catch (e) {
        console.error("GetInterviewDetails error:", e);
        setErr("Failed to load interview data. Check console for details.");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false; // prevent state updates after unmount/route change
    };
  }, [params.interviewId]);

  if (loading) return <div className="p-6">Loading interview…</div>;
  if (err) return <div className="p-6 text-red-600">{err}</div>;

  const total = mockInterviewQuestion?.length ?? 0;
  const isLast = activeQuestionIndex === total - 1;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 my-10">
        {/* Question Section */}
        <QuestionSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
        />

        {/* Video/Audio Recording */}
        <RecordAnswerSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interviewData}
        />
      </div>

      {/* Navigation */}
      <div className="flex gap-3 my-5 md:my-0 md:justify-end md:gap-6">
        {activeQuestionIndex > 0 && (
          <Button onClick={() => setActiveQuestionIndex((i) => i - 1)} className="bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff9966] text-white shadow-md hover:brightness-105 transition-all">
            Previous Question
          </Button>
        )}

        {!isLast && total > 0 && (
          <Button onClick={() => setActiveQuestionIndex((i) => i + 1)} className="bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff9966] text-white shadow-md hover:brightness-105 transition-all">
            Next Question
          </Button>
        )}

        {isLast && (
          <Link href={`/dashboard/interview/${interviewData?.mockId}/feedback`}>
            <Button>End Interview</Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default StartInterview;

