import { useState } from 'react';
import { ChevronDown, ChevronUp, Scale } from 'lucide-react';
import { EXAM_MARK_DISTRIBUTION, SPECIAL_TOPICS_ACTS } from '../data/officialSyllabus';

export function Syllabus() {
  const [openAct, setOpenAct] = useState<string>('bns-2023');

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600">Official syllabus</p>
        <h1 className="mt-1 text-[26px] font-extrabold">Syllabus</h1>
        <p className="mt-1 text-xs text-slate-500">Kerala PSC CPO/APB · 100 marks</p>
      </div>

      <div className="space-y-2.5">
        {EXAM_MARK_DISTRIBUTION.map((subject) => (
          <section key={subject.id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-orange-600 dark:text-orange-400">Part {subject.part}</p>
                <h2 className="mt-1 font-malayalam text-sm font-extrabold text-slate-900 dark:text-slate-100">{subject.titleMl}</h2>
                <p className="mt-0.5 text-[11px] text-slate-400">{subject.titleEn}</p>
              </div>
              <span className="rounded-full bg-[#FFE8D2] px-2.5 py-1 text-xs font-extrabold text-[#A86A45] dark:bg-orange-950/40 dark:text-orange-300">
                {subject.marks}m
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {subject.subtopics.slice(0, 5).map((topic, index) => (
                <span key={index} className="rounded-lg bg-slate-50 px-2 py-1.5 font-malayalam text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {topic}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2">
          <Scale className="h-4 w-4 text-[#A86A45]" />
          <h2 className="text-sm font-extrabold text-slate-950 dark:text-slate-100">Special topics · 20 marks</h2>
        </div>
        <div className="space-y-2">
          {SPECIAL_TOPICS_ACTS.map((act) => {
            const open = openAct === act.id;
            return (
              <section key={act.id} className="overflow-hidden rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setOpenAct(open ? '' : act.id)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                >
                  <div>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{act.name}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{act.marks} marks</p>
                  </div>
                  {open ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                </button>
                {open && (
                  <div className="border-t border-slate-100 px-4 dark:border-slate-800">
                    {act.sections.map((section, index) => (
                      <div key={index} className="flex items-start gap-3 border-b border-slate-100 py-3 last:border-b-0 dark:border-slate-800">
                        <span className="mt-0.5 shrink-0 rounded-lg bg-[#FFE8D2] px-2 py-1 text-[10px] font-bold text-[#A86A45] dark:bg-orange-950/40 dark:text-orange-300">
                          {section.section}
                        </span>
                        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                          <strong>{section.category}:</strong> {section.title}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
