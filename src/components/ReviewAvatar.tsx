type AvatarProps = {
  name: string;
};

export const Avatar = ({ name }: AvatarProps) => {
  const parts = name.split(/\s+/).filter(Boolean);

  let initials = "";

  if (parts.length === 1) {
    initials = parts[0][0];
  } else {
    initials = parts[0][0] + parts[parts.length - 1][0];
  }
  return (
    <div className="shrink-0 h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center font-medium text-orange-700">
      {initials.toUpperCase()}
    </div>
  );
};
