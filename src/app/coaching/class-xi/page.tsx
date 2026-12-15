import CoachingClassPage from "../CoachingClassPage";
import { CLASS_XI } from "../coachingData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Class XI Coaching: NEET, IIT JEE, IAT, NEST & CBSE",
  description:
    "Coaching for Class XI covering NEET, IIT JEE, IAT, NEST and CBSE Board Exams. Only 20 students per batch. Classes start 1 April 2027.",
  path: "/coaching/class-xi",
});

export default function ClassXIPage() {
  return <CoachingClassPage data={CLASS_XI} />;
}