import { useState } from 'react';
import { useMutation,useQuery,useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { Card,CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
export default function AdminAccess(){
 const [email,setEmail]=useState('');const client=useQueryClient();
 const admins=useQuery({queryKey:['admin-roles'],queryFn:async()=>{const {data,error}=await supabase.from('user_roles').select('user_id,created_at').eq('role','admin');if(error)throw error;return data;}});
 const add=useMutation({mutationFn:async()=>{const valid=z.string().trim().email().max(255).parse(email);const {error}=await supabase.rpc('add_sage_admin',{admin_email:valid});if(error)throw error;},onSuccess:()=>{setEmail('');client.invalidateQueries({queryKey:['admin-roles']});}});
 return <div className="space-y-6"><h2 className="text-3xl font-bold text-primary">Admin Access</h2><Card><CardContent className="p-6 space-y-4"><p>Add an admin using the email on their confirmed SAGE account. They must sign up and verify their email first.</p><form onSubmit={e=>{e.preventDefault();add.mutate();}} className="space-y-3 max-w-md"><Label htmlFor="admin-email">Admin email</Label><Input id="admin-email" type="email" required maxLength={255} value={email} onChange={e=>setEmail(e.target.value)}/><Button disabled={add.isPending}>Add Admin</Button></form>{add.isSuccess&&<p role="status">Admin access granted.</p>}{add.isError&&<p role="alert" className="text-destructive">{add.error.name==='ZodError'?'Enter a valid email.':add.error.message}</p>}{admins.isPending?<p>Loading admin count…</p>:admins.isError?<p role="alert">Unable to load admin count.</p>:<p>{admins.data.length} admin accounts</p>}</CardContent></Card></div>;
}
