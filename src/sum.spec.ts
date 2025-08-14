import { sum } from './sum'

describe('sum', () => {
  let sumResult: number
  //Executa antes dos testes
  beforeAll(() => {
    sumResult = 10
  })

  //Executa depois dos testes
  afterAll(() => {
    sumResult = 0
  })

  test('sum of 3 + 7 must be 10', () => {
    const result = sum(3, 7)

    expect(result).toBe(10)
  })

  test('sum 2 + 2 must be 4', () => {
    const result = sum(2, 2)

    expect(result).toBe(4)
  })
})
