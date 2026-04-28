"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import LandingNavbar from "@/components/LandingNavbar";
import ImageCarousel from "@/components/ImageCarousel";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Zap, Users, Award, Smartphone } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const features = [
  {
    icon: Zap,
    title: "Interactive Learning",
    description: "Engage with dynamic courses, quizzes, and interactive content designed for modern learners.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with fellow students and instructors. Ask questions and grow together.",
  },
  {
    icon: Award,
    title: "Recognized Certifications",
    description: "Earn verified certificates upon course completion to boost your career.",
  },
  {
    icon: Smartphone,
    title: "Learn Anywhere",
    description: "Access courses on any device. Learn at your own pace, whenever you want.",
  },
];

const stats = [
  { value: "10K+", label: "Students" },
  { value: "250+", label: "Courses" },
  { value: "98%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
];

export default function Home() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [userRes, coursesRes] = await Promise.all([fetch("/api/auth/me"), fetch("/api/courses")]);
        const userData = await userRes.json();
        const coursesData = await coursesRes.json();

        if (userRes.ok && userData.user) {
          setUser(userData.user);
        }

        if (coursesRes.ok) {
          setCourses(coursesData.courses || []);
        }
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const featuredCourses = courses;

  return (
    <main className="min-h-screen bg-white">
      <LandingNavbar user={user} onLogout={() => setUser(null)} />

      <section className="bg-linear-to-br from-slate-50 via-white to-blue-50 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 space-y-6"
          >
            <div className="space-y-4 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="inline-block"
              >
                <span className="inline-block rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
                  Welcome to College LMS
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                Learn, Grow, and
                <br />
                <span className="bg-linear-to-r from-blue-700 to-slate-900 bg-clip-text text-transparent">
                  Succeed Together
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mx-auto max-w-2xl text-lg text-slate-600 sm:text-xl"
              >
                Access world-class education with interactive courses, expert instructors, and a supportive community.
              </motion.p>

              {user && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700"
                >
                  Signed in as {user.name}
                </motion.div>
              )}

              <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4 shadow-sm backdrop-blur">
                    <div className="text-2xl font-bold text-slate-900 sm:text-3xl">{stat.value}</div>
                    <div className="mt-1 text-sm font-medium text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <ImageCarousel />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg"
              >
                Start Learning Now
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/courses"
                className="rounded-xl border border-slate-300 px-8 py-4 font-bold text-slate-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                Explore Courses
              </Link>
            </motion.div>
            {user?.isAdmin && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/admin/create-course"
                  className="rounded-xl border border-slate-900 px-8 py-4 font-bold text-slate-900 transition-all hover:bg-slate-900 hover:text-white"
                >
                  Create Course
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <section id="courses" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">Popular Courses</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Explore the latest courses created by the admin and continue to course details and payment.
            </p>
          </motion.div>

          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center text-slate-600"
            >
              Loading courses...
            </motion.div>
          ) : featuredCourses.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {featuredCourses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
            >
              <div className="mb-3 text-4xl">📚</div>
              <p className="font-medium text-slate-600">No courses created yet</p>
              <p className="mt-1 text-sm text-slate-500">Admin-created courses will appear here automatically.</p>
            </motion.div>
          )}

          {courses.length > 4 && (
            <div className="mt-6 text-center">
              <Link href="/courses" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                View all {courses.length} courses →
              </Link>
            </div>
          )}
        </div>
      </section>

      <section id="features" className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">Why Choose College LMS?</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Experience the best learning platform with cutting-edge features designed for your success.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="mb-4 inline-block rounded-lg bg-blue-50 p-3"
                  >
                    <IconComponent size={24} className="text-blue-600" />
                  </motion.div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl"
            >
              Ready to Transform Your Learning?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="mx-auto mb-8 max-w-2xl text-lg text-slate-600"
            >
              Join thousands of students already learning on College LMS. Start your journey today!
            </motion.p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/register"
                className="inline-block rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg"
              >
                Get Started Free
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
