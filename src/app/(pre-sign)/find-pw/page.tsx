import PageTitle from '@/components/common/PageTitle';
import FindPwForm from '@/components/FindPw/FindPwForm';

export const metadata = {
  title: 'Find Password',
};

export default function FindPwPage() {
  return (
    <div className="page-shell flex flex-col items-center pt-8 pb-12">
      <PageTitle page_category="find-pw" />
      <FindPwForm />
    </div>
  );
}
