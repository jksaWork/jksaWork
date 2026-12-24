"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components";
import { ServiceIntor, serviceData } from "@/constant";

function ServiceComponent() {
  return (
    <>
      <SectionTitle intro={ServiceIntor}>
        What I <span className="text-accent">do</span>
      </SectionTitle>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {serviceData.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
            className="card card-hover group p-6"
          >
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent/[0.15] text-2xl text-accent transition-transform duration-300 group-hover:scale-110">
              {service.icon}
            </div>
            <h2 className="mb-2 text-xl font-semibold">{service.title}</h2>
            <p>{service.description}</p>
          </motion.article>
        ))}
      </div>
    </>
  );
}

export default ServiceComponent;
