'use client';

import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { blogHooks } from "../module/blog.hooks";


interface BlogDeleteButtonProps {
  id: string;
}

export function BlogDeleteButton({ id }: BlogDeleteButtonProps) {
  const router = useRouter();
  const { mutateAsync: deleteBlog } = blogHooks.useDeleteBlog();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      try {
        await deleteBlog(id);
        // In a real app we might want to show a toast here
        router.push("/blog");
        router.refresh();
      } catch (error) {
        console.error(error);
        alert("Failed to delete blog post");
      }
    }
  };

  return (
    <Button variant="destructive" onClick={handleDelete}>
      <Trash2 className="mr-2 h-4 w-4" />
      Delete
    </Button>
  );
}
