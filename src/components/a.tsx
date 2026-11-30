import { useEffect, useState } from 'react';

type User = {
   id: number;
   name: string;
};

export const Users = () => {
   const [users, setUsers] = useState<User[]>([]);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      const controller = new AbortController();
      let cancelled = false;

      fetch('/api/users', { signal: controller.signal })
         .then((response) => response.json())
         .then((data) => {
            if (!cancelled) {
               setUsers(data);
            }
         })
         .catch(() => {
            //we can handle error here, for example set an error state and show a message to the user
         })
         .finally(() => {
            if (!cancelled) {
               setLoading(false); //better be here, just call once, no matter if the request was successful or not
            }
         });

      return () => {
         cancelled = true;
         controller.abort();
      };
   }, []);

   if (loading) return <p>Loading...</p>;

   return (
      <ul>
         {users.map((user) => (
            <li key={user.id}>{user.name}</li>
         ))}
      </ul>
   );
};
