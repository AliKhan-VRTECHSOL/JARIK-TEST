'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useUserStore } from '@/lib/store';
import { getTranslations, type Locale } from '@/lib/i18n';
import UserTable from '@/components/UserTable';
import SearchBar from '@/components/SearchBar';
import Pagination from '@/components/Pagination';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';

export default function DashboardPage() {
  const params = useParams();
  const locale = (params?.locale as Locale) || 'en';
  const t = getTranslations(locale);
  const { users, filteredUsers, loading, error, fetchUsers, currentPage, itemsPerPage, clearError } =
    useUserStore();

  useEffect(() => {
    if (users.length > 0 && error) {
      clearError();
    }
  }, [users.length, error, clearError]);

  useEffect(() => {
    if (users.length === 0 && !loading) {
      fetchUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  const hasUsers = users.length > 0;
  const shouldShowError = error && !hasUsers && !loading;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
          {!loading && !shouldShowError && (
            <SearchBar placeholder={t.searchPlaceholder} />
          )}
        </div>

        {loading && <LoadingSpinner message={t.loading} />}

        {shouldShowError && (
          <ErrorMessage message={t.error} onRetry={fetchUsers} retryText={t.retry} />
        )}

        {!loading && !shouldShowError && (
          <>
            {currentUsers.length > 0 ? (
              <>
                <UserTable users={currentUsers} translations={t} />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  previousText={t.previous}
                  nextText={t.next}
                  pageText={t.page}
                  ofText={t.of}
                />
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">{t.noUsers}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

