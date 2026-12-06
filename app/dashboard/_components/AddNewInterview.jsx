// "use client";
// import React, { useState } from "react";

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { generateInterviewContent } from "@/app/dashboard/generate";
// import { LoaderCircle } from "lucide-react";
// import { db } from "@/utils/db";
// import { MockInterview } from "@/utils/schema";
// import { v4 as uuidv4 } from "uuid";
// import { useUser } from "@clerk/nextjs";
// import moment from "moment";
// import { useRouter } from "next/navigation";

// const AddNewInterview = () => {
//   const [openDailog, setOpenDialog] = useState(false);
//   const [jobPosition, setJobPosition] = useState();
//   const [jobDesc, setJobDesc] = useState();
//   const [jobExperience, setJobExperience] = useState();
//   const [loading, setLoading] = useState(false);
//   const [jsonResponse, setJsonResponse] = useState([]);
//   const { user } = useUser();
//   const router = useRouter();

//   const onSubmit = async (e) => {
//     setLoading(true);
//     e.preventDefault();
//     console.log(jobPosition, jobDesc, jobExperience);

//     const InputPrompt = `
//   Job Positions: ${jobPosition}, 
//   Job Description: ${jobDesc}, 
//   Years of Experience: ${jobExperience}. 
//   Based on this information, please provide 5 interview questions with answers in JSON format, ensuring "Question" and "Answer" are fields in the JSON.
// `;

//     const result = await chatSession.sendMessage(InputPrompt);
//     const MockJsonResp = result.response
//       .text()
//       .replace("```json", "")
//       .replace("```", "")
//       .trim();
//     console.log(JSON.parse(MockJsonResp));
//     // const parsedResp = MockJsonResp
//     setJsonResponse(MockJsonResp);

//     if (MockJsonResp) {
//       const resp = await db
//         .insert(MockInterview)
//         .values({
//           mockId: uuidv4(),
//           jsonMockResp: MockJsonResp,
//           jobPosition: jobPosition,
//           jobDesc: jobDesc,
//           jobExperience: jobExperience,
//           createdBy: user?.primaryEmailAddress?.emailAddress,
//           createdAt: moment().format("YYYY-MM-DD"),
//         })
//         .returning({ mockId: MockInterview.mockId });

//       console.log("Inserted ID:", resp);

//       if (resp) {
//         setOpenDialog(false);
//         router.push("/dashboard/interview/" + resp[0]?.mockId);
//       }
//     } else {
//       console.log("ERROR");
//     }
//     setLoading(false);
//   };

//   return (
//     <div>
//       <div
//         className="p-10 rounded-lg border bg-secondary hover:scale-105 hover:shadow-sm transition-all cursor-pointer"
//         onClick={() => setOpenDialog(true)}
//       >
//         <h2 className=" text-lg text-center">+ Add New</h2>
//       </div>
//       <Dialog open={openDailog} onOpenChange={setOpenDialog}>
//         <DialogContent className="vh-theme vh-dialog max-w-2xl">
//           <DialogHeader>
//             <DialogTitle className="text-2xl">
//               Tell us more about your job interviwing
//             </DialogTitle>
//             <DialogDescription>
//               <div>
//                 <form onSubmit={onSubmit}>
//                   <div className="my-3">
//                     <h2>
//                       Add Details about your job position, job descritpion and
//                       years of experience
//                     </h2>

//                     <div className="mt-7 my-3">
//                       <label className="vh-muted">Job Role/job Position</label>
//                       <Input
//                         className="mt-1"
//                         placeholder="Ex. Full stack Developer"
//                         required
//                         onChange={(e) => setJobPosition(e.target.value)}
//                       />
//                     </div>
//                     <div className="my-5">
//                       <label className="vh-muted">
//                         Job Description/ Tech stack (In Short)
//                       </label>
//                       <Textarea
//                         className="placeholder-opacity-50"
//                         placeholder="Ex. React, Angular, Nodejs, Mysql, Nosql, Python"
//                         required
//                         onChange={(e) => setJobDesc(e.target.value)}
//                       />
//                     </div>
//                     <div className="my-5">
//                       <label className="vh-muted">Years of Experience</label>
//                       <Input
//                         className="mt-1"
//                         placeholder="Ex. 5"
//                         max="50"
//                         type="number"
//                         required
//                         onChange={(e) => setJobExperience(e.target.value)}
//                       />
//                     </div>
//                   </div>
//                   <div className="flex gap-5 justify-end">
//                     <Button
//                       type="button"
//                       variant="goast"
//                       onClick={() => setOpenDialog(false)}
//                     >
//                       Cancel
//                     </Button>
//                     <Button type="submit" disabled={loading}>
//                       {loading ? (
//                         <>
//                           <LoaderCircle className="animate-spin" />
//                           Generating From AI
//                         </>
//                       ) : (
//                         "Start Interview"
//                       )}
//                     </Button>
//                   </div>
//                 </form>
//               </div>
//             </DialogDescription>
//           </DialogHeader>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default AddNewInterview;


