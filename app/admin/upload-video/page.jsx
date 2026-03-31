"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { FormInput, FormSelect, FormButton } from "@/components/FormComponents";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function UploadVideoPage() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ title: "", url: "", courseId: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("/api/courses");
        const data = await response.json();
        if (response.ok) {
          setCourses(data.courses || []);
        }
      } finally {
        setLoadingCourses(false);
      }
    };

    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Failed to upload video.");
      } else {
        setMessage("✅ Video added to course successfully!");
        setFormData({ title: "", url: "", courseId: "" });
        setTimeout(() => setMessage(""), 3000);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const courseOptions = courses.map((course) => ({
    value: course._id,
    label: course.title,
  }));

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
                  Upload Video
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Add video links to your courses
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
                      label="Video Title"
                      name="title"
                      type="text"
                      placeholder="e.g., Lecture 1: Introduction"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      error={error && !formData.title ? "Video title is required" : null}
                    />
                  </motion.div>

                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                  >
                    <FormInput
                      label="Video URL"
                      name="url"
                      type="url"
                      placeholder="https://example.com/video.mp4"
                      value={formData.url}
                      onChange={handleChange}
                      required
                      error={error && !formData.url ? "Video URL is required" : null}
                    />
                  </motion.div>

                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                  >
                    <FormSelect
                      label="Select Course"
                      name="courseId"
                      value={formData.courseId}
                      onChange={handleChange}
                      options={courseOptions}
                      required
                      placeholder={loadingCourses ? "Loading courses..." : "Choose a course"}
                      error={error && !formData.courseId ? "Please select a course" : null}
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
                    <FormButton
                      isLoading={submitting}
                      disabled={submitting || !formData.title || !formData.url || !formData.courseId || loadingCourses}
                    >
                      {submitting ? "Adding video..." : "Add Video"}
                    </FormButton>
                  </motion.div>
                </form>
              </motion.div>

              {/* Info Box */}
              <motion.div
                variants={staggerItemVariants}
                transition={{ ...staggerItemTransition, delay: 0.2 }}
                className="mt-6 rounded-lg bg-purple-50 border border-purple-200 p-4"
              >
                <p className="text-sm text-purple-800">
                  <span className="font-semibold">📝 Note:</span> Make sure you have created courses first. Provide
                  direct video URLs that work in HTML5 video players.
                </p>
              </motion.div>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
