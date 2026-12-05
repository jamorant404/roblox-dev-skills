import SkillStudioApp from "@/components/SkillStudioApp";
import { loadPublicSkills } from "@/lib/skills";

export default function HomePage() {
  const skills = loadPublicSkills();
  return <SkillStudioApp skills={skills} />;
}
