import { useState } from "react";
import BlogList from "./components/BlogList";
import BlogDetails from "./components/BlogDetails";
import CreateBlogForm from "./components/CreateBlogForm";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            CA Monk Blog
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-gray-600">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>
        </div>
      </header>

      {/* Main Layout */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Create Blog */}
        <section className="mb-12">
          <CreateBlogForm />
        </section>

        {/* Content Grid */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Blog List */}
          <aside className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Latest Articles
            </h2>

            <BlogList onSelectBlog={setSelectedBlogId} />
          </aside>

          {/* Blog Details */}
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <BlogDetails blogId={selectedBlogId} />
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;
