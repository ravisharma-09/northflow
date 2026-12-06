import ServicePage, { serviceMetadata } from "@/components/public/ServicePage";

export const metadata = serviceMetadata("hire-developer");

export default function HireDeveloper() {
  return <ServicePage slug="hire-developer" />;
}
