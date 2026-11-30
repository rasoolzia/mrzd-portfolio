import { useCustomerSearch } from '@/hooks/useCustomerSearch';
import { useState } from 'react';
import { CustomTable } from './CustomTable';
import { Input } from './Input';

const ShowUsers = () => {
   const [searchInput, setSearchInput] = useState('');
   const { users, loading, error } = useCustomerSearch({ searchInput });

   return (
      <div className="flex flex-col gap-3 py-3">
         <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="border w-full max-w-64"
            placeholder="enter user name for search"
         />
         {searchInput && (
            <p className="text-red-400">searched for {searchInput}</p>
         )}
         <CustomTable
            data={users}
            columns={[
               { key: 'name', title: 'Name' },
               {
                  key: 'email',
                  title: 'Email',
                  render: (value) => (
                     <a
                        href={`mailto:${value}`}
                        className="text-blue-500 hover:underline"
                     >
                        {value}
                     </a>
                  ),
               },
            ]}
            loading={loading}
            error={error}
            emptyState={<p>No users found.</p>}
         />
      </div>
   );
};

export default ShowUsers;
