import { ServiceHero, ProjectBrief } from "@/experiences/services/Shared";
import ServiceDirectory from "@/experiences/services/ServiceDirectory";
import { getPage } from "@/lib/pages";
import "@/experiences/services/services.css";

export const metadata = { title: "Services", description: getPage("/services").summary };

export default function Services() {
  return <div className="bf-services">
    <ServiceHero />
    <ServiceDirectory />
    <ProjectBrief />
  </div>;
}
