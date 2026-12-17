'use client';

import React, { useEffect, useRef, useState } from 'react';
import HeaderMenu from '@/components/Header/HeaderMenu/HeaderMenu';
import HeaderLogo from '@/components/Header/HeaderLogo';
import HeaderSign from '@/components/Header/HeaderSign';
import HeaderNavigation from './HeaderNavigation';

function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const prevScrollY = useRef(0);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY < prevScrollY.current) {
      setIsVisible(true);
    } else if (currentScrollY > 100) {
      setIsVisible(false);
    }

    prevScrollY.current = currentScrollY;
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      className={`sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 text-muted-foreground backdrop-blur transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="page-shell flex flex-col items-start gap-8 pt-4 pb-3">
        <div className="flex w-full items-center justify-between">
          {/* menu */}
          <HeaderMenu />
          {/* logo */}
          <HeaderLogo />
          {/* sign */}
          <HeaderSign />
        </div>
        <HeaderNavigation />
      </div>
    </div>
  );
}

export default React.memo(Header);
