'use client';

import { Badge } from '@/components/ui/badge';
import { ProductType } from '@/data/product';
import Image from 'next/image';
import React, { useState } from 'react';
import { imageBlurDataUrl } from '@/lib/utils';
import { ColorToggle } from './ColorToggle';
import { SizeToggle } from './SizeToggle';
import ProductCounter from './ProductCounter';
import AddToCartBtn from './AddToCartBtn';
import AddToBookmarkBtn from './AddToBookmarkBtn';
import MoveToPage from './MoveToPage';

const subItemWrapperStyle = 'grid grid-cols-12 items-center';

export function HorizontalLine() {
  return <div className="h-px w-full bg-border" />;
}

function ProductPurchaseInfo({ data }: { data: ProductType }) {
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [count, setCount] = useState(0);

  const [submitStatus, setSubmitStatus] = useState('');

  return (
    <>
      {data && (
        <div className="page-shell relative flex flex-col items-center gap-4 md:flex-row md:gap-12">
          {/* 이미지 */}
          <div className="relative h-96 w-full overflow-hidden rounded-lg md:h-[500px] md:min-w-[500px] md:max-w-[500px]">
            <Image
              src={data.image_path}
              alt={data.name}
              fill
              priority
              sizes="(min-width: 768px) 500px, 100vw"
              placeholder="blur"
              blurDataURL={imageBlurDataUrl}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col items-center gap-4">
            {/* 타이틀 */}
            <p className="text-lg font-bold text-foreground">{data.name}</p>
            <HorizontalLine />
            <div className="ml-4 flex w-full flex-col gap-4 text-sm text-muted-foreground">
              {/* 소비자가 */}
              <div className={subItemWrapperStyle}>
                <h4 className="col-span-2">소비자가</h4>
                <p className="col-span-4 line-through italic">
                  {data.price.toLocaleString()} KRW
                </p>
              </div>
              {/* 판매가 */}
              <div className={subItemWrapperStyle}>
                <h4 className="col-span-2">판매가</h4>
                <p className="col-span-4 font-semibold text-brand">
                  {(data.price * (1 - data.discounted)).toLocaleString()} KRW
                </p>
                {data.discounted > 0 && (
                  <Badge variant="discount" className="w-20">
                    {(data.discounted * 100).toFixed()}% OFF
                  </Badge>
                )}
              </div>
              <HorizontalLine />
              {/* 색상 */}
              <div className={subItemWrapperStyle}>
                <h4 className="col-span-2">색상</h4>
                {/* 색상 토글 */}
                <ColorToggle data={data} color={color} setColor={setColor} />
                <input type="hidden" name="color" value={color} />
              </div>
              {/* 사이즈 */}
              <div className={subItemWrapperStyle}>
                <h4 className="col-span-2">사이즈</h4>
                {/* 사이즈 토글 */}
                <SizeToggle data={data} size={size} setSize={setSize} />
                <input type="hidden" name="size" value={size} />
              </div>
              <HorizontalLine />
              {/* 최소 주문량 / 개수 */}
              <div className="flex items-center justify-between">
                <h4 className="text-foreground">최소주문수량 1개 이상</h4>
                {/* 개수 조절 input */}
                <ProductCounter count={count} setCount={setCount} />
                <input type="hidden" name="count" value={count} />
              </div>
              <HorizontalLine />
              {/* 총 가격 / 개수 */}
              <div
                className={`flex origin-left items-center justify-end font-bold text-brand transition-transform duration-300 ${
                  color && size && count > 0 ? 'scale-100' : 'scale-0'
                }`}
              >
                <p>
                  Total :{' '}
                  {(
                    data.price *
                    (1 - data.discounted) *
                    count
                  ).toLocaleString()}{' '}
                  KRW
                </p>
              </div>
              <HorizontalLine />
              {/* 버튼 (장바구니에 추가 / 북마크에 추가) */}
              <div
                className={`flex origin-left items-center justify-end gap-2 transition-transform duration-300 ${
                  color && size && count > 0 ? 'scale-100' : 'scale-0'
                }`}
              >
                <AddToCartBtn
                  data={data}
                  color={color}
                  size={size}
                  count={count}
                  setSubmitStatus={setSubmitStatus}
                />
                <AddToBookmarkBtn
                  data={data}
                  color={color}
                  size={size}
                  count={count}
                  setSubmitStatus={setSubmitStatus}
                />
              </div>
            </div>
          </div>
          <MoveToPage submitStatus={submitStatus} />
        </div>
      )}
    </>
  );
}

export default React.memo(ProductPurchaseInfo);
