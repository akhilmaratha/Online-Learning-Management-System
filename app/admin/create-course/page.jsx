"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { FormInput, FormTextarea, FormButton } from "@/components/FormComponents";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function CreateCoursePage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to create course.");
      } else {
        setMessage("✅ Course created successfully!");
        setTitle("");
        setDescription("");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={{ name: "Admin" }} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <motion.div
              variants={staggerContainerVariants}
              initial="initial"
              animate="animate"
              className="max-w-2xl"
            >
              {/* Header */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="mb-8"
              >
                <motion.h1
                  whileHover={{ x: 4 }}
                  className="text-3xl font-bold text-slate-900 sm:text-4xl"
                >
                  Create New Course
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Add a new course to your LMS with title and description
                </motion.p>
              </motion.div>

              {/* Form Container */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                  >
                    <FormInput
                      label="Course Title"
                      name="title"
                      type="text"
                      placeholder="e.g., Introduction to Web Development"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      error={error && !title ? "Course title is required" : null}
                    />
                  </motion.div>

                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                  >
                    <FormTextarea
                      label="Course Description"
                      name="description"
                      placeholder="Describe what students will learn in this course..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                      rows={5}
                      error={error && !description ? "Course description is required" : null}
                    />
                  </motion.div>

                  {/* Success Message */}
                  {message && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg bg-emerald-50 px-4 py-3 border border-emerald-200"
                    >
                      <p className="text-sm font-medium text-emerald-800">{message}</p>
                    </motion.div>
                  )}

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg bg-rose-50 px-4 py-3 border border-rose-200"
                    >
                      <p className="text-sm font-medium text-rose-800">{error}</p>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.div
                    variants={staggerItemVariants}
                    transition={staggerItemTransition}
                  >
                    <FormButton isLoading={submitting} disabled={submitting || !title || !description}>
                      {submitting ? "Creating course..." : "Create Course"}
                    </FormButton>
                  </motion.div>
                </form>
              </motion.div>

              {/* Info Box */}
              <motion.div
                variants={staggerItemVariants}
                transition={{ ...staggerItemTransition, delay: 0.2 }}
                className="mt-6 rounded-lg bg-blue-50 border border-blue-200 p-4"
              >
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">💡 Tip:</span> After creating a course, you can add videos to it
                  using the "Upload Video" tool in the admin panel.
                </p>
              </motion.div>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
