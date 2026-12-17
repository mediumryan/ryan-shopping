import PageTitle from '@/components/common/PageTitle';
import SignUpForm from '@/components/SignUp/SignUpForm';

export const metadata = {
  title: 'Sign Up',
};

export default function SignUpPage() {
  return (
    <div className="page-shell flex flex-col items-center pt-8 pb-12">
      <PageTitle page_category="sign-up" />
      <SignUpForm />
    </div>
  );
}
