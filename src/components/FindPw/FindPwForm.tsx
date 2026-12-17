'use client';

import Link from 'next/link';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { SubmitHandler, useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import ErrorMessage from '../ErrorMessage';
import { useEffect } from 'react';
import { swalCustomSubmitBtnStyle, textFieldStyle } from '@/lib/design';

type IFormInput = {
  id: string;
  pw_key: string;
};

export default function FindPwForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    formState: { errors },
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    setValue('id', '');
    setValue('pw_key', '');
    Swal.fire({
      text: `This portfolio demo does not store password data for ${data.id}.`,
      icon: 'info',
      customClass: swalCustomSubmitBtnStyle,
    });
  };

  useEffect(() => {
    setFocus('id');
  }, []);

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
      {/* pw key */}
      <Input
        type="text"
        placeholder="PW Key"
        className={textFieldStyle}
        {...register('pw_key', { required: true })}
      />
      {errors.pw_key && <ErrorMessage message={errors.pw_key.message} />}
      {/* submit button */}
      <Button type="submit" variant="brand" className="mt-2">
        Find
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
          href="sign-in"
          className="text-xs text-muted-foreground underline underline-offset-4 transition-colors duration-300 hover:text-brand"
        >
          Sign in
        </Link>
      </div>
    </form>
  );
}
