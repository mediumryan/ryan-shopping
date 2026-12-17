interface IPageTitleProps {
  page_category: string;
}

export default function PageTitle({ page_category }: IPageTitleProps) {
  return (
    <h2 className="mb-6 text-2xl font-bold italic text-foreground">
      {page_category.toUpperCase()}
    </h2>
  );
}
