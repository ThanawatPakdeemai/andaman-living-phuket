import { Header } from "@/components/organisms/header";
import { Footer } from "@/components/organisms/footer";

/** Page shell shared by every route: header + main + footer. */
export function MainTemplate({ children, footer = "simple" }: { children: React.ReactNode; footer?: "simple" | "rich" }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer variant={footer} />
    </div>
  );
}
