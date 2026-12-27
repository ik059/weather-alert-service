import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getWeather } from './weather.client';

test("Get weather data", async (t)=>{
    t.mock.method(globalThis, "fetch", async () =>
     Response.json({
    current: {
      time: "2026-12-27T08:15",
      temperature_2m: 6,
      wind_speed_10m: 12,
    },
  }),
);
    const weather = await getWeather(52.52437,13.41053)
    assert.deepEqual(weather,{time:"2026-12-27T08:15",
            temperature: 6,
            windSpeed: 12})
})