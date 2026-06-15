import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { createApp } from '../app.js'

let mongod
let app

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())
  app = createApp()
}, 60000)

afterAll(async () => {
  await mongoose.disconnect()
  if (mongod) await mongod.stop()
})

describe('health', () => {
  it('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('ok')
  })
})

describe('journal', () => {
  it('GET /api/journal returns seed posts when empty', async () => {
    const res = await request(app).get('/api/journal')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.posts)).toBe(true)
    expect(res.body.posts.length).toBeGreaterThan(0)
  })

  it('GET /api/journal/:slug returns a known post', async () => {
    const res = await request(app).get(
      '/api/journal/an-introduction-to-selfkind-a-wellness-journey',
    )
    expect(res.status).toBe(200)
    expect(res.body.post.slug).toBe('an-introduction-to-selfkind-a-wellness-journey')
  })

  it('returns 404 for an unknown slug', async () => {
    const res = await request(app).get('/api/journal/does-not-exist')
    expect(res.status).toBe(404)
  })
})

describe('newsletter', () => {
  it('rejects an invalid email', async () => {
    const res = await request(app).post('/api/newsletter').send({ email: 'nope' })
    expect(res.status).toBe(422)
  })

  it('subscribes a valid email and is idempotent', async () => {
    const r1 = await request(app).post('/api/newsletter').send({ email: 'a@b.com' })
    expect(r1.status).toBe(201)
    const r2 = await request(app).post('/api/newsletter').send({ email: 'a@b.com' })
    expect(r2.status).toBe(200)
  })
})

describe('contact', () => {
  it('validates required fields', async () => {
    const res = await request(app).post('/api/contact').send({ name: 'x' })
    expect(res.status).toBe(422)
  })

  it('accepts a valid message', async () => {
    const res = await request(app)
      .post('/api/contact')
      .send({ name: 'Jane', email: 'jane@example.com', message: 'Hello, I have a question.' })
    expect(res.status).toBe(201)
    expect(res.body.id).toBeTruthy()
  })
})

describe('chat', () => {
  it('answers a booking question with an action', async () => {
    const res = await request(app).post('/api/chat').send({ message: 'How do I book?' })
    expect(res.status).toBe(200)
    expect(res.body.reply).toBeTruthy()
    expect(res.body.intent).toBe('booking')
  })

  it('rejects an empty message', async () => {
    const res = await request(app).post('/api/chat').send({ message: '' })
    expect(res.status).toBe(422)
  })
})
