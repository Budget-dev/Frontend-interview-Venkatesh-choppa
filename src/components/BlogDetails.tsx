import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "../api/blogs";
import type { Blog } from "../types/blog";

interface BlogDetailsProps {
  blogId: number | null;
}

function BlogDetails({ blogId }: BlogDetailsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => fetchBlogById(blogId as number),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <p className="text-gray-400">
        Select a blog to view details
      </p>
    );
  }

  if (isLoading) {
    return <p>Loading blog details...</p>;
  }

  if (isError || !data) {
    return <p className="text-red-500">Failed to load blog</p>;
  }

  const blog: Blog = data;

  return (
    <div className="space-y-4">
      <img
        src={blog.coverImage}
        alt={blog.title}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h2 className="text-2xl font-bold">{blog.title}</h2>

      <p className="text-sm text-gray-500">
        {blog.category.join(", ")}
      </p>

      <p className="text-gray-700 whitespace-pre-line">
        {blog.content}
      </p>
    </div>
  );
}

export default BlogDetails;
