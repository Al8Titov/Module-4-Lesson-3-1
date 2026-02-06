import React from 'react';
import { useFetch } from './useFetch';

function Demo() {
  const { data, isLoading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/posts');

  return (
    <div>
      <button onClick={() => refetch({ params: { _limit: 3 } })}>
        Перезапросить
      </button>

      {isLoading && <p>Загрузка...</p>}
      {error && <p>Произошла ошибка</p>}
      {data && !isLoading && data.map(item => <div key={item.id}>{item.title}</div>)}
    </div>
  );
}

export default Demo;