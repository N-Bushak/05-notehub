import { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchNotes } from '../../services/noteService';
import css from './App.module.css';
import SearchBox from '../SearchBox/SearchBox';
import { useDebouncedCallback } from 'use-debounce';
import Pagination from '../Pagination/Pagination';
import NoteForm from '../NoteForm/NoteForm';
import Modal from '../Modal/Modal';
import NoteList from '../NoteList/NoteList';

const App: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const perPage = 12;

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1); 
  }, 500);

  const { data, isLoading, isError, isPlaceholderData } = useQuery({
    queryKey: ['notes', page, search],
    queryFn: () => fetchNotes(page, perPage, search),
    placeholderData: keepPreviousData, 
  });

  const notes = data?.notes || [];
  const pageCount = data?.totalPages || 0;

  return (
    <div className={css.app}> 
      <header className={css.toolbar}>
        <SearchBox onSearch={debouncedSearch} />
        
        {pageCount > 1 && (
          <Pagination 
            pageCount={pageCount} 
			currentPage={page}
            onPageChange={(selectedItem) => setPage(selectedItem.selected + 1)} 
          />
		  )}
        
        
        <button 
          type="button" 
          className={css.button} 
          onClick={() => setIsModalOpen(true)}
        >
          Create note +
        </button>
      </header>
      
      <main> 
        <NoteList 
          notes={notes}
          isUpdating={isPlaceholderData}
          isLoading={isLoading} 
          isError={isError} 
        />
      </main>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm onClose={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </div>
  );
};

export default App;