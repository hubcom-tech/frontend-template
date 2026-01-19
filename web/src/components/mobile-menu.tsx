import { Icons } from "./icons";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function MobileMenu() {
  const t = useTranslations();

  const pathName = usePathname();
  const menuData = [
    {
      label: "Management",
      children: [
        {
          label: "Dashboard",
          href: "/",
          icon: Icons.MarketAnalysis, // Using existing icon as placeholder or replace with Lucide
          isActive: pathName === "/",
        },
        {
          label: "Products",
          href: "/products",
          icon: Icons.Exchange01,
          isActive: pathName === "/products",
        },
        {
          label: "Orders",
          href: "/orders",
          icon: Icons.Coinswap,
          isActive: pathName === "/orders",
        },
      ],
    },
    {
      label: "Settings",
      children: [
        {
          label: "Settings",
          href: "/settings",
          icon: Icons.Settings || Icons.UserGroup,
          isActive: pathName === "/settings",
        },
      ],
    },
  ];

  return (
    <>
      {menuData.map((section, index) => (
        <div key={index} className="w-full border-b border-border-secondary">
          <div className="text-text-disabled text-xs font-medium mb-3">
            {section.label}
          </div>
          <div className="grid grid-cols-3 items-start justify-start gap-3 flex-wrap self-stretch mb-6">
            {section.children.map((item, itemIndex) => (
              <Link
                key={itemIndex}
                href={item.href}
                className="flex py-3 min-w-[90px] flex-col items-center gap-1 flex-1"
              >
                <item.icon
                  data-active={item.isActive}
                  className="data-[active=true]:text-text-primary text-text-secondary size-5"
                />
                <p
                  data-active={item.isActive}
                  className="data-[active=true]:text-text-primary text-text-secondary text-center text-sm font-medium"
                >
                  {item.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
