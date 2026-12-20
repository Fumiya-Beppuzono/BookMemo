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

describe("GET /auth/:email/:password", () => {
  let request;

  before(async () => {
    request = chai.request(app).keepOpen();
    await resetDb();
  });

  after(() => {
    request.close();
  });

  it("when wrong email should return status 401", async () => {
    const response = await request.get("/auth/fake@mail.com/password");
    expect(response).to.have.status(401);
  });

  it("when wrong password should return status 401", async () => {
    const response = await request.get("/auth/fumiya@mail.com/passworddddddd");
    expect(response).to.have.status(401);
  });

  it("should return status 200", async () => {
    const response = await request.get("/auth/fumiya@mail.com/password");
    expect(response).to.have.status(200);
  });

  it("should return object", async () => {
    const response = await request.get("/auth/fumiya@mail.com/password");
    const users = JSON.parse(response.text).data;
    expect(users).to.be.a("object");
  });

  it("should return user data", async () => {
    const response = await request.get("/auth/fumiya@mail.com/password");
    const user = JSON.parse(response.text).data;
    // console.log(users);
    if (!Object.keys(user).length === 0) {
      expect(user).to.has.property("id");
      expect(user).to.has.property("email");
      expect(user).to.has.property("name");
      expect(user).to.has.property("salt");
      expect(user).to.has.property("hashed_password");
      expect(user).to.has.property("publish");
      expect(user).to.has.property("timestamp");
    }
  });
});
