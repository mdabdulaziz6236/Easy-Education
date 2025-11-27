"use client";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";

import { useTheme } from "next-themes";
import { HiSun, HiMoon } from "react-icons/hi";

import { usePathname } from "next/navigation";
import toast from "react-hot-toast";

export default function Navbar() {
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  // --- Functions ---
  const handleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleSignOut = () => {
    signOut()
      .then(() => {
        toast.success("Logged out successfully!");
      })
      .catch(() => {
        toast.error("Logout failed!");
      });
  };

  // --- Navigation Links ---
  const navLinks = (
    <>
      <li className="text-[18px] font-medium">
        <Link
          href="/"
          className={
            pathname === "/"
              ? "text-pink-500 dark:text-cyan-400"
              : "text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-cyan-400"
          }
        >
          Home
        </Link>
      </li>
      <li className="text-[18px] font-medium">
        <Link
          href="/courses"
          className={
            pathname === "/courses"
              ? "text-pink-500 dark:text-cyan-400"
              : "text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-cyan-400"
          }
        >
          Courses
        </Link>
      </li>
      <li className="text-[18px] font-medium">
        <Link
          href="/about"
          className={
            pathname === "/about"
              ? "text-pink-500 dark:text-cyan-400"
              : "text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-cyan-400"
          }
        >
          About
        </Link>
      </li>
      <li className="text-[18px] font-medium">
        <Link
          href="/contact"
          className={
            pathname === "/contact"
              ? "text-pink-500 dark:text-cyan-400"
              : "text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-cyan-400"
          }
        >
          Contact
        </Link>
      </li>
    </>
  );

  return (
    <nav
      className="drop-shadow-lg  sticky top-0 z-50
                 bg-white text-gray-900 shadow-md
                 dark:bg-gray-900 dark:text-white dark:shadow-xl dark:shadow-gray-800/50"
    >
      <div className="navbar max-w-7xl mx-auto">
        <div className="navbar-start">
          {/* Mobile Dropdown Menu (Hamburger Icon) */}
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden text-gray-700 dark:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content
                         bg-gray-100 dark:bg-gray-700
                         rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              {navLinks}
            </ul>
          </div>

          {/* Brand Logo and Name */}
          <div className="flex justify-center items-center space-x-3">
            {/* You can add an image here like the first component if needed */}
            <Link
              href="/"
              className="hover:underline
                         text-pink-500 dark:text-cyan-400
                         font-bold text-2xl lg:text-3xl"
            >
              Easy Education
            </Link>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">{navLinks}</ul>
        </div>

        {/* Navbar End: Theme Toggle & Auth Buttons/Avatar */}
        <div className="navbar-end gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={handleTheme}
            className="p-2 rounded-full border-2 dark:border-none border-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {theme === "dark" ? (
              <HiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <HiMoon className="w-5 h-5 text-gray-700" />
            )}
          </button>

          {!session ? (
            // Login/Register Buttons (Not logged in)
            <>
              <Link
                href="/login"
                className="btn rounded
                         bg-pink-500 hover:bg-pink-600 border-none
                         dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white"
              >
                Login
              </Link>
            </>
          ) : (
            <div className={`dropdown dropdown-end z-50 `}>
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-9 border-2 border-gray-300 dark:border-cyan-400 bg-base-100 rounded-full">
                  <Image
                    src={session.user.image || "/placeholder.png"}
                    alt="avatar"
                    width={36}
                    height={36}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content
                           bg-gray-100 dark:bg-gray-700
                           rounded-box z-50 mt-3 w-52 p-2 shadow
                           text-gray-700 dark:text-white"
              >
                <div className="  border-b border-b-gray-300 dark:border-b-gray-600">
                  <li className="text-sm font-bold dark:text-cyan-400">
                    {session.user.name}
                  </li>
                  <li className="text-xs">{session.user.email}</li>
                </div>

                <li className="my-1">
                  <Link href="/add-course">Add Course</Link>
                </li>
                <li className="mb-3">
                  <Link href="/manage-courses">Manage Courses</Link>
                </li>

                <li>
                  <button
                    onClick={handleSignOut}
                    className="text-center btn btn-sm
                               bg-pink-500 hover:bg-pink-600 border-none
                               dark:bg-cyan-500  text-white"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
