import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EvalPanel } from "./eval-panel";

/**
 * Homepage hero — asymmetric 7/5 split, animated eval panel bleeding right.
 * The text uses a CSS-only on-load entrance (no JS gating) so the LCP element
 * paints immediately. Below-the-fold sections use the Framer `Reveal` island.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.4] [mask-image:radial-gradient(80%_60%_at_30%_0%,black,transparent)]" />

      <Container className="grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-32 lg:pt-24">
        <div>
          <div className="animate-reveal">
            <Badge variant="signal">
              <span className="size-1.5 rounded-full bg-signal" />
              New · Agent eval suites
            </Badge>
          </div>

          <h1 className="mt-6 font-display text-[length:var(--text-display)] font-extrabold leading-[var(--text-display--line-height)] tracking-[-0.03em] text-ink">

            Ship AI agents
            <br />
            you can trust.
          </h1>

          <p
            className="animate-reveal mt-6 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-ink-dim"
            style={{ animationDelay: "0.12s" }}
          >
            Sable is the eval, tracing, and guardrail layer for production AI. Run
            regression suites on every prompt change, trace every tool call, and
            block bad outputs before they reach a user.
          </p>

          <div
            className="animate-reveal mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.18s" }}
          >
            <Button href="/pricing" size="lg" arrow track={["home", "hero", "cta"]}>
              Start free
            </Button>
            <Button
              href="/platform"
              size="lg"
              variant="outline"
              track={["home", "hero", "secondary"]}
            >
              See the platform
            </Button>
          </div>

          <p
            className="animate-reveal mt-8 font-mono text-xs text-ink-faint"
            style={{ animationDelay: "0.24s" }}
          >
            SOC 2 Type II · Self-host or cloud · No card required
          </p>
        </div>

        <div
          className="animate-reveal lg:-mr-8 xl:-mr-16"
          style={{ animationDelay: "0.1s" }}
        >
          <EvalPanel />
        </div>
      </Container>
    </section>
  );
}
