import Hero from '@/components/Hero';
import PlanClosedNotice from '@/components/PlanClosedNotice';
// import Mechanism from '@/components/Mechanism'; // 「最短で成績が伸びる仕組み」詳細検討中のため一時非表示（復活時はこの行と <Mechanism /> のコメントを外す）
import ThinkingProcess from '@/components/ThinkingProcess';
import Philosophy from '@/components/Philosophy';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
// import Approach from '@/components/Approach'; // Mechanism に統合のため非表示
import Flow from '@/components/Flow';
import Profile from '@/components/Profile';
import Testimonials from '@/components/Testimonials';
import ReportSample from '@/components/ReportSample';
// import Delto from '@/components/Delto'; // 一時非表示
import PricingCompare from '@/components/PricingCompare';
import Plans from '@/components/Plans';
import LastSpurtPack from '@/components/LastSpurtPack';
import CtaSection from '@/components/CtaSection';
import FAQ from '@/components/FAQ';
import News from '@/components/News';
import ContactForm from '@/components/ContactForm';
import FloatingCta from '@/components/FloatingCta';

export default function Home() {
  return (
    <>
      <Hero />
      <PlanClosedNotice />
      {/* <Mechanism /> 「最短で成績が伸びる仕組み」詳細検討中のため一時非表示 */}
      <ThinkingProcess />
      <Philosophy />
      <Stats />
      <Services />
      {/* <Delto /> 一時非表示 */}
      <ReportSample />
      {/* <Approach /> 「最短で成績が伸びる仕組み」(Mechanism) に統合のため非表示 */}
      <Flow />
      <Profile />
      <Testimonials />
      <PricingCompare />
      <Plans />
      <LastSpurtPack />
      <CtaSection />
      <FAQ />
      <News />
      <ContactForm />
      <FloatingCta />
    </>
  );
}
