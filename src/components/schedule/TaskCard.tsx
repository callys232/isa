"use client";

import { FarmTask, CATEGORY_META, PRIORITY_META, STATUS_META } from "@/src/types/schedule";

interface TaskCardProps {
  task: FarmTask;
  onSelect: (t: FarmTask) => void;
  onStatusToggle: (id: number) => void;
  selected?: boolean;
  compact?: boolean;
}

export default function TaskCard({ task, onSelect, onStatusToggle, selected, compact }: TaskCardProps) {
  const cat  = CATEGORY_META[task.category];
  const pri  = PRIORITY_META[task.priority];
  const stat = STATUS_META[task.status];
  const isDone      = task.status === "Done";
  const isOverdue   = task.status === "Overdue";
  const isCritical  = task.priority === "Critical" && !isDone;
  const doneSubtasks = task.subtasks.filter(s => s.done).length;

  return (
    <div
      onClick={() => onSelect(task)}
      className={`group relative bg-white rounded-2xl border-2 shadow-sm cursor-pointer
        transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5
        ${selected   ? "border-green-400 shadow-green-100 ring-2 ring-green-100" : "border-gray-100 hover:border-green-200"}
        ${isDone     ? "opacity-60" : ""}
        ${isOverdue  ? "border-red-200 bg-red-50/30" : ""}
        ${compact    ? "p-3" : "p-4"}`}
    >
      {/* Priority stripe */}
      <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full ${pri.dot}`} />

      <div className={compact ? "pl-3" : "pl-4"}>
        {/* Top row */}
        <div className="flex items-start gap-2 mb-2">
          {/* Complete toggle */}
          <button
            onClick={e => { e.stopPropagation(); onStatusToggle(task.id); }}
            className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center
              transition-all duration-200 hover:scale-110 mt-0.5
              ${isDone
                ? "bg-green-500 border-green-500 text-white"
                : "border-gray-300 hover:border-green-400"}`}
          >
            {isDone && <span className="text-[10px] font-bold">✓</span>}
          </button>

          <div className="flex-1 min-w-0">
            <p className={`font-semibold text-sm leading-tight line-clamp-2
              ${isDone ? "line-through text-gray-400" : "text-gray-800 group-hover:text-green-700"}
              transition-colors`}>
              {isCritical && <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-1.5 animate-pulse" />}
              {task.title}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${cat.bg} ${cat.color}`}>
                {cat.emoji} {task.category}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${pri.bg} ${pri.color} ${pri.border}`}>
                {task.priority}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${stat.bg} ${stat.color}`}>
                {stat.icon} {task.status}
              </span>
              {task.time && (
                <span className="text-[10px] text-gray-400 font-medium">⏰ {task.time}</span>
              )}
              {task.recurring !== "none" && (
                <span className="text-[10px] text-indigo-600 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full">
                  🔄 {task.recurring}
                </span>
              )}
            </div>
          </div>
        </div>

        {!compact && (
          <>
            {task.description && (
              <p className="text-xs text-gray-500 line-clamp-2 mb-2 pl-7">{task.description}</p>
            )}

            {task.progress > 0 && task.progress < 100 && (
              <div className="pl-7 mb-2">
                <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                  <span>Progress</span><span className="font-bold text-green-600">{task.progress}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-700"
                    style={{ width: `${task.progress}%` }} />
                </div>
              </div>
            )}

            {task.subtasks.length > 0 && (
              <div className="pl-7 mb-2 flex items-center gap-2">
                <div className="h-1.5 bg-gray-100 rounded-full flex-1 overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full transition-all duration-500"
                    style={{ width: `${(doneSubtasks / task.subtasks.length) * 100}%` }} />
                </div>
                <span className="text-[10px] text-gray-400 shrink-0">{doneSubtasks}/{task.subtasks.length}</span>
              </div>
            )}

            <div className="flex items-center justify-between pl-7">
              <div className="flex items-center gap-2 text-[10px] text-gray-400">
                {task.farm && <span>📍 {task.farm}</span>}
                {task.assignee && <span>👤 {task.assignee.split(" ")[0]}</span>}
                {task.estimatedHours && <span>⏱ {task.estimatedHours}h</span>}
              </div>
              {task.tags && task.tags.length > 0 && (
                <div className="flex gap-1">
                  {task.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[9px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
