interface PlayerInfoProps {
  name: string;
  elo?: number;
}

export function PlayerInfo({ name, elo }: PlayerInfoProps) {
  return (
    <section className="flex h-10 gap-3 text-white">
      <img
        src="https://avatars.githubusercontent.com/u/105187410?v=4"
        alt={`Avatar ${name}`}
        className="size-10 rounded-sm"
      />
      <div className="flex flex-col">
        <p className="text-sm font-semibold">{name}</p>
        <div className="flex items-center gap-2">
          <img
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Flag_of_Colombia.svg/1280px-Flag_of_Colombia.svg.png"
            alt={`Avatar ${name}`}
            className="size-4 rounded-sm"
          />
          {elo && <p className="text-sm opacity-70">{elo}</p>}
        </div>
      </div>
    </section>
  );
}
