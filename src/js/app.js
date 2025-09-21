
import GameSavingLoader from './GameSavingLoader';


 GameSavingLoader.load()
// .then((gameSaving) => console.log(gameSaving), 
// Для упрощения теста мы заменим console.log(gameSaving) на глобальную переменную,
// которую можно вызвать в консоли:
 
 .then((gameSaving) => {
    global.gameSavingResult = gameSaving;
    return gameSaving;
  });
  // Проверка на ошибки излишня, так как у нас есть проверка в GameSavingLoader.js
  // .catch((error) => {
  //   throw new Error(error);
  // });

