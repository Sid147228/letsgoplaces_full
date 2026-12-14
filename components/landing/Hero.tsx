"use client";

import Button from "@/components/ui/Button";
import { Sparkles, ArrowRight, PlayCircle } from "lucide-react";
import { signIn } from "next-auth/react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-32 text-center">
      <div className="max-w-3xl mx-auto px-6">

        <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-full text-sm mb-6">
          <Sparkles size={16} />
          Hidden-gem itinerary planning · mock build
        </div>

        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Quick, simple hidden-gem trips
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Build an editable day-by-day UK itinerary around your pace, budget and interests. This internal version uses dummy responses.
        </p>

        <div className="flex justify-center gap-4">
          <Button onClick={() => location.href="/plan"}>
            Start Planning Free <ArrowRight size={18} />
          </Button>

          <Button className="bg-white text-black border hover:bg-gray-100">
            <PlayCircle size={18} /> See sample trips
          </Button>
        </div>
      </div>
    </section>
  );
}
