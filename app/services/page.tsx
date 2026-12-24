import { Bulb, PageShell } from "@/components";
import ServiceComponent from "./ServiceComponent";

const Services = () => {
  return (
    <PageShell
      pageKey="services-page"
      decoration={
        <div className="pointer-events-none absolute bottom-0 left-[-6%] z-0 hidden xl:block">
          <Bulb />
        </div>
      }
    >
      <ServiceComponent />
    </PageShell>
  );
};

export default Services;
