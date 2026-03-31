"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import LandingNavbar from "@/components/LandingNavbar";
import ImageCarousel from "@/components/ImageCarousel";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Zap, Users, Award, Smartphone } from "lucide-react";
import Image from "next/image";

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

const popularCourses = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    instructor: "John Doe",
    rating: 4.8,
    students: 1245,
    price: "$49.99",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
    description: "Learn HTML, CSS, and JavaScript from scratch",
  },
  {
    id: 2,
    title: "Advanced React Patterns",
    instructor: "Jane Smith",
    rating: 4.9,
    students: 892,
    price: "$79.99",
    image: "https://images.unsplash.com/photo-1633356122544-f134ef2e541d?w=400&h=250&fit=crop",
    description: "Master React with advanced patterns and hooks",
  },
  {
    id: 3,
    title: "Data Science with Python",
    instructor: "Dr. Kumar",
    rating: 4.7,
    students: 2103,
    price: "$89.99",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
    description: "Learn data science, ML, and analytics",
  },
  {
    id: 4,
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Johnson",
    rating: 4.6,
    students: 567,
    price: "$59.99",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
    description: "Design beautiful and functional user interfaces",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <LandingNavbar />

      {/* Hero Section with Carousel */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-indigo-50 via-white to-purple-50">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 space-y-6"
          >
            {/* Hero Text */}
            <div className="text-center space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="inline-block"
              >
                <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                  ✨ Welcome to College LMS
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight"
              >
                Learn, Grow, and
                <br />
                <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Succeed Together
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto"
              >
                Access world-class education with interactive courses, expert instructors, and a supportive community.
              </motion.p>
            </div>
          </motion.div>

          {/* Image Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <ImageCarousel />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/register"
                className="rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-8 py-4 font-bold text-white shadow-lg transition-all hover:shadow-xl"
              >
                Start Learning Now
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/courses"
                className="rounded-xl border-2 border-indigo-600 px-8 py-4 font-bold text-indigo-600 transition-all hover:bg-indigo-50"
              >
                Explore Courses
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section id="courses" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Popular Courses
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore our most popular courses and start your learning journey today.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {popularCourses.map((course) => (
              <motion.div
                key={course.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden bg-slate-200">
                    <Image
                    width={100}
                    height={100}
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-semibold text-slate-900 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {course.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>{course.instructor}</span>
                        <span className="flex items-center gap-1">
                          ⭐ {course.rating}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                          {course.students} students
                        </span>
                        <span className="font-bold text-indigo-600">
                          {course.price}
                        </span>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white transition-all hover:bg-indigo-700"
                    >
                      Enroll Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Why Choose College LMS?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Experience the best learning platform with cutting-edge features designed for your success.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="mb-4 inline-block rounded-lg bg-indigo-100 p-3"
                  >
                    <IconComponent size={24} className="text-indigo-600" />
                  </motion.div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-2xl"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Ready to Transform Your Learning?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg mb-8 max-w-2xl mx-auto text-indigo-100"
            >
              Join thousands of students already learning on College LMS. Start your journey today!
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/register"
                className="inline-block rounded-xl bg-white px-8 py-4 font-bold text-indigo-600 shadow-lg transition-all hover:shadow-xl"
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
