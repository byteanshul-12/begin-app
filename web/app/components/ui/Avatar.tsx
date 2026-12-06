import avatarFaceUrl from "~/assets/logo/avatar.svg";

interface AvatarProps {
  alt?: string;
  size?: "sm" | "md" | "lg";
  src?: string;
  className?: string;
}

const sizeMap = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-14 h-14",
};

export function Avatar({
  alt = "",
  size = "md",
  src = avatarFaceUrl,
  className = "",
}: AvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      className={[
        "shrink-0 rounded-full object-contain select-none",
        sizeMap[size],
        className,
      ].join(" ")}
    />
  );
}
