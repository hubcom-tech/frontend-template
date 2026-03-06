'use client';

import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { blogHooks } from '../hooks/useBlog';

interface BlogDeleteButtonProps {
  id: string;
}

export function BlogDeleteButton({ id }: BlogDeleteButtonProps) {
  const router = useRouter();

  return (
    <Button variant="destructive" onClick={() => { }}>
      <Trash2 className="mr-2 h-4 w-4" />
      Delete
    </Button>
  );
}
