
import { FolderKanban, Users, ArrowUpRight } from "lucide-react";

function ProjectCard({ project }) {
  const progress = project.totalTasks
    ? Math.round((project.completedTasks / project.totalTasks) * 100)
    : 0;

  const statusStyles = {
    active: "bg-teal-50 text-teal-700",
    completed: "bg-green-50 text-green-700",
    archived: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="rounded-lg bg-teal-50 p-3 text-teal-800">
          <FolderKanban size={21} />
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            statusStyles[project.status] || statusStyles.active
          }`}
        >
          {project.status}
        </span>
      </div>

      <h3 className="mt-5 font-semibold text-slate-900">
        {project.name}
      </h3>

      <p className="mt-2 min-h-10 text-sm text-slate-500">
        {project.description || "No description available."}
      </p>

      <div className="mt-5">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-slate-500">Task progress</span>
          <span className="font-medium text-slate-700">
            {progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-teal-700 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Users size={15} />
          {project.memberCount || 0} members
        </div>

        <button
          type="button"
          className="flex items-center gap-1 text-sm font-medium text-teal-800 hover:text-teal-600"
        >
          View project
          <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
