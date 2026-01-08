import { createFileRoute } from "@tanstack/react-router";
import { ScrollExperience } from "@/routes/(main)/-component/ScrollExperience";

export const Route = createFileRoute("/(main)/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="w-full bg-[#0a0a0a]">
      <ScrollExperience />
    </main>
  );
}
