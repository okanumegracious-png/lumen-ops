import Link from "next/link";
import {redirect} from "next/navigation";
import {currentUser} from "@/lib/auth";
import {db} from "@/lib/db";
export default async function Dashboard(){
 const u=await currentUser();if(!u)redirect("/login");if(u.role==="PLATFORM_ADMIN")redirect("/admin");
 const companyId=u.companyId!;
 const [sites,alerts,jobs,techs,projects,tasks]=await Promise.all([
  db.site.count({where:{companyId,status:"ACTIVE"}}),
  db.alert.count({where:{companyId,status:"OPEN"}}),
  db.serviceTicket.count({where:{companyId,status:{in:["OPEN","ASSIGNED","IN_PROGRESS"]}}}),
  db.technician.count({where:{companyId,available:true}}),
  db.project.count({where:{companyId,ownerId:u.id}}),
  db.task.count({where:{companyId,ownerId:u.id,status:{not:"DONE"}}})
 ]);
 return <main className="shell"><header className="topbar"><Link className="brand" href="/">LUMEN <span>OPS</span></Link><div className="top-actions"><Link href="/sites">Sites</Link><Link href="/projects">Projects</Link><Link href="/tasks">Tasks</Link><Link href="/profile">Profile</Link><span>{u.company?.name}</span><span>{u.name}</span><form action="/api/logout" method="post"><button className="btn secondary">Sign out</button></form></div></header><section className="wrap"><div className="eyebrow">Operations overview</div><h1>Good day, {u.name.split(" ")[0]}.</h1><p>{u.company?.name} workspace</p><div className="grid" style={{marginTop:28}}><div className="metric"><strong>{sites}</strong><span>Active sites</span></div><div className="metric"><strong>{alerts}</strong><span>Open alerts</span></div><div className="metric"><strong>{jobs}</strong><span>Active service jobs</span></div><div className="metric"><strong>{techs}</strong><span>Available technicians</span></div><div className="metric"><strong>{projects}</strong><span>My projects</span></div><div className="metric"><strong>{tasks}</strong><span>My open tasks</span></div></div><div className="actions" style={{marginTop:24}}><Link className="btn" href="/projects">My projects</Link><Link className="btn secondary" href="/tasks">My tasks</Link><Link className="btn secondary" href="/profile">Profile settings</Link></div><div className="panel" style={{marginTop:24}}><h2>Workspace foundation</h2><p>Your company operations remain company-scoped. Projects and tasks are additionally private to your individual account, including their API endpoints.</p><div className="notice">Live telemetry is not connected. Alert metrics will populate as service alerts are recorded or a monitoring provider is integrated.</div></div></section></main>;
}