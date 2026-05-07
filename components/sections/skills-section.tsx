"use client";

import React, { memo } from "react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { KineticMarquee } from "@/components/ui/kinetic-marquee";

import {
  IconCode,
  IconPalette,
  IconDeviceLaptop,
  IconRocket,
  IconBrandThreejs,
  IconApiApp,
} from "@tabler/icons-react";

import { 
  Building2,          // Pour la Conception Architecturale
  Palette,            // Pour le Design d'Espaces
  Settings,           // Pour la Gestion de Projet
  DraftingCompass,    // Pour les Techniques de Construction
  Users,              // Pour la Coordination
  CheckCheck,         // Pour le Contrôle Qualité
  Globe, 
  Home,
  Layers,
  Trees,
  PenTool,
  Briefcase, 
  ShieldCheck, 
  Calculator ,
  Layout, 
  Radio, 
  Cpu,
  Map, 
  ClipboardCheck
} from 'lucide-react';

interface SkillCardProps {
  area?: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

// Skill card with glowing border gradient effect
const SkillCard = memo(function SkillCard({
  area,
  icon,
  title,
  description,
}: SkillCardProps) {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-2xl border border-white/10 p-2 md:rounded-3xl md:p-3 bg-black-50">
        {/* Glowing border gradient effect */}
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={2}
        />
        
        <div
          className={cn(
            "relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-8",
            "bg-gradient-to-br from-white/[0.03] to-transparent"
          )}
        >
          <div className="relative flex flex-1 flex-col justify-between gap-4">
            {/* Icon */}
            <div className="w-fit rounded-xl border border-white/10 bg-white/5 p-3">
              {icon}
            </div>

            {/* Content */}
            <div className="space-y-3">
              <h3 className="font-harmond text-xl md:text-2xl font-bold text-white">
                {title}
              </h3>
              <p className="font-nohemi text-sm md:text-base text-white/50">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
});

export function SkillsSection() {
 const skills = [
  {
    area: "md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]",
    icon: <Home className="h-6 w-6 text-accent-blue" />,
    title: "Architecture & Intérieur",
    description:
      "Conception d'espaces de vie et de travail harmonieux, alliant esthétique contemporaine et optimisation fonctionnelle à Kinshasa.",
  },
  {
    area: "md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]",
    icon: <Palette className="h-6 w-6 text-accent-blue" />,
    title: "Design de Marque",
    description:
      "Création d'identités visuelles et de chartes graphiques cohérentes pour renforcer le positionnement et l'image des entreprises.", 
  },
  {
    area: "md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]",
    icon: <Users className="h-6 w-6 text-accent-blue" />,
    title: "Consultance AGC",
    description:
      "Expertise-conseil stratégique en design et architecture au sein d'Afrika German Consult pour des projets institutionnels et privés.", 
  },
  {
    area: "md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]",
    icon: <Layers className="h-6 w-6 text-accent-blue" />,
    title: "Modélisation 3D",
    description:
      "Production de rendus photoréalistes et d'immersions virtuelles de haute précision pour une visualisation parfaite des projets.", 
  },
  {
    area: "md:[grid-area:3/1/4/7] xl:[grid-area:2/8/3/10]",
    icon: <Trees className="h-6 w-6 text-accent-blue" />,
    title: "Design de Paysage",
    description:
      "Aménagement d'espaces extérieurs et de jardins urbains durables, créant une symbiose entre bâti et environnement naturel.", 
  },
  {
    area: "md:[grid-area:3/7/4/13] xl:[grid-area:2/10/3/13]",
    icon: <PenTool className="h-6 w-6 text-accent-blue" />,
    title: "Direction Créative",
    description:
      "Supervision artistique globale, de l'esquisse initiale à la livraison finale, garantissant l'excellence du concept design.", 
  },
];
  return (
    <section
  id="skills"
  className="relative min-h-screen w-full py-32 md:py-48 bg-black"
>
  <div className="swiss-container relative z-10">
    {/* Section header */}
	  <div className="mb-16 md:mb-24">
	  <div>
		<span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
		  Architecture & Design Global
		</span>
		<h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
		  Services & Savoir-faire
		</h2>
		<p className="font-nohemi text-lg text-white/50 max-w-xl">
		  Une approche créative transversale alliant architecture d'intérieur, 
		  design de marque et aménagement paysager pour concevoir des 
		  expériences spatiales uniques et pérennes en RDC.
		</p>
	  </div>
	</div>

    {/* Skills grid */}
   <ul className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
		  {skills.map((skill) => (
			<SkillCard
			  key={skill.title}
			  icon={skill.icon}
			  title={skill.title}
			  description={skill.description}
			/>
		  ))}
	</ul>
    
    <div className="relative -my-16 md:-my-24 z-0 py-20 overflow-visible">
      <KineticMarquee 
        text="DISPONIBLE POUR COLLABORATIONS — GÉNIE CIVIL & INFRASTRUCTURES — EXPERTISE ARCHITECTURALE — TÉLÉCOMMUNICATIONS — "
        baseVelocity={0.5}
        skewFactor={0.8}
      />
    </div>
    
  </div>
</section>
  );
}
