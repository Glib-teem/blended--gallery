import { FiSearch } from 'react-icons/fi';
import toast from 'react-hot-toast';
import style from './Form.module.css';

interface FormProps {
  onSubmit: (query: string) => void;
}

export default function Form({ onSubmit }: FormProps) {
  const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    const form = evt.target as HTMLFormElement;
    const formData = new FormData(form);
    const query = formData.get('search') as string;

    if (query.trim() === '') {
      toast.error('Будь ласка, введіть пошуковий запит');
      return;
    }

    onSubmit(query.trim());
    form.reset();
  };

  return (
    <form
      className={style.form}
      onSubmit={handleSubmit}
    >
      <input
        className={style.input}
        placeholder="What do you want to write?"
        name="search"
        autoFocus
      />

      <button
        className={style.button}
        type="submit"
      >
        <FiSearch size="16px" />
      </button>
    </form>
  );
}
