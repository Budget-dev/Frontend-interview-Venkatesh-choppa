import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "../api/blogs";
import type { Blog } from "../types/blog";

interface BlogListProps {
  onSelectBlog: (id: number) => void;
}

function BlogList({ onSelectBlog }: BlogListProps) {
  const {
    data: blogs,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Loading blogs…
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Failed to load blogs
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {blogs?.map((blog: Blog) => (
        <div
          key={blog.id}
          onClick={() => onSelectBlog(blog.id)}
          className="group cursor-pointer rounded-xl border bg-card p-4 shadow-sm transition hover:shadow-md"
        >
          <h2 className="text-sm font-semibold leading-tight group-hover:underline">
            {blog.title}
          </h2>

          <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
            {blog.category.join(", ")}
          </p>

          <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
            {blog.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default BlogList;
