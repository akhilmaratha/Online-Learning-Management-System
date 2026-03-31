"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";
import PageTransition from "@/components/PageTransition";
import { LoadingPage, StatsCardSkeleton, CardSkeleton } from "@/components/LoadingStates";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userRes, courseRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch("/api/courses"),
        ]);

        const userData = await userRes.json();
        const courseData = await courseRes.json();

        if (userRes.ok) setUser(userData.user);
        if (courseRes.ok) setCourses(courseData.courses || []);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading your dashboard..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  const totalVideos = courses.reduce((sum, course) => sum + (course.videos?.length || 0), 0);
  const statCards = [
    { label: "Total Courses", value: courses.length, icon: "📚" },
    { label: "Videos Available", value: totalVideos, icon: "🎬" },
    { label: "Your Role", value: user?.isAdmin ? "Admin" : "Student", icon: user?.isAdmin ? "⚙️" : "👤" },
  ];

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
              {/* Welcome Section */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="mb-8"
              >
                <motion.h1
                  whileHover={{ x: 4 }}
                  className="text-3xl font-bold text-slate-900 sm:text-4xl"
                >
                  Welcome, {user?.name || "Student"}! 👋
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Track your progress and continue learning
                </motion.p>
              </motion.div>

              {/* Stats Cards */}
              <motion.section
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
                className="mb-8 grid gap-4 sm:grid-cols-3"
              >
                {statCards.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    variants={staggerItemVariants}
                    transition={{ ...staggerItemTransition, delay: idx * 0.05 }}
                    whileHover={{ y: -2 }}
                    className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {stat.label}
                        </p>
                        <motion.p
                          whileHover={{ scale: 1.05 }}
                          className="mt-2 text-3xl font-bold text-slate-900"
                        >
                          {stat.value}
                        </motion.p>
                      </div>
                      <div className="text-3xl opacity-30 group-hover:opacity-50 transition-opacity">{stat.icon}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.section>

              {/* Continue Learning Section */}
              <motion.section
                variants={staggerItemVariants}
                transition={staggerItemTransition}
              >
                <div className="mb-6 flex items-center justify-between">
                  <motion.h2
                    whileHover={{ x: 4 }}
                    className="text-xl font-bold text-slate-900 sm:text-2xl"
                  >
                    Continue Learning
                  </motion.h2>
                  {courses.length > 6 && (
                    <motion.a
                      whileHover={{ x: 4 }}
                      href="/courses"
                      className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition"
                    >
                      View All →
                    </motion.a>
                  )}
                </div>

                {courses.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
                  >
                    <div className="text-4xl mb-3">📚</div>
                    <p className="text-slate-600 font-medium">No courses available yet</p>
                    <p className="text-sm text-slate-500 mt-1">Check back soon for new content</p>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                    className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                  >
                    {courses.slice(0, 6).map((course) => (
                      <CourseCard key={course._id} course={course} />
                    ))}
                  </motion.div>
                )}
              </motion.section>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
