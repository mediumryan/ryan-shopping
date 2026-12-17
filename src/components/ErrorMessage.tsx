export default function ErrorMessage({
  message,
}: {
  message: string | undefined;
}) {
  return (
    <span className="text-xs text-destructive">
      {message ? message : '필수 항목입니다.'}
    </span>
  );
}
