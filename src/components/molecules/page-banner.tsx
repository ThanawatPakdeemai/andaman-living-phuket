import { Icon } from "@/components/atoms/icon";

export function PageBanner({ icon, badge, badgeTone, title, children }: { icon: string; badge: string; badgeTone: "primary" | "secondary"; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-gradient-to-br from-light-primary via-light-tertiary to-light-secondary text-light-on-primary py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-3">
        <div className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-surface-container-lowest ${badgeTone === "primary" ? "text-light-primary" : "text-light-secondary"}`}>
          <Icon name={icon} size={16} />
          <span className="font-label text-label-md">{badge}</span>
        </div>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">{title}</h1>
        <p className="font-body text-body-lg text-light-on-primary-container max-w-2xl text-pretty">{children}</p>
      </div>
    </section>
  );
}
