"use client";

import { FarmTask, PRIORITY_META, CATEGORY_META } from "@/src/types/schedule";

interface WeekViewProps {
  tasks: FarmTask[];
  weekStart: Date;
  onSelect: (t: FarmTask) => void;
  onPrevWeek: () => void;
  onNextWeek: () => void;
}

function addDays(d: Date, n: number) {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function fmt(d: Date) {
  return d.toLocaleDateString("en-NG", { month: "short", day: "numeric" });
}

function ymd(d: Date) {
  return d.toISOString().split("T")[0];
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function WeekView({ tasks, weekStart, onSelect, onPrevWeek, onNextWeek }: WeekViewProps) {
  const today   = ymd(new Date());
  const days    = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const weekEnd = addDays(weekStart, 6);

  const tasksByDay = (d: Date) => tasks.filter(t => t.date === ymd(d));
  const totalThisWeek = days.reduce((s, d) => s + tasksByDay(d).length, 0);

  return (
    <div className="flex flex-col h-full">
      {/* Week nav */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <button onClick={onPrevWeek}
            className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-600 font-bold
                       hover:border-green-400 hover:text-green-600 hover:shadow-sm transition-all active:scale-90">
            ←
          </button>
          <span className="text-sm font-bold text-gray-700 px-2">
            {fmt(weekStart)} – {fmt(weekEnd)}
          </span>
          <button onClick={onNextWeek}
            className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-600 font-bold
                       hover:border-green-400 hover:text-green-600 hover:shadow-sm transition-all active:scale-90">
            →
          </button>
          <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full ml-1">
            {totalThisWeek} task{totalThisWeek !== 1 ? "s" : ""} this week
          </span>
        </div>
        <button
          onClick={() => {
            const mon = new Date();
            const day = mon.getDay();
            const diff = (day === 0 ? -6 : 1 - day);
            mon.setDate(mon.getDate() + diff);
            mon.setHours(0,0,0,0);
          }}
          className="text-xs text-green-600 font-semibold border border-green-300 rounded-lg px-3 py-1.5
                     hover:bg-green-50 transition-all">
          Today
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-2 flex-1">
        {days.map((day, i) => {
          const isToday = ymd(day) === today;
          const isPast  = ymd(day) < today;
          const dayTasks = tasksByDay(day);
          const MAX_VISIBLE = 4;

          return (
            <div key={i}
              className={`flex flex-col rounded-2xl border overflow-hidden transition-all
                ${isToday ? "border-green-400 shadow-md shadow-green-100" : "border-gray-100"}
                ${isPast  ? "opacity-60" : "bg-white"}`}>

              {/* Day header */}
              <div className={`px-2 py-2 text-center border-b
                ${isToday ? "bg-green-600 border-green-500" : "bg-gray-50 border-gray-100"}`}>
                <div className={`text-[10px] font-semibold ${isToday ? "text-green-200" : "text-gray-500"}`}>
                  {DAY_LABELS[i]}
                </div>
                <div className={`text-sm font-extrabold leading-tight
                  ${isToday ? "text-white" : "text-gray-800"}`}>
                  {day.getDate()}
                </div>
                {isToday && (
                  <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse mx-auto mt-0.5" />
                )}
              </div>

              {/* Tasks */}
              <div className="flex-1 p-1.5 space-y-1 overflow-y-auto min-h-[200px]">
                {dayTasks.slice(0, MAX_VISIBLE).map(task => {
                  const pri = PRIORITY_META[task.priority];
                  const cat = CATEGORY_META[task.category];
                  return (
                    <button key={task.id}
                      onClick={() => onSelect(task)}
                      className={`w-full text-left px-2 py-1.5 rounded-xl text-[10px] font-semibold
                        border-l-2 transition-all hover:brightness-95 active:scale-95
                        ${task.status === "Done" ? "opacity-50 line-through bg-gray-50" : `${pri.bg} ${pri.color} ${pri.border}`}`}>
                      <span className="mr-1">{cat.emoji}</span>
                      <span className="truncate block">{task.title}</span>
                      {task.time && (
                        <span className="text-[9px] opacity-60 block mt-0.5">⏰ {task.time}</span>
                      )}
                    </button>
                  );
                })}
                {dayTasks.length > MAX_VISIBLE && (
                  <div className="text-center text-[10px] text-green-600 font-bold py-1 cursor-pointer
                                  hover:bg-green-50 rounded-lg transition-colors">
                    +{dayTasks.length - MAX_VISIBLE} more
                  </div>
                )}
                {dayTasks.length === 0 && !isPast && (
                  <div className="flex items-center justify-center h-full py-4">
                    <span className="text-[10px] text-gray-300">No tasks</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
