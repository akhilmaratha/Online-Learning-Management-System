"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerItemVariants, staggerItemTransition, cardHoverVariants } from "@/lib/animations";

export default function CourseCard({ course }) {
  const videoCount = course.videos?.length || 0;

  return (
    <motion.article
      variants={staggerItemVariants}
      transition={staggerItemTransition}
      whileHover="hover"
      whileTap="tap"
      initial="initial"
      animate="animate"
      className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
    >
      {/* Course Header - Placeholder for future image support */}
      <div className="relative h-40 overflow-hidden bg-linear-to-br from-indigo-500/10 to-purple-500/10">
        <motion.div
          className="absolute inset-0 bg-linear-to-br from-indigo-600 to-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-10"
        />
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600/30">{course.title.charAt(0)}</div>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="relative p-5">
        {/* Title */}
        <motion.h3
          whileHover={{ color: "#4f46e5" }}
          className="text-lg font-semibold text-slate-900 transition-colors duration-200"
        >
          {course.title}
        </motion.h3>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
          className="mt-2 line-clamp-3 text-sm text-slate-600 transition-opacity duration-200"
        >
          {course.description}
        </motion.p>

        {/* Metadata */}
        <motion.div
          initial={{ opacity: 0.6 }}
          whileHover={{ opacity: 1 }}
          className="mt-4 flex items-center justify-between transition-opacity duration-200"
        >
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Videos</p>
            <motion.p
              whileHover={{ scale: 1.1 }}
              className="text-lg font-bold text-indigo-600"
            >
              {videoCount}
            </motion.p>
          </div>
        </motion.div>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4"
        >
          <Link href={`/courses/${course._id}`}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:bg-indigo-700 hover:shadow-md"
            >
              Open Course
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}
