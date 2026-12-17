import PageTitle from '@/components/common/PageTitle';
import PageWrapper from '@/components/common/PageWrapper';

export const metadata = {
  title: 'Ladies',
};

export default function LadiesPage() {
  const page_category = 'ladies';

  return (
    <div className="page-shell relative flex flex-col justify-center items-center pt-8 pb-12">
      <PageTitle page_category={page_category} />
      <PageWrapper page_category={page_category} />
    </div>
  );
}
