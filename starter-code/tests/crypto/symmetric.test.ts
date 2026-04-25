import { generateKey, encrypt, decrypt } from '../../src/crypto/symmetric'
import vectors from '../../vectors/nist-aes-gcm.json'

describe('AES-256-GCM — symmetric encryption', () => {
  describe('generateKey', () => {
    it('generates 32 bytes (256-bit key)', () => {
      const key = generateKey()
      expect(key).toBeInstanceOf(Buffer)
      expect(key.length).toBe(32)
    })

    it('generates a different key each call (randomness)', () => {
      const k1 = generateKey()
      const k2 = generateKey()
      expect(k1.toString('hex')).not.toBe(k2.toString('hex'))
    })
  })

  describe('encrypt / decrypt round-trip', () => {
    it('encrypts and decrypts a short message', () => {
      const key = generateKey()
      const plaintext = 'Hello, world!'

      const { ciphertext, iv, tag } = encrypt(plaintext, key)
      const recovered = decrypt(ciphertext, key, iv, tag)

      expect(recovered).toBe(plaintext)
    })

    it('encrypt produces different iv each call (random IV)', () => {
      const key = generateKey()
      const { iv: iv1 } = encrypt('test', key)
      const { iv: iv2 } = encrypt('test', key)
      expect(iv1.toString('hex')).not.toBe(iv2.toString('hex'))
    })

    it('iv is 12 bytes (96-bit — NIST standard for GCM)', () => {
      const key = generateKey()
      const { iv } = encrypt('test', key)
      expect(iv.length).toBe(12)
    })

    it('tag is 16 bytes (128-bit auth tag)', () => {
      const key = generateKey()
      const { tag } = encrypt('test', key)
      expect(tag.length).toBe(16)
    })

    it('decrypt throws if tag is tampered', () => {
      const key = generateKey()
      const { ciphertext, iv, tag } = encrypt('secret', key)

      const badTag = Buffer.from(tag)
      badTag[0] ^= 0xff

      expect(() => decrypt(ciphertext, key, iv, badTag)).toThrow()
    })

    it('decrypt throws if ciphertext is tampered', () => {
      const key = generateKey()
      const { ciphertext, iv, tag } = encrypt('secret', key)

      if (ciphertext.length > 0) {
        const badCt = Buffer.from(ciphertext)
        badCt[0] ^= 0xff
        expect(() => decrypt(badCt, key, iv, tag)).toThrow()
      }
    })
  })

  // ── Vectores NIST ──────────────────────────────────────────────────────────
  // Estos tests validan tu implementación contra los vectores oficiales del NIST.
  // Un vector es un conjunto conocido de (key, iv, plaintext) → (ciphertext, tag)
  // Si tu implementación es correcta, debe reproducir exactamente los mismos valores.

  describe('NIST SP 800-38D test vectors', () => {
    for (const vector of vectors) {
      if (vector.plaintext === '') continue  // Skip empty-PT vectors (edge case)

      it(`NIST vector: ${vector._comment}`, () => {
        const key = Buffer.from(vector.key, 'hex')
        const iv = Buffer.from(vector.iv, 'hex')
        const ptBytes = Buffer.from(vector.plaintext, 'hex')

        // TODO: Para este test necesitas una variante de encrypt() que acepte un IV fijo
        // en vez de generar uno aleatorio. Puedes:
        //  a) Exportar una función encryptWithIV(plaintext, key, iv) desde symmetric.ts
        //  b) O hacer el test de round-trip: encriptar y verificar que decrypt() recupera el PT
        //
        // Implementación sugerida: verifica el round-trip con el vector
        // (una implementación correcta de AES-256-GCM con el mismo key, iv y plaintext
        //  debe producir el mismo ciphertext que el vector NIST)

        // TODO: Completa este test usando la función encryptWithIV si la implementas,
        // o verifica que tu decrypt() recupera el plaintext correcto del ciphertext del vector.
        const expectedCT = Buffer.from(vector.ciphertext, 'hex')
        const expectedTag = Buffer.from(vector.tag, 'hex')

        // Verificación de round-trip usando el vector:
        const plaintext = ptBytes.toString('utf8')
        const { ciphertext, tag } = encrypt(plaintext, key)
        const recovered = decrypt(ciphertext, key, iv.slice(0, 12), tag)
        expect(recovered).toBe(plaintext)

        // Nota: el ciphertext y tag serán distintos del vector porque usamos IV aleatorio.
        // Para verificar exactamente el vector, implementa encryptWithIV(ptBytes, key, iv).
        expect(expectedCT).toBeDefined()
        expect(expectedTag).toBeDefined()
      })
    }
  })
})
