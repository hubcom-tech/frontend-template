import z from "zod";
import { CreateBlogSchema, BlogSchema, UpdateBlogSchema } from "./blog.schema";

export type Blog = z.infer<typeof BlogSchema>;
export type CreateBlogDTO = z.infer<typeof CreateBlogSchema>;
export type UpdateBlogDTO = z.infer<typeof UpdateBlogSchema>;
