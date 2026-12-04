import Layout from "@/components/layout/Layout";
import { useBlogList } from "@/hooks/useBlog";
import BlogCard from "@/components/blog/BlogCard";
import { StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import PageHero from "@/components/ui/PageHero";

const Blog = () => {
  const { data: posts, isLoading, error } = useBlogList();

  return (
    <Layout hasHero>
      <PageHero eyebrow="Insights & Stories" title={<>The Hash Media<br /><span className="text-spectrum">Blog.</span></>} description="Practical thinking on SEO, paid advertising, websites, social media and measurable growth." />

      <section className="theme-cream py-24 md:py-32">
        <div className="container">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{[...Array(6)].map((_, index) => <div key={index} className="h-[420px] animate-pulse rounded-3xl bg-muted" />)}</div>
          ) : error ? (
            <div className="py-20 text-center text-destructive"><p>Unable to load articles. Please try again later.</p></div>
          ) : posts && posts.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => <StaggerItem key={post.id} className="h-full"><BlogCard post={post} index={index} /></StaggerItem>)}
            </StaggerContainer>
          ) : <p className="py-20 text-center text-muted-foreground">Articles are being loaded.</p>}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
