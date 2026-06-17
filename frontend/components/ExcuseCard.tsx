interface Props {
  title: string;
  text: string;
}

export default function ExcuseCard({
  title,
  text,
}: Props) {

  return (

    <div

      className="
      bg-[#0f0f0f]
      border
      border-zinc-800
      rounded-3xl
      p-8
      hover:border-white
      hover:-translate-y-1
      transition
      "

    >

      <h2 className="text-2xl font-bold mb-4">

        {title}

      </h2>

      <p className="text-zinc-300">

        {text}

      </p>

    </div>

  );
}
