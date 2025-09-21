
  import read from './reader';
  import json from './parser';
  
  export class GameSaving {
    constructor(data) {
      this.id = data.id;
      this.created = data.created;
      this.userInfo = data.userInfo;
    }
  }

  export default class GameSavingLoader {
    static load() {
      return read()
      .then(json)
      .then(jsonString => {
        const parsedData = JSON.parse(jsonString);
          return new GameSaving({
              id: parsedData.id,
              created: parsedData.created,
              userInfo: {
                id: parsedData.userInfo.id,
                name: parsedData.userInfo.name,
                level: parsedData.userInfo.level,
                points: parsedData.userInfo.points,
              }
            })
        
      })
      // .then(JSON.parse)
      .catch(e => {
        throw new Error(e.message);
      }) 
      
    }
  }
  