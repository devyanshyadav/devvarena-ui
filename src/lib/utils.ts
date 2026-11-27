import { cn } from 'cn';

type ClassValue = string | false | null | undefined;
type PartClassValue<State> = ClassValue | ((state: State) => ClassValue);

function partClass<State>(...parts: PartClassValue<State>[]) {
  if (parts.some((part) => typeof part === 'function')) {
    return (state: State) =>
      cn(...parts.map((part) => (typeof part === 'function' ? part(state) : part)));
  }
  return cn(...(parts as ClassValue[]));
}

export { cn, partClass };
