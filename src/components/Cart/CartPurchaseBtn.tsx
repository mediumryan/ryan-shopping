'use client';

import { useRecoilValue } from 'recoil';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import {
  cartTotalCountAtom,
  cartTotalPriceAtom,
  checkedCartAtom,
} from '@/data/cart';
import React from 'react';

function CartPurchaseBtn() {
  const checkedCart = useRecoilValue(checkedCartAtom);
  const totalCount = useRecoilValue(cartTotalCountAtom);
  const totalPrice = useRecoilValue(cartTotalPriceAtom);

  return (
    <div className="w-full flex justify-end mt-12">
      <Dialog>
        <DialogTrigger
          className={`duration-500 origin-bottom ${
            checkedCart.length > 0 && totalCount > 0 ? 'scale-100' : 'scale-0'
          }`}
        >
          <Button variant="brand">결제하기</Button>
        </DialogTrigger>
        <DialogContent className="max-w-[320px]">
          <DialogHeader>
            <DialogTitle>
              <span>결제를 진행하시겠어요?</span>
            </DialogTitle>
          </DialogHeader>
          <DialogDescription className="text-center text-lg font-bold text-brand">
            <span>결제 금액 : {totalPrice.toLocaleString()}KRW</span>
          </DialogDescription>
          <DialogFooter>
            <DialogClose>
              <Button variant="brand">결제</Button>
              <Button variant="ghost">돌아가기</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default React.memo(CartPurchaseBtn);
