# Cifrado y Hashing aplicado

> **Tipo:** TESTING · **Duración estimada:** 180 min · **Nivel:** Introductorio · **Prerequisito:** Ninguno

## Objetivo

Implementar correctamente los tres pilares de la criptografía aplicada: cifrado simétrico (AES-256-GCM), cifrado asimétrico (RSA-OAEP), y hashing de contraseñas (bcrypt/Argon2id), con tests que usen vectores NIST para validar cada implementación.

## Contexto

Usar MD5 para hashear contraseñas en 2025 es negligencia. AES-128 sin IV es vulnerable. RSA con PKCS#1 v1.5 tiene ataques conocidos. La criptografía correcta requiere conocer no solo qué algoritmo usar, sino qué configuración específica.

El starter provee los vectores NIST en `vectors/nist-aes-gcm.json` y plantillas de tests con la estructura básica. Tú implementas los tres módulos y completas los tests.

## Estructura del proyecto

```
src/
└── crypto/
    ├── symmetric.<ext>         # IMPLEMENTAR
    ├── asymmetric.<ext>        # IMPLEMENTAR
    └── password.<ext>          # IMPLEMENTAR
tests/
└── crypto/
    ├── symmetric.test.<ext>    # COMPLETAR — vectores NIST provistos
    ├── asymmetric.test.<ext>   # COMPLETAR — round-trip tests
    └── password.test.<ext>     # COMPLETAR — hash/verify tests
vectors/
└── nist-aes-gcm.json          # PROVISTO — no modificar
```

## Instrucciones

### 1. Prepara tu entorno

```bash
git clone <url-de-tu-repositorio>
cd workshop-sec-crypto-fundamentals
npm install   # o pip install -r requirements.txt / mvn install
```

### 2. Implementa el módulo de cifrado simétrico

**`src/crypto/symmetric.<ext>`**

```
encrypt(plaintext, key) → { ciphertext, iv, tag }
decrypt(ciphertext, key, iv, tag) → plaintext
generateKey() → bytes  // 32 bytes para AES-256
```

- Usar **AES-256-GCM** (no AES-CBC, no AES-ECB)
- El IV debe ser **aleatorio** (16 bytes) en cada llamada a `encrypt()`
- El tag de autenticación debe ser **verificado** en `decrypt()`

### 3. Implementa el módulo de cifrado asimétrico

**`src/crypto/asymmetric.<ext>`**

```
generateKeyPair() → { publicKey, privateKey }
encrypt(plaintext, publicKey) → ciphertext
decrypt(ciphertext, privateKey) → plaintext
```

- Usar **RSA-OAEP con SHA-256** (no PKCS#1 v1.5)
- Tamaño de clave ≥ **2048 bits**

### 4. Implementa el módulo de hashing de contraseñas

**`src/crypto/password.<ext>`**

```
hash(plaintext) → hashedPassword
verify(plaintext, hashedPassword) → boolean
```

- Usar **bcrypt con cost ≥ 12** o **Argon2id**
- No usar MD5, SHA1, ni SHA256 directo para contraseñas

### 5. Completa los tests con vectores NIST

Los tests en `tests/crypto/symmetric.test.<ext>` tienen la estructura lista. Carga los vectores desde `vectors/nist-aes-gcm.json` y verifica que tu implementación produce el `ciphertext` y `tag` esperados para cada vector.

```bash
npm test   # o pytest / mvn test
```

### 6. Abre el Pull Request

1. `git push origin feat/crypto-fundamentals`
2. Abre PR hacia `main`
3. Verifica que los Checks pasen

## Criterios de evaluación

| Métrica | Peso | Umbral |
|---|---|---|
| Tests pasando | 30% | 100% de los tests con vectores NIST |
| Fortaleza del hashing | 25% | bcrypt (cost ≥ 12) o Argon2id |
| Crypto débil detectada | 20% | 0 usos de MD5, SHA1, DES, RC4 |
| Cobertura de tests | 15% | ≥ 85% en módulos crypto |
| Secretos detectados | 10% | 0 claves hardcodeadas en el código |

## Recursos

- [NIST SP 800-38D — AES-GCM](https://csrc.nist.gov/publications/detail/sp/800-38d/final)
- [NIST SP 800-131A — Transitioning Cryptographic Algorithms](https://csrc.nist.gov/publications/detail/sp/800-131a/rev-2/final)
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Argon2 — RFC 9106](https://datatracker.ietf.org/doc/html/rfc9106)
