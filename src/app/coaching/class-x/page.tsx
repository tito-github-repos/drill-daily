import CoachingClassPage from "../CoachingClassPage";
import { CLASS_X } from "../coachingData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Class X Maths & Science Coaching",
  description:
    "Maths and Science coaching for Class X by premier-institution coaches. Only 20 students per batch. Classes start 1 April 2027.",
  path: "/coaching/class-x",
});

export default function ClassXPage() {
  return <CoachingClassPage data={CLASS_X} />;
}