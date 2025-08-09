import { nanoid } from 'nanoid';
import dynamic from 'next/dynamic';
import { BoardSkeleton } from '@/components/ui/board-skeleton';

const BoardDetailContainer = dynamic(
  () =>
    import('@/containers/board-detail').then((mod) => mod.BoardDetailContainer),
  {
    loading: () => <BoardSkeleton />,
    ssr: true,
  }
);

export default async function BoardDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const boardSlug = slug || nanoid();

  return <BoardDetailContainer code={boardSlug} />;
}
