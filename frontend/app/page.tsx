"use client";

import { useState } from "react";

import Hero from "@/components/Hero";
import ScenarioInput from "@/components/ScenarioInput";
import ExcuseCard from "@/components/ExcuseCard";
import EmptyState from "@/components/EmptyState";
import Footer from "@/components/Footer";

import api from "@/services/api";

interface ExcuseResult {
  base_reason: string;
  responses: Record<string, string>;
}

export default function Home() {
  const [scenario, setScenario] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExcuseResult | null>(null);

  const generateExcuse = async () => {
    if (!scenario.trim()) return;

    setLoading(true);

    try {
      const response = await api.post("/excuses/generate/", {
        scenario,
      });

      setResult(response.data);
    } catch (error) {
      console.log(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <Hero />

        <ScenarioInput
          scenario={scenario}
          setScenario={setScenario}
          generateExcuse={generateExcuse}
          loading={loading}
        />

        {result ? (
          <div className="space-y-6 sm:space-y-8">
            <ExcuseCard
              title="base_reason"
              text={result.base_reason}
            />

            {Object.entries(result.responses).map(([key, value]) => (
              <ExcuseCard key={key} title={key} text={value as string} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}

        <Footer />
      </div>
    </main>
  );
}
