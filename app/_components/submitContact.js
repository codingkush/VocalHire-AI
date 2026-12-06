"use server";

import { db } from "@/utils/db";
import { Newsletter } from "@/utils/schema";
import moment from "moment";
import { z } from "zod";

const contactSchema = z.object({
  newName: z.string().trim().min(1).max(200),
  newEmail: z.string().trim().email().max(254),
  newMessage: z.string().trim().min(1).max(10000),
});

export async function submitContact(name, email, message) {
  const contact = contactSchema.safeParse({
    newName: name,
    newEmail: email,
    newMessage: message,
  });
  if (!contact.success) return false;

  await db.insert(Newsletter).values({
    ...contact.data,
    createdAt: moment().format("YYYY-MM-DD"),
  });
  return true;
}
