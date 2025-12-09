'use client';

import { User } from '@/lib/store';

interface UserTableProps {
  users: User[];
  translations: {
    name: string;
    email: string;
    phone: string;
    website: string;
    company: string;
    address: string;
  };
}

export default function UserTable({ users, translations }: UserTableProps) {
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden mb-6">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {translations.name}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                {translations.email}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                {translations.phone}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                {translations.company}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                  <div className="text-sm text-gray-500 sm:hidden">{user.email}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
                  <div className="text-sm text-gray-900">{user.email}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap hidden md:table-cell">
                  <div className="text-sm text-gray-900">{user.phone}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap hidden lg:table-cell">
                  <div className="text-sm text-gray-900">{user.company.name}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

