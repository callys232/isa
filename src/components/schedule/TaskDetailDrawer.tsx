"use client";

import { useState, useEffect } from "react";
import { FarmTask, CATEGORY_META, PRIORITY_META, STATUS_META, TaskStatus } from "@/src/types/schedule";

interface TaskDetailDrawerProps {
  task: FarmTask | null;
  onClose: () => void;
  onMarkDone: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdateProgress: (id: number, progress: number) => void;
  onToggleSubtask: (taskId: number, subtaskId: number) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
}

const STATUS_OPTIONS: TaskStatus[] = ["Pending", "In Progress", "Done", "Overdue", "Cancelled"];

export default function TaskDetailDrawer({
  task, onClose, onMarkDone, onDelete, onUpdateProgress, onToggleSubtask, onStatusChange,
}: TaskDetailDrawerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (task) { setTimeout(() => setVisible(true), 10); }
    else { setVisible(false); }
  }, [task]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  if (!task && !visible) return null;
  if (!task) return null;

  const cat  = CATEGORY_META[task.category];
  const pri  = PRIORITY_META[task.priority];
  const stat = STATUS_META[task.status];
  const isDone = task.status === "Done";
  const doneSubtasks = task.subtasks.filter(s => s.done).length;
  const completionPct = task.subtasks.length > 0
    ? Math.round((doneSubtasks / task.subtasks.length) * 100)
    : task.progress;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div className={`fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl
        flex flex-col transition-transform duration-300
        ${visible ? "translate-x-0" : "translate-x-full"}`}>

        {/* Header */}
        <div className={`flex items-start justify-between p-5 border-b border-gray-100`}>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${cat.bg}`}>
              {cat.emoji}
            </div>
            <div>
              <span className={`text-[10px] font-bold uppercase tracking-wide ${cat.color}`}>{task.category}</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${pri.bg} ${pri.color} ${pri.border}`}>
                  {task.priority}
                </span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${stat.bg} ${stat.color}`}>
                  {stat.icon} {task.status}
                </span>
              </div>
            </div>
          </div>
          <button onClick={handleClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-all hover:scale-110 active:scale-90">
            ✕
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Title */}
          <h2 className={`text-lg font-extrabold leading-tight ${isDone ? "line-through text-gray-400" : "text-gray-800"}`}>
            {task.title}
          </h2>

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: "Date",      value: task.date,          emoji: "📅" },
              { label: "Time",      value: task.time || "—",   emoji: "⏰" },
              { label: "Farm",      value: task.farm || "—",   emoji: "🌾" },
              { label: "Field",     value: task.field || "—",  emoji: "📍" },
              { label: "Assignee",  value: task.assignee || "Unassigned", emoji: "👤" },
              { label: "Est. Hours",value: task.estimatedHours ? `${task.estimatedHours}h` : "—", emoji: "⏱" },
              { label: "Recurring", value: task.recurring === "none" ? "One-time" : task.recurring, emoji: "🔄" },
              { label: "Created",   value: task.createdAt,     emoji: "🗓️" },
            ].map(({ label, value, emoji }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3 hover:bg-green-50 transition-colors">
                <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-0.5">{emoji} {label}</div>
                <div className="text-sm font-bold text-gray-700">{value}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          {task.description && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <h4 className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-2">📝 Description</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{task.description}</p>
            </div>
          )}

          {/* Progress */}
          {!isDone && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xs font-bold text-gray-600 uppercase tracking-wide">Overall Progress</h4>
                <span className="text-sm font-extrabold text-green-600">{completionPct}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${completionPct}%` }} />
              </div>
              <input type="range" min={0} max={100} value={task.progress}
                onChange={e => onUpdateProgress(task.id, +e.target.value)}
                className="w-full accent-green-500" />
            </div>
          )}

          {/* Subtasks */}
          {task.subtasks.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                  Subtasks ({doneSubtasks}/{task.subtasks.length})
                </h4>
                <div className="h-1.5 w-24 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full transition-all"
                    style={{ width: `${task.subtasks.length > 0 ? (doneSubtasks/task.subtasks.length)*100 : 0}%` }} />
                </div>
              </div>
              <div className="space-y-2">
                {task.subtasks.map(sub => (
                  <div key={sub.id}
                    onClick={() => onToggleSubtask(task.id, sub.id)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl cursor-pointer transition-all
                      ${sub.done ? "bg-green-50 border border-green-200" : "bg-gray-50 border border-gray-100 hover:border-gray-300"}`}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
                      ${sub.done ? "bg-green-500 border-green-500 text-white" : "border-gray-300"}`}>
                      {sub.done && <span className="text-[10px] font-bold">✓</span>}
                    </div>
                    <span className={`text-sm flex-1 ${sub.done ? "line-through text-gray-400" : "text-gray-700"}`}>
                      {sub.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status change */}
          <div>
            <h4 className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Change Status</h4>
            <div className="grid grid-cols-2 gap-2">
              {STATUS_OPTIONS.filter(s => s !== task.status).map(s => {
                const m = STATUS_META[s];
                return (
                  <button key={s} onClick={() => onStatusChange(task.id, s)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all hover:-translate-y-0.5 active:scale-95 ${m.bg} ${m.color}`}>
                    {m.icon} {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          {task.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">💡 Notes</h4>
              <p className="text-sm text-amber-800">{task.notes}</p>
            </div>
          )}

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {task.tags.map(tag => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 flex gap-2">
          {!isDone && (
            <button onClick={() => { onMarkDone(task.id); handleClose(); }}
              className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold text-sm
                         hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5
                         transition-all shadow-md active:scale-95">
              ✓ Mark as Done
            </button>
          )}
          <button onClick={() => { onDelete(task.id); handleClose(); }}
            className="px-5 py-3 bg-red-50 text-red-500 border border-red-200 rounded-xl font-bold text-sm
                       hover:bg-red-500 hover:text-white hover:shadow-md transition-all active:scale-95">
            🗑
          </button>
        </div>
      </div>
    </>
  );
}
