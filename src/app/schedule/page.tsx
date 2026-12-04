"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { FarmTask, ScheduleView, TaskStatus, CATEGORY_META, PRIORITY_META } from "@/src/types/schedule";
import { mockScheduleTasks, AI_TASK_SUGGESTIONS, TEAM_MEMBERS, FARM_NAMES } from "@/src/mocks/mockSchedule";
import { usePlan } from "@/src/context/UserContext";
import GuestGate from "@/src/components/ui/GuestGate";
import TaskCard from "@/src/components/schedule/TaskCard";
import KanbanBoard from "@/src/components/schedule/KanbanBoard";
import WeekView from "@/src/components/schedule/WeekView";
import CreateTaskModal from "@/src/components/schedule/CreateTaskModal";
import TaskDetailDrawer from "@/src/components/schedule/TaskDetailDrawer";

// ── Helpers ────────────────────────────────────────────────────────
function getMonday(d: Date) {
  const dt = new Date(d);
  const day = dt.getDay();
  dt.setDate(dt.getDate() + (day === 0 ? -6 : 1 - day));
  dt.setHours(0, 0, 0, 0);
  return dt;
}

const FREE_LIMIT = 5;

const VIEW_OPTS: { id: ScheduleView; label: string; emoji: string }[] = [
  { id: "today", label: "Today",  emoji: "☀️" },
  { id: "week",  label: "Week",   emoji: "📅" },
  { id: "board", label: "Board",  emoji: "🗂" },
  { id: "list",  label: "List",   emoji: "📋" },
];

