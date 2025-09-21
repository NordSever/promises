  import '../app';
  import GameSavingLoader from '../GameSavingLoader';



test('GameSavingLoader должен успешно загружать игровое сохранение', () => {
  
  return GameSavingLoader.load().then(gameSaving => {
    
    expect(gameSaving).toBeDefined();
    expect(typeof gameSaving).toBe('object');
    expect(global.gameSavingResult).toEqual(gameSaving);
  });
});

