import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  FolderKanban,
  Users,
  ListTodo,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import organizationService from "../../services/organizationService";
import projectService from "../../services/projectService";
import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";
import EditProjectModal from "./EditProjectModal";
import { Trash2 } from "lucide-react";
import DeleteProjectModal from "../../components/projects/DeleteProjectModal";

function ProjectDetails() {
  const { projectId } = useParams();

  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [organizationId, setOrganizationId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchProjectDetails();
  }, [projectId]);

  const fetchProjectDetails = async () => {
    try {
      setIsLoading(true);

      // Get user's organizations
      const organizationResponse = await organizationService.getOrganizations();

      const organizations = organizationResponse.data.organizations;

      if (!organizations || organizations.length === 0) {
        toast.error("No workspace found");
        return;
      }

      // Select first organization
      const organization = organizations[0];
      setOrganizationId(organization.id);

      // Get project details
      const response = await projectService.getProjectById(
        organization.id,
        projectId,
      );

      setProject(response.data.project);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load project details",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProject = async (projectData) => {
    try {
      setIsUpdating(true);

      await projectService.updateProject(
        organizationId,
        projectId,
        projectData,
      );

      toast.success("Project updated successfully!");

      setIsEditModalOpen(false);

      await fetchProjectDetails();

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update project");

      return false;
    } finally {
      setIsUpdating(false);
    }
  };
  const handleDeleteProject = async () => {
    try {
      setIsDeleting(true);

      await projectService.deleteProject(organizationId, projectId);

      toast.success("Project deleted successfully!");

      navigate("/projects");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete project");
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-teal-700" size={32} />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold text-slate-900">
          Project not found
        </h2>
        <Link
          to="/projects"
          className="mt-4 inline-block text-sm font-medium text-teal-700 hover:underline"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  const stats = [
    {
      label: "Members",
      value: project.member_count ?? 0,
      icon: Users,
    },
    {
      label: "Total Tasks",
      value: project.total_tasks ?? 0,
      icon: ListTodo,
    },
    {
      label: "Completed Tasks",
      value: project.completed_tasks ?? 0,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Back Navigation */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
      >
        <ArrowLeft size={17} />
        Back to Projects
      </Link>

      {/* Project Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <FolderKanban size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {project.name}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                {project.description || "No description added."}
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold capitalize text-teal-700">
            {project.status}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={16} />
              Delete Project
            </button>
            <button
              type="button"
              onClick={() => setIsEditModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
            >
              <Pencil size={16} />
              Edit Project
            </button>

            <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold capitalize text-teal-700">
              {project.status}
            </span>
          </div>
        </div>
      </div>

      {/* Project Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <div className="rounded-lg bg-teal-50 p-2.5 text-teal-700">
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Project Overview */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Project Overview
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          Project details and task management will be available here.
        </p>
      </div>

      <EditProjectModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdateProject}
        project={project}
        isUpdating={isUpdating}
      />
      <DeleteProjectModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteProject}
        projectName={project.name}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default ProjectDetails;
