


import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* Left Section */}
      <div className="hidden lg:flex flex-col justify-between bg-blue-700 p-12 text-white">

        <div>
          <h1 className="text-3xl font-bold">
            EduManage
          </h1>
          <p className="mt-2 text-blue-100">
            School Management System
          </p>
        </div>

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Empowering Education,
            <br />
            Building Futures.
          </h2>

          <p className="mt-5 max-w-md text-blue-100 leading-relaxed">
            A smarter way to manage students, teachers,
            academic performance and school activities.
          </p>
        </div>

        <p className="text-sm text-blue-200">
          © 2026 EduManage. All rights reserved.
        </p>

      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-gray-50 px-6 py-12">

        <div className="w-full max-w-md">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {title}
            </h2>

            <p className="mt-2 text-gray-500">
              {subtitle}
            </p>
          </div>

          {children}

        </div>

      </div>

    </div>
  );
}