// ── Stats strip ────────────────────────────────────────────────────
function StatsStrip({ tasks }: { tasks: FarmTask[] }) {
  const today = new Date().toISOString().split("T")[0];
  const stats = [
    { label:"Total",       value: tasks.length,                                              emoji:"📊", color:"text-gray-700",  bg:"bg-gray-50",    border:"border-gray-200" },
    { label:"Due Today",   value: tasks.filter(t=>t.date===today&&t.status!=="Done").length, emoji:"☀️", color:"text-blue-700",  bg:"bg-blue-50",    border:"border-blue-200" },
    { label:"In Progress", value: tasks.filter(t=>t.status==="In Progress").length,          emoji:"◑",  color:"text-indigo-700",bg:"bg-indigo-50",  border:"border-indigo-200" },
    { label:"Overdue",     value: tasks.filter(t=>t.status==="Overdue").length,              emoji:"⚠️", color:"text-red-700",   bg:"bg-red-50",     border:"border-red-200" },
    { label:"Completed",   value: tasks.filter(t=>t.status==="Done").length,                 emoji:"✅", color:"text-green-700", bg:"bg-green-50",   border:"border-green-200" },
    { label:"Critical",    value: tasks.filter(t=>t.priority==="Critical"&&t.status!=="Done").length, emoji:"🔴", color:"text-orange-700",bg:"bg-orange-50", border:"border-orange-200" },
  ];
  const done = tasks.filter(t=>t.status==="Done").length;
  const pct  = tasks.length > 0 ? Math.round((done/tasks.length)*100) : 0;

  return (
    <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto scrollbar-hide">
        {stats.map(s => (
          <div key={s.label}
            className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border ${s.bg} ${s.border}
              hover:shadow-sm hover:-translate-y-0.5 transition-all cursor-default`}>
            <span className="text-base">{s.emoji}</span>
            <div>
              <div className={`font-extrabold text-sm ${s.color}`}>{s.value}</div>
              <div className="text-[10px] text-gray-400">{s.label}</div>
            </div>
          </div>
        ))}
        {/* Completion ring */}
        <div className="shrink-0 ml-auto flex items-center gap-2 pl-3 border-l border-gray-200">
          <div className="relative w-10 h-10">
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#f3f4f6" strokeWidth="3" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#22c55e" strokeWidth="3"
                strokeDasharray={`${pct * 0.94} 94`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-[9px] font-extrabold text-green-700">{pct}%</div>
          </div>
          <div className="text-xs text-gray-500 leading-tight">
            <div className="font-bold text-gray-700">{pct}% Done</div>
            <div>{done}/{tasks.length} tasks</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── AI Suggestions panel ───────────────────────────────────────────
function AISuggestionsPanel({ onAdd, onClose }: {
  onAdd: (t: Omit<FarmTask,"id"|"createdAt">) => void;
  onClose: () => void;
}) {
  return (
    <div className="bg-gradient-to-br from-indigo-900 to-blue-800 rounded-2xl p-5 text-white mb-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🤖</span>
          <div>
            <h3 className="font-extrabold">AI Task Suggestions</h3>
            <p className="text-blue-300 text-xs">Based on your crops, season & weather</p>
          </div>
        </div>
        <button onClick={onClose} className="text-blue-300 hover:text-white transition-colors text-lg">✕</button>
      </div>
      <div className="space-y-2.5">
        {AI_TASK_SUGGESTIONS.map((s, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/15">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white leading-tight mb-1">{s.title}</p>
                <p className="text-xs text-blue-200 leading-relaxed">{s.reason}</p>
                <div className="flex gap-2 mt-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORY_META[s.category].bg} ${CATEGORY_META[s.category].color}`}>
                    {CATEGORY_META[s.category].emoji} {s.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${PRIORITY_META[s.priority].bg} ${PRIORITY_META[s.priority].color} border ${PRIORITY_META[s.priority].border}`}>
                    {s.priority}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onAdd({
                  title: s.title, category: s.category, priority: s.priority,
                  status: "Pending", date: new Date().toISOString().split("T")[0],
                  recurring: "none", progress: 0, subtasks: [],
                })}
                className="shrink-0 px-3 py-1.5 bg-white text-indigo-700 rounded-lg text-xs font-extrabold
                           hover:bg-indigo-50 hover:shadow-md transition-all active:scale-95">
                + Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── List view ──────────────────────────────────────────────────────
function ListView({ tasks, onSelect, onStatusToggle, selectedId }: {
  tasks: FarmTask[];
  onSelect: (t: FarmTask) => void;
  onStatusToggle: (id: number) => void;
  selectedId?: number;
}) {
  if (tasks.length === 0) return (
    <div className="flex flex-col items-center py-20 text-center">
      <span className="text-5xl mb-3">📋</span>
      <h3 className="font-bold text-gray-600 mb-1">No tasks found</h3>
      <p className="text-gray-400 text-sm">Try adjusting your filters or create a new task.</p>
    </div>
  );
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            {["", "Task", "Category", "Priority", "Status", "Date", "Assignee", "Farm"].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {tasks.map(task => {
            const cat  = CATEGORY_META[task.category];
            const pri  = PRIORITY_META[task.priority];
            const isDone = task.status === "Done";
            return (
              <tr key={task.id}
                onClick={() => onSelect(task)}
                className={`hover:bg-green-50 cursor-pointer transition-colors group
                  ${selectedId === task.id ? "bg-green-50" : ""}
                  ${isDone ? "opacity-50" : ""}`}>
                <td className="px-3 py-3" onClick={e => { e.stopPropagation(); onStatusToggle(task.id); }}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110
                    ${isDone ? "bg-green-500 border-green-500" : "border-gray-300 hover:border-green-400"}`}>
                    {isDone && <span className="text-white text-[10px] font-bold">✓</span>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className={`font-semibold text-gray-800 group-hover:text-green-700 line-clamp-1 transition-colors
                    ${isDone ? "line-through text-gray-400" : ""}`}>
                    {task.priority === "Critical" && !isDone && (
                      <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse" />
                    )}
                    {task.title}
                  </p>
                  {task.subtasks.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className="h-1 w-16 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-400 rounded-full"
                          style={{ width: `${(task.subtasks.filter(s=>s.done).length/task.subtasks.length)*100}%` }} />
                      </div>
                      <span className="text-[10px] text-gray-400">
                        {task.subtasks.filter(s=>s.done).length}/{task.subtasks.length}
                      </span>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${cat.bg} ${cat.color}`}>
                    {cat.emoji} {task.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${pri.bg} ${pri.color} ${pri.border}`}>
                    {task.priority}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] font-semibold px-2 py-1 rounded-full
                    ${task.status==="Done"?"bg-green-100 text-green-700":task.status==="Overdue"?"bg-red-100 text-red-700":task.status==="In Progress"?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-600"}`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                  {task.date}{task.time && ` ${task.time}`}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{task.assignee?.split(" ")[0] || "—"}</td>
                <td className="px-4 py-3 text-xs text-gray-400">{task.farm || "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ── Today view ─────────────────────────────────────────────────────
function TodayView({ tasks, onSelect, onStatusToggle, selectedId, onAdd }: {
  tasks: FarmTask[];
  onSelect: (t: FarmTask) => void;
  onStatusToggle: (id: number) => void;
  selectedId?: number;
  onAdd: () => void;
}) {
  const today    = new Date().toISOString().split("T")[0];
  const todayTasks   = tasks.filter(t => t.date === today && t.status !== "Done" && t.status !== "Cancelled");
  const overdueTasks = tasks.filter(t => t.date < today && t.status !== "Done" && t.status !== "Cancelled");
  const upcomingTasks= tasks.filter(t => t.date > today && t.status !== "Done").slice(0, 3);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center py-4">
        <h2 className="text-2xl font-extrabold text-gray-800">{greeting()} 👋</h2>
        <p className="text-gray-500 text-sm mt-1">
          {todayTasks.length === 0
            ? "You're all caught up for today."
            : `You have ${todayTasks.length} task${todayTasks.length > 1 ? "s" : ""} due today.`}
        </p>
      </div>

      {/* Overdue (urgent) */}
      {overdueTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-red-500 font-bold text-sm">⚠️ Overdue</span>
            <span className="text-xs bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">{overdueTasks.length}</span>
          </div>
          <div className="space-y-2">
            {overdueTasks.map(t => (
              <TaskCard key={t.id} task={t} onSelect={onSelect} onStatusToggle={onStatusToggle} selected={selectedId===t.id} />
            ))}
          </div>
        </div>
      )}

      {/* Today's tasks */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-blue-600 font-bold text-sm">☀️ Today</span>
            <span className="text-xs bg-blue-100 text-blue-600 font-bold px-2 py-0.5 rounded-full">{todayTasks.length}</span>
          </div>
          <span className="text-xs text-gray-400">{new Date().toLocaleDateString("en-NG",{weekday:"long",month:"long",day:"numeric"})}</span>
        </div>
        {todayTasks.length > 0 ? (
          <div className="space-y-2">
            {todayTasks.map(t => (
              <TaskCard key={t.id} task={t} onSelect={onSelect} onStatusToggle={onStatusToggle} selected={selectedId===t.id} />
            ))}
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-2">🌿</div>
            <p className="text-green-700 font-semibold text-sm">Nothing due today</p>
            <button onClick={onAdd}
              className="mt-3 px-4 py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-all">
              + Add a task
            </button>
          </div>
        )}
      </div>

      {/* Upcoming preview */}
      {upcomingTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-500 font-bold text-sm">🗓 Coming up</span>
          </div>
          <div className="space-y-2 opacity-75">
            {upcomingTasks.map(t => (
              <TaskCard key={t.id} task={t} onSelect={onSelect} onStatusToggle={onStatusToggle} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────
export default function SchedulePage() {
  const { isPremium } = usePlan();

  const [tasks, setTasks]         = useState<FarmTask[]>(mockScheduleTasks);
  const [view, setView]           = useState<ScheduleView>("today");
  const [weekStart, setWeekStart] = useState(() => getMonday(new Date()));
  const [search, setSearch]       = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [filterPri, setFilterPri] = useState("all");
  const [filterFarm, setFilterFarm] = useState("all");
  const [filterAssignee, setFilterAssignee] = useState("all");
  const [showDone, setShowDone]   = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected]   = useState<FarmTask | null>(null);
  const [showAI, setShowAI]       = useState(false);
  const [bulkSelected, setBulkSelected] = useState<number[]>([]);
  const [showFilters, setShowFilters]   = useState(false);
  const [quickTask, setQuickTask]       = useState("");

  // Filtered tasks
  const filtered = useMemo(() => {
    return tasks.filter(t => {
      if (!showDone && (t.status === "Done" || t.status === "Cancelled")) return false;
      if (filterCat  !== "all" && t.category !== filterCat)              return false;
      if (filterPri  !== "all" && t.priority !== filterPri)              return false;
      if (filterFarm !== "all" && t.farm !== filterFarm)                 return false;
      if (filterAssignee !== "all" && t.assignee !== filterAssignee)     return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q)
          || t.description?.toLowerCase().includes(q)
          || t.farm?.toLowerCase().includes(q)
          || t.assignee?.toLowerCase().includes(q)
          || t.tags?.some(tag => tag.toLowerCase().includes(q));
      }
      return true;
    });
  }, [tasks, search, filterCat, filterPri, filterFarm, filterAssignee, showDone]);

  // Actions
  const addTask = useCallback((data: Omit<FarmTask, "id" | "createdAt">) => {
    if (!isPremium && tasks.filter(t=>t.status!=="Done").length >= FREE_LIMIT) {
      alert(`Free plan limit: ${FREE_LIMIT} active tasks. Upgrade to Premium for unlimited tasks.`);
      return;
    }
    const newTask: FarmTask = { ...data, id: Date.now(), createdAt: new Date().toISOString().split("T")[0] };
    setTasks(prev => [newTask, ...prev]);
    setShowModal(false);
    setView("today");
  }, [tasks, isPremium]);

  const quickAdd = () => {
    if (!quickTask.trim()) return;
    addTask({
      title: quickTask.trim(), category: "General", priority: "Medium",
      status: "Pending", date: new Date().toISOString().split("T")[0],
      recurring: "none", progress: 0, subtasks: [],
    });
    setQuickTask("");
  };

  const markDone = useCallback((id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: "Done", progress: 100 } : t));
    setSelected(null);
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (selected?.id === id) setSelected(null);
  }, [selected]);

  const toggleStatus = useCallback((id: number) => {
    setTasks(prev => prev.map(t =>
      t.id === id
        ? { ...t, status: t.status === "Done" ? "Pending" : "Done", progress: t.status === "Done" ? 0 : 100 }
        : t
    ));
  }, []);

  const updateProgress = useCallback((id: number, progress: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, progress } : t));
  }, []);

  const toggleSubtask = useCallback((taskId: number, subtaskId: number) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId
        ? { ...t, subtasks: t.subtasks.map(s => s.id === subtaskId ? { ...s, done: !s.done } : s) }
        : t
    ));
  }, []);

  const changeStatus = useCallback((id: number, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status, progress: status==="Done" ? 100 : t.progress } : t));
  }, []);

  const bulkMarkDone = () => {
    setTasks(prev => prev.map(t => bulkSelected.includes(t.id) ? { ...t, status:"Done", progress:100 } : t));
    setBulkSelected([]);
  };

  const bulkDelete = () => {
    setTasks(prev => prev.filter(t => !bulkSelected.includes(t.id)));
    setBulkSelected([]);
  };

  return (
    <GuestGate
      feature="Farm Schedule & Task Manager"
      tagline="Plan every farm activity with precision — planting windows, irrigation cycles, spray schedules, harvest dates, and team assignments."
      emoji="📅"
      benefits={[
        "Calendar view of all upcoming farm tasks and deadlines",
        "Assign tasks to team members with priority levels",
        "Automated reminders based on weather and season",
        "Track completion rates and farm productivity over time",
        "Sync with AI advisor for season-optimised scheduling",
      ]}
    >
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* ── Sticky toolbar ── */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        {/* Free plan banner */}
        {!isPremium && (
          <div className="bg-amber-50 border-b border-amber-100 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <span className="text-xs text-amber-700 font-medium">
              Free plan: {Math.min(tasks.filter(t=>t.status!=="Done").length, FREE_LIMIT)} of {FREE_LIMIT} active tasks.
              Upgrade for unlimited tasks, team assignments &amp; recurring schedules.
            </span>
            <Link href="/premium"
              className="shrink-0 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-all">
              Upgrade →
            </Link>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3 flex-wrap">
          {/* View switcher */}
          <div className="flex bg-gray-100 rounded-xl p-1 shrink-0">
            {VIEW_OPTS.map(v => (
              <button key={v.id} onClick={() => setView(v.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150
                  ${view === v.id ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                <span>{v.emoji}</span>
                <span className="hidden sm:inline">{v.label}</span>
              </button>
            ))}
          </div>

          {/* Quick-add */}
          <div className="flex flex-1 min-w-0 gap-2">
            <input
              value={quickTask} onChange={e => setQuickTask(e.target.value)}
              onKeyDown={e => e.key === "Enter" && quickAdd()}
              placeholder="Quick-add task… (press Enter)"
              className="flex-1 min-w-0 px-4 py-2 border border-gray-200 rounded-xl text-sm
                         focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-all"
            />
            <button onClick={() => setShowModal(true)}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-500
                         text-white rounded-xl text-sm font-bold hover:from-green-700 hover:to-emerald-600
                         hover:shadow-md hover:-translate-y-0.5 transition-all shadow-sm active:scale-95">
              <span className="text-base font-bold">+</span>
              <span className="hidden sm:inline">New Task</span>
            </button>
          </div>

          {/* AI suggestions toggle */}
          <button onClick={() => setShowAI(s => !s)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all
              ${showAI ? "bg-indigo-600 text-white border-indigo-600" : "border-indigo-200 text-indigo-600 hover:bg-indigo-50"}`}>
            🤖 <span className="hidden sm:inline">AI Suggestions</span>
          </button>

          {/* Filters toggle */}
          <button onClick={() => setShowFilters(s => !s)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all
              ${showFilters ? "bg-green-600 text-white border-green-600" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            ⚙️ <span className="hidden sm:inline">Filters</span>
            {(filterCat!=="all"||filterPri!=="all"||filterFarm!=="all") && (
              <span className="w-2 h-2 bg-green-400 rounded-full" />
            )}
          </button>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="border-t border-gray-100 px-4 sm:px-6 py-3 bg-gray-50">
            <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center">
              {/* Search */}
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search tasks…"
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-green-400 w-40" />

              {/* Category */}
              <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="all">All Categories</option>
                {Object.keys(CATEGORY_META).map(c => <option key={c} value={c}>{CATEGORY_META[c as keyof typeof CATEGORY_META].emoji} {c}</option>)}
              </select>

              {/* Priority */}
              <select value={filterPri} onChange={e => setFilterPri(e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="all">All Priorities</option>
                {["Critical","High","Medium","Low"].map(p => <option key={p}>{p}</option>)}
              </select>

              {/* Farm */}
              <select value={filterFarm} onChange={e => setFilterFarm(e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="all">All Farms</option>
                {FARM_NAMES.map(f => <option key={f}>{f}</option>)}
              </select>

              {/* Assignee */}
              <select value={filterAssignee} onChange={e => setFilterAssignee(e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="all">All Assignees</option>
                {TEAM_MEMBERS.map(m => <option key={m}>{m}</option>)}
              </select>

              {/* Show done toggle */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showDone} onChange={e => setShowDone(e.target.checked)}
                  className="rounded accent-green-600" />
                <span className="text-xs text-gray-600 font-medium">Show completed</span>
              </label>

              {/* Clear */}
              <button onClick={() => { setSearch(""); setFilterCat("all"); setFilterPri("all"); setFilterFarm("all"); setFilterAssignee("all"); }}
                className="px-3 py-1.5 text-xs text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-all">
                Clear filters
              </button>
            </div>
          </div>
        )}

        {/* Bulk action bar */}
        {bulkSelected.length > 0 && (
          <div className="border-t border-indigo-200 bg-indigo-50 px-4 sm:px-6 py-2.5 flex items-center gap-3">
            <span className="text-sm font-semibold text-indigo-700">{bulkSelected.length} selected</span>
            <button onClick={bulkMarkDone}
              className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-all">
              ✓ Mark Done
            </button>
            <button onClick={bulkDelete}
              className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-bold hover:bg-red-600 transition-all">
              🗑 Delete
            </button>
            <button onClick={() => setBulkSelected([])}
              className="text-xs text-indigo-600 hover:underline ml-auto">Cancel</button>
          </div>
        )}
      </div>

      {/* Stats strip */}
      <StatsStrip tasks={tasks} />

      {/* ── Main content ── */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
        {/* AI suggestions panel */}
        {showAI && <AISuggestionsPanel onAdd={addTask} onClose={() => setShowAI(false)} />}

        {view === "today" && (
          <TodayView tasks={filtered} onSelect={setSelected} onStatusToggle={toggleStatus}
            selectedId={selected?.id} onAdd={() => setShowModal(true)} />
        )}

        {view === "week" && (
          <WeekView
            tasks={filtered} weekStart={weekStart} onSelect={setSelected}
            onPrevWeek={() => setWeekStart(d => { const nd = new Date(d); nd.setDate(nd.getDate()-7); return nd; })}
            onNextWeek={() => setWeekStart(d => { const nd = new Date(d); nd.setDate(nd.getDate()+7); return nd; })}
          />
        )}

        {view === "board" && (
          <KanbanBoard tasks={filtered} onSelect={setSelected}
            onStatusToggle={toggleStatus} selectedId={selected?.id} />
        )}

        {view === "list" && (
          <ListView tasks={filtered} onSelect={setSelected}
            onStatusToggle={toggleStatus} selectedId={selected?.id} />
        )}
      </div>

      {/* Task Detail Drawer */}
      <TaskDetailDrawer
        task={selected} onClose={() => setSelected(null)}
        onMarkDone={markDone} onDelete={deleteTask}
        onUpdateProgress={updateProgress} onToggleSubtask={toggleSubtask}
        onStatusChange={changeStatus}
      />

      {/* Create Task Modal */}
      {showModal && (
        <CreateTaskModal
          onSave={addTask} onClose={() => setShowModal(false)}
          defaultDate={new Date().toISOString().split("T")[0]}
        />
      )}
    </div>
    </GuestGate>
  );
}
