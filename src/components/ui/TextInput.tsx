const INPUT_BASE =
  "w-full rounded-xl border bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition";
const INPUT_NORMAL =
  "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60";
const INPUT_ERROR = "border-red-400 focus:border-red-500";

type TextInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export function TextInput({ hasError = false, ...props }: TextInputProps) {
  return (
    <input
      {...props}
      className={`${INPUT_BASE} ${hasError ? INPUT_ERROR : INPUT_NORMAL}`}
    />
  );
}
