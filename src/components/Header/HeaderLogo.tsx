import Link from 'next/link';

export default function HeaderLogo() {
  return (
    <div>
      <Link
        href="/"
        className="transition-colors duration-300 hover:text-foreground"
      >
        <h3 className="font-display text-2xl font-bold md:text-3xl">
          Ryan Mall
        </h3>
      </Link>
    </div>
  );
}
