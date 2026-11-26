import { useEffect, useState } from "react";
import { FolderKanban, Plus, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

import organizationService from "../../services/organizationService";
import projectService from "../../services/projectService";
import CreateProjectModal from "../../components/projects/CreateProjectModal";
import { Link } from "react-router-dom";

function Projects() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [organization, setOrganization] = useState(null);
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);

      // Fetch user's organizations
      const organizationResponse = await organizationService.getOrganizations();

      const organizations = organizationResponse.data.organizations;

      if (!organizations || organizations.length === 0) {
        setOrganization(null);
        setProjects([]);
        return;
      }

      // Select the first organization
      const selectedOrganization = organizations[0];
      setOrganization(selectedOrganization);

      // Fetch projects for selected organization
      const projectResponse = await projectService.getProjects(
        selectedOrganization.id,
      );

      setProjects(projectResponse.data.projects || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load projects");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateProject = async (projectData) => {
    try {
      setIsCreating(true);

      await projectService.createProject(organization.id, projectData);

      toast.success("Project created successfully!");

      // Refresh projects from backend
      const response = await projectService.getProjects(organization.id);

      setProjects(response.data.projects || []);

      setIsModalOpen(false);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create project");

      return false;
    } finally {
      setIsCreating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-teal-700" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Workspace / Projects
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-900">Projects</h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and track all your workspace projects.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          <Plus size={18} />
          New Project
        </button>
      </div>

      {/* Organization */}
      {organization && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Current Workspace
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            {organization.name}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your role: {organization.role}
          </p>
        </div>
      )}

      {/* Projects */}
      {!organization ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <FolderKanban className="mx-auto text-slate-400" size={40} />
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No workspace found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Create a workspace to start managing projects.
          </p>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <FolderKanban className="mx-auto text-slate-400" size={40} />
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No projects yet
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Create your first project to get started.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link
  to={`/projects/${project.id}`}
  key={project.id}
  className="block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-sm"
>
              <div className="flex items-start justify-between">
                <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
                  <FolderKanban size={22} />
                </div>

                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium capitalize text-teal-700">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {project.name}
              </h3>

              <p className="mt-2 min-h-10 text-sm text-slate-500">
                {project.description || "No description added."}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
                <span>{project.member_count} Members</span>
                <span>{project.total_tasks} Tasks</span>
              </div>
            </Link>
          ))}
        </div>
      )}
      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProject}
        isCreating={isCreating}
      />
    </div>
  );
}

export default Projects;
