import * as XLSX from 'xlsx';
import { PlannerDay } from '../types/planner';

export interface ParseResult {
  days: PlannerDay[];
  warnings: string[];
  errors: string[];
}

function normalizeKey(key: string): string {
  return key.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getValue(row: Record<string, unknown>, candidates: string[]): string {
  for (const [key, val] of Object.entries(row)) {
    const norm = normalizeKey(key);
    if (candidates.some((candidate) => norm === candidate || norm.includes(candidate) || candidate.includes(norm))) {
      return val !== undefined && val !== null ? String(val).trim() : '';
    }
  }
  return '';
}

function parseExcelDate(raw: unknown): string {
  if (typeof raw === 'number') {
    const parsed = XLSX.SSF.parse_date_code(raw);
    if (parsed) {
      return `${String(parsed.y)}-${String(parsed.m).padStart(2, '0')}-${String(parsed.d).padStart(2, '0')}`;
    }
  }
  const str = String(raw ?? '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().split('T')[0];
  return str;
}

export async function parsePlannerWorkbook(file: File): Promise<ParseResult> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: false });
  let rawRows: Record<string, unknown>[] = [];

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    const matrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1,
      defval: '',
      raw: false,
    });

    let headerIndex = -1;
    let bestScore = 0;
    for (let rowIndex = 0; rowIndex < Math.min(matrix.length, 30); rowIndex++) {
      const headers = matrix[rowIndex].map((value) => normalizeKey(String(value ?? '')));
      const score = headers.filter((header) =>
        ['day', 'date', 'week', 'subject', 'topic', 'minute', 'phase', 'math', 'backlog', 'language', 'pyq', 'current', 'affairs', 'mcq'].some(
          (keyword) => header.includes(keyword),
        ),
      ).length;
      if (score > bestScore) {
        bestScore = score;
        headerIndex = rowIndex;
      }
    }

    if (headerIndex >= 0 && bestScore >= 2) {
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
        defval: '',
        raw: false,
        range: headerIndex,
      });
      if (rows.length > rawRows.length) rawRows = rows;
    }
  }

  const warnings: string[] = [];
  const errors: string[] = [];
  const days: PlannerDay[] = [];

  if (rawRows.length === 0) {
    return { days: [], warnings, errors: ['Workbook sheet is empty.'] };
  }

  rawRows.forEach((row, index) => {
    const dayRaw = getValue(row, ['daynumber', 'dayno', 'day']);
    const dayNumber = parseInt(dayRaw.replace(/\D/g, ''), 10) || index + 1;

    const dateKey = Object.keys(row).find((k) => normalizeKey(k).includes('date'));
    const date = dateKey ? parseExcelDate(row[dateKey]) : '';
    const weekday =
      getValue(row, ['weekday', 'dayname']) ||
      (date ? new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { weekday: 'long' }) : '');

    const plannedRaw = getValue(row, ['plannedstudyminutes', 'plannedminutes', 'minutes', 'duration']);
    const isSunday = weekday.toLowerCase().includes('sun');
    const plannedMinutes = parseInt(plannedRaw.replace(/\D/g, ''), 10) || (isSunday ? 420 : 270);

    days.push({
      dayNumber,
      date,
      weekday,
      phase: getValue(row, ['phase', 'preparationphase']),
      mainSubject: getValue(row, ['mainsubject', 'subject']),
      mainTopic: getValue(row, ['maintopic', 'topic']),
      mathsOrBacklog: getValue(row, ['maths', 'backlog']),
      languageOrPyq: getValue(row, ['languagepyq', 'pyq']),
      languageTopic: getValue(row, ['languagetopic', 'langtopic']),
      currentAffairs: getValue(row, ['currentaffairs', 'affairs', 'ca']),
      mcqReference: getValue(row, ['mcqreference', 'mcq']),
      plannedMinutes,
    });
  });

  if (days.length !== 154) {
    warnings.push(`Expected 154 rows, found ${days.length} rows.`);
  }

  const seenDays = new Set<number>();
  for (const d of days) {
    if (seenDays.has(d.dayNumber)) {
      warnings.push(`Duplicate day number detected: Day ${d.dayNumber}`);
    }
    seenDays.add(d.dayNumber);
  }

  return { days: days.sort((a, b) => a.dayNumber - b.dayNumber), warnings, errors };
}
