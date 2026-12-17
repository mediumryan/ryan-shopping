import Image from 'next/image';
import React from 'react';
import { Badge } from '../ui/badge';
import { ProductType } from '@/data/product';
import Link from 'next/link';
import { imageBlurDataUrl } from '@/lib/utils';

export default function ItemCard({ item }: { item: ProductType }) {
  return (
    <Link
      href={`/product-detail/${item.id}`}
      className="group flex flex-col justify-center items-center gap-2 overflow-hidden rounded-lg border border-border/60 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-md"
    >
      <div className="relative w-full h-48">
        <Image
          className="object-contain"
          src={item.image_path}
          alt={item.name}
          fill
          sizes="(min-width: 768px) 18.75vw, 50vw"
          placeholder="blur"
          blurDataURL={imageBlurDataUrl}
          loader={({ src }) => src}
        />
        {item.discounted > 0 && (
          <Badge variant="discount" className="absolute right-2 top-2">
            {(item.discounted * 100).toFixed()}%
          </Badge>
        )}
      </div>
      <div className="grid grid-rows-5 justify-center items-center h-28 text-sm text-muted-foreground px-4 pt-2 gap-2">
        <p className="line-clamp-2 max-h-10 font-bold text-foreground">
          {item.name}
        </p>
        <p className="row-span-1 line-through italic">
          {item.price.toLocaleString()} KRW
        </p>
        <p className="row-span-1 font-semibold text-brand">
          {item.discounted
            ? `${(item.price * (1 - item.discounted)).toLocaleString()} KRW`
            : `${item.price.toLocaleString()} KRW`}
        </p>
      </div>
    </Link>
  );
}
