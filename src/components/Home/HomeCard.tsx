'use client';

import { productsAtom, ProductType } from '@/data/product';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRecoilState } from 'recoil';
import { imageBlurDataUrl } from '@/lib/utils';

interface IHomeCardProps {
  filter: string;
  title: string;
}

export default function HomeCard({ filter, title }: IHomeCardProps) {
  const [product, setProduct] = useRecoilState(productsAtom);
  const [data, setData] = useState<ProductType[]>([]);

  useEffect(() => {
    if (filter === 'outer') {
      const newData = product
        .filter((d) => d.category.includes(filter))
        .slice(5, 9);
      setData(newData);
    } else {
      const newData = product
        .filter((d) => d.category.includes(filter))
        .slice(0, 4);
      setData(newData);
    }
  }, []);

  return (
    <div className="group relative grid grid-cols-2 grid-rows-2 items-center h-[360px] overflow-hidden rounded-lg border border-border/60 bg-surface p-2 md:aspect-[2/3] md:h-auto">
      {data.map((item) => {
        return (
          <div key={`home-${title}-${item.id}`} className="relative h-[75%]">
            <Image
              src={item.image_path}
              alt={item.name}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              placeholder="blur"
              blurDataURL={imageBlurDataUrl}
              className="object-contain"
            />
          </div>
        );
      })}
      <Link
        href={`/${filter}`}
        className="absolute inset-0 flex items-center justify-center bg-black/50 text-3xl font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        {title}
      </Link>
    </div>
  );
}
