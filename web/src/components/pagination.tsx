'use client';

import { KeyboardEvent, useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { createQueryUrl } from '@/lib/common';
import { cn } from '@/lib/utils';
import { metaSchema } from "@/shared/common.schemas";
import { z } from 'zod';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { parseAsInteger, useQueryState } from 'nuqs';
interface PaginationProps {
	className?: string;
	meta: z.infer<typeof metaSchema>;
}

export function Pagination({ className, meta }: PaginationProps) {
	// const { createQueryUrl, searchParams, router } = useTableUtils()
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const router = useRouter();
	const t = useTranslations();
	const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
	const [limit, setLimit] = useQueryState(
		'limit',
		parseAsInteger.withDefault(15)
	);

	const handleOnClickPagination = (_page = 1) => {
		setPage(_page);
		const url = createQueryUrl(pathname, searchParams, [
			{ page: _page.toString() },
		]);
		router.push(url);
	};

	const handleOnClickLimit = (_limit: number) => {
		setLimit(_limit);
		setPage(1);
		const url = createQueryUrl(pathname, searchParams, [
			{ limit: _limit.toString(), page: '1' },
		]);
		router.push(url);
	};

	const handleOnChangePage = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleOnClickPagination(parseInt(e.currentTarget.value));
		}
	};

	useEffect(() => {
		if (searchParams) {
			setPage(parseInt(searchParams.get('page') || '1'));
			setLimit(parseInt(searchParams.get('limit') || '10'));
		}
	}, [searchParams, setPage, setLimit]);

	return (
		<div
			className={cn(
				'flex items-center justify-start gap-2 w-full py-9 px-4',
				className
			)}
		>
			<div className='flex items-center gap-2 justify-between w-full'>
				<Button
					className='border-border flex h-9 min-w-[100px] flex-row items-center justify-center text-center text-base disabled:cursor-not-allowed bg-transparent hover:bg-transparent'
					onClick={() => handleOnClickPagination(page > 1 ? page - 1 : 1)}
					disabled={page === 1}
				>
					<ChevronLeftIcon className='w-4 h-4' />
					<p className='relative font-medium capitalize leading-[24px]'>
						{t('pagination.Previous')}
					</p>
				</Button>

				<div className='flex items-center gap-2 italic text-sm'>
					<Input
						type='number'
						className='bg-divider h-9 w-9 rounded-md border-none p-0.5 text-center  [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
						value={page || ''}
						onChange={(e) => setPage(parseInt(e.target.value))}
						onKeyDown={handleOnChangePage}
					/>
					<p>
						<span>of&nbsp;</span>
						<span>{meta.totalPages ? meta.totalPages : 0}</span>
					</p>
				</div>
				<Button
					className='border-border flex h-9 min-w-[100px] flex-row items-center justify-center text-center text-base disabled:cursor-not-allowed bg-transparent hover:bg-transparent'
					onClick={() => handleOnClickPagination(page + 1)}
					disabled={
						meta.totalPages ? (page >= meta.totalPages ? true : false) : false
					}
				>
					<p className='relative font-medium capitalize leading-[24px]'>
						{t('pagination.Next')}
					</p>
					<ChevronRightIcon className='w-4 h-4' />
				</Button>
			</div>
		</div>
	);
}
