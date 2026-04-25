import { generateKeyPairSync, publicEncrypt, privateDecrypt, constants } from 'crypto'

// TODO: Implementa el módulo de cifrado asimétrico RSA-OAEP.
//
// Notas importantes:
//  - Usa RSA-OAEP con SHA-256 (no PKCS#1 v1.5 — tiene ataques conocidos)
//  - Tamaño de clave mínimo: 2048 bits (usa 2048 para tests, 4096 para producción)
//  - RSA-OAEP es no determinístico: el mismo plaintext produce ciphertexts distintos cada vez
//  - Solo cifra datos pequeños (≤ keySizeBytes - 2*hashSize - 2 bytes) — para datos grandes usa
//    cifrado híbrido (RSA cifra una clave AES, AES cifra los datos)

export interface KeyPair {
  publicKey: string   // formato PEM
  privateKey: string  // formato PEM
}

// Genera un par de claves RSA-2048 en formato PEM
export function generateKeyPair(): KeyPair {
  // TODO:
  //  const { publicKey, privateKey } = generateKeyPairSync('rsa', {
  //    modulusLength: 2048,
  //    publicKeyEncoding: { type: 'spki', format: 'pem' },
  //    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  //  })
  //  return { publicKey, privateKey }
  throw new Error('Not implemented')
}

// Cifra plaintext con la clave pública usando RSA-OAEP/SHA-256
export function encrypt(plaintext: string, publicKey: string): Buffer {
  // TODO:
  //  return publicEncrypt(
  //    { key: publicKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
  //    Buffer.from(plaintext, 'utf8')
  //  )
  throw new Error('Not implemented')
}

// Descifra ciphertext con la clave privada
export function decrypt(ciphertext: Buffer, privateKey: string): string {
  // TODO:
  //  const plaintext = privateDecrypt(
  //    { key: privateKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
  //    ciphertext
  //  )
  //  return plaintext.toString('utf8')
  throw new Error('Not implemented')
}
