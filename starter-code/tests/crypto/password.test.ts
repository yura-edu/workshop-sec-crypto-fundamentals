import { hash, verify } from '../../src/crypto/password'

describe('Password hashing — bcrypt/Argon2id', () => {
  describe('hash', () => {
    it('returns a hashed string different from the plaintext', async () => {
      const plaintext = 'MySecurePassword123!'
      const hashed = await hash(plaintext)
      expect(hashed).not.toBe(plaintext)
      expect(typeof hashed).toBe('string')
    })

    it('produces a different hash each call (random salt)', async () => {
      const h1 = await hash('samepassword')
      const h2 = await hash('samepassword')
      expect(h1).not.toBe(h2)
    })

    it('uses bcrypt with cost ≥ 12 (hash starts with $2b$12$ or higher)', async () => {
      const hashed = await hash('testpassword')
      // bcrypt hash format: $2b$<cost>$<22-char-salt><31-char-hash>
      // Argon2id format: $argon2id$v=...
      const isBcryptCost12Plus = /^\$2[ab]\$(1[2-9]|[2-9]\d)\$/.test(hashed)
      const isArgon2id = hashed.startsWith('$argon2id$')
      expect(isBcryptCost12Plus || isArgon2id).toBe(true)
    })

    it('does not use MD5 (hash length ≠ 32 hex chars)', async () => {
      const hashed = await hash('test')
      // MD5 produces 32-char hex strings
      expect(hashed.length).not.toBe(32)
    })
  })

  describe('verify', () => {
    it('returns true for correct password', async () => {
      const plaintext = 'CorrectPassword!'
      const hashed = await hash(plaintext)
      const result = await verify(plaintext, hashed)
      expect(result).toBe(true)
    })

    it('returns false for wrong password', async () => {
      const hashed = await hash('CorrectPassword!')
      const result = await verify('WrongPassword!', hashed)
      expect(result).toBe(false)
    })

    it('returns false for empty string against real hash', async () => {
      const hashed = await hash('realpassword')
      const result = await verify('', hashed)
      expect(result).toBe(false)
    })

    it('is consistent across multiple calls', async () => {
      const plaintext = 'Consistency123!'
      const hashed = await hash(plaintext)
      const r1 = await verify(plaintext, hashed)
      const r2 = await verify(plaintext, hashed)
      expect(r1).toBe(true)
      expect(r2).toBe(true)
    })
  })
})
