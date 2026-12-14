import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
  fetchPriority?: "high" | "low" | "auto";
}

export function ResilientImage({
  src,
  alt,
  className = "h-full w-full object-contain",
  containerClassName = "relative h-full w-full",
  fallbackLabel,
  loading = "lazy",
  width,
  height,
  fetchPriority,
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete) {
      setStatus(el.naturalWidth > 0 ? "loaded" : "error");
    } else {
      setStatus("loading");
    }
  }, [src]);

  return (
    <div className={containerClassName}>
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-zinc-900 via-zinc-800/70 to-black"
        />
      )}

      {status === "error" ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14120d] via-zinc-950 to-black p-4 text-center">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
            <ImageOff className="h-5 w-5" />
          </span>
          <p className="text-xs font-semibold text-gold/90">
            {fallbackLabel || "Preview unavailable"}
          </p>
          <p className="max-w-[200px] truncate text-[10px] text-muted-foreground">{alt}</p>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`${className} transition-opacity duration-300 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
