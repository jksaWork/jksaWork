import { redirect } from "next/navigation";

// The old testimonials page held placeholder text. Old links now go to the experience timeline.
export default function Testimonials() {
  redirect("/experience");
}
