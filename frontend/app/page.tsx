"use client";

import { useState } from "react";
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
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen p-10 max-w-3xl mx-auto">

      <h1 className="text-5xl font-bold mb-8">
        ❌ Rejectify
      </h1>

      <input
        className="border w-full p-4 rounded-lg"
        placeholder="What are you saying no to?"
        value={scenario}
        onChange={(e) => setScenario(e.target.value)}
      />

      <button
        className="mt-4 px-6 py-3 rounded-lg border"
        onClick={generateExcuse}
      >
        {loading ? "Generating..." : "Generate Excuse"}
      </button>

      {result && (

        <div className="mt-10 space-y-6">

          <div>

            <h2 className="font-bold text-2xl">
              Base Reason
            </h2>

            <p>{result.base_reason}</p>

          </div>

          {Object.entries(result.responses).map(
            ([key, value]) => (

              <div
                key={key}
                className="border p-4 rounded-lg"
              >

                <h3 className="font-bold capitalize">

                  {key.replace("_", " ")}

                </h3>

                <p>{value as string}</p>

              </div>

            )
          )}

        </div>

      )}

    </main>
  );
}
