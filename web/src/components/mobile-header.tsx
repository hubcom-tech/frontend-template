import { Menu, X } from 'lucide-react';

import { Search } from 'lucide-react';
import { Button } from './ui/button';
import { useEffect, useState } from 'react';
import {
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
	Sheet,
} from './ui/sheet';
import { Input } from './ui/input';
import MobileMenu from './mobile-menu';
import Link from "next/link";
import useDebounce from "@/hooks/use-debouce";
import { Select, SelectTrigger, SelectItem, SelectContent } from "./ui/select";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const locales = [
  { code: "en", name: "English" },
  { code: "vi", name: "Vietnamese" },
  { code: "zh", name: "Chinese" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
].sort((a, b) => a.name.localeCompare(b.name));

export default function MobileHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const debouncedInput = useDebounce(searchQuery, 1000);
  const locale = useLocale() || "en"; // Default to 'en' if locale is undefined
  const currentLocale = locale;
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read query parameters for hiding buttons
  const hideSearch = searchParams?.get("h_search") === "1";
  const hideMenu = searchParams?.get("h_menu") === "1";

  const changeLocale = (newLocale: string) => {
    const currentSearchParams = searchParams.toString();
    const query = currentSearchParams ? `?${currentSearchParams}` : "";
    router.replace(`${pathname}${query}`, { locale: newLocale });
  };

  const handleSearch = async (value: string) => {
    // Implement product search here
    console.log("Searching for:", value);
    setIsLoading(false);
  };

  useEffect(() => {
    handleSearch(debouncedInput);
  }, [debouncedInput]);

  return (
    <div className="flex min-h-[72px] p-3 pt-5 items-center gap-2.5 sticky top-0 left-0 right-0 z-50 bg-background-primary w-full">
      <Link href="/">
        <span className="text-xl font-bold px-4">Template</span>
      </Link>
      <div className="flex-1 flex items-end justify-end gap-2 w-full">
        {/* Search Menu */}
        {!hideSearch && (
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="p-0">
                <Search />
              </Button>
            </SheetTrigger>
            <SheetContent
              data-sidebar="sidebar"
              data-slot="sidebar"
              data-mobile="true"
              className="bg-background-primary text-text-secondary w-full p-0 [&>button]:hidden"
              style={
                {
                  // "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
                } as React.CSSProperties
              }
              side="right"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Search</SheetTitle>
                <SheetDescription>Displays the mobile search.</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col h-full">
                <div className="flex w-full min-h-[72px] p-3 pl-5 items-center gap-2.5">
                  <p className="text-text-primary text-2xl font-semibold ">
                    Search
                  </p>
                  <div className="flex-1 flex gap-2 justify-end items-center">
                    <SheetClose asChild>
                      <div
                        className="flex min-h-9 gap-1 items-center cursor-pointer text-text-primary"
                        onClick={() => {
                          setSearchQuery("");
                        }}
                      >
                        <X size={16} strokeWidth={1.5} />
                        Close
                      </div>
                    </SheetClose>
                  </div>
                </div>
                <div className="flex flex-col items-start flex-1 w-full h-full">
                  <div className="flex px-3 py-0 flex-col justify-center items-start gap-2.5  w-full ">
                    {/* <TokenSearch /> */}
                    <div
                      id="token-search"
                      className="flex w-full rounded-lg border border-border gap-2 items-center px-2 py-1 h-10 "
                    >
                      <Search className="size-5 text-text-secondary" />
                      <Input
                        className="w-full placeholder:text-text-secondary/50 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base text-text-primary selection:text-text-disabled selection:bg-text-primary"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setIsLoading(true);
                        }}
                      />
                    </div>
                  </div>
                  {/* Token list removed */}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        )}
        {!hideSearch && <div className="w-px self-stretch bg-border"></div>}
        {/* Sidebar Menu */}
        <Select onValueChange={changeLocale} value={currentLocale}>
          <SelectTrigger className="text-sm w-16">
            {currentLocale.toUpperCase()}
          </SelectTrigger>
          <SelectContent>
            {locales.map((locale) => (
              <SelectItem key={locale.code} value={locale.code}>
                {locale.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!hideMenu && (
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="flex w-fit justify-center items-center gap-2"
                size="icon"
              >
                <Menu className="w-5 h-5" />
                <p className="text-sm font-medium uppercase">{t("Explore")}</p>
              </Button>
            </SheetTrigger>

            <SheetContent
              data-sidebar="sidebar"
              data-slot="sidebar"
              data-mobile="true"
              className="bg-background-primary text-text-secondary w-full p-0 [&>button]:hidden"
              side="right"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Sidebar</SheetTitle>
                <SheetDescription>
                  Displays the mobile sidebar.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col h-full">
                <div className="flex w-full min-h-[72px] p-3 pl-5 items-center gap-2.5">
                  <p className="text-text-primary text-2xl font-semibold ">
                    {t("Explore")}
                  </p>
                  <div className="flex-1 flex gap-2 justify-end items-center">
                    <SheetClose asChild>
                      <div
                        className="flex min-h-9 gap-1 items-center cursor-pointer text-text-primary"
                        onClick={() => {
                          setSearchQuery("");
                        }}
                      >
                        <X size={16} strokeWidth={1.5} />
                        {t("Close")}
                      </div>
                    </SheetClose>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-6 flex-1 w-full h-full">
                  <div className="flex px-3 py-0 flex-col justify-center items-start gap-2.5  w-full ">
                    <MobileMenu />
                  </div>

                  <div className="flex w-full p-3 flex-col items-end justify-end gap-2 h-full  "></div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        )}
      </div>
    </div>
  );
}
