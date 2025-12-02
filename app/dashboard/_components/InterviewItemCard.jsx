import React from 'react'
import { Button } from "@/components/ui/button";
import { FancyCard } from "@/components/ui/card";
import { useRouter } from 'next/navigation';
import { MockInterview } from '@/utils/schema';
import { eq } from 'drizzle-orm';
import { toast } from 'sonner';
import { db } from '@/utils/db';

const InterviewItemCard = ({ interview , refreshInterviews }) => {

    const router = useRouter()
    const onStart = () => {
        router.push("/dashboard/interview/" + interview?.mockId)
    }
    const onFeedback = () => {
        router.push("/dashboard/interview/" + interview?.mockId + "/feedback")
    }

    //Kushg

  const onDelete = async () => {
    if (!confirm("Are you sure you want to delete this interview?")) return;

    try {
      await db.delete(MockInterview).where(eq(MockInterview.mockId, interview.mockId));
      toast.success("Interview deleted successfully!");
      refreshInterviews(); // 👈 refresh dashboard list after delete
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete interview");
    }
  };


    return (
  <FancyCard className="relative overflow-hidden p-6 rounded-2xl transition-all duration-300 bg-white/90 border border-[#f1e0ff]/60 shadow-[0_8px_24px_rgba(255,182,193,0.15)] hover:shadow-[0_8px_32px_rgba(255,118,87,0.25)] hover:scale-[1.02] dark:bg-gradient-to-br dark:from-[#241b35] dark:via-[#2d1e43] dark:to-[#3b224f] dark:border-[#a855f744] dark:shadow-[0_0_25px_#a855f733] hover:dark:shadow-[0_0_35px_#d946ef55] dark:backdrop-blur-2xl">
    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#ff5e62] via-[#a855f7] to-[#ff9966]" />
  <h2 className='font-bold text-slate-900 dark:text-white text-lg'>{interview?.jobPosition}</h2>
  <h2 className='text-sm text-gray-600 dark:text-gray-300'>{interview?.jobExperience} Years of experience</h2>
  <h2 className="text-xs text-gray-500 dark:text-gray-300 mt-1">Created At: {interview.createdAt}</h2>

      <div className='flex justify-between mt-4 gap-3 ' >
      <Button onClick={onFeedback} size="sm" className="w-full bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff9966] text-white shadow-md hover:brightness-105 hover:scale-[1.02] transition-all duration-300">Feedback</Button>
      <Button onClick={onStart} size="sm" className="w-full bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff9966] text-white shadow-md hover:brightness-105 hover:scale-[1.02] transition-all duration-300">Start</Button>
        </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-gray-500 dark:text-gray-400">Want to delete?</span>
        <Button
          variant="destructive"
          size="sm"
          onClick={onDelete}
          className="px-3"
        >
          Delete
        </Button>
      </div>

    </FancyCard>
    )
}

export default InterviewItemCard