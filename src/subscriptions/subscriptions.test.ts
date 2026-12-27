import assert from "node:assert/strict";
import { test } from "node:test"
import request from 'supertest'
import app from "../app"

test("DELETE with an invalid id return 400", async ()=>{
    const response = await request(app).delete("/subscriptions/8a")
    assert.equal(response.status,400)
})