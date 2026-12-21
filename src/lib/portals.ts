import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';

export type Evidence = { path: string; name: string; type: string };
export type TutorApplication = Database['public']['Tables']['tutor_applications']['Row'];
export type HoursRequest = Database['public']['Tables']['volunteer_hours']['Row'];
const text = (max: number, min = 1) => z.string().trim().min(min, 'This field is required').max(max);
export const tutorSchema = z.object({ full_name: text(100, 2), email: z.string().trim().email().max(255), city: text(100), state: text(100), country: text(100), school: z.string().trim().max(200), interests: text(2000), subjects: text(2000), availability: text(2000), additional_info: z.string().trim().max(3000) });
export const hoursSchema = z.object({ volunteer_name: text(100, 2), activity_title: text(200), description: text(3000), people_impacted: z.coerce.number().int().min(0).max(1000000), start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), total_hours: z.coerce.number().positive().max(10000), supervisor_name: text(200, 2), supervisor_email: z.string().trim().email().max(255) }).refine(v => v.end_date >= v.start_date, { path: ['end_date'], message: 'End date must be on or after start date' });
export function validateFile(file: Pick<File, 'size'|'type'|'name'>, kind: 'tutor'|'evidence'|'signoff') {
  const allowed = kind === 'evidence' ? ['image/jpeg','image/png','video/mp4','video/quicktime'] : ['application/pdf','image/jpeg','image/png'];
  if (!allowed.includes(file.type)) throw new Error(`${file.name}: unsupported file type.`);
  const max = kind === 'evidence' && file.type.startsWith('video/') ? 50 : 10;
  if (file.size <= 0 || file.size > max * 1024 * 1024) throw new Error(`${file.name}: file must be nonempty and no larger than ${max}MB.`);
  if (file.name.length > 255) throw new Error('File name is too long.');
}
export function approvedHours(rows: Pick<HoursRequest, 'status'|'total_hours'>[]) { return rows.filter(r => r.status === 'Approved').reduce((sum,r) => sum + Number(r.total_hours), 0); }
export function canEditHours(status: string) { return status === 'Pending'; }
export function evidenceList(value: unknown): Evidence[] { return Array.isArray(value) ? value.filter((v): v is Evidence => !!v && typeof v === 'object' && typeof v.path === 'string' && typeof v.name === 'string' && typeof v.type === 'string') : []; }
// Storage API uses XHR here to expose real byte progress, not a simulated timer.
export async function uploadFiles(bucket: string, prefix: string, files: File[], kind: 'tutor'|'evidence'|'signoff', onProgress: (percent: number) => void): Promise<Evidence[]> {
  if (files.length > 10) throw new Error('Choose no more than 10 files.');
  files.forEach(f => validateFile(f,kind));
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const extensions: Record<string,string> = { 'application/pdf':'pdf','image/jpeg':'jpg','image/png':'png','video/mp4':'mp4','video/quicktime':'mov' };
  const total = files.reduce((s,f) => s+f.size,0); let complete = 0; const result: Evidence[] = [];
  for (const file of files) {
    const path = `${prefix}/${crypto.randomUUID()}.${extensions[file.type]}`;
    await new Promise<void>((resolve,reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/${bucket}/${path}`);
      xhr.setRequestHeader('apikey', import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
      xhr.setRequestHeader('Authorization', `Bearer ${token}`); xhr.setRequestHeader('Content-Type', file.type); xhr.setRequestHeader('x-upsert','false');
      xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress(Math.round((complete+e.loaded)/total*100)); };
      xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error('Upload failed. Check your connection and file limits, then retry.'));
      xhr.onerror = () => reject(new Error('Upload interrupted. Please retry.')); xhr.send(file);
    });
    complete += file.size; result.push({path,name:file.name,type:file.type});
  }
  onProgress(100); return result;
}
