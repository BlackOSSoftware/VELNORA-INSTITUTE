import Image from "next/image";

export function PlansPersona() {
  return (
    <div className="plans-persona">
      <div className="plans-persona-glow" />
      <Image
        src="/plans-signal-persona.png"
        alt="Smiling 3D advisor holding the Prime Market Solutions signal plans"
        width={1158}
        height={1218}
        className="plans-persona-image"
        sizes="(max-width: 639px) 320px, 520px"
      />
    </div>
  );
}
