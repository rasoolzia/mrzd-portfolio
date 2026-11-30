import { useCallback, useEffect, useRef } from 'react';

export const useDebounce = <Args extends unknown[]>(
   callback: (...args: Args) => void,
   delay: number,
) => {
   const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
   const callbackRef = useRef(callback);
   useEffect(() => {
      callbackRef.current = callback;
   });

   const debounced = useCallback(
      (...args: Args) => {
         clearTimeout(timer.current);
         timer.current = setTimeout(() => callbackRef.current(...args), delay);
      },
      [delay],
   );

   useEffect(() => () => clearTimeout(timer.current), []);
   return debounced;
};