"use client";
import { sampleAnswerInstructions } from "@/utils/interviewQuestions.mjs";
import LoadingCards from "@/app/_components/LoadingCards";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusCircle } from 'lucide-react';
import { Textarea } from "@/components/ui/textarea";
import { generateInterviewContent } from "@/app/dashboard/generate";
import { LoaderCircle } from "lucide-react";
import { createInterview } from "@/app/dashboard/data";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/nextjs";
import moment from "moment";
import { useRouter } from "next/navigation";

const AddNewInterview = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  function changeOpen(open) {
    setOpenDialog(open);
    if (!open) window.dispatchEvent(new Event("vh-interview-form-closed"));
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);
    console.log(jobPosition, jobDesc, jobExperience);

    const inputPrompt = `
      Job Position: ${jobPosition},
      Job Description: ${jobDesc},
      Years of Experience: ${jobExperience}.
      Return exactly 5 distinct interview questions as a valid JSON array. Each item must have "Question" and "Answer" string fields.
      ${sampleAnswerInstructions}
    `;

    try {
      // Call Gemini AI
      const result = await generateInterviewContent(inputPrompt);
      const mockJsonResp = result
        .replace("```json", "")
        .replace("```", "")
        .trim();

      console.log("AI Response:", mockJsonResp);

      // Store in database
      const resp = await createInterview({
          mockId: uuidv4(),
          jsonMockResp: mockJsonResp,
          jobPosition: jobPosition,
          jobDesc: jobDesc,
          jobExperience: jobExperience,
          createdBy: user?.primaryEmailAddress?.emailAddress,
          createdAt: moment().format("YYYY-MM-DD"),
        });

      console.log("Inserted ID:", resp);

      if (resp?.[0]?.mockId) {
        changeOpen(false);
        router.push("/dashboard/interview/" + resp[0].mockId);
      }
    } catch (error) {
      setErrorMessage("Could not prepare this interview. Your details are still here. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button type="button" className="vh-button" onClick={() => setOpenDialog(true)}><PlusCircle size={17} aria-hidden /> New interview</button>


      <Dialog open={openDialog} onOpenChange={changeOpen}>
        <DialogContent className="vh-theme vh-dialog max-w-2xl" overlayClassName="vh-dialog-backdrop">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Tell us more about your job interview
            </DialogTitle>

            <DialogDescription asChild><div>
              <form onSubmit={onSubmit}>
                {errorMessage && <p role="alert" className="vh-muted">{errorMessage}</p>}
                {loading && <LoadingCards label="Preparing your interview questions..." count={1} />}
                <p className="vh-tour-form-tip">Try a role such as frontend developer, add skills like React, and enter your years of experience. Start Interview generates five questions. Choose Continue tour below to explore a saved session or the question bank.</p>
                <div className="my-3" hidden={loading}>
                  <h2 className="mb-4">
                    Add details about your job position, description, and years of experience
                  </h2>

                  <div className="mt-7 my-3">
                    <label className="vh-muted">Job Role / Position</label>
                    <Input
                      className="mt-1"
                      placeholder="Ex. Full Stack Developer"
                      required
                      value={jobPosition}
                      onChange={(e) => setJobPosition(e.target.value)}
                    />
                  </div>

                  <div className="my-5">
                    <label className="vh-muted">
                      Job Description / Tech Stack (In Short)
                    </label>
                    <Textarea
                      className="placeholder-opacity-50"
                      placeholder="Ex. React, Node.js, MySQL, Python"
                      required
                      value={jobDesc}
                      onChange={(e) => setJobDesc(e.target.value)}
                    />
                  </div>

                  <div className="my-5">
                    <label className="vh-muted">Years of Experience</label>
                    <Input
                      className="mt-1"
                      placeholder="Ex. 5"
                      max="50"
                      type="number"
                      required
                      value={jobExperience}
                      onChange={(e) => setJobExperience(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex gap-5 justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => changeOpen(false)}
                  >
                    <span className="vh-normal-cancel">Cancel</span><span className="vh-tour-continue">Continue tour</span>
                  </Button>

                  <Button type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <LoaderCircle className="animate-spin" />
                        &nbsp;Generating From AI...
                      </>
                    ) : (
                      "Start Interview"
                    )}
                  </Button>
                </div>
              </form>
            </div></DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewInterview;
