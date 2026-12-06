import ServicePage, { serviceMetadata } from "@/components/public/ServicePage";

export const metadata = serviceMetadata("web-development");

export default function WebDevelopment() {
  return <ServicePage slug="web-development" />;
}
