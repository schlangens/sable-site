import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="mt-5 font-display text-[length:var(--text-display)] font-extrabold leading-none tracking-[-0.03em] text-glow">
        404
      </h1>
      <p className="mt-4 max-w-md text-lead text-ink-dim">
        That trace doesn&rsquo;t exist. The page may have moved, or the link was
        never instrumented.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/" arrow>
          Back home
        </Button>
        <Button href="/platform" variant="outline">
          See the platform
        </Button>
      </div>
    </Container>
  );
}
