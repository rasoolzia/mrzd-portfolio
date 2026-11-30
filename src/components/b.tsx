import { memo, useCallback, useState } from 'react';

type User = {
   id: number;
   name: string;
};

const UserList = memo(
   ({ users, onSelect }: { users: User[]; onSelect: (id: number) => void }) => {
      console.log('UserList rendered');

      return (
         <ul>
            {users.map((user) => (
               <li key={user.id} onClick={() => onSelect(user.id)}>
                  {user.name}
               </li>
            ))}
         </ul>
      );
   },
);

export const Dashboard = () => {
   const [users] = useState<User[]>([
      { id: 1, name: 'Ali' },
      { id: 2, name: 'Sara' },
   ]);

   const [counter, setCounter] = useState(0);

   const handleSelect = useCallback((id: number) => {
      console.log('Selected:', id);
   }, []);

   return (
      <div>
         <button onClick={() => setCounter((prev) => prev + 1)}>
            Counter: {counter}
         </button>

         <UserList users={users} onSelect={handleSelect} />
      </div>
   );
};
