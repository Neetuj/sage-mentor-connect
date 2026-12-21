import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { tutorSchema, uploadFiles } from '@/lib/portals';
import PortalLayout from '@/components/PortalLayout';
import PortalFields, { FieldSpec } from '@/components/PortalFields';
import FilePicker from '@/components/FilePicker';
import { Card,CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
const fields:FieldSpec[]=[{key:'full_name',label:'Full name',max:100},{key:'email',label:'Email',type:'email',max:255},{key:'city',label:'City',max:100},{key:'state',label:'State / region',max:100},{key:'country',label:'Country',max:100},{key:'school',label:'School',optional:true},{key:'interests',label:'Interests',multiline:true},{key:'subjects',label:'Subjects / topics you can teach',multiline:true},{key:'availability',label:'Availability',multiline:true,hint:'Include days or dates, start/end times, and your time zone.'},{key:'additional_info',label:'Anything else',multiline:true,optional:true,max:3000}];
export default function TutorApply(){
 const [values,setValues]=useState<Record<string,string>>(Object.fromEntries(fields.map(f=>[f.key,''])));const [files,setFiles]=useState<File[]>([]);const [progress,setProgress]=useState(0);
 const submit=useMutation({mutationFn:async()=>{const parsed=tutorSchema.parse(values);const id=crypto.randomUUID();const evidence=await uploadFiles('tutor-evidence',id,files,'tutor',setProgress);const {error}=await supabase.from('tutor_applications').insert({...parsed,id,evidence});if(error)throw new Error('Unable to submit your application. Please retry.');}});
 return <PortalLayout title="Apply as a Tutor" description="Share your interests and experience. Our team will review your application privately."><Card className="max-w-3xl"><CardContent className="p-6">{submit.isSuccess?<div role="status" className="space-y-4"><h2 className="text-xl font-semibold text-primary">Thank you for applying!</h2><p>Your application is pending review. The SAGE team will contact you by email.</p><Button asChild><Link to="/">Back to Home</Link></Button></div>:<form className="space-y-6" onSubmit={e=>{e.preventDefault();submit.mutate();}}><PortalFields fields={fields} values={values} onChange={(k,v)=>setValues({...values,[k]:v})}/><FilePicker id="tutor-files" label="Evidence of competence (optional)" kind="tutor" files={files} onChange={setFiles}/>{submit.isPending&&<div role="status"><p>Uploading and submitting… {progress}%</p><Progress value={progress}/></div>}{submit.isError&&<p role="alert" className="text-destructive">{submit.error instanceof Error && submit.error.name==='ZodError'?'Please complete the required fields with valid information.':submit.error.message}</p>}<Button disabled={submit.isPending} type="submit">{submit.isPending?'Submitting…':'Submit Application'}</Button></form>}</CardContent></Card></PortalLayout>;
}
