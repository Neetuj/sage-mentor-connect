import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Evidence } from '@/lib/portals';
import { Button } from '@/components/ui/button';
export default function PrivateEvidence({bucket,file}:{bucket:string;file:Evidence}) {
 const query=useQuery({queryKey:['private-file',bucket,file.path],queryFn:async()=>{const {data,error}=await supabase.storage.from(bucket).createSignedUrl(file.path,300);if(error)throw error;return data.signedUrl;},staleTime:180000});
 const download=useQuery({queryKey:['private-download',bucket,file.path],queryFn:async()=>{const {data,error}=await supabase.storage.from(bucket).createSignedUrl(file.path,300,{download:file.name});if(error)throw error;return data.signedUrl;},staleTime:180000});
 return <div className="border rounded-lg p-3 space-y-2"><p className="font-medium break-all">{file.name}</p>{query.isPending?<p>Loading file…</p>:query.isError?<p role="alert">Unable to load file.</p>:<>{file.type.startsWith('image/')&&<img src={query.data} alt={file.name} className="max-h-56 rounded object-contain"/>}{file.type.startsWith('video/')&&<video src={query.data} controls className="max-h-64 w-full"/>}<div className="flex gap-2"><Button variant="outline" size="sm" asChild><a href={query.data} target="_blank" rel="noopener noreferrer">View file</a></Button>{download.data&&<Button variant="outline" size="sm" asChild><a href={download.data}>Download file</a></Button>}</div></>}</div>;
}
