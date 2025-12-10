import { Task } from "@/shared/types";
import { Check, Trash2, Calendar, Flag } from "lucide-react";
import { format } from "date-fns";

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: number, currentStatus: boolean) => void;
  onDelete: (id: number) => void;
}

const priorityColors = {
  low: "text-blue-500 bg-blue-50",
  medium: "text-amber-500 bg-amber-50",
  high: "text-red-500 bg-red-50",
};

export default function TaskItem({
  task,
  onToggleComplete,
  onDelete,
}: TaskItemProps) {
  const isCompleted = task.is_completed === 1;

  return (
    <div
      className={`group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 ${
        isCompleted ? "opacity-60" : ""
      }`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <button
            onClick={() => onToggleComplete(task.id, isCompleted)}
            className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 transition-all duration-200 flex items-center justify-center mt-0.5 ${
              isCompleted
                ? "bg-gradient-to-br from-emerald-500 to-teal-500 border-emerald-500"
                : "border-gray-300 hover:border-emerald-400 hover:bg-emerald-50"
            }`}
          >
            {isCompleted && <Check className="w-4 h-4 text-white" />}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`font-semibold text-gray-900 text-lg mb-1 ${
                isCompleted ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </h3>

            {task.description && (
              <p
                className={`text-gray-600 text-sm mb-3 ${
                  isCompleted ? "line-through text-gray-400" : ""
                }`}
              >
                {task.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 items-center">
              {task.priority && (
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                    priorityColors[task.priority as keyof typeof priorityColors]
                  }`}
                >
                  <Flag className="w-3 h-3" />
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
              )}

              {task.due_date && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-600 bg-gray-50">
                  <Calendar className="w-3 h-3" />
                  {format(new Date(task.due_date), "MMM d, yyyy")}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => onDelete(task.id)}
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
