import axios from "axios";
import type { Blog } from "../types/blog";

const BASE_URL = "http://localhost:3001/blogs";

export const fetchBlogs = async (): Promise<Blog[]> => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

export const fetchBlogById = async (id: number): Promise<Blog> => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const createBlog = async (blog: Omit<Blog, "id">) => {
  const response = await axios.post(BASE_URL, blog);
  return response.data;
};
