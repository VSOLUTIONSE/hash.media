import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import DOMPurify from "dompurify";
import Layout from "@/components/layout/Layout";
import { useBlogPost } from "@/hooks/useBlog";
import { FadeScale, FadeUp } from "@/components/ui/scroll-animation";
import PageHero from "@/components/ui/PageHero";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading, error } = useBlogPost(slug || "");

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto max-w-3xl py-20"><div className="animate-pulse space-y-8"><div className="h-8 w-32 rounded bg-muted" /><div className="h-12 w-full rounded bg-muted" /><div className="aspect-wide rounded-3xl bg-muted" /><div className="h-4 w-3/4 rounded bg-muted" /></div></div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="container py-20"><div className="mx-auto max-w-xl text-center"><h1 className="mb-4 text-4xl font-semibold">Post Not Found</h1><p className="mb-8 text-muted-foreground">The blog post you're looking for doesn't exist or has been removed.</p><Link to="/blog" className="btn-pill-outline"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link></div></div>
      </Layout>
    );
  }

  return (
    <Layout hasHero>
      <PageHero
        eyebrow={format(new Date(post.publish_date), "MMMM d, yyyy")}
        title={<span className="block text-[clamp(2.8rem,6.5vw,6.5rem)]">{post.title}</span>}
        description={post.excerpt || "Practical thinking from the Hash Media Blog."}
      >
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-primary-foreground transition-colors hover:text-aqua"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
      </PageHero>

      <article className="theme-cream py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          {post.thumbnail_url && (
            <FadeScale className="mb-12">
              <div className="overflow-hidden rounded-4xl"><img src={post.thumbnail_url} alt={post.title} className="h-[300px] w-full object-cover object-center md:h-[480px]" /></div>
            </FadeScale>
          )}
          {post.content && (
            <FadeUp delay={0.15}>
              <div className="prose-cream" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }} />
            </FadeUp>
          )}
        </div>
      </article>
    </Layout>
  );
};

export default BlogDetail;
