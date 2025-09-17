import { cn } from "@/lib/utils";

export function Logo(props: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5 font-extrabold", props.className)}>
      <span className="text-xl tracking-tight bg-gradient-to-r from-brand to-brand2 bg-clip-text text-transparent">fast</span>
      <span className="-mt-0.5 inline-flex items-center justify-center rounded-full border border-brand/50 bg-brand/10 px-2.5 py-0.5 leading-none shadow-[0_0_20px_hsl(var(--brand)/0.25)]">
        <span className="text-2xl tracking-widest text-brand">IO</span>
      </span>
    </div>
  );
}
