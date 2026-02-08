"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { useLocale } from "@/contexts/LocaleContext";

// This is a comprehensive list based on the files found
const projects = [
  { id: 1, title: "AFICO Plant", category: "Industrial", image: "/images/AFICO-Plant.png" },
  { id: 2, title: "Al Falak Gym Building", category: "Commercial", image: "/images/Al-Falak-Gym-Building.png" },
  { id: 3, title: "Arabian Drilling Company", category: "Industrial", image: "/images/Arabian-Drilling-Company.png" },
  { id: 4, title: "Civil, MEP & Infrastructure Iron Factory", category: "Industrial", image: "/images/Civil,-MEP-&-Infrastructure-Iron-Factory.png" },
  { id: 5, title: "Colonial Chemical Factory", category: "Industrial", image: "/images/Colonial-Chemical-Factory.png" },
  { id: 6, title: "EMDAD Drying", category: "Industrial", image: "/images/EMDAD-Drying.png" },
  { id: 7, title: "MEBCO Factory", category: "Factory", image: "/images/MEBCO-factory.png" },
  { id: 8, title: "Mowasat Jubail Health Center", category: "Healthcare", image: "/images/Mowasat-Jubail-Health-Center.png" },
  { id: 9, title: "Nesto Hyper Market", category: "Commercial", image: "/images/Nesto-Hyper-Market.png" },
  { id: 10, title: "Sheikh Abdallah Al Majdouie Palace", category: "Residential", image: "/images/Sheikh-Abdallah-Al-Majdouie-Palace.png" },
  { id: 11, title: "Sheikh Omar AlMajdouie Palace", category: "Residential", image: "/images/Sheikh-Omar-AlMajdouie-Palace.png" },
  { id: 12, title: "Sulaiman AL Rasheed Mosque", category: "Religious", image: "/images/Sulaiman-AL-Rasheed-Mosque.png" },
  { id: 13, title: "TechnipFMC", category: "Industrial", image: "/images/TechnipFMC.png" },
  { id: 14, title: "Trojena Base", category: "Industrial", image: "/images/Trojena-Base.png" },
  { id: 15, title: "Zeeco Factory Expansion", category: "Factory", image: "/images/ZEECO-Factory-Expansion.png" },
];

const categories = ["All", "Industrial", "Commercial", "Residential", "Healthcare", "Factory", "Religious"];

export default function Projects() {
  const { t } = useLocale();
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <main className="min-h-screen pt-20 bg-slate-50">
      <PageHeader
        title={t("projectsPage.title")}
        subtitle={t("projectsPage.subtitle")}
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${filter === cat
                  ? "bg-pbs-royal text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={project.id}
                className="group relative overflow-hidden rounded-xl bg-gray-200 aspect-[4/3]"
              >
                {/* 
                           Note: Using standard img tag for local development if Next.js Image complains about domains, 
                           but keeping Image component for best practice. 
                           If images are not optimized or missing, fallback style will show.
                         */}
                <div className="absolute inset-0 bg-gray-800 animate-pulse" /> {/* Loading/Fallback */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-pbs-red text-sm font-medium mb-1">{project.category}</span>
                  <h3 className="text-white text-xl font-bold">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
