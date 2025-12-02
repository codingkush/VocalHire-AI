import React from "react";
import { Button } from "@/components/ui/button";
import { FancyCard } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { db } from "@/utils/db";
import { toast } from "sonner";
import { eq } from "drizzle-orm";
import { Question } from "@/utils/schema";



const QuestionItemCard = ({ question  , refreshQuestions}) => {
  const router = useRouter();
  const onStart = () => {
    router.push("/dashboard/pyq/" + question?.mockId);
  };

  //kushg
  
   // 🗑️ Delete question handler
  const onDelete = async () => {
    if (!confirm("Are you sure you want to delete this question set?")) return;

    try {
      await db.delete(Question).where(eq(Question.mockId, question.mockId));
      toast.success("Question deleted successfully!");
      refreshQuestions(); //  Refresh list after delete
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete question");
    }
  };

  return (
    <div className="premium-question-card">
      <div className="card-inner">
        <div className="relative">
          <h2 className="premium-question-title text-lg mb-1">{question?.jobPosition}</h2>
          <h3 className="text-sm text-gray-600 dark:text-gray-300">{question?.jobExperience} Years of experience</h3>
          <p className="text-xs text-gray-500 dark:text-gray-300 mt-2">Created At: {question.createdAt}</p>

          <div className="flex justify-between mt-4 gap-5">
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
        </div>
      </div>
    </div>
  );
};

export default QuestionItemCard;
