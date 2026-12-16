import FeaturedProjects from "../components/home/FeaturedProjects";

export default function ProjectsPage() {
  return (
    <main>
      <FeaturedProjects
        showViewAll={false}
        isProjectsPage={true}
      />
    </main>
  );
}