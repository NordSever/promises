import read from '../reader';

test('должен возвращать ArrayBuffer с корректными данными', async () => {
    const result = await read();
    
    expect(result).toBeInstanceOf(ArrayBuffer);
    expect(result.byteLength).toBe(180);
  });
