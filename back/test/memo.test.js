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

describe("GET /memos/:bookId", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should return status 200", async () => {
    const response = await request.get("/memos/1");
    expect(response).to.have.status(200);
  });

  it("should return arry", async () => {
    const response = await request.get("/memos/1");
    const memos = JSON.parse(response.text).data;
    expect(memos).to.be.a("array");
  });

  it("should return id1 book memo list", async () => {
    const response = await request.get("/memos/1");
    const memos = JSON.parse(response.text).data;
    // console.log(memos);
    if (memos.length) {
      expect(memos[0]).to.be.a("object");
      expect(memos[0]).to.has.property("id");
      expect(memos[0]).to.has.property("book_id");
      expect(memos[0]).to.has.property("user_id");
      expect(memos[0]).to.has.property("page");
      expect(memos[0]).to.has.property("text");
      expect(memos[0]).to.has.property("created_at");
    }
  });

  it("should retrun status 404 that memo already exists", async () => {
    const response = await request.post("/memos/1/100");
    expect(response).to.have.status(404);
  });
});

describe("POST /memos", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun created memo data", async () => {
    const response = await request.post("/memos").send({
      book_id: 1,
      user_id: 3,
      page: 1000,
      text: "1000page test memo",
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const memo = await JSON.parse(response.text).data;
    // console.log(memo);
    expect(memo).to.be.deep.equal({
      book_id: 1,
      user_id: 3,
      page: 1000,
      text: "1000page test memo",
    });
  });
});

describe("PUT /memos", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 404", async () => {
    const response = await request.put("/memos").send({
      book_id: 10,
      user_id: 1,
      page: 100,
      text: "edited test memo",
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    // console.log(memo);
    expect(response).to.have.status(404);
  });

  it("should retrun edited memo data", async () => {
    const response = await request.put("/memos").send({
      book_id: 1,
      user_id: 3,
      page: 100,
      text: "edited test memo",
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const memo = await JSON.parse(response.text).data;
    // console.log(memo);
    expect(memo).to.be.deep.equal({
      book_id: 1,
      user_id: 3,
      page: 100,
      text: "edited test memo",
    });
  });
});

describe("DELETE /memos/:bookId/:rserId/:page", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 404 that memo not exists", async () => {
    const response = await request.delete("/memos/2/3000");
    expect(response).to.have.status(404);
  });

  it("should retrun status 200 and deleted memo data", async () => {
    const response = await request.delete("/memos/2/4/300");
    expect(response).to.have.status(200);

    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const book = await JSON.parse(response.text).data;

    // console.log(book);
    expect(book).to.be.deep.equal({
      id: 3,
      book_id: 2,
      user_id: 4,
      page: 300,
      text: "300page test memo",
    });
  });
});
