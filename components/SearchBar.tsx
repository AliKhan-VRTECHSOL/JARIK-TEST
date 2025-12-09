'use client';

import { useEffect, useState } from 'react';
import { useUserStore } from '@/lib/store';

interface SearchBarProps {
  placeholder: string;
}

export default function SearchBar({ placeholder }: SearchBarProps) {
  const { searchQuery, setSearchQuery } = useUserStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  return (
    <input
      type="text"
      value={localQuery}
      onChange={(e) => setLocalQuery(e.target.value)}
      placeholder={placeholder}
      className="w-full sm:w-64 px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
    />
  );
}

