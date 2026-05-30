const COLORS = [
  "bg-indigo-500","bg-violet-500","bg-sky-500","bg-emerald-500",
  "bg-rose-500","bg-amber-500","bg-pink-500","bg-teal-500",
];

const Avatar = ({ firstName, lastName }) => {
  const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
  const colorIndex = (firstName.charCodeAt(0) + (lastName.charCodeAt(0) || 0)) % COLORS.length;
  const colorClass = COLORS[colorIndex];

  return (
    <div className={`${colorClass} w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-sm shrink-0`}>
      {initials}
    </div>
  );
};

export default Avatar;