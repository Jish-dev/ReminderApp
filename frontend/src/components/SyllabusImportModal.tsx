import { useState, type ChangeEvent } from 'react';
import { FileText, Upload, X } from 'lucide-react';
import { importSyllabusPdf, replaceImportedSyllabus, type ImportedSyllabus } from '../services/syllabusImport';

interface Props {
  onClose: () => void;
  onImport?: (syllabus: ImportedSyllabus) => void;
  firstStart?: boolean;
}

export function SyllabusImportModal({ onClose, onImport, firstStart = false }: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setMessage('');
    try {
      const syllabus = await importSyllabusPdf(file);
      replaceImportedSyllabus(syllabus);
      onImport?.(syllabus);
      setMessage(`Added ${syllabus.subjects.length} sections from ${file.name}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Failed to import the syllabus PDF.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/50 p-3 backdrop-blur-sm md:items-center">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl dark:bg-slate-900">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600">{firstStart ? 'Get started' : 'Syllabus'}</p>
            <h2 className="mt-1 text-lg font-extrabold text-slate-950 dark:text-slate-100">Add syllabus PDF</h2>
          </div>
          <button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
        <label className="mt-5 flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-slate-300 px-5 py-8 text-center dark:border-slate-700">
          <FileText className="h-8 w-8 text-emerald-700" />
          <span className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-200">{loading ? 'Reading PDF...' : 'Choose syllabus PDF'}</span>
          <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={handleFile} disabled={loading} />
        </label>
        {message && <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">{message}</p>}
      </div>
    </div>
  );
}
