"use client";

import { useUser } from "@clerk/nextjs";

export default function PracticeGreeting() {
  const { user } = useUser();
  return <h1 className="vh-title">{user?.firstName ? `Ready to practice, ${user.firstName}?` : "Interview practice"}</h1>;
}
