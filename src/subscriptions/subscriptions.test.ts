import assert from "node:assert/strict";
import { after, test } from "node:test"
import request from 'supertest'
import app from "../app"
import { pool } from "../db/pool";
import { NewSubscription } from "./subscription.schema";
after(()=>pool.end());

const validBody:NewSubscription = {
    userId: 1,
    city: "Berlin",
    metric: "wind",
    direction: "above",
    threshold: 50,
    webhookUrl: "https://example.com",
}
test("DELETE with an invalid id return 400", async ()=>{
    const response = await request(app).delete("/subscriptions/abc")
    assert.equal(response.status,400)
})

test("POST with unknow metric return 400", async ()=>{
    const response = await request(app).post('/subscriptions').send({...validBody, metric:"bar"})
    assert.equal(response.status, 400)
})

test("Empty city return a 400", async ()=>{
    const response = await request(app).post('/subscriptions').send({...validBody, city:''})
    assert.equal(response.status, 400)
})
test("Incomplete URL return 400", async ()=>{
    const response = await request(app).post('/subscriptions').send({...validBody, webhookUrl:'google.com'})
    assert.equal(response.status, 400)
})

test("Only https:// URL works else return 400", async ()=>{
    const response = await request(app).post('/subscriptions').send({...validBody, webhookUrl:'sftp://google.com'})
    assert.equal(response.status, 400)
})

test("ID should be an positive Integer else return 400", async ()=>{
    const response = await request(app).post('/subscriptions').send({...validBody, city:''})
    assert.equal(response.status, 400)
})

test("Unknow ID return 404", async ()=>{
    const response = await request(app).delete('/subscriptions/9999999')
    assert.equal(response.status, 404)
})

test("Broken JSON return a 400", async ()=>{
    const response = await request(app).post('/subscriptions').set("Content-Type", "application/json")
                    .send('{"userId":1,')
    assert.equal(response.status, 400)
})

test("GET Subcriptions return the LIST", async ()=>{
    const response = await request(app).get("/subscriptions")
    assert.ok(Array.isArray(response.body))
})

test("POST with a known city creates an active subscription", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      results: [{ name: "Berlin", latitude: 1.5, longitude: 2.5 }],
    }),
  );

  const response = await request(app).post("/subscriptions").send(validBody);
  assert.equal(response.status, 201);
  assert.equal(response.body.status,'active')
  assert.equal(response.body.latitude, 1.5)

  await request(app).delete(`/subscriptions/${response.body.id}`);
});
test("Open mateo is down", async (t)=>{
    t.mock.method(globalThis,'fetch',async ()=>{
        throw new Error("Network down")
    })
    const response = await request(app).post('/subscriptions').send(validBody)
    assert.equal(response.status,202)
})

test("Wrong city name return 400", async ()=>{
    const response = await request(app).post('/subscriptions').send({...validBody, city:'something'})
    assert.equal(response.status, 400)
})
