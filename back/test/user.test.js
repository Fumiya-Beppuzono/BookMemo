const chai = require("chai");
const chaiHttp = require("chai-http");
const { setupServer } = require("../src/server");
const { json } = require("express");

const app = setupServer();
const expect = chai.expect;
chai.use(chaiHttp);

describe("GET /users", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });

  it("should return status 200", async () => {
    const response = await request.get("/users");
    expect(response).to.have.status(200);
  });

  it("should return users data list", async () => {
    const response = await request.get("/users");
    const users = JSON.parse(response.text).data;
    expect(users).to.be.a("array");
  });

  it("should return all book data list", async () => {
    const response = await request.get("/users");
    const users = JSON.parse(response.text).data;
    // console.log(users);
    if (users.length) {
      expect(users[0]).to.be.a("object");
      expect(users[0]).to.has.property("id");
      expect(users[0]).to.has.property("email");
      expect(users[0]).to.has.property("name");
      expect(users[0]).to.has.property("timestamp");
    }
  });

  //   it("should return find book data", async () => {
  //     const response = await request.get("/users/9784873115658");
  //     const book = JSON.parse(response.text).data;
  //     expect(book).to.be.deep.equal({
  //       id: 1,
  //       isbn: 9784873115658,
  //       title: "リーダブルコード",
  //       author: "Dustin Boswell",
  //       Publisher: "オライリー・ジャバン",
  //     });
  //   });
  // });

  // describe("POST /books", () => {
  //   let request;

  //   before(() => {
  //     request = chai.request(app).keepOpen();
  //   });

  //   after(() => {
  //     request.close();
  //   });

  //   it("should retrun status 409 that isbn already exists", async () => {
  //     const response = await request.post("/books").send({
  //       isbn: 9784873115658,
  //       title: "リーダブルコード",
  //       author: "Dustin Boswell",
  //       Publisher: "オライリー・ジャバン",
  //     });
  //     expect(response).to.have.status(409);
  //   });

  //   it("should retrun created book data", async () => {
  //     const response = await request.post("/books").send({
  //       isbn: 4484888489157,
  //       title: "POSTテスト本",
  //       author: "べっぷちゃん",
  //       Publisher: "TMC出版",
  //     });
  //     // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
  //     const book = await JSON.parse(response.text).data;
  //     // console.log(book);
  //     expect(book).to.be.deep.equal({
  //       isbn: 4484888489157,
  //       title: "POSTテスト本",
  //       author: "べっぷちゃん",
  //       Publisher: "TMC出版",
  //     });
  //   });
  // });

  // describe("DELETE /books", () => {
  //   let request;

  //   before(() => {
  //     request = chai.request(app).keepOpen();
  //   });

  //   after(() => {
  //     request.close();
  //   });

  //   it("should retrun status 404 that isbn not exists", async () => {
  //     const response = await request.delete("/books").send("0000873115658");
  //     expect(response).to.have.status(404);
  //   });

  //   it("should retrun status 200 and deleted book data", async () => {
  //     const response = await request.delete("/books/9784296000180");
  //     expect(response).to.have.status(200);

  //     // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
  //     const book = await JSON.parse(response.text).data;

  //     // console.log(book);
  //     expect(book).to.be.deep.equal({
  //       id: 2,
  //       isbn: 9784296000180,
  //       title: "オブジェクト指向でなぜつくるのか",
  //       author: "平澤 章",
  //       Publisher: "日経BP",
  //     });
  //   });
});
