"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function CourseCard({ course }) {
  const videoCount = course.videos?.length || 0;
  const courseSlug = course.slug || course._id;
  const coursePrice = typeof course.price === "number" ? course.price : Number(course.price || 0);

  return (
    <motion.article
      variants={staggerItemVariants}
      transition={staggerItemTransition}
      whileHover="hover"
      whileTap="tap"
      initial="initial"
      animate="animate"
      className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative h-40 overflow-hidden bg-slate-100">
        {course.thumbnailUrl ? (
          <Image
            src={course.thumbnailUrl}
            alt={`${course.title} thumbnail`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <>
            <motion.div className="absolute inset-0 bg-linear-to-br from-blue-600/10 to-slate-900/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-slate-400">{course.title.charAt(0)}</div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="relative p-5">
        <motion.h3
          whileHover={{ color: "#2563eb" }}
          className="text-lg font-semibold text-slate-900 transition-colors duration-200"
        >
          {course.title}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
          className="mt-2 line-clamp-3 text-sm text-slate-600 transition-opacity duration-200"
        >
          {course.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0.6 }}
          whileHover={{ opacity: 1 }}
          className="mt-4 flex items-center justify-between transition-opacity duration-200"
        >
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Videos</p>
            <motion.p
              whileHover={{ scale: 1.1 }}
              className="text-lg font-bold text-blue-600"
            >
              {videoCount}
            </motion.p>
          </div>

          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Price</p>
            <p className="text-lg font-bold text-emerald-600">
              {coursePrice > 0 ? `INR ${coursePrice}` : "Free"}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 flex gap-2"
        >
          <Link href={`/courses/${courseSlug}`} className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:bg-blue-700 hover:shadow-md"
            >
              {coursePrice > 0 ? "View Details" : "Open Course"}
            </motion.button>
          </Link>

          {coursePrice > 0 && (
            <Link href={`/courses/${courseSlug}/payment`} className="flex-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                Buy Now
              </motion.button>
            </Link>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
