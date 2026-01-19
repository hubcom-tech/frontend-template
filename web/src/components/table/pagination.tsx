'use client';

import { KeyboardEvent, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Table } from '@tanstack/react-table';
import { createQueryUrl } from '@/lib/common';
import { cn } from '@/lib/utils';


import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { metaSchema } from "@/shared/common.schemas";
import { z } from 'zod';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
interface DataTablePaginationProps<TData> {
	className?: string;
	table?: Table<TData>;
	meta: z.infer<typeof metaSchema>;
}

export function DataTablePagination<TData>({
	className,
	meta,
}: DataTablePaginationProps<TData>) {
	// const { createQueryUrl, searchParams, router } = useTableUtils()
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const router = useRouter();
	const t = useTranslations();
	const [pageIndex, setPageIndex] = useState(
		parseInt(searchParams.get('page') || '1')
	);
	const [pageSize, setPageSize] = useState(
		parseInt(searchParams.get('limit') || '15')
	);

	const handleOnClickPagination = (_page = 1) => {
		setPageIndex(_page);
		const url = createQueryUrl(pathname, searchParams, [
			{ page: _page.toString() },
		]);
		router.push(url);
	};

	const handleOnClickPageSize = (size: string) => {
		setPageSize(parseInt(size));
		setPageIndex(1);
		const url = createQueryUrl(pathname, searchParams, [
			{ limit: size, page: '1' },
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
			setPageIndex(parseInt(searchParams.get('page') || '1'));
			setPageSize(parseInt(searchParams.get('limit') || '15'));
		}
	}, [searchParams]);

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
					onClick={() =>
						handleOnClickPagination(pageIndex > 1 ? pageIndex - 1 : 1)
					}
					disabled={pageIndex === 1}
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
						value={pageIndex || ''}
						onChange={(e) => setPageIndex(parseInt(e.target.value))}
						onKeyDown={handleOnChangePage}
						// style={{
						//   MozAppearance: "textfield",
						//   WebkitAppearance: "none",
						//   margin: 0,
						// }}
					/>
					<p>
						<span>of&nbsp;</span>
						<span>{meta.totalPages ? meta.totalPages : 0}</span>
					</p>
				</div>
				<Button
					className='border-border flex h-9 min-w-[100px] flex-row items-center justify-center text-center text-base disabled:cursor-not-allowed bg-transparent hover:bg-transparent'
					onClick={() => handleOnClickPagination(pageIndex + 1)}
					disabled={
						meta.totalPages
							? pageIndex >= meta.totalPages
								? true
								: false
							: false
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
