"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import VideoPlayer from "@/components/VideoPlayer";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function CourseDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [course, setCourse] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const [userRes, coursesRes] = await Promise.all([fetch("/api/auth/me"), fetch("/api/courses")]);
        const userData = await userRes.json();
        const coursesData = await coursesRes.json();

        if (userRes.ok) setUser(userData.user);

        if (coursesRes.ok) {
          const foundCourse = (coursesData.courses || []).find((item) => item._id === id);
          setCourse(foundCourse || null);
          if (foundCourse?.videos?.length) {
            setActiveVideo(foundCourse.videos[0]);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id]);

  const videoList = useMemo(() => course?.videos || [], [course]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading course..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={user} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={Boolean(user?.isAdmin)} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
            >
              <div className="text-4xl mb-3">❌</div>
              <p className="text-slate-600 font-medium">Course not found</p>
              <p className="text-sm text-slate-500 mt-1">The course you're looking for doesn't exist</p>
            </motion.div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={user} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin={Boolean(user?.isAdmin)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <motion.div
              variants={staggerContainerVariants}
              initial="initial"
              animate="animate"
            >
              {/* Course Header */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="mb-8 border-b border-slate-200 pb-6"
              >
                <motion.h1
                  whileHover={{ x: 4 }}
                  className="text-3xl font-bold text-slate-900 sm:text-4xl"
                >
                  {course.title}
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-3 text-slate-600 max-w-2xl leading-relaxed"
                >
                  {course.description}
                </motion.p>
                <motion.div
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.2 }}
                  className="mt-4 flex items-center gap-4"
                >
                  <div className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
                    {videoList.length} video{videoList.length !== 1 ? "s" : ""}
                  </div>
                </motion.div>
              </motion.div>

              {/* Main Content Area */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="grid gap-6 lg:grid-cols-[2fr_1fr]"
              >
                {/* Video Player */}
                <div>
                  <VideoPlayer video={activeVideo} />
                </div>

                {/* Video Playlist */}
                <motion.div
                  variants={staggerItemVariants}
                  transition={staggerItemTransition}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm h-fit sticky top-20 max-h-[calc(100vh-120px)]"
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                    📺 Course Videos
                  </h2>

                  {videoList.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8"
                    >
                      <p className="text-sm text-slate-500">No videos added yet</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      variants={staggerContainerVariants}
                      initial="initial"
                      animate="animate"
                      className="space-y-2 overflow-y-auto max-h-[calc(100vh-220px)]"
                    >
                      {videoList.map((video, idx) => (
                        <motion.button
                          key={video._id}
                          variants={staggerItemVariants}
                          transition={staggerItemTransition}
                          onClick={() => setActiveVideo(video)}
                          whileHover={{ x: 4 }}
                          className={`w-full rounded-lg border-2 px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                            activeVideo?._id === video._id
                              ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 font-semibold text-xs text-slate-400">{idx + 1}</span>
                            <div className="flex-1 min-w-0">
                              <p className="truncate">{video.title}</p>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
