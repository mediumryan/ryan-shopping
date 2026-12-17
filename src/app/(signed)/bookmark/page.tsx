import BookmarkDeleteBtn from '@/components/Bookmark/BookmarkDeleteBtn';
import BookmarkMoveToCartBtn from '@/components/Bookmark/BookmarkMoveToCartBtn';
import BookmarkTable from '@/components/Bookmark/BookmarkTable';
import BookmarkTotal from '@/components/Bookmark/BookmarkTotal';
import MoveToCart from '@/components/Bookmark/MoveToCart';
import PageTitle from '@/components/common/PageTitle';

export const metadata = {
  title: 'Bookmark',
};

export default function BookmarkPage() {
  return (
    <div className="page-shell relative flex flex-col items-center gap-2 py-12">
      <PageTitle page_category="bookmark" />
      {/* 전체삭제 / 선택삭제 */}
      <BookmarkDeleteBtn />
      {/* 카트 테이블 */}
      <BookmarkTable />
      <p className="my-1 w-full text-right text-xs text-muted-foreground">
        * 상품명을 클릭시 이미지를 확인할 수 있습니다.
      </p>
      {/* 총 개수 및 금액 */}
      <BookmarkTotal />
      <p className="my-1 w-full text-right text-xs text-muted-foreground">
        * 체크된 상품의 정보만 표시됩니다.
      </p>
      {/* 결제하기 버튼 */}
      <BookmarkMoveToCartBtn />
      <MoveToCart />
    </div>
  );
}
