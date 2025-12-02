"use client";
import React from "react";
import InterviewItemCard from "./InterviewItemCard";
import { Skeleton } from "@/components/ui/skeleton";

const InterviewList = ({ interviews = [], refreshInterviews }) => {
  return (
    <div>
      <h2 className="font-extrabold text-2xl text-slate-900 dark:text-white mb-4">Previous Mock Interviews</h2>

      {interviews.length === 0 ? (
        <div className="my-6">
          <Skeleton className="w-[120px] h-[24px] rounded-full" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-3">
          {interviews.map((interview, index) => (
            <InterviewItemCard
              key={index}
              interview={interview}
              refreshInterviews={refreshInterviews}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewList;



// "use client";
// import { useUser } from "@clerk/nextjs";
// import React, { useEffect, useState } from "react";
// import { db } from "@/utils/db";
// import { MockInterview } from "@/utils/schema";
// import { desc, eq } from "drizzle-orm";
// import InterviewItemCard from "./InterviewItemCard";
// import { Skeleton } from "@/components/ui/skeleton"


// const InterviewList = ({refreshInterviews}) => {
//   const { user } = useUser();
//   const [interviewList, setInterviewList] = useState([]);

//   useEffect(() => {
//     user && GetInterviewList();
//   }, [user]);

//   const GetInterviewList = async () => {
//     const result = await db
//       .select()
//       .from(MockInterview)
//       .where(
//         eq(MockInterview.createdBy, user?.primaryEmailAddress?.emailAddress)
//       )
//       .orderBy(desc(MockInterview.id));

//     console.log(result);
//     setInterviewList(result);
//   };
//   return (
//     <div>
//       <h2 className="font-medium text-xl">Previous Mock Interview</h2>
  
//       {interviewList ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
//           {interviewList.map((interview, index) => (
//             <InterviewItemCard 
//             key={index} 
//             interview={interview} 
//             //kushg
//             refreshInterviews={refreshInterviews} // your function that refetches list
//             />
//           ))}
//         </div>
//       ) : (
//         <Skeleton className="w-[100px] h-[20px] rounded-full" />
//       )}
//     </div>
//   );
// };

// export default InterviewList;
