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

  it("should return all users data list", async () => {
    const response = await request.get("/users");
    const users = JSON.parse(response.text).data;
    // console.log(users);
    if (users.length) {
      expect(users[0]).to.be.a("object");
      expect(users[0]).to.has.property("id");
      expect(users[0]).to.has.property("email");
      expect(users[0]).to.has.property("name");
      expect(users[0]).to.has.property("salt");
      expect(users[0]).to.has.property("hashed_password");
      expect(users[0]).to.has.property("publish");
      expect(users[0]).to.has.property("created_at");
    }
  });
});

describe("GET /users/:email/:password", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });
  it("should return find user data", async () => {
    const response = await request.get("/users/fumiya@mail.com");
    const user = JSON.parse(response.text).data;
    expect(user).to.be.deep.equal({
      id: 1,
      email: "fumiya@mail.com",
      name: "fumiya",
      salt: "815b07f23e95",
      hashed_password:
        "39ef308b5f5c3b1df9e6b6bfeee6f44cc932db6dd2cbcd787510357eced43f69",
      publish: false,
      created_at: 1797482760000,
    });
  });
});

describe("POST /users", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 409 that email already exists", async () => {
    const response = await request.post("/users").send({
      email: "mitsuho@mail.com",
      name: "mitsuho",
      salt: "789123",
      hashed_password: "password2",
      publish: false,
      created_at: 1797502760000,
    });
    expect(response).to.have.status(409);
  });

  it("should retrun created user data", async () => {
    const response = await request.post("/users").send({
      email: "hana@mail.com",
      name: "hana",
      salt: "9b7755ab7eaa",
      hashed_password:
        "257167f12c5e2d0b62534056481c60d116168573fedb96222d03dece3bbbf0ac",
      publish: false,
      created_at: 1798532760000,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const book = await JSON.parse(response.text).data;
    // console.log(book);
    expect(book).to.be.deep.equal({
      email: "hana@mail.com",
      name: "hana",
      salt: "9b7755ab7eaa",
      hashed_password:
        "257167f12c5e2d0b62534056481c60d116168573fedb96222d03dece3bbbf0ac",
      publish: false,
      created_at: 1798532760000,
    });
  });
});

describe("PUT /users", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 404", async () => {
    const response = await request.put("/users").send({
      email: "fake@mail.com",
      name: "kamaru",
      salt: "456789",
      hashed_password: "password3",
      publish: true,
      created_at: 1798512760000,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    // console.log(memo);
    expect(response).to.have.status(404);
  });

  it("should retrun edited user data", async () => {
    const response = await request.put("/users").send({
      id: 3,
      email: "kamaru@mail.com",
      name: "kamaru",
      salt: "6cf9530a463c",
      hashed_password:
        "e3862d28732fc9f56268c5ca7c0ac97cb2457c2e5640582b21e28aeeac0f8866",
      publish: true,
      created_at: 1798512760000,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const user = await JSON.parse(response.text).data;
    // console.log(user);
    expect(user).to.be.deep.equal({
      id: 3,
      email: "kamaru@mail.com",
      name: "kamaru",
      salt: "6cf9530a463c",
      hashed_password:
        "e3862d28732fc9f56268c5ca7c0ac97cb2457c2e5640582b21e28aeeac0f8866",
      publish: true,
      created_at: 1798512760000,
    });
  });
});

describe("DELETE /users/:email", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 404 that user not exists", async () => {
    const response = await request.delete("/users/fake@mail.com");
    expect(response).to.have.status(404);
  });

  it("should retrun status 200 and deleted user data", async () => {
    const response = await request.delete("/users/genn@mail.com");
    expect(response).to.have.status(200);

    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const user = await JSON.parse(response.text).data;

    // console.log(user);
    expect(user).to.be.deep.equal({
      id: 4,
      email: "genn@mail.com",
      name: "genn",
      salt: "bf8e1aea586b",
      hashed_password:
        "6d3d8025d86c732342d54be562c671015bedd459291933ce21ae1396c133a6dd",
      publish: false,
      created_at: 1797532760000,
    });
  });
});
