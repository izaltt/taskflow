import { useState, useMemo } from "react";
import { useTasks } from "@/react-app/hooks/useTasks";
import TaskItem from "@/react-app/components/TaskItem";
import TaskForm from "@/react-app/components/TaskForm";
import TaskFilters from "@/react-app/components/TaskFilters";
import { ListTodo, Loader2 } from "lucide-react";

export default function Home() {
  const { tasks, loading, createTask, deleteTask, toggleComplete } = useTasks();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | "low" | "medium" | "high">("all");
  const [dateFilter, setDateFilter] = useState<"all" | "today-tomorrow">("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const statusMatch =
        filter === "all" ||
        (filter === "active" && task.is_completed === 0) ||
        (filter === "completed" && task.is_completed === 1);

      const priorityMatch =
        priorityFilter === "all" || task.priority === priorityFilter;

      let dateMatch = true;
      if (dateFilter === "today-tomorrow" && task.due_date) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayAfterTomorrow = new Date(tomorrow);
        dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
        
        const dueDate = new Date(task.due_date);
        dueDate.setHours(0, 0, 0, 0);
        
        dateMatch = dueDate >= today && dueDate < dayAfterTomorrow;
      } else if (dateFilter === "today-tomorrow" && !task.due_date) {
        dateMatch = false;
      }

      return statusMatch && priorityMatch && dateMatch;
    });
  }, [tasks, filter, priorityFilter, dateFilter]);

  const counts = useMemo(() => {
    return {
      all: tasks.length,
      active: tasks.filter((t) => t.is_completed === 0).length,
      completed: tasks.filter((t) => t.is_completed === 1).length,
    };
  }, [tasks]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/30">
        <div className="animate-spin">
          <Loader2 className="w-10 h-10 text-emerald-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/30">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl shadow-lg">
              <ListTodo className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              TaskFlow
            </h1>
          </div>
          <p className="text-gray-600 text-lg ml-14">
            Organize your life, one task at a time
          </p>
        </div>

        <div className="mb-6">
          <TaskForm onSubmit={createTask} />
        </div>

        <TaskFilters
          filter={filter}
          priorityFilter={priorityFilter}
          dateFilter={dateFilter}
          onFilterChange={setFilter}
          onPriorityFilterChange={setPriorityFilter}
          onDateFilterChange={setDateFilter}
          counts={counts}
        />

        {filteredTasks.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="inline-flex p-4 bg-gray-50 rounded-full mb-4">
              <ListTodo className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              No tasks found
            </h3>
            <p className="text-gray-500">
              {filter === "completed"
                ? "You haven't completed any tasks yet"
                : filter === "active"
                ? "All caught up! No active tasks"
                : "Create your first task to get started"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={toggleComplete}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
