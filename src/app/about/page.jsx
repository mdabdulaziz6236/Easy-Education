"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Hero Section */}
        <section className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            About Easy Education
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl">
            Empowering students with affordable and accessible online learning resources.
          </p>
        </section>

        {/* Mission Section */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Mission</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg">
              At Easy Education, our mission is to make high-quality education accessible to everyone, everywhere. 
              We aim to bridge the gap between students and knowledge using technology and innovation.
            </p>
          </div>
          <div className="relative w-full h-64 md:h-80">
            <Image
              src="https://i.ibb.co/MCwKqkJ/course-sample.jpg"
              alt="Mission Image"
              fill
              className="object-cover rounded-xl shadow-lg"
            />
          </div>
        </section>

        {/* Features Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">Affordable Courses</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Learn without breaking your budget. Our courses are priced to ensure accessibility for all students.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">Expert Instructors</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Learn from experienced educators who are passionate about sharing knowledge and helping you grow.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">Flexible Learning</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Access your courses anytime, anywhere, and learn at your own pace with our online platform.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <Image
                src="https://i.ibb.co/3pFzQhG/avatar1.jpg"
                alt="Team Member"
                width={120}
                height={120}
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">John Doe</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">Founder & CEO</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <Image
                src="https://i.ibb.co/3pFzQhG/avatar2.jpg"
                alt="Team Member"
                width={120}
                height={120}
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Jane Smith</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">Lead Instructor</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <Image
                src="https://i.ibb.co/3pFzQhG/avatar3.jpg"
                alt="Team Member"
                width={120}
                height={120}
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Ali Khan</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">Product Manager</p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-cyan-500 dark:to-indigo-500 p-12 rounded-2xl text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Easy Education Today</h2>
          <p className="mb-6">Start learning from our wide range of courses and expert instructors.</p>
          <a
            href="/register"
            className="bg-white dark:bg-gray-900 text-indigo-600 dark:text-cyan-400 font-bold px-6 py-3 rounded-lg hover:shadow-xl transition"
          >
            Get Started
          </a>
        </section>
      </div>
    </div>
  );
}
