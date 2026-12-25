import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { loadNormalizedSyllabus, type NormalizedSyllabus } from '../services/syllabusImport';

export function Syllabus() {
  const [syllabus, setSyllabus] = useState<NormalizedSyllabus | null>(() => loadNormalizedSyllabus());

  useEffect(() => {
    const update = () => setSyllabus(loadNormalizedSyllabus());
    window.addEventListener('mission-syllabus-change', update);
    return () => window.removeEventListener('mission-syllabus-change', update);
  }, []);

  if (!syllabus) {
    return (
      <div className="space-y-5">
        <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600">Official syllabus</p><h1 className="mt-1 text-[26px] font-extrabold">Syllabus</h1></div>
        <section className="rounded-2xl border border-dashed p-7 text-center text-sm text-slate-500">Loading Police Constable syllabus...</section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600">Official syllabus</p>
        <h1 className="mt-1 text-[26px] font-extrabold">Syllabus</h1>
        <p className="mt-1 text-xs text-slate-500">{syllabus.examTitle} · {syllabus.pageCount} pages · {syllabus.subjects.length} sections</p>
      </div>
      <div className="space-y-2.5">
        {syllabus.subjects.map((subject) => (
          <section key={subject.id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFE8D2] text-[#A86A45]"><FileText className="h-4 w-4" /></div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{subject.name}</h2>
                {subject.weightage !== null && <p className="mt-1 text-xs font-bold text-orange-600">{subject.weightage} marks</p>}
                <div className="mt-2 space-y-1">
                  {subject.topics[0]?.subtopics.slice(0, 6).map((topic, index) => (
                    <p key={index} className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">• {topic}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
