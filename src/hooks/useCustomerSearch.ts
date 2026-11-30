import type { Customer } from '@/types/customer';
import { useEffect, useState } from 'react';

type Props = { searchInput?: string };
type OutPut = { users: Customer[]; loading: boolean; error: string };

const BASE_URL = 'https://api.mrzd.ir/jsonplaceholder/users';
const DEBOUNCE_DELAY = 1000;

const useDebouncedValue = <T>(value: T, delay: number): T => {
   const [debounced, setDebounced] = useState(value);
   useEffect(() => {
      const timer = setTimeout(() => setDebounced(value), delay);
      return () => clearTimeout(timer);
   }, [value, delay]);
   return debounced;
};

export const useCustomerSearch = ({ searchInput = '' }: Props): OutPut => {
   const debouncedSearch = useDebouncedValue(searchInput, DEBOUNCE_DELAY);
   const query = debouncedSearch.trim();
   const url = query
      ? `${BASE_URL}?name=${encodeURIComponent(query)}`
      : BASE_URL;

   const [result, setResult] = useState<{
      url: string | null;
      users: Customer[];
      error: string;
   }>({ url: null, users: [], error: '' });

   useEffect(() => {
      const controller = new AbortController();
      let ignore = false;

      fetch(url, { signal: controller.signal })
         .then((res) => {
            if (!res.ok) throw new Error(`Response status: ${res.status}`);
            return res.json() as Promise<Customer[]>;
         })
         .then((data) => {
            if (!ignore) setResult({ url, users: data, error: '' });
         })
         .catch((err) => {
            if (ignore || (err instanceof Error && err.name === 'AbortError'))
               return;
            setResult({
               url,
               users: [],
               error:
                  err instanceof Error ? err.message : 'Something went wrong',
            });
         });

      return () => {
         ignore = true;
         controller.abort();
      };
   }, [url]);

   const isCurrent = result.url === url;
   return {
      users: isCurrent ? result.users : [],
      loading: !isCurrent,
      error: isCurrent ? result.error : '',
   };
};
