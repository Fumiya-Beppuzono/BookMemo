const chai = require("chai");
const chaiHttp = require("chai-http");
const { setupServer } = require("../src/server");
const { json } = require("express");

const app = setupServer();
const expect = chai.expect;
chai.use(chaiHttp);

describe("GET /api", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });

  it("should return status 200", async () => {
    const response = await request.get("/api");
    expect(response).to.have.status(200);
  });
});

describe("GET /books", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });

  it("should return status 200", async () => {
    const response = await request.get("/books");
    expect(response).to.have.status(200);
  });

  it("should return book data list", async () => {
    const response = await request.get("/books");
    const books = JSON.parse(response.text).data;
    expect(books).to.be.a("array");
  });

  it("should return all book data list", async () => {
    const response = await request.get("/books");
    const books = JSON.parse(response.text).data;
    console.log(books);
    if (books.length) {
      expect(books[0]).to.be.a("object");
      expect(books[0]).to.has.property("id");
      expect(books[0]).to.has.property("isbn");
      expect(books[0]).to.has.property("title");
      expect(books[0]).to.has.property("author");
      expect(books[0]).to.has.property("Publisher");
    }
  });
});

// describe('POST /api/pokemons/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('should return status 200', async () => {
//     const response = await request.post('/api/pokemons/');
//     expect(response).to.have.status(200);
//   });

//   it('should return new pokemon', async () => {
//     // 最初のポケモンの数
//     const pokeDataCount = pokeData.pokemon.length;
//     // ポケモンを追加
//     const response = await request
//       .post('/api/pokemons/')
//       .send({ name: 'new pokemon' });
//     // 追加後のポケモンデータを取得
//     expect(pokeData.pokemon.length).to.be.not.equal(pokeDataCount);
//   });

//   it('should return new pokemon', async () => {
//     // 最初のポケモン
//     const pokemons = [...pokeData.pokemon];
//     pokemons.push({ name: 'new pokemon' });
//     // ポケモンを追加
//     const response = await request
//       .post('/api/pokemons/')
//       .send({ name: 'new pokemon' });
//     expect(pokeData.pokemon).to.deep.equal(pokemons);
//   });

//   it('should return newPokemon data', async () => {
//     await request.post('/api/pokemons/').send({ id: 200, name: 'new pokemon' });
//     const newPokemonData = await request.get('/api/pokemons/200');
//     const newPokemon = JSON.parse(newPokemonData.text);
//     expect(newPokemon).to.deep.equal({ id: 200, name: 'new pokemon' });
//   });
// });

// describe('PATCH /api/pokemons/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('should return status 404', async () => {
//     const response = await request.patch('/api/pokemons/');
//     expect(response).to.have.status(404);
//   });

//   it('should return  Mewtwo', async () => {
//     const response = await request
//       .patch('/api/pokemons/Mew')
//       .send({ name: 'Mewtwo' });
//     const response2 = await request.get('/api/pokemons/Mewtwo');
//     // console.log(response2.status);
//     const mewTwo = JSON.parse(response2.text);
//     // console.log(mewTwo);
//     const newName = mewTwo.name;
//     expect(newName).to.be.equal('Mewtwo');
//   });
// });

// describe('DELETE /api/pokemons/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('should return status 404', async () => {
//     const response = await request.delete('/api/pokemons/');
//     expect(response).to.have.status(404);
//   });

//   it('should return ID200object delete', async () => {
//     const response = await request.delete('/api/pokemons/200');
//     // console.log(response);
//     const response2 = await request.get('/api/pokemons/200');
//     expect(response2).to.have.status(404);
//   });
// });

// describe('GET /api/pokemons/:idOrName/evolutions', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('should return status 200', async () => {
//     const response = await request.get('/api/pokemons/1/evolutions');
//     expect(response).to.have.status(200);
//   });

//   it('should return status 404', async () => {
//     const response = await request.get('/api/pokemons/200/evolutions');
//     expect(response).to.have.status(404);
//   });

//   it('should return pokemon evolutions', async () => {
//     const response = await request.get('/api/pokemons/1/evolutions');
//     const evolutions = JSON.parse(response.text);
//     expect(evolutions).to.deep.equal([
//       {
//         id: 2,
//         name: 'Ivysaur',
//       },
//       {
//         id: 3,
//         name: 'Venusaur',
//       },
//     ]);
//   });

//   it('should return pokemon evolutions', async () => {
//     const response = await request.get('/api/pokemons/Bulbasaur/evolutions');
//     const evolutions = JSON.parse(response.text);
//     expect(evolutions).to.deep.equal([
//       {
//         id: 2,
//         name: 'Ivysaur',
//       },
//       {
//         id: 3,
//         name: 'Venusaur',
//       },
//     ]);
//   });

//   it('should return pokemon evolutions', async () => {
//     const response = await request.get('/api/pokemons/Venusaur/evolutions');
//     const evolutions = JSON.parse(response.text);
//     expect(evolutions).to.deep.equal([]);
//   });
// });

// describe('GET /api/pokemons/:idOrName/evolutions/previous', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('should return status 200', async () => {
//     const response = await request.get('/api/pokemons/1/evolutions/previous');
//     expect(response).to.have.status(200);
//   });

//   it('should return status 404', async () => {
//     const response = await request.get('/api/pokemons/200/evolutions/previous');
//     expect(response).to.have.status(404);
//   });

//   it('should return pokemon previous evolutions', async () => {
//     const response = await request.get('/api/pokemons/3/evolutions/previous');
//     const previous = JSON.parse(response.text);
//     expect(previous).to.deep.equal([
//       {
//         id: 1,
//         name: 'Bulbasaur',
//       },
//       {
//         id: 2,
//         name: 'Ivysaur',
//       },
//     ]);
//   });

//   it('should return pokemon evolutions', async () => {
//     const response = await request.get(
//       '/api/pokemons/Venusaur/evolutions/previous'
//     );
//     const previous = JSON.parse(response.text);
//     expect(previous).to.deep.equal([
//       {
//         id: 1,
//         name: 'Bulbasaur',
//       },
//       {
//         id: 2,
//         name: 'Ivysaur',
//       },
//     ]);
//   });
// });

// describe('GET /api/types/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('should return status 200', async () => {
//     const response = await request.get('/api/types/');
//     expect(response).to.have.status(200);
//   });

//   it('should return all pokemon types array', async () => {
//     let typesSet = new Set();
//     for (const pokemon of pokeData.pokemon) {
//       if (Array.isArray(pokemon['types'])) {
//         for (const type of pokemon['types']) {
//           typesSet.add(type);
//         }
//       }
//       // console.log(Array.isArray(pokemon.types));
//     }
//     const typesArray = [...typesSet];
//     console.log(typesArray);

//     const response = await request.get('/api/types/');
//     const types = JSON.parse(response.text);
//     expect(types).to.deep.equal(typesArray);
//   });
// });
