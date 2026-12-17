import PageTitle from '@/components/common/PageTitle';
import SignInForm from '@/components/SignIn/SignInForm';

export const metadata = {
  title: 'Sign In',
};

export default function SignInPage() {
  return (
    <div className="page-shell flex flex-col items-center pt-8 pb-12">
      <PageTitle page_category="sign-in" />
      <SignInForm />
    </div>
  );
}
