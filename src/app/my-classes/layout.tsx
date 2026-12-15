import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "My Classes: One-to-One and Group Coaching",
  description:
    "See how Drill Daily classes work: one-to-one classes, group classes of up to 20 students, who can join, and how to get started.",
  path: "/my-classes",
});

export default function MyClassesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}