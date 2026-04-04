"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navbarVariants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const linkVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  hover: { scale: 1.05, color: "#4f46e5" },
};

export default function LandingNavbar({ user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    router.push("/");
  };

  const navLinks = [
    { label: "Courses", href: "#courses" },
    { label: "Features", href: "#features" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      variants={navbarVariants}
      initial="initial"
      animate="animate"
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/" className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition">
            College LMS
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              variants={linkVariants}
              initial="initial"
              whileHover="hover"
              className="text-slate-600 font-medium transition-colors duration-200"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden items-center gap-3 sm:flex">
          {user ? (
            <>
              <div className="hidden text-right lg:block">
                <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500">{user.isAdmin ? "Admin" : "Student"}</p>
              </div>
              <Link
                href="/dashboard"
                className="rounded-lg border-2 border-slate-300 px-5 py-2 font-semibold text-slate-700 transition-all hover:border-indigo-600 hover:text-indigo-600"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white transition-all hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg border-2 border-slate-300 px-6 py-2 font-semibold text-slate-700 transition-all hover:border-indigo-600 hover:text-indigo-600"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-2 font-semibold text-white shadow-lg transition-all hover:shadow-xl"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="sm:hidden text-slate-900"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={mobileOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: "auto" },
          closed: { opacity: 0, height: 0 },
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden sm:hidden border-t border-slate-200 bg-white"
      >
        <div className="space-y-2 px-4 py-4">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-4 py-2 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition"
            >
              {link.label}
            </motion.a>
          ))}
          <div className="border-t border-slate-200 my-4 pt-4 space-y-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg border-2 border-slate-300 px-4 py-2 text-center font-semibold text-slate-700 transition-all hover:border-indigo-600 hover:text-indigo-600"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block w-full rounded-lg bg-slate-900 px-4 py-2 text-center font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block rounded-lg border-2 border-slate-300 px-4 py-2 text-center font-semibold text-slate-700 transition-all hover:border-indigo-600 hover:text-indigo-600"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="block rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-4 py-2 text-center font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
