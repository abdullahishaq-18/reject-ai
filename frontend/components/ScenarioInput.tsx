interface Props {
  scenario: string;
  setScenario: (value: string) => void;
  generateExcuse: () => void;
  loading: boolean;
}

export default function ScenarioInput({
  scenario,
  setScenario,
  generateExcuse,
  loading,
}: Props) {
  return (
    <div className="mb-12 sm:mb-16">
      <input
        className="w-full rounded-3xl border border-zinc-800 bg-[#0f0f0f] p-5 text-lg text-white outline-none transition duration-300 placeholder:text-zinc-600 hover:border-zinc-700 focus:border-zinc-500 focus:ring-4 focus:ring-white/5 sm:p-6"
        placeholder="What are you avoiding today?"
        value={scenario}
        onChange={(e) => setScenario(e.target.value)}
      />

      <button
        className="mt-6 inline-flex w-full items-center justify-center rounded-3xl bg-white px-10 py-5 font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        onClick={generateExcuse}
        disabled={loading}
        type="button"
      >
        {loading ? "🎲 Summoning excuses..." : "Generate Excuse"}
      </button>
    </div>
  );
}
