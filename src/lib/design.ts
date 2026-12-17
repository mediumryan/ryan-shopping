/**
 * 앱 전체가 공유하는 스타일 토큰.
 * 색상/모서리/여백은 globals.css의 CSS 변수와 tailwind.config.ts에서만 정의하고,
 * 컴포넌트는 이 파일의 클래스 조합을 재사용합니다.
 */

/** 밑줄형 텍스트 필드 (로그인 / 회원가입 / 비밀번호 찾기) */
export const textFieldStyle =
  'h-10 rounded-none border-0 border-b-2 border-input bg-transparent px-2 focus-visible:border-brand focus-visible:ring-0';

/** 다이얼로그 안에서 같은 폭을 쓰는 확인/취소 버튼 */
export const submitButtonStyle = 'w-32';

/** SweetAlert 팝업 공통 스타일 */
export const swalCustomSubmitBtnStyle = {
  confirmButton: 'bg-transparent text-sm font-medium text-muted-foreground',
  popup: 'w-[320px] rounded-lg font-sans',
};
