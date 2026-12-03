import { strengths } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

const Strengths = () => (
  <section className="mt-28">
    <Reveal>
      <h2 className="section-title">My strength</h2>
      <p className="mt-3 font-semibold">I focus on three things:</p>
    </Reveal>
    <Stagger as="ol" stagger={0.12} className="mt-5 flex flex-col gap-6">
      {strengths.map((s, i) => (
        <StaggerItem as="li" key={s.title}>
          <h3 className="flex items-baseline gap-3 text-[16px] font-medium uppercase">
            <span className="font-mono text-[15px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </h3>
          <p className="mt-2 font-medium text-muted-foreground">{s.description}</p>
        </StaggerItem>
      ))}
    </Stagger>
  </section>
);

export default Strengths;
