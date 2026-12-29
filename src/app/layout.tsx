import {siteConfig} from "@/lib/site-config";
import type { Metadata } from "next"; import "./globals.css"; import {Header,Footer} from "@/components/layout/Shell"; import Assistant from "@/features/bitai/Assistant";
const site=siteConfig();
export const metadata:Metadata={metadataBase:new URL(site.origin),robots:{index:site.indexable,follow:site.indexable},title:{default:"BiTFORGE | Technology Is Forged Here",template:"%s | BiTFORGE"},description:"We build technology, bit by bit."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Assistant/></body></html>}
