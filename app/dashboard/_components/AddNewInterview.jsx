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
// import { chatSession } from "@/utils/GeminiAIModal";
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
//         <DialogContent className="max-w-2xl">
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
//                       <label className="text-black">Job Role/job Position</label>
//                       <Input
//                         className="mt-1"
//                         placeholder="Ex. Full stack Developer"
//                         required
//                         onChange={(e) => setJobPosition(e.target.value)}
//                       />
//                     </div>
//                     <div className="my-5">
//                       <label className="text-black">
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
//                       <label className="text-black">Years of Experience</label>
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
import { chatSession } from "@/utils/GeminiAIModal";
import { LoaderCircle } from "lucide-react";
import { db } from "@/utils/db";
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
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(jobPosition, jobDesc, jobExperience);

    const inputPrompt = `
      Job Position: ${jobPosition},
      Job Description: ${jobDesc},
      Years of Experience: ${jobExperience}.
      Based on this information, please provide 5 interview questions with answers in JSON format,
      ensuring "Question" and "Answer" are fields in the JSON.
    `;

    try {
      // Call Gemini AI
      const result = await chatSession.sendMessage(inputPrompt);
      const mockJsonResp = result.response
        .text()
        .replace("```json", "")
        .replace("```", "")
        .trim();

      console.log("AI Response:", mockJsonResp);

      // Store in database
      const resp = await db
        .insert(MockInterview)
        .values({
          mockId: uuidv4(),
          jsonMockResp: mockJsonResp,
          jobPosition: jobPosition,
          jobDesc: jobDesc,
          jobExperience: jobExperience,
          createdBy: user?.primaryEmailAddress?.emailAddress,
          createdAt: moment().format("YYYY-MM-DD"),
        })
        .returning({ mockId: MockInterview.mockId });

      console.log("Inserted ID:", resp);

      if (resp?.[0]?.mockId) {
        setOpenDialog(false);
        router.push("/dashboard/interview/" + resp[0].mockId);
      }
    } catch (error) {
      console.error("Error generating or saving mock interview:", error);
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
              <h2 className="text-base font-semibold text-slate-900">Add New</h2>
            </div>
          </div>
        </div>

        {/* Dark-mode gradient border (transparent interior to reveal dark backdrop) */}
  <div className="w-full h-full rounded-2xl p-0.5 hidden dark:block gradient-border-dark overflow-hidden">
          <div className="rounded-2xl bg-transparent backdrop-blur-md flex items-center justify-center p-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(168,85,247,0.25)]">
            <div className="flex flex-col items-center gap-1">
              <PlusCircle className="w-8 h-8 text-[#a855f7]" />
              <h2 className="text-base font-semibold text-white">Add New</h2>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Tell us more about your job interview
            </DialogTitle>

            <DialogDescription>
              <form onSubmit={onSubmit}>
                <div className="my-3">
                  <h2 className="mb-4">
                    Add details about your job position, description, and years of experience
                  </h2>

                  <div className="mt-7 my-3">
                    <label className="text-black">Job Role / Position</label>
                    <Input
                      className="mt-1"
                      placeholder="Ex. Full Stack Developer"
                      required
                      value={jobPosition}
                      onChange={(e) => setJobPosition(e.target.value)}
                    />
                  </div>

                  <div className="my-5">
                    <label className="text-black">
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
                    <label className="text-black">Years of Experience</label>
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
                    onClick={() => setOpenDialog(false)}
                  >
                    Cancel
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
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewInterview;
