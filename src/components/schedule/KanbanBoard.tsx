"use client";

import { FarmTask, TaskStatus, STATUS_META } from "@/src/types/schedule";
import TaskCard from "./TaskCard";

interface KanbanBoardProps {
  tasks: FarmTask[];
  onSelect: (t: FarmTask) => void;
  onStatusToggle: (id: number) => void;
  selectedId?: number;
}

const COLUMNS: { status: TaskStatus; label: string; accent: string; headerBg: string }[] = [
  { status: "Pending",     label: "To Do",      accent: "border-t-gray-400",   headerBg: "bg-gray-50" },
  { status: "In Progress", label: "In Progress", accent: "border-t-blue-400",   headerBg: "bg-blue-50" },
  { status: "Overdue",     label: "Overdue",     accent: "border-t-red-400",    headerBg: "bg-red-50" },
  { status: "Done",        label: "Completed",   accent: "border-t-green-400",  headerBg: "bg-green-50" },
];

export default function KanbanBoard({ tasks, onSelect, onStatusToggle, selectedId }: KanbanBoardProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 h-full">
      {COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.status);
        const meta     = STATUS_META[col.status];
        return (
          <div key={col.status}
            className={`flex flex-col rounded-2xl border-t-4 ${col.accent} bg-white border border-gray-100 shadow-sm
              min-h-[400px] overflow-hidden`}>

            {/* Column header */}
            <div className={`${col.headerBg} px-4 py-3 border-b border-gray-100`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${meta.color}`}>{col.label}</span>
                </div>
                <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${meta.bg} ${meta.color}`}>
                  {colTasks.length}
                </span>
              </div>
            </div>

            {/* Task cards */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
              {colTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="text-3xl mb-2 opacity-30">{col.status === "Done" ? "✅" : "📋"}</div>
                  <p className="text-xs text-gray-400">No tasks here</p>
                </div>
              ) : (
                colTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onSelect={onSelect}
                    onStatusToggle={onStatusToggle}
                    selected={selectedId === task.id}
                    compact
                  />
                ))
              )}
            </div>

            {/* Column footer total */}
            {col.status === "Done" && colTasks.length > 0 && (
              <div className="px-4 py-2 border-t border-gray-100 bg-green-50">
                <p className="text-[10px] text-green-600 font-semibold text-center">
                  🎉 {colTasks.length} task{colTasks.length > 1 ? "s" : ""} completed
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
