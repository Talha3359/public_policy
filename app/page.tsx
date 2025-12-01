import Hero from '@/components/home/Hero';
import NewsSection from '@/components/home/NewsSection';
import TopicsSection from '@/components/home/TopicsSection';
import PublicationsSection from '@/components/home/PublicationsSection';

export default function Home() {
    return (
        <>
            <Hero />
            <TopicsSection />
            <PublicationsSection />
            <NewsSection />
        </>
    );
}
