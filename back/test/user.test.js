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

describe("GET /users", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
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

  it("should return is_publish users data list", async () => {
    const response = await request.get("/users");
    const users = JSON.parse(response.text).data;
    // console.log(users);
    if (users.length) {
      expect(users[0]).to.be.a("object");
      expect(users[0]).to.has.property("id");
      expect(users[0]).to.has.property("name");
      expect(users[0]).to.has.property("is_publish");
      expect(users[0]).to.not.has.property("salt");
      expect(users[0]).to.not.has.property("hashed_password");
    }
  });
});

describe("GET /users/:email", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should return find user id, name and is_publish", async () => {
    const response = await request.get("/users/fumiya@mail.com");
    const user = JSON.parse(response.text).data;
    expect(user).to.be.deep.equal({
      id: 1,
      name: "fumiya",
      is_publish: true,
    });
  });
});

describe("POST /users", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 409 that email already exists", async () => {
    const response = await request.post("/users").send({
      email: "mitsuho@mail.com",
      name: "mitsuho",
      password: "password2",
      is_publish: false,
    });
    expect(response).to.have.status(409);
  });

  it("should return object has name and is_publish not has salt and hashed_password", async () => {
    const response = await request.get("/users");
    const users = JSON.parse(response.text).data;
    // console.log(users);
    if (users.length) {
      expect(users[0]).to.be.a("object");
      expect(users[0]).to.has.property("id");
      expect(users[0]).to.has.property("name");
      expect(users[0]).to.has.property("is_publish");
      expect(users[0]).to.not.has.property("salt");
      expect(users[0]).to.not.has.property("hashed_password");
    }
  });

  it("should retrun created user data", async () => {
    const response = await request.post("/users").send({
      email: "hana@mail.com",
      name: "hana",
      password: "password",
      is_publish: false,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const book = await JSON.parse(response.text).data;
    // console.log(book);
    expect(book).to.be.deep.equal({
      email: "hana@mail.com",
      name: "hana",
      is_publish: false,
    });
  });
});

describe("PUT /users", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("should retrun status 404", async () => {
    const response = await request.put("/users").send({
      email: "fake@mail.com",
      name: "kamaru",
      password: "password3",
      is_publish: true,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    // console.log(memo);
    expect(response).to.have.status(404);
  });

  it("should retrun edited user data", async () => {
    const response = await request.put("/users").send({
      email: "kamaru@mail.com",
      name: "kamaru",
      is_publish: false,
    });
    // responseはオブジェクト、response.textは文字列なので、一旦JSON.parseでオブジェクトにしてからdataを取り出す
    const user = await JSON.parse(response.text).data;
    // console.log(user);
    expect(user).to.be.deep.equal({
      email: "kamaru@mail.com",
      name: "kamaru",
      is_publish: false,
    });
  });
});

describe("DELETE /users/:email", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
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
      email: "genn@mail.com",
      name: "genn",
      is_publish: false,
    });
  });
});
