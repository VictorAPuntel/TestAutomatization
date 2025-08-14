import type { Config } from 'jest'

const config: Config = {
  bail: true, //Para as configurações dos testes se algum falhar
  preset: 'ts-jest',
  testEnvironment: 'node',
}

export default config
