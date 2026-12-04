"use client";

import { useState } from "react";
import { FarmTask, TaskCategory, TaskPriority, TaskStatus, RecurringFreq, CATEGORY_META } from "@/src/types/schedule";
import { TEAM_MEMBERS, FARM_NAMES } from "@/src/mocks/mockSchedule";

interface CreateTaskModalProps {
  onSave: (task: Omit<FarmTask, "id" | "createdAt">) => void;
  onClose: () => void;
  defaultDate?: string;
}

const CATEGORIES = Object.keys(CATEGORY_META) as TaskCategory[];
const PRIORITIES: TaskPriority[]  = ["Critical", "High", "Medium", "Low"];
const STATUSES: TaskStatus[]      = ["Pending", "In Progress"];
const RECURRING: RecurringFreq[]  = ["none", "daily", "weekly", "fortnightly", "monthly"];

type Step = 1 | 2 | 3;

export default function CreateTaskModal({ onSave, onClose, defaultDate }: CreateTaskModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "", description: "", category: "General" as TaskCategory,
    priority: "Medium" as TaskPriority, status: "Pending" as TaskStatus,
    date: defaultDate || new Date().toISOString().split("T")[0],
    endDate: "", time: "", farm: "", field: "", assignee: "",
    recurring: "none" as RecurringFreq, estimatedHours: "",
    notes: "", tags: "", progress: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [subtaskInput, setSubtaskInput] = useState("");
  const [subtasks, setSubtasks] = useState<{ id: number; title: string; done: boolean }[]>([]);

  const up = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim())  e.title = "Task title is required";
    if (!form.date)          e.date  = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const addSubtask = () => {
    if (!subtaskInput.trim()) return;
    setSubtasks(s => [...s, { id: Date.now(), title: subtaskInput.trim(), done: false }]);
    setSubtaskInput("");
  };

  const handleSave = () => {
    if (!validate()) return;
    setSaving(true);
    setTimeout(() => {
      onSave({
        title: form.title.trim(), description: form.description || undefined,
        category: form.category, priority: form.priority, status: form.status,
        date: form.date, endDate: form.endDate || undefined,
        time: form.time || undefined, farm: form.farm || undefined,
        field: form.field || undefined, assignee: form.assignee || undefined,
        recurring: form.recurring, progress: form.progress,
        estimatedHours: form.estimatedHours ? +form.estimatedHours : undefined,
        notes: form.notes || undefined,
        tags: form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
        subtasks,
      });
      setSaving(false);
    }, 350);
  };

  const inp = (err?: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-all
    ${err ? "border-red-400" : "border-gray-200"}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)" }}
      onClick={onClose}>
      <div onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90vh]"
        style={{ animation: "slideUp 0.3s cubic-bezier(0.16,1,0.3,1)" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="font-extrabold text-gray-800 text-lg">New Farm Task</h2>
            <p className="text-xs text-gray-400">Step {step} of 3</p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-all">
            ✕
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex px-6 pt-4 pb-0 gap-2">
          {([1,2,3] as Step[]).map(s => (
            <div key={s} className={`flex-1 h-1.5 rounded-full transition-all duration-300
              ${step >= s ? "bg-green-500" : "bg-gray-100"}`} />
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">

          {/* Step 1 — Core */}
          {step === 1 && (
            <>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Task Title *</label>
                <input placeholder="e.g. Apply NPK to Maize Field A" value={form.title}
                  onChange={e => up("title", e.target.value)} className={inp(errors.title)} />
                {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {CATEGORIES.map(c => {
                    const m = CATEGORY_META[c];
                    return (
                      <button key={c} type="button" onClick={() => up("category", c)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border-2 flex items-center gap-1.5 justify-center transition-all hover:scale-105 active:scale-95
                          ${form.category === c ? `${m.bg} ${m.color} border-current` : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                        {m.emoji} {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Priority</label>
                <div className="grid grid-cols-4 gap-2">
                  {PRIORITIES.map(p => (
                    <button key={p} type="button" onClick={() => up("priority", p)}
                      className={`py-2 rounded-xl text-xs font-bold border-2 transition-all hover:scale-105 active:scale-95
                        ${form.priority === p
                          ? "bg-green-600 text-white border-green-600"
                          : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea rows={3} placeholder="What needs to be done? Include any key instructions..."
                  value={form.description} onChange={e => up("description", e.target.value)}
                  className={`${inp()} resize-none`} />
              </div>
            </>
          )}

          {/* Step 2 — When & Who */}
          {step === 2 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Date *</label>
                  <input type="date" value={form.date} onChange={e => up("date", e.target.value)}
                    className={inp(errors.date)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Time (optional)</label>
                  <input type="time" value={form.time} onChange={e => up("time", e.target.value)} className={inp()} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">End Date</label>
                  <input type="date" value={form.endDate} onChange={e => up("endDate", e.target.value)} className={inp()} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Est. Hours</label>
                  <input type="number" min="0.5" step="0.5" placeholder="2.5" value={form.estimatedHours}
                    onChange={e => up("estimatedHours", e.target.value)} className={inp()} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Farm</label>
                  <select value={form.farm} onChange={e => up("farm", e.target.value)} className={inp()}>
                    <option value="">Select farm…</option>
                    {FARM_NAMES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Field / Plot</label>
                  <input placeholder="e.g. Field 1, Row A" value={form.field}
                    onChange={e => up("field", e.target.value)} className={inp()} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Assign To</label>
                  <select value={form.assignee} onChange={e => up("assignee", e.target.value)} className={inp()}>
                    <option value="">Unassigned</option>
                    {TEAM_MEMBERS.map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Recurring</label>
                  <select value={form.recurring} onChange={e => up("recurring", e.target.value)} className={inp()}>
                    {RECURRING.map(r => <option key={r} value={r}>{r === "none" ? "One-time" : r}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Tags (comma-separated)</label>
                <input placeholder="e.g. maize, NPK, urgent" value={form.tags}
                  onChange={e => up("tags", e.target.value)} className={inp()} />
              </div>
            </>
          )}

          {/* Step 3 — Subtasks & Notes */}
          {step === 3 && (
            <>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">
                  Subtasks ({subtasks.length})
                </label>
                <div className="flex gap-2 mb-2">
                  <input value={subtaskInput} onChange={e => setSubtaskInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSubtask())}
                    placeholder="Add a subtask… (press Enter)"
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-all" />
                  <button onClick={addSubtask}
                    className="px-4 py-2.5 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-all">
                    +
                  </button>
                </div>
                {subtasks.length > 0 && (
                  <div className="space-y-1.5">
                    {subtasks.map((s, i) => (
                      <div key={s.id} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                        <span className="text-xs text-gray-400 w-5 shrink-0">{i + 1}.</span>
                        <span className="text-sm text-gray-700 flex-1">{s.title}</span>
                        <button onClick={() => setSubtasks(prev => prev.filter(x => x.id !== s.id))}
                          className="text-gray-300 hover:text-red-400 transition-colors text-xs">✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Notes (optional)</label>
                <textarea rows={4} placeholder="Additional instructions, safety notes, reference to supplier…"
                  value={form.notes} onChange={e => up("notes", e.target.value)}
                  className={`${inp()} resize-none`} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Initial Status</label>
                <div className="flex gap-2">
                  {STATUSES.map(s => (
                    <button key={s} type="button" onClick={() => up("status", s)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border-2 transition-all
                        ${form.status === s ? "bg-green-600 text-white border-green-600" : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          {step > 1 && (
            <button onClick={() => setStep(s => (s - 1) as Step)}
              className="px-5 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">
              ← Back
            </button>
          )}
          {step < 3 ? (
            <button onClick={() => { if (step === 1 && !validate()) return; setStep(s => (s + 1) as Step); }}
              className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold
                         hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md">
              Continue →
            </button>
          ) : (
            <button onClick={handleSave} disabled={saving}
              className={`flex-1 py-3 rounded-xl font-extrabold text-sm transition-all shadow-md
                ${saving ? "bg-green-400 text-white cursor-wait" : "bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5"}`}>
              {saving ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving…
                </span>
              ) : "✓ Create Task"}
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}
