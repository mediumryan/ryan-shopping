import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { HorizontalLine } from './ProductPurchaseInfo';
import { useSetRecoilState } from 'recoil';
import { cartAtom } from '@/data/cart';
import { ProductType } from '@/data/product';
import { moveToPageOpenAtom } from '@/data/common';
import { submitButtonStyle } from '@/lib/design';

interface IAddToCartBtnProps {
  data: ProductType;
  color: string;
  size: string;
  count: number;
  setSubmitStatus: React.Dispatch<React.SetStateAction<string>>;
}

export default function AddToCartBtn({
  data,
  color,
  size,
  count,
  setSubmitStatus,
}: IAddToCartBtnProps) {
  const setCart = useSetRecoilState(cartAtom);
  const setOpen = useSetRecoilState(moveToPageOpenAtom);

  const addToCart = () => {
    setSubmitStatus('cart');
    setOpen(true);
    setCart((preCart) => {
      const newCart = [...preCart];
      // 이미 해당 아이템이 존재한다면 카운트만 증가
      const alreadyExistItem = newCart.findIndex(
        (c) => c.id === data.id && c.color === color && c.size === size
      );

      if (alreadyExistItem !== -1) {
        const updatedItem = {
          ...newCart[alreadyExistItem],
          count: newCart[alreadyExistItem].count + count,
        };
        newCart[alreadyExistItem] = updatedItem;
      }
      // 존재하지 않는다면 새롭게 추가
      else {
        const newItem = {
          id: Number(new Date()),
          name: data.name,
          price: data.price,
          discounted: (1 - data.discounted).toFixed(),
          size: size,
          color: color,
          image_path: data.image_path,
          count: count,
          isChecked: false,
        };
        return [...newCart, newItem];
      }
      return newCart;
    });
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="brand" className={submitButtonStyle}>
          장바구니에 추가
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[320px]">
        <DialogHeader>
          <DialogTitle>장바구니에 추가하시겠어요?</DialogTitle>
          <DialogDescription>추가하려면 OK버튼을 눌러주세요.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 text-sm">
          <div className="grid grid-cols-6">
            <p className="col-span-2 text-muted-foreground">상품명</p>
            <p className="col-span-4 text-foreground">{data.name}</p>
          </div>
          <HorizontalLine />
          <div className="grid grid-cols-6">
            <p className="col-span-2 text-muted-foreground">색상</p>
            <p className="col-span-4 text-foreground">{color}</p>
          </div>
          <HorizontalLine />
          <div className="grid grid-cols-6">
            <p className="col-span-2 text-muted-foreground">사이즈</p>
            <p className="col-span-4 text-foreground">{size}</p>
          </div>
          <HorizontalLine />
          <div className="grid grid-cols-6">
            <p className="col-span-2 text-muted-foreground">개수</p>
            <p className="col-span-4 text-foreground">{count}</p>
          </div>
        </div>
        <DialogFooter>
          <DialogClose>
            <Button variant="brand" className={submitButtonStyle} onClick={addToCart}>
              OK
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
