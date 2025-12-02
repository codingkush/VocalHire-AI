"use client";
import React, { useEffect, useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { eq, desc } from "drizzle-orm";
import AddNewInterview from "./_components/AddNewInterview";
import InterviewList from "./_components/InterviewList";

const Dashboard = () => {
  const { user } = useUser();
  const [interviews, setInterviews] = useState([]);

  const refreshInterviews = async () => {
    if (!user) return;
    try {
      const result = await db
        .select()
        .from(MockInterview)
        .where(eq(MockInterview.createdBy, user?.primaryEmailAddress?.emailAddress))
        .orderBy(desc(MockInterview.id));

      setInterviews(result);
    } catch (err) {
      console.error("Error fetching interviews:", err);
    }
  };

  useEffect(() => {
    refreshInterviews();
  }, [user]);

  return (
    <div className="p-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-bold text-2xl">Dashboard</h2>
          <h2 className="text-gray-500">Create and start your AI Mock Interview</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 my-5">
        <AddNewInterview />
      </div>

      {/* ✅ Pass both interviews & refreshInterviews */}
      <InterviewList
        interviews={interviews}
        refreshInterviews={refreshInterviews}
      />
    </div>
  );
};

export default Dashboard;



// import { UserButton } from "@clerk/nextjs";
// import React from "react";
// import AddNewInterview from "./_components/AddNewInterview";
// import InterviewList from "./_components/InterviewList";

// const Dashboard = () => {
//   return (
//     <div className="p-10" >
//       <h2 className="font-bold text-2xl" >Dashboard</h2>
//       <h2 className="text-gray-500" >Create and start your AI Mockup Interview</h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 my-5" >
//         <AddNewInterview/>
//       </div>

//       <InterviewList/>
//     </div>
//   );
// };

// export default Dashboard;
