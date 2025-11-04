"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    title: "Founding & Launch",
    company: "FastGuzo — Addis Ababa, Ethiopia",
    period: "Jan 2023 – Present",
    description: [
      "Founded FastGuzo to simplify travel planning across Ethiopia and the region, combining technology with local expertise.",
      "Built a booking platform connecting flights, hotels, and local experiences with transparent pricing.",
      "Established initial airline and hotel partnerships and launched the company’s first public offerings.",
    ],
    technologies: [
      "Booking Engine",
      "Partner Integrations",
      "Payment Processing",
      "Local Partnerships",
    ],
  },
  {
    title: "Domestic & Regional Operations",
    company: "Operations — FastGuzo",
    period: "Jun 2023 – Present",
    description: [
      "Scaled domestic route management and created operational procedures for booking, transfers, and ground logistics.",
      "Onboarded local guides and vetted suppliers to ensure safety and quality across experiences.",
      "Implemented SOPs for cancellations, refunds, and emergency assistance to protect travelers.",
    ],
    technologies: [
      "Route Planning",
      "Supplier Vetting",
      "SOPs & Safety",
      "Operations Dashboard",
    ],
  },
  {
    title: "Corporate Travel & Partnerships",
    company: "Corporate Solutions — FastGuzo",
    period: "Jan 2024 – Present",
    description: [
      "Launched a corporate travel product offering negotiated airline and hotel rates, reporting, and policy compliance.",
      "Integrated expense tools and developed SLAs for enterprise customers.",
      "Secured long-term partnerships with regional carriers and travel suppliers to support business travel programs.",
    ],
    technologies: [
      "Corporate Accounts",
      "Expense Integration",
      "SLA Management",
      "Account Reporting",
    ],
  },
  {
    title: "Customer Experience & Support",
    company: "Support & Experience — FastGuzo",
    period: "Mar 2023 - Present",
    description: [
      "Built a 24/7 multilingual support desk to assist bookings, changes, and travel advisories.",
      "Introduced a customer feedback loop and NPS tracking to continuously improve service delivery.",
      "Implemented training programs for agents to elevate service quality and local knowledge.",
    ],
    technologies: [
      "24/7 Support",
      "CRM & Tickets",
      "NPS Monitoring",
      "Agent Training",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section
      className="min-h-screen bg-background flex items-center py-8 pt-40"
      id="experience"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            003. Experience
          </h2>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Timeline connector */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 to-transparent" />
                )}

                <div className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-blue-500" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-bold">{exp.title}</h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-1" />
                        {exp.period}
                      </div>
                    </div>

                    <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-4">
                      {exp.company}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start"
                        >
                          <ChevronRight className="w-4 h-4 text-blue-500 mt-1 mr-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                    {/*
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                          viewport={{ once: true }}
                          className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div> */}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
