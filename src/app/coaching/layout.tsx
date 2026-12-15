import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coaching Classes for Class X and XI",
  description:
    "Choose your class: Drill Daily coaching for Class X (Maths & Science) and Class XI (NEET, IIT JEE, IAT, NEST, CBSE).",
  path: "/coaching",
});

export default function CoachingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}