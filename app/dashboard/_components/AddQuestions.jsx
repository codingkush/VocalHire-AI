"use client";
import React, { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LoaderCircle, PlusCircle } from "lucide-react";
import { chatSession } from "@/utils/GeminiAIModal";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/utils/db";
import { useUser } from "@clerk/nextjs";
import moment from "moment";
import { Question } from "@/utils/schema";
import { useRouter } from "next/navigation";

const AddQuestions = () => {
  const [openDailog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [typeQuestion, setTypeQuestion] = useState("");
  const [company, setCompany] = useState("");
  const [jobExperience, setJobExperience] = useState();
  const [loading, setLoading] = useState(false);
  const [questionJsonResponse, setQuestionJsonResponse] = useState([]);
  const { user } = useUser();
  const router = useRouter();
  const handleInputChange = (setState) => (e) => {
    setState(e.target.value);
  };

  const onSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    console.log(
      "Data",
      jobPosition,
      jobDesc,
      typeQuestion,
      company,
      jobExperience
    );

    //     const InputPrompt = `
    //     Job Positions: ${jobPosition},
    //     Job Description: ${jobDesc},
    //     Years of Experience: ${jobExperience},
    //     Which type of question: ${typeQuestion},
    //     This company previous question: ${company},
    //     Based on this information, please provide 5 interview questions with answers in JSON format.
    //     Each question and answer should be fields in the JSON. Ensure "Question" and "Answer" are fields.
    // }  
    //   `;

    //kuhsg

    const InputPrompt = `
      Generate 5 interview questions and answers based on the following details:

      Job Role: ${jobPosition}
      Tech Stack / Description: ${jobDesc}
      Experience: ${jobExperience} years
      Type of Questions: ${typeQuestion}
      Company: ${company}

      Return the response ONLY as a valid JSON array.
      Each item must have "Question" and "Answer" fields.
      Do NOT include markdown, code fences (like \`\`\`json), or any extra explanation.
      Example format:
      [
       {"Question": "What is Java?", "Answer": "Java is a programming language..."},
       {"Question": "Explain OOPs?", "Answer": "OOPs means..."}
      ]
      `;


    console.log("InputPrompt:", InputPrompt);

    try {
      const result = await chatSession.sendMessage(InputPrompt);
      // const MockQuestionJsonResp = result.response
      //   .text()
      //   .replace("```json", "")
      //   .replace("```", "")
      //   .trim();
      // console.log("Parsed data", JSON.parse(MockQuestionJsonResp));

      const rawText = result.response.text();
      const MockQuestionJsonResp = rawText
        .replace(/```json|```/g, "") // remove code blocks if any
        .replace(/[\u0000-\u001F]+/g, "") // remove control characters
        .trim();

      // Try fixing incomplete JSON (remove trailing commas/braces)
      const fixedJson = MockQuestionJsonResp.replace(/,\s*([\]}])/g, "$1");

      console.log("CLEANED JSON RESPONSE:", fixedJson);


      // console.log("JSON RESPONSE", MockQuestionJsonResp);
      // console.log("Parsed RESPONSE", JSON.parse(MockQuestionJsonResp))

      if (MockQuestionJsonResp) {

        //kushg

        try {
          JSON.parse(MockQuestionJsonResp); //  Validate JSON before saving
        } catch (err) {
          console.error("Invalid JSON from Gemini:", err);
          alert("AI returned invalid data. Please try again.");
          setLoading(false);
          return; // stop saving
        }


        const resp = await db
          .insert(Question)
          .values({
            mockId: uuidv4(),
            MockQuestionJsonResp: MockQuestionJsonResp,
            jobPosition: jobPosition,
            jobDesc: jobDesc,
            jobExperience: jobExperience,
            typeQuestion: typeQuestion,
            company: company,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            createdAt: moment().format("YYYY-MM-DD"),
          })
          .returning({ mockId: Question.mockId });

        console.log("Inserted ID:", resp);

        if (resp) {
          setOpenDialog(false);

          router.push("/dashboard/pyq/" + resp[0]?.mockId);
        }
      } else {
        console.log("ERROR");
      }
    } catch (error) {
      console.error("Failed to parse JSON:", error.message);
      alert("There was an error processing the data. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <div
        className="p-3 rounded-2xl cursor-pointer flex items-center justify-center transition-all duration-300 overflow-hidden"
        onClick={() => setOpenDialog(true)}
      >
        {/* Light-mode gradient border (white interior) */}
  <div className="w-full h-full rounded-2xl p-0.5 block dark:hidden gradient-border-light overflow-hidden">
          <div className="rounded-2xl bg-white/60 flex items-center justify-center p-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(168,85,247,0.25)]">
            <div className="flex flex-col items-center gap-1">
              <PlusCircle className="w-8 h-8 text-[#ff5e62]" />
              <h2 className="text-base font-semibold text-slate-900">Add New Questions</h2>
            </div>
          </div>
        </div>

        {/* Dark-mode gradient border (transparent interior to reveal dark backdrop) */}
  <div className="w-full h-full rounded-2xl p-0.5 hidden dark:block gradient-border-dark overflow-hidden">
          <div className="rounded-2xl bg-transparent backdrop-blur-md flex items-center justify-center p-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(168,85,247,0.25)]">
            <div className="flex flex-col items-center gap-1">
              <PlusCircle className="w-8 h-8 text-[#a855f7]" />
              <h2 className="text-base font-semibold text-white">Add New Questions</h2>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={openDailog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>What model questions are you seeking</DialogTitle>
            <DialogDescription>
              <form onSubmit={onSubmit}>
                <div className="my-3">
                  <h2>
                    Add Details about your job position, job descritpion and
                    years of experience
                  </h2>

                  <div className="mt-7 my-3">
                    <label className="text-black">Job Role/job Position</label>
                    <Input
                      className="mt-1"
                      value={jobPosition}
                      placeholder="Ex. Full stack Developer"
                      required
                      onChange={handleInputChange(setJobPosition)}
                    />
                  </div>
                  <div className="my-4">
                    <label className="text-black">
                      Job Description/ Tech stack (In Short)
                    </label>
                    <Textarea
                      className="placeholder-opacity-50"
                      value={jobDesc}
                      placeholder="Ex. React, Angular, Nodejs, Mysql, Nosql, Python"
                      required
                      onChange={handleInputChange(setJobDesc)}
                    />
                  </div>
                  <div className="my-4">
                    <label className="text-black">
                      Type of Questions (In Short)
                    </label>
                    <Input
                      className="placeholder-opacity-50"
                      value={typeQuestion}
                      placeholder="Ex. CPP, Leetcode, Domain based"
                      required
                      onChange={handleInputChange(setTypeQuestion)}
                    />
                  </div>
                  <div className="my-4">
                    <label className="text-black">
                      Company are you seeking
                    </label>
                    <Input
                      className="mt-1"
                      value={company}
                      placeholder="Ex. Microsoft, Apple, Google, Mercedes"
                      required
                      onChange={handleInputChange(setCompany)}
                    />
                  </div>
                  <div className="my-4">
                    <label className="text-black">Years of Experience</label>
                    <Input
                      className="mt-1"
                      placeholder="Ex. 5"
                      value={jobExperience}
                      max="50"
                      type="number"
                      required
                      onChange={handleInputChange(setJobExperience)}
                    />
                  </div>
                </div>
                <div className="flex gap-5 justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setOpenDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <LoaderCircle className="animate-spin" />
                        Generating From AI
                      </>
                    ) : (
                      "Prep. Questions"
                    )}
                  </Button>
                </div>
              </form>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddQuestions;
