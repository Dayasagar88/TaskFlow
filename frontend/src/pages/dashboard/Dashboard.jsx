import { useSelector } from "react-redux";
import { FolderKanban, ListTodo, CheckCircle2, Clock } from "lucide-react";
import ProjectCard from "../../components/dashboard/ProjectCard";
import TaskCard from "../../components/dashboard/TaskCard";
import RecentActivity from "../../components/dashboard/RecentActivity";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  const recentProjects = [
    {
      id: 1,
      name: "Website Development",
      description: "Building a modern and responsive business website.",
      status: "active",
      totalTasks: 20,
      completedTasks: 12,
      memberCount: 4,
    },
    {
      id: 2,
      name: "Mobile Application",
      description: "Developing a cross-platform mobile application.",
      status: "active",
      totalTasks: 15,
      completedTasks: 5,
      memberCount: 3,
    },
    {
      id: 3,
      name: "Admin Dashboard",
      description: "Creating an analytics and management dashboard.",
      status: "completed",
      totalTasks: 10,
      completedTasks: 10,
      memberCount: 2,
    },
  ];

  const myTasks = [
    {
      id: 1,
      title: "Create Login Page",
      projectName: "Website Development",
      priority: "high",
      status: "in_progress",
      dueDate: "20 Nov 2026",
    },
    {
      id: 2,
      title: "Design Homepage",
      projectName: "Website Development",
      priority: "urgent",
      status: "todo",
      dueDate: "18 Nov 2026",
    },
    {
      id: 3,
      title: "Setup Database",
      projectName: "Mobile Application",
      priority: "medium",
      status: "done",
      dueDate: "15 Nov 2026",
    },
  ];

  const activities = [
    {
      id: 1,
      type: "project",
      user: "Rahul",
      action: "created a new project Website Development",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "completed",
      user: "Amit",
      action: "completed Create Login Page",
      time: "4 hours ago",
    },
    {
      id: 3,
      type: "member",
      user: "Rahul",
      action: "added a new team member",
      time: "Yesterday",
    },
    {
      id: 4,
      type: "task",
      user: "Amit",
      action: "created a new task Design Homepage",
      time: "Yesterday",
    },
  ];

  const stats = [
    {
      title: "Total Projects",
      value: "0",
      description: "Projects in your workspace",
      icon: FolderKanban,
    },
    {
      title: "Active Tasks",
      value: "0",
      description: "Tasks currently in progress",
      icon: ListTodo,
    },
    {
      title: "Completed Tasks",
      value: "0",
      description: "Tasks successfully completed",
      icon: CheckCircle2,
    },
    {
      title: "Overdue Tasks",
      value: "0",
      description: "Tasks past their due date",
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.name || "User"}!
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Here's what's happening with your workspace today.
        </p>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="rounded-lg bg-teal-50 p-3 text-teal-800">
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs text-slate-500">{stat.description}</p>
            </div>
          );
        })}
      </section>

      {/* Recent Projects */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Projects
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of your latest projects.
            </p>
          </div>

          <button
            type="button"
            className="text-sm font-medium text-teal-800 hover:text-teal-600"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* My Tasks */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">My Tasks</h2>
            <p className="mt-1 text-sm text-slate-500">
              Tasks assigned to you.
            </p>
          </div>

          <button
            type="button"
            className="text-sm font-medium text-teal-800 hover:text-teal-600"
          >
            View all
          </button>
        </div>

        <div className="space-y-3">
          {myTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RecentActivity activities={activities} />

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Workspace Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Keep your projects organized and on track.
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-lg bg-teal-50 p-4">
              <p className="text-sm font-medium text-teal-900">
                Stay organized
              </p>
              <p className="mt-1 text-xs text-teal-700">
                Manage all your projects and tasks from one workspace.
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-800">
                Track your progress
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Monitor task completion and project progress.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
