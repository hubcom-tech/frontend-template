import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Column } from "@tanstack/react-table";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { createQueryUrl } from "@/lib/common";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";

interface DataTableColumnHeaderProps<TData, TValue> extends React.HTMLAttributes<HTMLDivElement> {
    column: Column<TData, TValue>
    children: React.ReactNode
}

export default function DataTableColumnHeader<TData, TValue>({ column, children, className }: DataTableColumnHeaderProps<TData, TValue>) {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const router = useRouter()

    // Get current sort state from URL params
    const currentSortBy = searchParams.get('sortBy')
    const currentSortOrder = searchParams.get('sortOrder')
    const getColumnId = (id: string) => {
        return id.replace(/\-/g, '.')
    }
    const isCurrentColumn = currentSortBy === getColumnId(column.id)
    const handleClick = () => {
        // If this column is already being sorted, toggle the order
        // If it's a new column, default to descending
        const newSortOrder = isCurrentColumn
            ? currentSortOrder === 'desc' ? 'asc' : 'desc'
            : 'desc'

        const url = createQueryUrl(pathname, searchParams, [
            { sortBy: `${getColumnId(column.id)}` },
            { page: "1" },
            { sortOrder: newSortOrder }
        ])
        router.push(url)
    }

    if (!column.getCanSort()) {
        return (
            <Button
                variant="link"
                className={cn(
                    "data-[state=open]:bg-accent h-full w-full justify-start rounded-none p-0 text-left text-xs focus-visible:ring-0",
                    className
                )}
            >
                <b className="text-foreground flex-1">{children}</b>
            </Button>
        )
    }
    return (
        <Button
            variant='link'
            className={cn(
                "flex items-center w-full gap-1 text-text-secondary text-xs p-0",
                isCurrentColumn ? "underline" : "",
                className
            )}
            onClick={handleClick}
        >
            {children}
            {isCurrentColumn ? (
                currentSortOrder === 'asc' ? (
                    <ChevronUp className="w-5 h-5" />
                ) : (
                    <ChevronDown className="w-5 h-5" />
                )
            ) : (
                <ChevronsUpDown className="w-5 h-5" />
            )}
        </Button>
    )
}