import { CheckCircle2, Circle, Flag, Calendar } from "lucide-react";

interface TaskFiltersProps {
  filter: "all" | "active" | "completed";
  priorityFilter: "all" | "low" | "medium" | "high";
  dateFilter: "all" | "today-tomorrow";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
  onPriorityFilterChange: (filter: "all" | "low" | "medium" | "high") => void;
  onDateFilterChange: (filter: "all" | "today-tomorrow") => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export default function TaskFilters({
  filter,
  priorityFilter,
  dateFilter,
  onFilterChange,
  onPriorityFilterChange,
  onDateFilterChange,
  counts,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="flex gap-2 bg-white rounded-xl shadow-sm p-1.5 border border-gray-100">
        <button
          onClick={() => onFilterChange("all")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            filter === "all"
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Circle className="w-4 h-4" />
          All
          <span className={`text-xs px-1.5 py-0.5 rounded ${
            filter === "all" ? "bg-white/20" : "bg-gray-100"
          }`}>
            {counts.all}
          </span>
        </button>
        <button
          onClick={() => onFilterChange("active")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            filter === "active"
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Circle className="w-4 h-4" />
          Active
          <span className={`text-xs px-1.5 py-0.5 rounded ${
            filter === "active" ? "bg-white/20" : "bg-gray-100"
          }`}>
            {counts.active}
          </span>
        </button>
        <button
          onClick={() => onFilterChange("completed")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            filter === "completed"
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          Done
          <span className={`text-xs px-1.5 py-0.5 rounded ${
            filter === "completed" ? "bg-white/20" : "bg-gray-100"
          }`}>
            {counts.completed}
          </span>
        </button>
      </div>

      <div className="flex gap-2 bg-white rounded-xl shadow-sm p-1.5 border border-gray-100">
        <button
          onClick={() => onPriorityFilterChange("all")}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            priorityFilter === "all"
              ? "bg-gray-100 text-gray-900"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          All Priorities
        </button>
        <button
          onClick={() => onPriorityFilterChange("high")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            priorityFilter === "high"
              ? "bg-red-50 text-red-600"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Flag className="w-3.5 h-3.5" />
          High
        </button>
        <button
          onClick={() => onPriorityFilterChange("medium")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            priorityFilter === "medium"
              ? "bg-amber-50 text-amber-600"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Flag className="w-3.5 h-3.5" />
          Medium
        </button>
        <button
          onClick={() => onPriorityFilterChange("low")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            priorityFilter === "low"
              ? "bg-blue-50 text-blue-600"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Flag className="w-3.5 h-3.5" />
          Low
        </button>
      </div>

      <div className="flex gap-2 bg-white rounded-xl shadow-sm p-1.5 border border-gray-100">
        <button
          onClick={() => onDateFilterChange("all")}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            dateFilter === "all"
              ? "bg-gray-100 text-gray-900"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          All Dates
        </button>
        <button
          onClick={() => onDateFilterChange("today-tomorrow")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            dateFilter === "today-tomorrow"
              ? "bg-purple-50 text-purple-600"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          Due Soon
        </button>
      </div>
    </div>
  );
}
