/**
 * Filtro de bots del formulario de contacto.
 *
 * El guion bajo del nombre hace que Vercel no lo publique como función: solo
 * lo importa api/contacto.js.
 *
 * Desde el 16-11-2026 llegaban bots con nombre y mensaje de letras al azar
 * ("ErxHAfIjFECZdYgHvTd") y correos de terceros reales. El acuse les escribía
 * a esas personas desde nuestra casilla. Tres señales, cualquiera basta:
 *
 * 1. `sitio`: campo trampa oculto. Una persona no lo ve; un bot lo llena.
 * 2. `t`: milisegundos entre que se montó el formulario y el envío. Un bot que
 *    postea directo a la API no lo manda; uno que llena la página tarda menos
 *    de lo que una persona tarda en escribir su nombre.
 * 3. Nombre o mensaje que son una sola tira larga de letras con mayúsculas
 *    salpicadas al medio, que ningún nombre ni consulta real tiene.
 */

const TIEMPO_MINIMO_MS = 3000

const LETRAS_AL_AZAR = /^[A-Za-z]{12,}$/

function esAlAzar(texto = '') {
  const t = String(texto).trim()
  if (!LETRAS_AL_AZAR.test(t)) return false
  const mayusculasInternas = (t.slice(1).match(/[A-Z]/g) || []).length
  return mayusculasInternas >= 3
}

export function pareceBot({ nombre, mensaje, sitio, t } = {}) {
  if (sitio && String(sitio).trim()) return true
  const ms = Number(t)
  if (!Number.isFinite(ms) || ms < TIEMPO_MINIMO_MS) return true
  return esAlAzar(nombre) || esAlAzar(mensaje)
}
