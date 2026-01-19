"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Icons } from "./icons";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import "@rainbow-me/rainbowkit/styles.css";
import { cn } from "@/lib/utils";

import { NEXT_PUBLIC_SHOW_EXPERIMENT_FEATURES_KEY } from "@/lib/env";
import { useDevice } from "@/hooks/use-device";
import { DeviceType } from "@/lib/detect-device";
import { Select, SelectContent, SelectItem, SelectTrigger } from "./ui/select";
import { useTranslations, useLocale } from "next-intl";
import { If } from "./common/if";
import { Link, usePathname } from "@/i18n/navigation";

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

export function AppSidebar() {
  const t = useTranslations();
  const locale = useLocale() || "en"; // Default to 'en' if locale is undefined
  const pathname = usePathname();
  // const router = useRouter();
  const device = useDevice();
  const { open, setOpen } = useSidebar();

  const sidebarData = [
    {
      label: "Management",
      children: [
        {
          label: "Dashboard",
          href: "/",
          isActive: pathname === "/",
          icon: Icons.MarketAnalysis,
        },
        {
          label: "Products",
          href: "/products",
          isActive: pathname === "/products",
          icon: Icons.Exchange01,
        },
        {
          label: "Orders",
          href: "/orders",
          isActive: pathname === "/orders",
          icon: Icons.Coinswap,
        },
      ],
    },
    {
        label: "Settings",
        children: [
            {
                label: "Settings",
                href: "/settings",
                isActive: pathname === "/settings",
                icon: Icons.Settings || Icons.UserGroup,
            }
        ]
    }
  ];
  // const { sidebar } = Config();

  const changeLocale = (newLocale: string) => {
    const currentPath = window.location.pathname;

    const pathSegments = currentPath.split("/").filter(Boolean);

    const localeCodes = ["en", "vi", "zh", "es", "fr", "de", "ru", "ja", "ko"];

    const pathWithoutLocale = pathSegments.filter(
      (segment) => !localeCodes.includes(segment)
    );

    const cleanPath =
      pathWithoutLocale.length > 0 ? "/" + pathWithoutLocale.join("/") : "/";

    const newPath = `/${newLocale}${cleanPath === "/" ? "" : cleanPath}`;

    const searchParams = window.location.search;
    const finalPath = newPath + searchParams;

    window.location.href = finalPath;
  };

  return (
    <Sidebar
      className="flex max-w-[210px] items-start gap-2 shrink-0 self-stretch bg-background-secondary z-50"
      collapsible="offcanvas-icon"
    >
      <div className="flex flex-col flex-1 w-full no-scrollbar overflow-y-auto relative">
        <SidebarHeader className="flex flex-row py-2 px-2 items-center justify-between min-h-[72px]">
          <Link href={`/dashboard`} className="cursor-pointer">
            <span className="text-xl font-bold px-2 py-2">POS System</span>
          </Link>
          <If condition={NEXT_PUBLIC_SHOW_EXPERIMENT_FEATURES_KEY}>
            <Select onValueChange={changeLocale} value={locale}>
              <SelectTrigger className="text-[13px] px-2! py-1! h-8 w-15">
                {locale.toUpperCase()}
              </SelectTrigger>
              <SelectContent>
                {locales.map((localeOption) => (
                  <SelectItem key={localeOption.code} value={localeOption.code}>
                    {localeOption.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </If>
        </SidebarHeader>
        <SidebarContent className="flex flex-col flex-1 align-stretch text-text-secondary px-2">
          {sidebarData.map((item) => (
            <SidebarGroup key={item.label}>
              <SidebarGroupLabel className="text-text-secondary text-xs">
                {item.label}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {item.children.map((child) => (
                    <SidebarMenuItem key={child.label}>
                      <SidebarMenuButton asChild isActive={child.isActive}>
                        <Link
                          href={child.href}
                          className="flex flex-row gap-2 min-h-10 h-10 min-w-40 items-center self-stretch rounded-xl hover:bg-background-tertiary px-2 group/item cursor-pointer"
                        >
                          <child.icon
                            className="data-[active=true]:stroke-text-primary stroke-text-secondary size-5"
                            data-active={child.isActive}
                          />
                          <span className="group-hover/item:text-text-primary text-sm flex-1">
                            {child.label}
                          </span>
                          <ChevronRightIcon
                            className="w-4 h-4 data-[active=true]:block hidden"
                            data-active={child.isActive}
                          />
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}

        </SidebarContent>

        <SidebarFooter className="flex flex-row p-2 items-center justify-between self-stretch w-full gap-1">


          {/* <ModeToggle /> */}
        </SidebarFooter>
      </div>
      {device === DeviceType.DESKTOP && (
        <div
          className={cn(
            "absolute top-1/2 right-0 z-20 cursor-pointer transition-all duration-300 bg-background-secondary ",
            open ? "translate-x-0" : "fixed left-0"
          )}
          onClick={() => setOpen(!open)}
          id="sidebar-trigger"
        >
          <div className="flex relative">
            <div className="custom-shape "></div>
            {open ? (
              <ChevronLeftIcon className="w-4 h-4 absolute top-1/2 right-0 translate-x-4 -translate-y-1/2" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 absolute top-1/2 left-0 -translate-y-1/2" />
            )}
          </div>
        </div>
      )}
    </Sidebar>
  );
}
