type Props = {
  selected: string;
  onSelect: (cls: string) => void;
};

export default function CharacterFilter({ selected, onSelect }: Props) {
  const classes = ["All", "Fighter", "Wizard", "Rogue", "Paladin", "Cleric", "Ranger", "Bard"];
  return (
    <div className="flex flex-wrap gap-2 mb-4 justify-center">
      {classes.map(cls => (
        <button
          key={cls}
          onClick={() => onSelect(cls)}
          className={`px-3 py-1 rounded ${selected===cls ? "bg-yellow-600 text-black" : "bg-gray-700 text-gray-200"}`}
        >
          {cls}
        </button>
      ))}
    </div>
  );
}
