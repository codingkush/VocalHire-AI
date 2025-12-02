"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
import { marked } from "marked";


import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { db } from "@/utils/db";
import { Question } from "@/utils/schema";
import { eq } from "drizzle-orm";

const page = ({ params }) => {
  const [questionData, setQuestionData] = useState();
  const router = useRouter();


  useEffect(() => {
    console.log(params.pyqId);
    getQuestionDetails();
  }, []);

  const getQuestionDetails = async () => {
    const result = await db
      .select()
      .from(Question)
      .where(eq(Question.mockId, params.pyqId));
    // const questionData = JSON.parse(result[0].MockQuestionJsonResp);

    let parsedData;

    try {
      const raw = result[0]?.MockQuestionJsonResp;

      if (!raw) {
        console.error("No MockQuestionJsonResp found in DB result");
        return;
      }

      // If it's already an object, skip parsing
      if (typeof raw === "object") {
        parsedData = raw;
      } else if (typeof raw === "string") {
        // Clean accidental whitespace or extra characters
        // const clean = raw.trim();

        //kushg
        const clean = raw.trim().replace(/```+/g, "").replace(/^json/, ""); // clean markdown garbage

        // Try to parse safely
        parsedData = JSON.parse(clean);
      } else {
        console.error("Unexpected data type for MockQuestionJsonResp:", typeof raw);
        return;
      }

    } catch (err) {
      console.error("❌ JSON parse error:", err);
      // console.log("Raw DB value:", result[0].MockQuestionJsonResp);
      //kushg
      console.log("Raw DB value:", result[0]?.MockQuestionJsonResp);
      parsedData = []; // Prevent crash if parse fails
    }

    // setQuestionData(questionData);
    setQuestionData(parsedData); //kushg

    // console.log("data", questionData);
  };



  return (
    questionData && (
      <div className="p-10 my-5">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold">Interview Questions</h2>
          <Button
            onClick={() => router.push("/dashboard/question")}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            ← Back to Questions
          </Button>
        </div>

        <Accordion type="single" collapsible>
          {questionData &&
            questionData.map((item, index) => (
              <AccordionItem value={`item-${index + 1}`} key={index} className="mb-5 premium-question-card">
                <div className="card-inner">
                  <AccordionTrigger>{item?.Question}?</AccordionTrigger>
                {/* <AccordionContent>{item?.Answer}</AccordionContent> */}

                {/* Kushg */}
                {/* <AccordionContent className="prose max-w-none text-gray-800">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      code({ node, inline, className, children, ...props }) {
                        return !inline ? (
                          <pre className="bg-gray-900 text-white p-3 rounded-lg overflow-x-auto my-2">
                            <code {...props}>{children}</code>
                          </pre>
                        ) : (
                          <code className="bg-gray-200 text-red-600 px-1 py-0.5 rounded" {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {item?.Answer}
                  </ReactMarkdown>
                </AccordionContent> */}

                  <AccordionContent>
                    <div
                      className="prose prose-slate max-w-none leading-relaxed text-foreground dark:prose-invert"
                      dangerouslySetInnerHTML={{
                        __html: marked(item?.Answer || ""),
                      }}
                    />
                  </AccordionContent>
                </div>

              </AccordionItem>
            ))}
        </Accordion>
      </div>
    )
  );
};

export default page;
