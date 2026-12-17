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
import { useRecoilState, useSetRecoilState } from 'recoil';
import { ProductType } from '@/data/product';
import { bookmarkAtom } from '@/data/bookmark';
import { IoStar } from 'react-icons/io5';
import { moveToPageOpenAtom } from '@/data/common';
import { useEffect, useState } from 'react';
import { submitButtonStyle } from '@/lib/design';

interface IAddToBookmarkBtnProps {
  data: ProductType;
  color: string;
  size: string;
  count: number;
  setSubmitStatus: React.Dispatch<React.SetStateAction<string>>;
}

export default function AddToBookmarkBtn({
  data,
  color,
  size,
  count,
  setSubmitStatus,
}: IAddToBookmarkBtnProps) {
  const [bookmark, setBookmark] = useRecoilState(bookmarkAtom);
  const setOpen = useSetRecoilState(moveToPageOpenAtom);
  const [iconColor, setIconColor] = useState('text-muted-foreground');

  const addToCart = () => {
    setSubmitStatus('bookmark');
    setOpen(true);
    setBookmark((preBookmark) => {
      const newBookmark = [...preBookmark];
      // 이미 해당 아이템이 존재한다면 카운트만 증가
      const alreadyExistItem = newBookmark.findIndex(
        (b) => b.id === data.id && b.color === color && b.size === size
      );

      if (alreadyExistItem !== -1) {
        const updatedItem = {
          ...newBookmark[alreadyExistItem],
          count: newBookmark[alreadyExistItem].count + count,
        };
        newBookmark[alreadyExistItem] = updatedItem;
      }
      // 존재하지 않는다면 새롭게 추가
      else {
        const newItem = {
          id: Number(new Date()),
          name: data.name,
          price: data.price,
          size: size,
          color: color,
          image_path: data.image_path,
          count: count,
          isChecked: false,
        };
        return [...newBookmark, newItem];
      }

      return newBookmark;
    });
  };

  useEffect(() => {
    if (bookmark.length > 0) {
      const alreadyExistItem = bookmark.findIndex((b) => b.name === data.name);

      if (alreadyExistItem !== -1) {
        setIconColor('text-brand');
      } else {
        setIconColor('text-muted-foreground');
      }
    }
  }, [bookmark]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className={submitButtonStyle}>
          <IoStar className={iconColor} />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[320px]">
        <DialogHeader>
          <DialogTitle>즐겨찾기에 추가하시겠어요?</DialogTitle>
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
