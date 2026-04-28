"use client";

import { useEffect, useState } from "react";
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

export default function LandingNavbar({ user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(user);
  const [toastMessage, setToastMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  useEffect(() => {
    if (!toastMessage) return;
    const timeout = setTimeout(() => setToastMessage(""), 2500);
    return () => clearTimeout(timeout);
  }, [toastMessage]);

  const showToast = (message) => {
    setToastMessage(message);
  };

  const handleLogout = async () => {
    const response = await fetch("/api/auth/logout", { method: "POST" });

    if (!response.ok) {
      showToast("Logout failed. Please try again.");
      return;
    }

    setCurrentUser(null);
    showToast("Logout successful.");

    onLogout?.();

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("auth-changed"));
    }

    router.refresh();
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
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/" className="text-2xl font-bold text-slate-900 transition hover:text-blue-700">
            College LMS
          </Link>
        </motion.div>

        <div className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              variants={linkVariants}
              className="font-medium text-slate-600 transition-colors duration-200 hover:text-blue-700"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          {currentUser ? (
            <>
              <div className="hidden text-right lg:block">
                <p className="text-sm font-semibold text-slate-900">{currentUser.name}</p>
                <p className="text-xs text-slate-500">{currentUser.isAdmin ? "Admin" : "Student"}</p>
              </div>
              <Link
                href="/dashboard"
                className="rounded-lg border border-slate-300 px-5 py-2 font-semibold text-slate-700 transition-all hover:border-blue-500 hover:text-blue-700"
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
                className="rounded-lg border border-slate-300 px-6 py-2 font-semibold text-slate-700 transition-all hover:border-blue-500 hover:text-blue-700"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-slate-900 sm:hidden"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </nav>

      <motion.div
        initial={false}
        animate={mobileOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: "auto" },
          closed: { opacity: 0, height: 0 },
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden border-t border-slate-200 bg-white sm:hidden"
      >
        <div className="space-y-2 px-4 py-4">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-4 py-2 font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
            >
              {link.label}
            </motion.a>
          ))}
          <div className="my-4 space-y-2 border-t border-slate-200 pt-4">
            {currentUser ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg border border-slate-300 px-4 py-2 text-center font-semibold text-slate-700 transition-all hover:border-blue-500 hover:text-blue-700"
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
                  className="block rounded-lg border border-slate-300 px-4 py-2 text-center font-semibold text-slate-700 transition-all hover:border-blue-500 hover:text-blue-700"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="block rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          className="fixed right-4 top-4 z-60 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 shadow-lg"
        >
          {toastMessage}
        </motion.div>
      )}
    </motion.header>
  );
}
