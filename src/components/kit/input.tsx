import { TextInput, type TextInputProps } from 'react-native';
import { cn } from './cn';
import { theme } from '@/theme';

export function Input({
  className,
  style,
  ...props
}: TextInputProps & { className?: string }) {
  return (
    <TextInput
      placeholderTextColor="#7b8794"
      className={cn(
        'h-11 w-full rounded-xl border border-input/80 bg-card px-3 text-base text-foreground shadow-card',
        className,
      )}
      style={[theme.shadow.sm, style]}
      {...props}
    />
  );
}

export function Textarea({
  className,
  style,
  ...props
}: TextInputProps & { className?: string }) {
  return (
    <TextInput
      multiline
      textAlignVertical="top"
      placeholderTextColor="#7b8794"
      className={cn(
        'min-h-[96px] w-full rounded-xl border border-input/80 bg-card px-3 py-2 text-base text-foreground shadow-card',
        className,
      )}
      style={[theme.shadow.sm, style]}
      {...props}
    />
  );
}
