"use client";
import { buildQuestionBankPrompt } from "@/utils/questionBankPrompt.mjs";
import LoadingCards from "@/app/_components/LoadingCards";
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
import { generateInterviewContent } from "@/app/dashboard/generate";
import { v4 as uuidv4 } from "uuid";
import { createQuestion } from "@/app/dashboard/data";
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
    const prompt = buildQuestionBankPrompt({ jobPosition, jobDesc, typeQuestion, company, jobExperience });

    try {
      const result = await generateInterviewContent(prompt);
      // const MockQuestionJsonResp = result.response
      //   .text()
      //   .replace("```json", "")
      //   .replace("```", "")
      //   .trim();
      // console.log("Parsed data", JSON.parse(MockQuestionJsonResp));

      const rawText = result;
      const MockQuestionJsonResp = rawText
        .replace(/```json|```/g, "") // remove code blocks if any
        .replace(/[\u0000-\u001F]+/g, "") // remove control characters
        .trim();

      // Try fixing incomplete JSON (remove trailing commas/braces)
      const fixedJson = MockQuestionJsonResp.replace(/,\s*([\]}])/g, "$1");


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


        const resp = await createQuestion({
            mockId: uuidv4(),
            MockQuestionJsonResp: MockQuestionJsonResp,
            jobPosition: jobPosition,
            jobDesc: jobDesc,
            jobExperience: jobExperience,
            typeQuestion: typeQuestion,
            company: company,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            createdAt: moment().format("YYYY-MM-DD"),
          });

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
      <button type="button" className="vh-button" onClick={() => setOpenDialog(true)}><PlusCircle size={17} aria-hidden /> New question set</button>


      <Dialog open={openDailog} onOpenChange={setOpenDialog}>
        <DialogContent className="vh-theme vh-dialog " overlayClassName="vh-dialog-backdrop">
          <DialogHeader>
            <DialogTitle>Create a question set</DialogTitle>
            <DialogDescription>Choose what you want to practice for your target role.</DialogDescription>
          </DialogHeader>
          <form onSubmit={onSubmit}>
            {loading && <LoadingCards label="Building your practice set..." count={1} />}
            <div className="my-3" hidden={loading}>
              <div className="mt-7 my-3">
                <label className="vh-muted">Job title</label>
                <Input
                  className="mt-1"
                  value={jobPosition}
                  placeholder="Ex. Full stack Developer"
                  required
                  onChange={handleInputChange(setJobPosition)}
                />
              </div>
              <div className="my-4">
                <label className="vh-muted">
                  Role details or tech stack
                </label>
                <Textarea
                  className="placeholder-opacity-50"
                  value={jobDesc}
                  placeholder="e.g. React, accessibility, and a project you worked on"
                  required
                  onChange={handleInputChange(setJobDesc)}
                />
              </div>
              <div className="my-4">
                <label htmlFor="question-type" className="vh-muted">
                  Type of questions
                </label>
                <Input
                  className="placeholder-opacity-50"
                  id="question-type"
                  aria-describedby="question-type-help"
                  value={typeQuestion}
                  placeholder="e.g. Behavioral, HR, React debugging"
                  required
                  onChange={handleInputChange(setTypeQuestion)}
                />
                <p id="question-type-help" className="vh-muted text-sm mt-1">Try Behavioral and HR, with a focus on feedback and career goals.</p>
              </div>
              <div className="my-4">
                <label className="vh-muted">
                  Target company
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
                <label className="vh-muted">Years of experience</label>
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
                  "Generate questions"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddQuestions;
