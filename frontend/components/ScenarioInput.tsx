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

    <div className="mb-16">

      <input

        className="
        w-full
        p-6
        rounded-3xl
        bg-[#0f0f0f]
        border
        border-zinc-800
        text-lg
        outline-none
        "

        placeholder="What are you avoiding today?"

        value={scenario}

        onChange={(e) =>
          setScenario(e.target.value)
        }

      />

      <button

        className="
        mt-6
        px-10
        py-5
        rounded-3xl
        bg-white
        text-black
        font-semibold
        hover:scale-105
        transition
        "

        onClick={generateExcuse}

      >

        {loading

          ? "Generating..."

          : "Generate Excuse"}

      </button>

    </div>
  );
}
