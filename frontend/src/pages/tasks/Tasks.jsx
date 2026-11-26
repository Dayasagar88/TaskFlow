
import { useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <p className="text-sm font-medium text-teal-700">
          Workspace / Tasks
        </p>

        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Tasks
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage, organize and track your team's work.
        </p>
      </div>

      {/* Task Overview */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Tasks", value: tasks.length },
          { label: "To Do", value: 0 },
          { label: "In Progress", value: 0 },
          { label: "Completed", value: 0 },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm font-medium text-slate-500">
              {stat.label}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {stat.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Tasks Placeholder */}
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          No tasks yet
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Your workspace tasks will appear here.
        </p>
      </div>
    </div>
  );
}

export default Tasks;
