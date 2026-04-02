import sum from '../basic';
import GameSavingLoader from '../GameSavingLoader';
import GameSavingLoaderAsAw from '../GSL ASAW';
import json from '../parser.js';
import read from '../reader.js';

jest.mock('../reader.js');
jest.mock('../parser.js');



test('should sum', () => {
  const result = sum([1, 2, 3]);

  expect(result).toBe(6);
});

/**test('promise test', (done) => {

  GameSavingLoader.load().then((result) => {
    expect(result).toEqual({
      id: 9,
      created: 1546300800,
      userInfo: { id: 1, name: 'Hitman' }
    });
    done();
  });
});*/

beforeEach(() => {  
  jest.clearAllMocks(); 
});


test('promise test (async/await)', async () => {  
  read.mockResolvedValue(Buffer.from(JSON.stringify({
    id: 9,
    created: 1546300800,
    userInfo: { id: 1, name: 'Hitman' }
  })));
  
  json.mockImplementation(data => data.toString())
  const result = await GameSavingLoader.load();  
  expect(result).toEqual({
    id: 9,
    created: 1546300800,
    userInfo: { id: 1, name: 'Hitman' }
  });
});


beforeEach(() => {  
  jest.clearAllMocks(); 
});

test('async await test', async () => {  
  read.mockResolvedValue(Buffer.from(JSON.stringify({
    id: 9,
    created: 1546300800,
    userInfo: { id: 1, name: 'Hitman', level: 10, points: 2000 }
  })));
  
  json.mockImplementation(data => data.toString());

  const result = await GameSavingLoaderAsAw.load();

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

test ('testing resolve read', async() => {
  read.mockResolvedValue(new ArrayBuffer(10));
  const buffer = await read()
  expect(buffer.byteLength).toBe(10)
})

test( 'testing reject read', async() => {
  read.mockRejectedValue(new Error('Файл не найден'));
   await expect(GameSavingLoaderAsAw.load()).rejects.toThrow("Ошибка загрузки сохранения: Error: Файл не найден"); 
});


test( 'testing reject read', async() => {
  read.mockRejectedValue(new Error('Файл не найден'));
   await expect(GameSavingLoader.load()).rejects.toThrow("Ошибка загрузки сохранения: Файл не найден"); 
});