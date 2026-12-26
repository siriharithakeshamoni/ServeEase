jest.mock('../src/config/prisma', () => ({ $queryRaw: jest.fn(), $disconnect: jest.fn() }))
const request = require('supertest')
const prisma = require('../src/config/prisma')
const app = require('../src/app')

describe('GET /api/health', () => {
  it('reports the database as connected', async () => {
    prisma.$queryRaw.mockResolvedValue([{ ok: 1 }])
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ success: true, data: { status: 'ok', database: 'connected' } })
  })

  it('returns 503 when the database is down', async () => {
    prisma.$queryRaw.mockRejectedValue(new Error('connection refused'))
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(503)
    expect(res.body.success).toBe(false)
  })
})

describe('error handling', () => {
  it('returns JSON 404 for unknown routes', async () => {
    const res = await request(app).get('/api/nope')
    expect(res.status).toBe(404)
    expect(res.body.success).toBe(false)
  })

  it('returns 400 for malformed JSON bodies', async () => {
    const res = await request(app).post('/api/health').set('Content-Type', 'application/json').send('{bad json')
    expect(res.status).toBe(400)
    expect(res.body.message).toMatch(/valid JSON/)
  })
})
