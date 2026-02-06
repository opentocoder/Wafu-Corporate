"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type ServiceItem = { title: string; description: string; image: string };

export function Services({ services }: { services: ServiceItem[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="bg-shironeri py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="writing-vertical-rl writing-vertical-rl-responsive font-mincho text-2xl tracking-[0.3em] text-sumi md:text-3xl" style={{ lineHeight: 2 }}>
            事業内容
          </h2>
          <div className="gold-separator" />
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: /^https?:\/\//.test(service.image) ? `url('${service.image.replace(/['"\\()]/g, "")}')` : undefined }}
                />
              </div>

              {/* Text */}
              <div className="mt-4">
                <h3 className="font-mincho text-base tracking-[0.15em] text-sumi transition-colors group-hover:text-shu">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-[2] tracking-wider text-sumi/60">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
