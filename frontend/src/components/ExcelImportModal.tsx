import { useState } from 'react';
import { Upload, X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { parsePlannerWorkbook } from '../services/excelParser';
import { PlannerDay } from '../types/planner';

interface Props {
  onClose: () => void;
  onImport: (days: PlannerDay[], fileName: string) => void;
}

export function ExcelImportModal({ onClose, onImport }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [warnings, setWarnings] = useState<string[]>([]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatus('loading');
    setMessage('');
    setWarnings([]);

    try {
      const result = await parsePlannerWorkbook(file);
      if (result.errors.length > 0) {
        setStatus('error');
        setMessage(result.errors.join(' '));
        return;
      }
      setWarnings(result.warnings);
      setStatus('done');
      setMessage(`Successfully parsed ${result.days.length} planner days from ${file.name}.`);
      onImport(result.days, file.name);
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Failed to parse workbook.');
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl border border-[#89948A]/30 bg-[#FFFDF8] p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#89948A]/20 pb-3">
          <h2 className="text-lg font-semibold text-[#172C26]">Import 154-Day Excel Planner</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-[#89948A] hover:bg-[#F5F1E8]">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[#89948A]">
          Upload <span className="font-medium text-[#172C26]">Mission_Khaki_154_Day_Study_Planner.xlsx</span>.
        </p>

        <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#263F34]/30 bg-[#F5F1E8]/60 p-6 transition hover:border-[#D5B66E]">
          <Upload className="h-8 w-8 text-[#263F34]" />
          <span className="mt-2 text-sm font-medium text-[#172C26]">Select .xlsx workbook</span>
          <input type="file" accept=".xlsx,.xls" className="hidden" onChange={handleFileChange} />
        </label>

        {status === 'loading' && <p className="mt-4 text-sm text-[#263F34]">Parsing workbook...</p>}

        {status === 'done' && (
          <div className="mt-4 rounded-lg bg-[#263F34]/10 p-3 text-sm text-[#172C26]">
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#263F34]" />
              {message}
            </div>
            {warnings.length > 0 && (
              <ul className="mt-2 list-disc pl-5 text-xs text-amber-800">
                {warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {status === 'error' && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            <AlertTriangle className="h-4 w-4" />
            {message}
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#172C26] px-4 py-2 text-sm font-medium text-[#FFFDF8] hover:bg-[#263F34]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
