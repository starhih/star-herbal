import HeroSection from '@/components/home/HeroSection';
import AboutIntroSection from '@/components/home/AboutIntroSection';
import StatisticsSection from '@/components/home/StatisticsSection';
import FeaturedHighlights from '@/components/home/FeaturedHighlights';
import CertificationCarousel from '@/components/home/CertificationCarousel';
import ProductCategories from '@/components/home/ProductCategories';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import AwardsSection from '@/components/home/AwardsSection';
import EventsSection from '@/components/home/EventsSection';
import VideoStory from '@/components/home/VideoStory';
import BlogInsights from '@/components/home/BlogInsights';
import CatalogueDownload from '@/components/home/CatalogueDownload';
import AnalyticsDebug from '@/components/AnalyticsDebug';
import { getPayloadClient } from '@/lib/payload';
import { mapProduct, mapCategory, mapBlogPost, mapBlogCategory } from '@/lib/mappers';
import { productOfTheMonthConfig, newsItems, ProductCategory } from '@/data';

// Force static generation unless we want dynamic updates on every request
// But for Payload integration, we might want revalidation.
export const revalidate = 600; // Revalidate every 10 minutes

export default async function Home() {
  const payload = await getPayloadClient();

  // 1. Fetch Product of the Month
  const { tagline, productId } = productOfTheMonthConfig;
  let productOfTheMonth = null;

  // Try to find the configured product
  const { docs: productDocs } = await payload.find({
    collection: 'products',
    where: { id: { equals: productId } },
    limit: 1
  });

  if (productDocs.length > 0) {
    productOfTheMonth = mapProduct(productDocs[0]);
  } else {
    // Fallback: Fetch the first available product
    const { docs: fallbackDocs } = await payload.find({
      collection: 'products',
      limit: 1
    });
    if (fallbackDocs.length > 0) {
      productOfTheMonth = mapProduct(fallbackDocs[0]);
    }
  }

  // 2. Fetch Product Categories
  // We want to fetch all categories that are "active" or just all
  const { docs: categoryDocs } = await payload.find({
    collection: 'categories',
    pagination: false
  });
  // Filter for top level or specific ones if needed? For now all.
  const categories = categoryDocs.map((c) => mapCategory(c as any)).filter((c): c is ProductCategory => c !== null);

  // 3. Fetch Latest Blog Posts
  const { docs: postDocs } = await payload.find({
    collection: 'blog-posts',
    sort: '-publishedAt',
    limit: 3
  });
  const latestPosts = postDocs.map(mapBlogPost);

  // 4. Fetch Blog Categories for insights
  const { docs: blogCategoryDocs } = await payload.find({
    collection: 'blog-categories',
    pagination: false
  });
  const blogCategories = blogCategoryDocs.map(mapBlogCategory);

  return (
    <>
      <HeroSection />
      <AboutIntroSection />
      <FeaturedHighlights
        product={productOfTheMonth}
        tagline={tagline}
        newsItems={newsItems} // Static for now as requested
      />
      <CertificationCarousel />
      <ProductCategories categories={categories} />
      <WhyChooseUs />
      <AwardsSection />
      <EventsSection />
      <VideoStory />
      <BlogInsights posts={latestPosts} categories={blogCategories} />
      <CatalogueDownload />

      {/* Debug panel - remove in production */}
      {process.env.NODE_ENV === 'development' && <AnalyticsDebug />}
    </>
  );
}
