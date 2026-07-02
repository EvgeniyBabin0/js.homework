function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function fetchData(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!url) {
        reject(new Error('Некорректный URL'));
        return;
      }

      if (url === 'users') {
        resolve([
          { id: 1, name: 'Анна', email: 'anna@example.com' },
          { id: 2, name: 'Иван', email: 'ivan@example.com' }
        ]);
        return;
      }

      if (url.startsWith('user/')) {
        const userId = Number(url.split('/')[1]);

        resolve({
          id: userId,
          name: userId === 1 ? 'Анна' : 'Иван',
          email: userId === 1 ? 'anna@example.com' : 'ivan@example.com'
        });
        return;
      }

      reject(new Error('Данные не найдены'));
    }, 2000);
  });
}

async function loadUserData() {
  try {
    const users = await fetchData('users');
    console.log('Список пользователей:', users);

    await delay(1000);

    const firstUser = users[0];
    const user = await fetchData(`user/${firstUser.id}`);
    console.log('Первый пользователь:', user);
  } catch (error) {
    console.error('Ошибка:', error.message);
  }
}

loadUserData();