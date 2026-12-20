const chai = require("chai");
const chaiHttp = require("chai-http");
const { setupServer } = require("../src/server");
const { json } = require("express");

const db = require("../src/db");

const app = setupServer();
const expect = chai.expect;
chai.use(chaiHttp);

async function resetDb() {
  await db.migrate.forceFreeMigrationsLock();
  await db.migrate.rollback({ all: true });
  await db.migrate.latest();
  await db.seed.run();
}

// before(async () => {
//   await db.migrate.forceFreeMigrationsLock();
//   await db.migrate.rollback({ all: true });
//   await db.migrate.latest();
//   await db.seed.run();
// });

describe("GET /api", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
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

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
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
    // console.log(books);
    if (books.length) {
      expect(books[0]).to.be.a("object");
      expect(books[0]).to.has.property("id");
      expect(books[0]).to.has.property("isbn");
      expect(books[0]).to.has.property("title");
      expect(books[0]).to.has.property("author");
      expect(books[0]).to.has.property("publisher");
      expect(books[0]).to.has.property("user_id");
    }
  });
});

describe("GET /books/:isbn", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should return status 200", async () => {
    const response = await request.get("/books/9784873115658");
    expect(response).to.have.status(200);
  });

  it("should return find book data", async () => {
    const response = await request.get("/books/9784873115658");
    const book = JSON.parse(response.text).data;
    expect(book).to.be.deep.equal({
      id: 1,
      isbn: "9784873115658",
      title: "リーダブルコード",
      author: "Dustin Boswell",
      publisher: "オライリー・ジャバン",
      user_id: 3,
    });
  });
});

describe("POST /books", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 409 that isbn already exists", async () => {
    const response = await request.post("/books").send({
      isbn: "9784873115658",
      title: "リーダブルコード",
      author: "Dustin Boswell",
      publisher: "オライリー・ジャバン",
      user_id: 3,
    });
    expect(response).to.have.status(409);
  });

  it("should retrun created book data", async () => {
    const response = await request.post("/books").send({
      isbn: "4484888489157",
      title: "POSTテスト本",
      author: "べっぷちゃん",
      publisher: "TMC出版",
      user_id: 1,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const book = await JSON.parse(response.text).data;
    // console.log(book);
    expect(book).to.be.deep.equal({
      isbn: "4484888489157",
      title: "POSTテスト本",
      author: "べっぷちゃん",
      publisher: "TMC出版",
      user_id: 1,
    });
  });
});

describe("DELETE /books", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 404 that isbn not exists", async () => {
    const response = await request.delete("/books/0000873115658");
    expect(response).to.have.status(404);
  });

  it("should retrun status 200 and deleted book data", async () => {
    const response = await request.delete("/books/9784296000180");
    expect(response).to.have.status(200);

    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const book = await JSON.parse(response.text).data;

    // console.log(book);
    expect(book).to.be.deep.equal({
      id: 2,
      isbn: "9784296000180",
      title: "オブジェクト指向でなぜつくるのか",
      author: "平澤 章",
      publisher: "日経BP",
      user_id: 4,
    });
  });
});
