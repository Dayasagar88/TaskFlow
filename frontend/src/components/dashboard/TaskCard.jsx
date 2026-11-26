
import { Calendar, Circle, Clock } from "lucide-react";

const priorityStyles = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-red-50 text-red-700",
};

const statusStyles = {
  todo: "text-slate-500",
  in_progress: "text-blue-600",
  done: "text-teal-700",
};

function TaskCard({ task }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:shadow-sm sm:flex-row sm:items-center sm:justify-between">

      <div className="flex items-start gap-3">
        <Circle
          size={19}
          className={`mt-1 shrink-0 ${statusStyles[task.status] || "text-slate-400"}`}
        />

        <div>
          <h3 className="font-medium text-slate-900">
            {task.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {task.projectName}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pl-8 sm:pl-0">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            priorityStyles[task.priority] || priorityStyles.medium
          }`}
        >
          {task.priority}
        </span>

        <span className="flex items-center gap-1 text-xs text-slate-500">
          <Clock size={14} />
          {task.status.replace("_", " ")}
        </span>

        {task.dueDate && (
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Calendar size={14} />
            {task.dueDate}
          </span>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
