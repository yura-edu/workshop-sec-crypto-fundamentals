import { randomBytes, createCipheriv, createDecipheriv } from 'crypto'

// TODO: Implementa el módulo de cifrado simétrico AES-256-GCM.
//
// Notas importantes:
//  - Usa el algoritmo 'aes-256-gcm' (no aes-128-cbc, no aes-256-ecb)
//  - El IV debe ser de 12 bytes (96 bits) — estándar NIST para GCM
//  - El authTag (tag de autenticación) protege contra tampering — debe verificarse en decrypt()
//  - Si el tag no coincide, createDecipheriv lanzará un error automáticamente

export interface EncryptResult {
  ciphertext: Buffer
  iv: Buffer
  tag: Buffer
}

// Genera una clave aleatoria de 32 bytes para AES-256
export function generateKey(): Buffer {
  // TODO: retornar randomBytes(32)
  throw new Error('Not implemented')
}

// Cifra plaintext con AES-256-GCM
export function encrypt(plaintext: string, key: Buffer): EncryptResult {
  // TODO:
  //  1. Genera IV aleatorio: const iv = randomBytes(12)
  //  2. Crea cipher: createCipheriv('aes-256-gcm', key, iv)
  //  3. Cifra: cipher.update(plaintext, 'utf8') + cipher.final()
  //  4. Obtén tag: cipher.getAuthTag()
  //  5. Retorna { ciphertext, iv, tag }
  throw new Error('Not implemented')
}

// Descifra y verifica la autenticidad del ciphertext
export function decrypt(ciphertext: Buffer, key: Buffer, iv: Buffer, tag: Buffer): string {
  // TODO:
  //  1. Crea decipher: createDecipheriv('aes-256-gcm', key, iv)
  //  2. Establece el tag: decipher.setAuthTag(tag)
  //  3. Descifra: decipher.update(ciphertext) + decipher.final()
  //  4. Retorna el plaintext como string UTF-8
  //
  // Nota: si el tag no coincide, Node lanzará un error automáticamente.
  // Esto protege contra modificaciones del ciphertext.
  throw new Error('Not implemented')
}
