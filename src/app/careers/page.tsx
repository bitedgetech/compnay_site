import Header from "@/components/header";
import Footer from "@/components/footer";
import CareersPage from "@/components/careers-page";

export default function Careers() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main className="flex-1">
        <CareersPage />
      </main>
      <Footer />
    </div>
  );
}
