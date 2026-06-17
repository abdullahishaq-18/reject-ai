"use client";

import { useState } from "react";

import Hero from "@/components/Hero";
import ScenarioInput from "@/components/ScenarioInput";
import ExcuseCard from "@/components/ExcuseCard";
import Footer from "@/components/Footer";

import api from "@/services/api";

export default function Home() {

  const [scenario, setScenario] = useState("");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<any>(null);

  const generateExcuse = async () => {

    if (!scenario.trim()) return;

    setLoading(true);

    try {

      const response = await api.post(
        "/excuses/generate/",
        {
          scenario,
        }
      );

      setResult(response.data);

    } catch (error) {

      console.log(error);

      alert("Something went wrong.");

    }

    setLoading(false);
  };

  return (

    <main className="min-h-screen bg-black text-white">

      <div className="max-w-5xl mx-auto p-10">

        <Hero />

        <ScenarioInput

          scenario={scenario}

          setScenario={setScenario}

          generateExcuse={generateExcuse}

          loading={loading}

        />

        {result && (

          <div className="space-y-8">

            <ExcuseCard

              title="Base Reason"

              text={result.base_reason}

            />

            {Object.entries(
              result.responses
            ).map(

              ([key, value]) => (

                <ExcuseCard

                  key={key}

                  title={key.replace(
                    "_",
                    " "
                  )}

                  text={value as string}

                />

              )

            )}

          </div>

        )}

        <Footer />

      </div>

    </main>

  );
}