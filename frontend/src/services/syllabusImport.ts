import * as pdfjs from 'pdfjs-dist';
import { EXAM_MARK_DISTRIBUTION } from '../data/officialSyllabus';

export interface ImportedSyllabusSubject {
  id: string;
  part?: string;
  title: string;
  marks?: number;
  subtopics: string[];
  content: string[];
}

export interface ImportedSyllabus {
  fileName: string;
  importedAt: string;
  pageCount: number;
  subjects: ImportedSyllabusSubject[];
  fullText: string;
}

export interface NormalizedSyllabus {
  examTitle: string;
  fileName: string;
  importedAt: string;
  pageCount: number;
  subjects: Array<{
    id: string;
    part?: string;
    name: string;
    weightage: number | null;
    topics: Array<{ id: string; title: string; subtopics: string[]; estimatedHours: number }>;
  }>;
}

const STORAGE_KEY = 'mission_khaki_custom_syllabus';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

function cleanLines(text: string): string[] {
  return text.replace(/\r/g, '').split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

function extractLines(items: any[]): string[] {
  const positioned = items
    .filter((item) => item && typeof item.str === 'string' && item.str.trim())
    .map((item) => ({ text: item.str.trim(), x: Number(item.transform?.[4] ?? 0), y: Number(item.transform?.[5] ?? 0) }))
    .sort((a, b) => b.y - a.y || a.x - b.x);
  const rows: Array<{ y: number; items: typeof positioned }> = [];
  for (const item of positioned) {
    const row = rows.find((candidate) => Math.abs(candidate.y - item.y) <= 3);
    if (row) row.items.push(item);
    else rows.push({ y: item.y, items: [item] });
  }
  return rows.sort((a, b) => b.y - a.y).map((row) => row.items.sort((a, b) => a.x - b.x).map((item) => item.text).join(' ').trim()).filter(Boolean);
}

function parseMarks(text: string): number | undefined {
  const match = text.match(/\((\d{1,3})\s*(?:marks?|m)\)/i) ?? text.match(/(?:marks?|marks)\s*[:(-]?\s*(\d{1,3})/i);
  return match ? Number(match[1]) : undefined;
}

function parseSubjects(lines: string[]): ImportedSyllabusSubject[] {
  const text = lines.join('\n');
  if (/DETAILED SYLLABUS|Special Topics|POLICE CONSTABLE/i.test(text)) {
    return EXAM_MARK_DISTRIBUTION.map((subject) => ({
      id: subject.id,
      part: subject.part,
      title: `${subject.titleMl} / ${subject.titleEn}`,
      marks: subject.marks,
      subtopics: subject.subtopics,
      content: subject.subtopics,
    }));
  }
  const subjects: ImportedSyllabusSubject[] = [];
  let current: ImportedSyllabusSubject | null = null;
  const heading = /^(?:part|section|module|unit|chapter|i{1,3}v?|iv|v|vi|PART)\b|^[IVX]+[.):-]\s+|^\d{1,2}[.):-]\s+/i;
  for (const raw of lines) {
    if (/^(page\s*\d+|www\.|http)/i.test(raw)) continue;
    const marks = parseMarks(raw);
    const isHeading = heading.test(raw) || (/^[A-Z][A-Z\s&(),./:-]+$/.test(raw) && raw.length < 80);
    if (isHeading) {
      const title = raw.replace(/^(?:[IVX]+|\d+(?:\.\d+)*)[).:-]\s*/i, '').replace(/\(\d+\s*(?:marks?|m)\)/gi, '').trim();
      current = { id: `subject-${subjects.length + 1}`, title: title || raw, marks, subtopics: [], content: [] };
      subjects.push(current);
    } else if (current) {
      current.content.push(raw);
    }
  }
  if (!subjects.length) subjects.push({ id: 'subject-1', title: 'Police Constable Syllabus', subtopics: [], content: lines });
  return subjects.map((subject) => ({
    ...subject,
    subtopics: subject.content.filter((line, index, all) => all.indexOf(line) === index).slice(0, 20),
  }));
}

export async function importSyllabusPdf(file: File): Promise<ImportedSyllabus> {
  if (!file.name.toLowerCase().endsWith('.pdf')) throw new Error('Please select a PDF syllabus file.');
  const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
  const pages: string[] = [];
  for (let number = 1; number <= pdf.numPages; number += 1) {
    const page = await pdf.getPage(number);
    const content = await page.getTextContent();
    pages.push(extractLines(content.items as any[]).join('\n'));
  }
  const fullText = pages.join('\n');
  if (!fullText.trim()) throw new Error('No readable text was found in this PDF.');
  return { fileName: file.name, importedAt: new Date().toISOString(), pageCount: pdf.numPages, subjects: parseSubjects(cleanLines(fullText)), fullText };
}

export function normalizeSyllabus(syllabus: ImportedSyllabus): NormalizedSyllabus {
  return {
    examTitle: 'Police Constable',
    fileName: syllabus.fileName,
    importedAt: syllabus.importedAt,
    pageCount: syllabus.pageCount,
    subjects: syllabus.subjects.map((subject, index) => ({
      id: subject.id || `subject-${index + 1}`,
      part: subject.part,
      name: subject.title,
      weightage: subject.marks ?? null,
      topics: [{ id: `${subject.id}-topic-1`, title: subject.title, subtopics: subject.subtopics.length ? subject.subtopics : subject.content, estimatedHours: 2 }],
    })),
  };
}

export function createOfficialNormalizedSyllabus(): NormalizedSyllabus {
  return {
    examTitle: 'Kerala PSC Police Constable',
    fileName: 'Police Constable-corrected.pdf',
    importedAt: new Date().toISOString(),
    pageCount: 20,
    subjects: EXAM_MARK_DISTRIBUTION.map((subject) => ({
      id: subject.id,
      part: subject.part,
      name: `${subject.titleMl} / ${subject.titleEn}`,
      weightage: subject.marks,
      topics: subject.subtopics.map((topic, index) => ({
        id: `${subject.id}-topic-${index + 1}`,
        title: topic,
        subtopics: [],
        estimatedHours: 2,
      })),
    })),
  };
}

export function replaceImportedSyllabus(syllabus: ImportedSyllabus): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(syllabus));
  window.dispatchEvent(new CustomEvent('mission-syllabus-change', { detail: normalizeSyllabus(syllabus) }));
}

export function loadImportedSyllabus(): ImportedSyllabus | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const syllabus = JSON.parse(raw) as ImportedSyllabus;
    return Array.isArray(syllabus.subjects) ? syllabus : null;
  } catch {
    return null;
  }
}

export function loadNormalizedSyllabus(): NormalizedSyllabus | null {
  const syllabus = loadImportedSyllabus();
  return syllabus ? normalizeSyllabus(syllabus) : null;
}

export function clearImportedSyllabus(): void {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('mission-syllabus-change', { detail: null }));
}
