export type TaskCategory =
  | "Planting" | "Harvesting" | "Irrigation" | "Fertilizing"
  | "Pest Control" | "Soil Prep" | "Equipment" | "Marketing" | "General";

export type TaskPriority  = "Critical" | "High" | "Medium" | "Low";
export type TaskStatus    = "Pending" | "In Progress" | "Done" | "Overdue" | "Cancelled";
export type RecurringFreq = "none" | "daily" | "weekly" | "fortnightly" | "monthly";
export type ScheduleView  = "today" | "week" | "board" | "list";

export interface Subtask {
  id: number;
  title: string;
  done: boolean;
}

export interface FarmTask {
  id: number;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  date: string;           // YYYY-MM-DD
  endDate?: string;
  time?: string;          // HH:MM
  farm?: string;
  field?: string;
  assignee?: string;
  tags?: string[];
  notes?: string;
  recurring: RecurringFreq;
  progress: number;       // 0–100
  subtasks: Subtask[];
  estimatedHours?: number;
  actualHours?: number;
  createdAt: string;
}

export const CATEGORY_META: Record<TaskCategory, { emoji: string; color: string; bg: string }> = {
  "Planting":    { emoji: "🌱", color: "text-green-700",  bg: "bg-green-100"  },
  "Harvesting":  { emoji: "🌾", color: "text-amber-700",  bg: "bg-amber-100"  },
  "Irrigation":  { emoji: "💧", color: "text-blue-700",   bg: "bg-blue-100"   },
  "Fertilizing": { emoji: "🧪", color: "text-teal-700",   bg: "bg-teal-100"   },
  "Pest Control":{ emoji: "🐛", color: "text-red-700",    bg: "bg-red-100"    },
  "Soil Prep":   { emoji: "⛏️", color: "text-stone-700",  bg: "bg-stone-100"  },
  "Equipment":   { emoji: "⚙️", color: "text-slate-700",  bg: "bg-slate-100"  },
  "Marketing":   { emoji: "📢", color: "text-purple-700", bg: "bg-purple-100" },
  "General":     { emoji: "📋", color: "text-gray-700",   bg: "bg-gray-100"   },
};

export const PRIORITY_META: Record<TaskPriority, { color: string; bg: string; border: string; dot: string }> = {
  Critical: { color: "text-red-700",    bg: "bg-red-50",    border: "border-red-300",   dot: "bg-red-500"    },
  High:     { color: "text-orange-700", bg: "bg-orange-50", border: "border-orange-300",dot: "bg-orange-500" },
  Medium:   { color: "text-amber-700",  bg: "bg-amber-50",  border: "border-amber-300", dot: "bg-amber-400"  },
  Low:      { color: "text-green-700",  bg: "bg-green-50",  border: "border-green-300", dot: "bg-green-400"  },
};

export const STATUS_META: Record<TaskStatus, { color: string; bg: string; icon: string }> = {
  "Pending":     { color: "text-gray-600",  bg: "bg-gray-100",  icon: "○" },
  "In Progress": { color: "text-blue-700",  bg: "bg-blue-100",  icon: "◑" },
  "Done":        { color: "text-green-700", bg: "bg-green-100", icon: "✓" },
  "Overdue":     { color: "text-red-700",   bg: "bg-red-100",   icon: "⚠" },
  "Cancelled":   { color: "text-gray-400",  bg: "bg-gray-50",   icon: "✕" },
};
