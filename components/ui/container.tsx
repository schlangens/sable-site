import { cn } from "@/lib/utils";

/** Centered content column. Gutters breathe out toward 1920; content caps at ~1280. */
export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
