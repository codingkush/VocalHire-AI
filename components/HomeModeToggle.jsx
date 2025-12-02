"use client";

import React from "react";
import { useUser } from "@clerk/nextjs";
import { ModeToggle } from "./ModeToggle";

export default function HomeModeToggle() {
  const { isSignedIn } = useUser();

  // Only show the mode toggle after the user is signed in
  if (!isSignedIn) return null;

  return <ModeToggle />;
}
