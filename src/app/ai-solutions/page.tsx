import ServicePage, { serviceMetadata } from "@/components/public/ServicePage";

export const metadata = serviceMetadata("ai-solutions");

export default function AiSolutions() {
  return <ServicePage slug="ai-solutions" />;
}
