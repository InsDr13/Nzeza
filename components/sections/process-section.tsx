"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function ProcessSection() {
 const timelineData = [
  {
    title: "01",
    date: "Immersion & Idéation",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Concept & Vision Spatiale
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Chaque projet naît d'une compréhension profonde de vos besoins. J'explore les volumes et les usages pour définir une direction artistique qui harmonise l'architecture et l'identité.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Analyse du site et du contexte urbain </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Définition de la charte conceptuelle et esthétique </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Esquisses préliminaires et zonage fonctionnel </li>
        </ul>
      </div>
    ),
  },
  {
    title: "02",
    date: "Conception & Détails",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Design Intérieur & Branding
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          C'est ici que le concept prend vie. Je développe les détails de l'aménagement intérieur et de l'image de marque pour créer un univers cohérent et immersif.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Plans d'aménagement et choix des matériaux </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Création d'identités visuelles et de marques </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Design de mobilier et détails de menuiserie </li>
        </ul>
      </div>
    ),
  },
  {
    title: "03",
    date: "Visualisation & 3D",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Modélisation & Immersion
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Je produis des rendus photoréalistes pour vous permettre de vous projeter avant même le premier coup de pioche. La 3D devient un outil de décision stratégique.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Modélisation 3D haute fidélité (SketchUp) </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Rendus immersifs et ambiances lumineuses </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Conception de paysages et d'environnements extérieurs </li>
        </ul>
      </div>
    ),
  },
  {
    title: "04",
    date: "Direction & Livraison",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Suivi de Création & Qualité
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          J'assure la supervision artistique de la mise en œuvre. Mon rôle est de garantir que l'exécution finale respecte scrupuleusement l'intention créative et les standards d'excellence.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Accompagnement et conseil en tant que consultant AGC </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Contrôle de l'esthétique et de la conformité design </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Réception des travaux et mise en valeur finale </li>
        </ul>
      </div>
    ),
  },
];
  return (
    <section
	  id="process"
	  className="relative min-h-screen w-full py-32 md:py-48 bg-black"
	>
	  {/* Background gradient */}
	  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent" />

	  <div className="swiss-container relative z-10">
		{/* Section header */}
		<div className="mb-16 md:mb-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
		  <div>
			<span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
			  Vision & Alchimie Créative
			</span>
			<h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
			  Mon Processus
			</h2>
			<p className="font-nohemi text-lg text-white/50 max-w-xl">
			  Une méthodologie holistique qui fusionne architecture, design d'intérieur et identité de marque, 
			  transformant chaque concept abstrait en un environnement tangible, immersif et 
			  chargé de sens.
			</p>
		  </div>
		</div>

		{/* Timeline */}
		<Timeline data={timelineData} />
	  </div>
	</section>
  );
}
