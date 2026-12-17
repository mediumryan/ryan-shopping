'use client';

import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import ErrorMessage from '../ErrorMessage';
import { useEffect } from 'react';
import { swalCustomSubmitBtnStyle, textFieldStyle } from '@/lib/design';

type IFormInput = {
  name: string;
  id: string;
  pw: string;
  pw_check: string;
  pw_key: string;
};

export default function SignUpForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setFocus,
    formState: { errors },
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    reset();
    Swal.fire({
      text: `Thanks, ${data.name}! This portfolio demo does not store accounts.`,
      icon: 'success',
      customClass: swalCustomSubmitBtnStyle,
    }).then(() => router.push('/'));
  };

  useEffect(() => {
    setFocus('name');
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-8 flex w-full max-w-sm flex-col gap-4"
    >
      {/* name */}
      <Input
        type="text"
        placeholder="Name"
        className={textFieldStyle}
        {...register('name', { required: true })}
      />
      {errors.name && <ErrorMessage message={errors.name.message} />}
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
      {/* pw check */}
      <Input
        type="password"
        placeholder="PW Check"
        className={textFieldStyle}
        {...register('pw_check', {
          required: true,
          validate: (value) =>
            value === watch('pw') || '값이 일치하지 않습니다.',
        })}
      />
      {errors.pw_check && <ErrorMessage message={errors.pw_check.message} />}
      {/* pw key */}
      <Input
        type="text"
        placeholder="The key for finding password"
        className={textFieldStyle}
        {...register('pw_key', { required: true })}
      />
      {errors.pw_key && <ErrorMessage message={errors.pw_key.message} />}
      {/* submit button */}
      <Button type="submit" variant="brand" className="mt-2">
        Sign Up
      </Button>
    </form>
  );
}
