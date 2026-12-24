import { PageShell } from "@/components";
import ExperienceComponent from "./ExperienceComponent";

export const metadata = {
  title: "Experience | Mohammed Altigani",
};

const Experience = () => {
  return (
    <PageShell pageKey="experience-page">
      <ExperienceComponent />
    </PageShell>
  );
};

export default Experience;
