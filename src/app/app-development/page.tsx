import ServicePage, { serviceMetadata } from "@/components/public/ServicePage";

export const metadata = serviceMetadata("app-development");

export default function AppDevelopment() {
  return <ServicePage slug="app-development" />;
}
