import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {currentUser} from "@/lib/auth";
import {db} from "@/lib/db";
const schema=z.object({name:z.string().trim().min(2).max(140),description:z.string().trim().max(2000).optional().nullable(),status:z.enum(["PLANNING","ACTIVE","ON_HOLD","COMPLETED","CANCELLED"]).optional(),startDate:z.coerce.date().optional().nullable(),dueDate:z.coerce.date().optional().nullable()});
export async function GET(){const u=await currentUser();if(!u?.companyId)return NextResponse.json({error:"Authentication required."},{status:401});const projects=await db.project.findMany({where:{ownerId:u.id,companyId:u.companyId},orderBy:{updatedAt:"desc"},include:{_count:{select:{tasks:true}}}});return NextResponse.json({projects});}
export async function POST(req:NextRequest){const u=await currentUser();if(!u?.companyId)return NextResponse.json({error:"Authentication required."},{status:401});const p=schema.safeParse(await req.json());if(!p.success)return NextResponse.json({error:"Enter a valid project name and details."},{status:400});const d=p.data;const project=await db.project.create({data:{...d,name:d.name,description:d.description||null,status:d.status||"PLANNING",companyId:u.companyId,ownerId:u.id}});return NextResponse.json({project},{status:201});}
