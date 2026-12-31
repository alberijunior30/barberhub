import { Header } from "@/components/layouts/Header";
import { HeroSection } from "@/features/home/HeroSection";
import { HowItWorksSection } from "@/features/home/HowItWorksSection";
import { ServicesSection } from "@/features/home/ServicesSection";
import { TeamSection } from "@/features/home/TeamSection";
import { ContactSection } from "@/features/home/ContactSection";
import { Footer } from "@/components/layouts/Footer";
import { AuthActions } from "@/features/auth/AuthActions";
export function Home() {
  const navLinks = [
    { href: "#servicos", Label: "Serviços" },
    { href: "#equipe", Label: "Equipe" },
    { href: "#contato", Label: "Contato" },
  ];

  return (
    <>
      <Header
        links={navLinks}
        actions={<AuthActions/>}
      />

      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <TeamSection />
      <ContactSection
        time="[Dias e horários de atendimento]"
        address="[Rua, número — bairro, cidade]"
      />
      <Footer />
    </>
  );
}
