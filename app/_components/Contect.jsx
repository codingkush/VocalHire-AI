"use client";
import { db } from "@/utils/db";
import { Newsletter } from "@/utils/schema";
import { LoaderCircle } from "lucide-react";
import moment from "moment";
import React, { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FancyCard } from "@/components/ui/card";

const Contect = () => {
  const handleInputChange = (setState) => (e) => {
    setState(e.target.value);
  };
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (name && email && message) {
      setLoading(true);
      try {
        const resp = await db.insert(Newsletter).values({
          newName: name,
          newEmail: email,
          newMessage: message,
          createdAt: moment().format("YYYY-MM-DD"),
        });

        if (resp) {
          toast("User Response recorded successfully");
          setName("");
          setEmail("");
          setMessage("");
        } else {
          toast("Error recording response");
        }
      } catch (error) {
        console.error(error);
        toast("Error recording response");
      } finally {
        setLoading(false);
      }
    } else {
      toast("No data entered");
    }
  };

  return (
    <div className="container mx-auto text-center">
  <h2 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500">Get In Touch</h2>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
        Have any questions? Reach out to us and we'll get back to you as soon as
        possible.
      </p>
        <div className="mt-8">
  <div className="max-w-xl mx-auto rounded-2xl p-[2px] bg-gradient-to-r from-[#ff6a00] to-[#ff0066] overflow-hidden shadow-[0_8px_30px_rgba(255,106,0,0.06)] dark:shadow-[0_8px_30px_rgba(255,106,106,0.06)] transform transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_18px_60px_rgba(255,106,106,0.28)] hover:ring-4 hover:ring-orange-100/30 hover:z-20">
  <FancyCard className="p-6 rounded-2xl bg-white shadow-lg shadow-orange-100/40 dark:shadow-[0_8px_30px_rgba(255,106,106,0.06)] dark:hover:shadow-[0_18px_60px_rgba(255,106,106,0.28)] border border-transparent">
          <form onSubmit={onSubmit}>

            {/* Name Field */}
            <div className="mb-4 rounded-xl p-[2px] transition-all duration-300 ease-in-out bg-transparent hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 hover:shadow-[0_0_12px_rgba(255,107,107,0.4)] focus-within:bg-gradient-to-r focus-within:from-purple-500 focus-within:to-purple-500 focus-within:shadow-[0_0_14px_rgba(168,85,247,0.5)] dark:hover:shadow-[0_0_18px_rgba(255,106,106,0.36)] dark:focus-within:shadow-[0_0_22px_rgba(168,85,247,0.52)]">
              <Input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={handleInputChange(setName)}
                className="w-full rounded-xl bg-white px-4 py-3 text-gray-800 placeholder-gray-400 transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500 dark:bg-slate-800 dark:text-white dark:placeholder-gray-400 dark:focus-visible:ring-purple-400"
              />
            </div>

            {/* Email Field */}
            <div className="mb-4 rounded-xl p-[2px] transition-all duration-300 ease-in-out bg-transparent hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 hover:shadow-[0_0_12px_rgba(255,107,107,0.4)] focus-within:bg-gradient-to-r focus-within:from-purple-500 focus-within:to-purple-500 focus-within:shadow-[0_0_14px_rgba(168,85,247,0.5)] dark:hover:shadow-[0_0_18px_rgba(255,106,106,0.36)] dark:focus-within:shadow-[0_0_22px_rgba(168,85,247,0.52)]">
              <Input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={handleInputChange(setEmail)}
                className="w-full rounded-xl bg-white px-4 py-3 text-gray-800 placeholder-gray-400 transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500 dark:bg-slate-800 dark:text-white dark:placeholder-gray-400 dark:focus-visible:ring-purple-400"
              />
            </div>

            {/* Message Field */}
            <div className="mb-4 rounded-xl p-[2px] transition-all duration-300 ease-in-out bg-transparent hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 hover:shadow-[0_0_12px_rgba(255,107,107,0.4)] focus-within:bg-gradient-to-r focus-within:from-purple-500 focus-within:to-purple-500 focus-within:shadow-[0_0_14px_rgba(168,85,247,0.5)] dark:hover:shadow-[0_0_18px_rgba(255,106,106,0.36)] dark:focus-within:shadow-[0_0_22px_rgba(168,85,247,0.52)]">
              <textarea
                placeholder="Your Message"
                value={message}
                onChange={handleInputChange(setMessage)}
                className="w-full rounded-xl bg-white px-4 py-3 text-gray-800 placeholder-gray-400 border border-gray-200 shadow-sm transition-all duration-300 ease-in-out focus:outline-none resize-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500 dark:bg-slate-800 dark:text-white dark:placeholder-gray-400 dark:focus-visible:ring-purple-400"
                rows="5"
              />
            </div>

            <div className="text-right">
              <Button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-[0_10px_30px_rgba(249,115,22,0.16)] hover:shadow-[0_12px_40px_rgba(249,115,22,0.22)] transform hover:scale-105 transition-all duration-300"
              >
                {loading ? <LoaderCircle className="animate-spin" /> : "Send Message"}
              </Button>
            </div>
          </form>
        </FancyCard>
        </div>
      </div>
    </div>
  );
};

export default Contect;
