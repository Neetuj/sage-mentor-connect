import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
export default function PortalLayout({title,description,children}:{title:string;description:string;children:ReactNode}) {
 return <div className="min-h-screen bg-background"><header className="border-b bg-card"><div className="max-w-5xl mx-auto px-4 py-5 flex flex-wrap gap-4 items-center justify-between"><Link to="/" className="text-xl font-bold text-primary">SAGE</Link><nav className="flex gap-2"><Button variant="ghost" asChild><Link to="/">Back to Home</Link></Button><Button variant="outline" asChild><Link to="/volunteer-portal">Volunteer Hours</Link></Button></nav></div></header><main className="max-w-5xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold text-primary">{title}</h1><p className="text-muted-foreground mt-2 mb-8">{description}</p>{children}</main></div>;
}
