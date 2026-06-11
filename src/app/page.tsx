import React from "react";
import DashboardShell from "@/components/DashboardShell";
import { fetchCourses } from "@/lib/supabase";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NextGen Learn - Student Dashboard",
  description:
    "Student learning dashboard featuring progress trackers, active courses, and analytics.",
};

// Force dynamic rendering to ensure DB calls fetch fresh content
export const revalidate = 0;

export default async function Home() {
  // Fetch courses using Server Component capabilities securely
  const { courses, isDemoMode, error } = await fetchCourses();

  return (
    <DashboardShell
      courses={courses}
      isDemoMode={isDemoMode}
      dbError={error}
    />
  );
}
