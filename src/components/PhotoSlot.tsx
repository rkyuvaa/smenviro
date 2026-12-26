import { Camera } from "lucide-react";

interface PhotoSlotProps {
  label: string;
  fileHint: string;
  className?: string;
  dark?: boolean;
}

export function PhotoSlot({
  label,
  fileHint,
  className = "",
  dark = false,
}: PhotoSlotProps) {
  return (
    <div
      role="img"
      aria-label={`Photo needed: ${label}`}
      className={`flex flex-col justify-between rounded-md border-2 border-dashed p-6 ${
        dark
          ? "border-white/25 bg-[#262D29] text-white"
          : "border-[#CBD2CE] bg-[#EFF2F0] text-[#1F2421]"
      } ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#84CC16] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#143D2B]">
          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
          Photo Needed
        </span>
      </div>
      <div className="mt-8">
        <p className="font-semibold leading-snug">{label}</p>
        <p
          className={`mt-1 text-xs ${
            dark ? "text-white/60" : "text-[#525B56]"
          }`}
        >
          Place image at <code className="font-mono">public/{fileHint}</code>
        </p>
      </div>
    </div>
  );
}
