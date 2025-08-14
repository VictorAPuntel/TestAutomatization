import request from 'superagent'
import { app } from './app'

describe('products', () => {
  it('should list products', async () => {
    const response = await request(app).get('/products')
    expect(response.statusCode).toBe(200)
  })
})
