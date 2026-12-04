import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { format } from "date-fns";
import type { Tables } from "@/integrations/supabase/types";

interface BlogCardProps {
  post: Tables<"blog">;
  index?: number;
}

const BlogCard = ({ post, index = 0 }: BlogCardProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div whileHover={reduceMotion ? undefined : { y: -8 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="h-full">
      <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
        <div className="portfolio-visual relative flex h-[170px] items-end overflow-hidden p-5" data-tone={index % 3}>
          {post.thumbnail_url ? (
            <img src={post.thumbnail_url} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          ) : (
            <>
              <span className="absolute left-6 top-6 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">Hash Media Blog</span>
              <span className="display-type text-[6rem] leading-none text-primary-foreground/90">{String(index + 1).padStart(2, "0")}</span>
            </>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <time className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{format(new Date(post.publish_date), "MMM d, yyyy")}</time>
          <h3 className="text-2xl font-semibold leading-tight text-foreground transition-colors group-hover:text-electric">{post.title}</h3>
          <p className="mb-5 mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <span className="mt-auto inline-flex items-center justify-between border-t border-border pt-4 text-sm font-bold text-foreground">
            Read article <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogCard;
