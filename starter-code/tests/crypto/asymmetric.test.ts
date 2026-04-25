import { generateKeyPair, encrypt, decrypt } from '../../src/crypto/asymmetric'

describe('RSA-OAEP — asymmetric encryption', () => {
  let publicKey: string
  let privateKey: string

  // Genera el par de claves una sola vez para todos los tests (es costoso)
  beforeAll(() => {
    const pair = generateKeyPair()
    publicKey = pair.publicKey
    privateKey = pair.privateKey
  })

  describe('generateKeyPair', () => {
    it('returns publicKey and privateKey strings', () => {
      expect(typeof publicKey).toBe('string')
      expect(typeof privateKey).toBe('string')
    })

    it('publicKey is in PEM format', () => {
      expect(publicKey).toMatch(/-----BEGIN PUBLIC KEY-----/)
      expect(publicKey).toMatch(/-----END PUBLIC KEY-----/)
    })

    it('privateKey is in PEM format', () => {
      expect(privateKey).toMatch(/-----BEGIN PRIVATE KEY-----/)
      expect(privateKey).toMatch(/-----END PRIVATE KEY-----/)
    })

    it('generates different keys each call', () => {
      const pair2 = generateKeyPair()
      expect(pair2.publicKey).not.toBe(publicKey)
    })
  })

  describe('encrypt / decrypt round-trip', () => {
    it('encrypts and decrypts a short message', () => {
      const message = 'Hello RSA-OAEP!'
      const ciphertext = encrypt(message, publicKey)
      const recovered = decrypt(ciphertext, privateKey)
      expect(recovered).toBe(message)
    })

    it('encrypt is non-deterministic (different ciphertext each call)', () => {
      const message = 'same message'
      const ct1 = encrypt(message, publicKey)
      const ct2 = encrypt(message, publicKey)
      // RSA-OAEP uses random padding so output differs each time
      expect(ct1.toString('hex')).not.toBe(ct2.toString('hex'))
    })

    it('returns a Buffer', () => {
      const ct = encrypt('test', publicKey)
      expect(ct).toBeInstanceOf(Buffer)
    })

    it('decrypt fails with wrong private key', () => {
      const message = 'secret'
      const ct = encrypt(message, publicKey)
      const { privateKey: otherKey } = generateKeyPair()
      expect(() => decrypt(ct, otherKey)).toThrow()
    })

    it('decrypts correctly across multiple messages', () => {
      const messages = ['short', 'a longer message with spaces', '123456789']
      for (const msg of messages) {
        const ct = encrypt(msg, publicKey)
        expect(decrypt(ct, privateKey)).toBe(msg)
      }
    })
  })
})
