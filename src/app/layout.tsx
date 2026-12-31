import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={
 title:"Lumen Ops | Solar Service Operations",
 description:"Service operations for commercial solar companies in Nigeria.",
 openGraph:{title:"Lumen Ops | Solar Service Operations",description:"Manage customer sites, service alerts, technician coordination and maintenance commitments.",images:[{url:"/preview-light.png",width:1200,height:630,alt:"Lumen Ops workspace preview"}],type:"website"},
 twitter:{card:"summary_large_image",title:"Lumen Ops | Solar Service Operations",description:"Service operations for commercial solar companies in Nigeria.",images:["/preview-light.png"]},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
