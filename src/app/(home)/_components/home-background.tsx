function HomeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute start-0 top-0 -z-10 h-[36rem] w-[min(56rem,100vw)] overflow-hidden"
    >
      <div className="absolute -start-24 -top-24 h-[28rem] w-[36rem] rounded-full bg-[radial-gradient(ellipse_at_25%_25%,color-mix(in_oklab,var(--primary)_16%,transparent),color-mix(in_oklab,var(--accent)_10%,transparent)_45%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_25%_25%,color-mix(in_oklab,var(--primary)_22%,transparent),color-mix(in_oklab,var(--accent)_12%,transparent)_45%,transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] bg-[length:24px_24px] [mask-image:radial-gradient(ellipse_70%_70%_at_12%_12%,black_20%,transparent_75%)]" />
    </div>
  );
}

export { HomeBackground };
