import { navigationData } from '@/data/header';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function HeaderNavigation() {
  const pathName = usePathname();

  return (
    <nav className="flex flex-wrap gap-4">
      {navigationData.map((data) => {
        return (
          <div
            key={`navigation-${data.id}`}
            className="group text-xs md:text-sm"
          >
            <Link
              href={`/${data.value}`}
              className="italic transition-colors duration-300 group-hover:text-foreground"
            >
              {data.value.toUpperCase()}
            </Link>
            {pathName === `/${data.value}` && (
              <div className="h-[2px] w-full bg-muted-foreground transition-colors duration-300 group-hover:bg-foreground" />
            )}
          </div>
        );
      })}
    </nav>
  );
}
