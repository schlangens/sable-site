import { cn } from "@/lib/utils";
import { Container } from "./container";

/** Vertical rhythm wrapper for a page section. Optional hairline top divider. */
export function Section({
  className,
  children,
  divider = false,
  bleed = false,
  ...props
}: React.ComponentProps<"section"> & { divider?: boolean; bleed?: boolean }) {
  return (
    <section
      className={cn(
        "relative py-20 sm:py-28 lg:py-36",
        divider && "border-t border-line",
        className,
      )}
      {...props}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
