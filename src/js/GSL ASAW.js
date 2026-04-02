import read from "./reader";

import json from "./parser";


export default class GameSavingLoaderAsAw {
    
   static async load() {
            try {
                const data = await read();      
                const str = await json(data);   
                return JSON.parse(str);         
            } catch (error) {
                throw new Error(`Ошибка загрузки сохранения: ${error}`);
            }
        }
    
}
