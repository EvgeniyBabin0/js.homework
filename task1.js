console.log('1. Синхронный код: начало');

setTimeout(() => {
  console.log('4. setTimeout: макрозадача выполнилась после основного кода и Promise');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('3. Promise.then: микрозадача выполнилась раньше setTimeout');
  });

console.log('2. Синхронный код: конец');

// Ожидаемый порядок:
// 1. Синхронный код: начало
// 2. Синхронный код: конец
// 3. Promise.then: микрозадача выполнилась раньше setTimeout
// 4. setTimeout: макрозадача выполнилась после основного кода и Promise