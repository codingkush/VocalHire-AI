"use server";

import { questionFeedbackHistory, parseInterviewQuestions } from "@/utils/interviewQuestions.mjs";
import { revalidatePath } from "next/cache";
import { currentUser } from "@clerk/nextjs/server";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/utils/db";
import { MockInterview, Question, UserAnswer } from "@/utils/schema";

async function accountEmail() {
  const email = (await currentUser())?.primaryEmailAddress?.emailAddress;
  if (!email) throw new Error("Sign in to continue.");
  return email;
}

async function owned(table, id) {
  return and(eq(table.mockId, id), eq(table.createdBy, await accountEmail()));
}

export async function listInterviews() {
  return db.select({
    mockId: MockInterview.mockId,
    jobPosition: MockInterview.jobPosition,
    jobExperience: MockInterview.jobExperience,
    createdAt: MockInterview.createdAt,
  }).from(MockInterview).where(eq(MockInterview.createdBy, await accountEmail())).orderBy(desc(MockInterview.id));
}

export async function listQuestions() {
  return db.select({
    mockId: Question.mockId,
    jobPosition: Question.jobPosition,
    jobExperience: Question.jobExperience,
    company: Question.company,
    typeQuestion: Question.typeQuestion,
    createdAt: Question.createdAt,
  }).from(Question).where(eq(Question.createdBy, await accountEmail())).orderBy(desc(Question.id));
}

export async function getInterview(id) {
  return db.select().from(MockInterview).where(await owned(MockInterview, id));
}

export async function getQuestion(id) {
  return db.select().from(Question).where(await owned(Question, id));
}

export async function deleteInterview(id) {
  await db.delete(MockInterview).where(await owned(MockInterview, id));
  revalidatePath("/dashboard");
}

export async function deleteQuestion(id) {
  await db.delete(Question).where(await owned(Question, id));
  revalidatePath("/dashboard/question");
}

export async function createInterview({ mockId, jsonMockResp, jobPosition, jobDesc, jobExperience, createdAt }) {
  const rows = await db.insert(MockInterview).values({ mockId, jsonMockResp, jobPosition, jobDesc, jobExperience, createdAt, createdBy: await accountEmail() }).returning({ mockId: MockInterview.mockId });
  revalidatePath("/dashboard");
  return rows;
}

export async function createQuestion({ mockId, MockQuestionJsonResp, jobPosition, jobDesc, jobExperience, typeQuestion, company, createdAt }) {
  const rows = await db.insert(Question).values({ mockId, MockQuestionJsonResp, jobPosition, jobDesc, jobExperience, typeQuestion, company, createdAt, createdBy: await accountEmail() }).returning({ mockId: Question.mockId });
  revalidatePath("/dashboard/question");
  return rows;
}

export async function getFeedback(id) {
  const [interview] = await getInterview(id);
  if (!interview) return [];
  const attempts = await db.select().from(UserAnswer).where(eq(UserAnswer.mockIdRef, id)).orderBy(UserAnswer.id);
  return questionFeedbackHistory(attempts, parseInterviewQuestions(interview.jsonMockResp));
}

export async function saveAnswer({ mockIdRef, question, correctAns, userAns, feedback, rating, createdAt }) {
  const [interview] = await getInterview(mockIdRef);
  if (!interview) throw new Error("Interview unavailable.");
  await db.insert(UserAnswer).values({ mockIdRef, question, correctAns, userAns, feedback, rating: String(rating), createdAt, userEmail: await accountEmail() });
  revalidatePath("/dashboard/interview/" + mockIdRef + "/feedback");
  return true;
}
