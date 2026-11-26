
import {
  FolderPlus,
  CheckCircle2,
  UserPlus,
  ClipboardList,
} from "lucide-react";

const activityIcons = {
  project: FolderPlus,
  completed: CheckCircle2,
  member: UserPlus,
  task: ClipboardList,
};

const activityColors = {
  project: "bg-blue-50 text-blue-600",
  completed: "bg-teal-50 text-teal-700",
  member: "bg-purple-50 text-purple-600",
  task: "bg-orange-50 text-orange-600",
};

function RecentActivity({ activities = [] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Recent Activity
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Latest updates from your workspace.
      </p>

      <div className="mt-6 space-y-5">
        {activities.length > 0 ? (
          activities.map((activity) => {
            const Icon = activityIcons[activity.type] || ClipboardList;

            return (
              <div key={activity.id} className="flex gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    activityColors[activity.type] || "bg-slate-100 text-slate-600"
                  }`}
                >
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-800">
                    <span className="font-semibold">
                      {activity.user}
                    </span>{" "}
                    {activity.action}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="py-6 text-center text-sm text-slate-500">
            No recent activity.
          </p>
        )}
      </div>
    </div>
  );
}

export default RecentActivity;
