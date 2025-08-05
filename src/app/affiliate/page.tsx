import Header from "@/components/header";
import Footer from "@/components/footer";
import AffiliatePage from "@/components/affiliate-page";

export default function Affiliate() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main className="flex-1">
        <AffiliatePage />
      </main>
      <Footer />
    </div>
  );
}
