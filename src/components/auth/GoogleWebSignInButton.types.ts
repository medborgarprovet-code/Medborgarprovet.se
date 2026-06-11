export type GoogleWebSignInButtonProps = {
  label: string;
  disabled?: boolean;
  onSuccess: () => void;
  onError: (message: string) => void;
};
