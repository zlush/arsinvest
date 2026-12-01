import { describe, expect, it } from 'vitest'
import { pareceBot } from './_filtro.js'

const HUMANO = {
  nombre: 'María Fernanda Errázuriz',
  correo: 'maria@correo.cl',
  telefono: '+56 9 1234 5678',
  motivo: 'inversionista',
  mensaje: 'Quisiera conocer las condiciones de participación en el próximo proyecto.',
  sitio: '',
  t: 12000,
}

describe('pareceBot', () => {
  it('deja pasar a una persona', () => {
    expect(pareceBot(HUMANO)).toBe(false)
  })

  it('deja pasar nombres y mensajes cortos de una palabra', () => {
    expect(pareceBot({ ...HUMANO, nombre: 'Pedro', mensaje: 'Hola, ¿me llaman?' })).toBe(false)
    expect(pareceBot({ ...HUMANO, nombre: 'McDonald', mensaje: 'Información' })).toBe(false)
  })

  it('atrapa el campo trampa lleno', () => {
    expect(pareceBot({ ...HUMANO, sitio: 'http://spam.example' })).toBe(true)
  })

  it('atrapa un envío sin tiempo de llenado o demasiado rápido', () => {
    expect(pareceBot({ ...HUMANO, t: undefined })).toBe(true)
    expect(pareceBot({ ...HUMANO, t: 900 })).toBe(true)
    expect(pareceBot({ ...HUMANO, t: 'abc' })).toBe(true)
  })

  it('atrapa nombres o mensajes que son letras al azar (casos reales)', () => {
    expect(pareceBot({ ...HUMANO, nombre: 'ErxHAfIjFECZdYgHvTd' })).toBe(true)
    expect(pareceBot({ ...HUMANO, mensaje: 'rqghYssXblHIohFKoNVyZ' })).toBe(true)
    expect(pareceBot({ ...HUMANO, nombre: 'ilbFPlsyTaJurPNLZKydef' })).toBe(true)
  })
})
