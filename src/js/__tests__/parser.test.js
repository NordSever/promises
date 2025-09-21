import json from '../parser';

describe('parser', () => {
  let testString;
  let buffer;
  let result;

  beforeEach(async () => {
    testString = 'test data';
    buffer = new ArrayBuffer(testString.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < testString.length; i++) {
      bufferView[i] = testString.charCodeAt(i);
    }

    result = await json(buffer);
  });

  test('должен возвращать строку', () => {
    expect(typeof result).toBe('string');
  });

  test('должен корректно преобразовывать ArrayBuffer в строку', () => {
    expect(result).toBe(testString);
  });
});