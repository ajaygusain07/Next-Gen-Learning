import { createClient } from "@supabase/supabase-js";

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export const MOCK_COURSES: Course[] = [
  {
    id: "mock-1",
    title: "Advanced React Patterns",
    progress: 78,
    icon_name: "Atom",
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-2",
    title: "Framer Motion Masterclass",
    progress: 45,
    icon_name: "Sparkles",
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-3",
    title: "Next.js Server Components",
    progress: 90,
    icon_name: "Cpu",
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-4",
    title: "TypeScript Deep Dive",
    progress: 60,
    icon_name: "Code2",
    created_at: new Date().toISOString(),
  },
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// check if env keys are set
const isConfigured =
  !!supabaseUrl &&
  !!supabaseAnonKey &&
  supabaseUrl !== "https://your-supabase-project.supabase.co" &&
  supabaseAnonKey !== "your-supabase-anon-key";

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface FetchCoursesResult {
  courses: Course[];
  isDemoMode: boolean;
  error: string | null;
}

export async function fetchCourses(): Promise<FetchCoursesResult> {
  if (!supabase) {
    return {
      courses: MOCK_COURSES,
      isDemoMode: true,
      error: "Supabase keys are missing. Using mock data.",
    };
  }

  try {
    // artificial delay for loading states
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Supabase error:", error.message);
      return {
        courses: MOCK_COURSES,
        isDemoMode: true,
        error: `Database error: ${error.message}. Using mock data.`,
      };
    }

    if (!data || data.length === 0) {
      return {
        courses: MOCK_COURSES,
        isDemoMode: true,
        error: "Supabase courses table is empty. Using mock data.",
      };
    }

    return {
      courses: data as Course[],
      isDemoMode: false,
      error: null,
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("Connection error:", errorMessage);
    return {
      courses: MOCK_COURSES,
      isDemoMode: true,
      error: `Connection error: ${errorMessage}. Using mock data.`,
    };
  }
}
