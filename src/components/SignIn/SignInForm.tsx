'use client';

import Link from 'next/link';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import ErrorMessage from '../ErrorMessage';
import { swalCustomSubmitBtnStyle, textFieldStyle } from '@/lib/design';

type IFormInput = {
  id: string;
  pw: string;
};

export default function SignInForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    Swal.fire({
      text: `Welcome, ${data.id}! This portfolio demo does not require authentication.`,
      icon: 'success',
      customClass: swalCustomSubmitBtnStyle,
    }).then(() => router.push('/'));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-8 flex w-full max-w-sm flex-col gap-4"
    >
      {/* id */}
      <Input
        type="text"
        placeholder="ID"
        className={textFieldStyle}
        {...register('id', { required: true })}
      />
      {errors.id && <ErrorMessage message={errors.id.message} />}
      {/* pw */}
      <Input
        type="password"
        placeholder="PW"
        className={textFieldStyle}
        {...register('pw', { required: true })}
      />
      {errors.pw && <ErrorMessage message={errors.pw.message} />}
      {/* submit button */}
      <Button type="submit" variant="brand" className="mt-2">
        Sign in
      </Button>
      {/* footer ( sign-up / find pw ) */}
      <div className="flex items-center justify-between">
        <Link
          href="sign-up"
          className="text-xs text-muted-foreground underline underline-offset-4 transition-colors duration-300 hover:text-brand"
        >
          Sign up
        </Link>
        <Link
          href="find-pw"
          className="text-xs text-muted-foreground underline underline-offset-4 transition-colors duration-300 hover:text-brand"
        >
          forget your password?
        </Link>
      </div>
    </form>
  );
}
