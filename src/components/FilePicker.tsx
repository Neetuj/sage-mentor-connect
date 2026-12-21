import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { validateFile } from '@/lib/portals';
export default function FilePicker({id,label,kind,files,onChange,multiple=true}:{id:string;label:string;kind:'tutor'|'evidence'|'signoff';files:File[];onChange:(files:File[])=>void;multiple?:boolean}) {
 const [error,setError]=useState('');const [previews,setPreviews]=useState<{file:File;url:string}[]>([]);
 useEffect(()=>{const next=files.map(file=>({file,url:URL.createObjectURL(file)}));setPreviews(next);return()=>next.forEach(p=>URL.revokeObjectURL(p.url));},[files]);
 return <div className="space-y-3"><Label htmlFor={id}>{label}</Label><Input id={id} type="file" multiple={multiple} accept={kind==='evidence'?'.jpg,.jpeg,.png,.mp4,.mov':'.pdf,.jpg,.jpeg,.png'} onChange={e=>{try{const selected=Array.from(e.target.files||[]);if(selected.length>10)throw new Error('Choose up to 10 files.');selected.forEach(f=>validateFile(f,kind));setError('');onChange(selected);}catch(err){e.target.value='';setError((err as Error).message);onChange([]);}}}/><p className="text-sm text-muted-foreground">{kind==='evidence'?'JPG/PNG up to 10MB; MP4/MOV up to 50MB.':'PDF/JPG/PNG up to 10MB each.'}{multiple?' Up to 10 files.':''}</p>{error&&<p role="alert" className="text-destructive">{error}</p>}<div className="grid sm:grid-cols-2 gap-3">{previews.map(({file,url})=><div key={url} className="rounded border p-3"><p className="text-sm break-all mb-2">{file.name}</p>{file.type.startsWith('image/')&&<img src={url} alt={file.name} className="max-h-32 object-contain"/>}{file.type.startsWith('video/')&&<video src={url} controls className="max-h-40 w-full"/>}</div>)}</div></div>;
}
