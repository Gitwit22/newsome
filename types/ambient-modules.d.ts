declare module 'bun:bundle' {
  export function feature(flag: string): boolean
}

declare module 'react/compiler-runtime' {
  export function c(...args: unknown[]): any
}

declare module '*.md' {
  const content: string
  export default content
}

declare module 'lodash-es/memoize.js' {
  const memoize: <T extends (...args: any[]) => any>(
    fn: T,
    resolver?: (...args: Parameters<T>) => unknown,
  ) => T & {
    cache?: {
      clear?: () => void
    }
  }
  export default memoize
}

declare const Bun: {
  hash(input: string): number | bigint
}
