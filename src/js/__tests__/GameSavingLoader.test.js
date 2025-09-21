import GameSavingLoader from '../GameSavingLoader';
import {GameSaving} from '../GameSavingLoader';
import read from '../reader';
import json from '../parser';


jest.mock('../reader', () => jest.fn());
jest.mock('../parser', () => jest.fn());


describe('GameSavingLoader', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('должен корректно парсить валидные данные', async () => {
    const mockData = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
    
    read.mockResolvedValue('mockBuffer');
    json.mockResolvedValue(mockData);

    const result = await GameSavingLoader.load();

    expect(read).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith('mockBuffer');
    expect(result).toBeInstanceOf(GameSaving);
    expect(result).toEqual({
      id: 9,
      created: 1546300800,
      userInfo: {
        id: 1,
        name: 'Hitman',
        level: 10,
        points: 2000
      }
    });
  });

  test('должен выбрасывать ошибку при невалидном JSON', async () => {
    const invalidJson = 'invalid json';
    
    read.mockResolvedValue('mockBuffer');
    json.mockResolvedValue(invalidJson);

    await expect(GameSavingLoader.load()).rejects.toThrow();
  });

  test('должен выбрасывать ошибку при ошибке в read', async () => {
    read.mockRejectedValue(new Error());
    json.mockResolvedValue('{}');

    await expect(GameSavingLoader.load()).rejects.toThrow();
  });

  test('должен выбрасывать ошибку при ошибке в json', async () => {
    read.mockResolvedValue('mockBuffer');
    json.mockRejectedValue(new Error());

    await expect(GameSavingLoader.load()).rejects.toThrow();
  });
});