import { HeroSection } from '../components/home/HeroSection';
import { CategoryCards } from '../components/home/CategoryCards';
import { BenefitsSection } from '../components/home/BenefitsSection';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { ProPlanTeaser } from '../components/home/ProPlanTeaser';

export function HomePage() {
    return (
        <main>
            <HeroSection />
            <CategoryCards />
            <FeaturedProducts />
            <BenefitsSection />
            <ProPlanTeaser />
        </main>
    );
}
