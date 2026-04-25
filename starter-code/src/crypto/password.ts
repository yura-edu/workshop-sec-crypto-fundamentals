import bcrypt from 'bcryptjs'

// TODO: Implementa el módulo de hashing de contraseñas con bcrypt.
//
// Notas importantes:
//  - Usa bcrypt con cost factor ≥ 12 (el grader verifica ≥ 12)
//  - NO usar MD5, SHA1, SHA256 directos para contraseñas — son hash functions genéricas,
//    no están diseñadas para passwords (son demasiado rápidas y sin salt incorporado)
//  - bcrypt incorpora salt automáticamente — cada hash es único aunque el password sea igual
//  - Alternativa aceptada: Argon2id (usar la librería 'argon2')
//
// Cost factor recomendados (2025):
//  - bcrypt: cost ≥ 12 (~250ms en hardware moderno)
//  - Argon2id: memory=64MB, iterations=3, parallelism=4

const COST_FACTOR = 12

// Hashea una contraseña con bcrypt
export async function hash(plaintext: string): Promise<string> {
  // TODO: return bcrypt.hash(plaintext, COST_FACTOR)
  throw new Error('Not implemented')
}

// Verifica una contraseña contra su hash
export async function verify(plaintext: string, hashedPassword: string): Promise<boolean> {
  // TODO: return bcrypt.compare(plaintext, hashedPassword)
  throw new Error('Not implemented')
}
