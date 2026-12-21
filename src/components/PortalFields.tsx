import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
export type FieldSpec = { key:string; label:string; type?:string; multiline?:boolean; optional?:boolean; max?:number; hint?:string };
export default function PortalFields({fields,values,onChange}:{fields:FieldSpec[];values:Record<string,string>;onChange:(key:string,value:string)=>void}) {
 return <div className="grid sm:grid-cols-2 gap-5">{fields.map(f=><div key={f.key} className={f.multiline?'sm:col-span-2 space-y-2':'space-y-2'}><Label htmlFor={f.key}>{f.label}{!f.optional?' *':''}</Label>{f.multiline?<Textarea id={f.key} value={values[f.key]||''} onChange={e=>onChange(f.key,e.target.value)} required={!f.optional} maxLength={f.max||2000} rows={3}/>:<Input id={f.key} type={f.type||'text'} value={values[f.key]||''} onChange={e=>onChange(f.key,e.target.value)} required={!f.optional} maxLength={f.max||200} min={f.type==='number'?0:undefined} step={f.key==='total_hours'?'0.01':f.type==='number'?'1':undefined}/>} {f.hint&&<p className="text-sm text-muted-foreground">{f.hint}</p>}</div>)}</div>;
}
