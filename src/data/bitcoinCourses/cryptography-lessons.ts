// Bitcoin Cryptography Lessons - Module 4
// Comprehensive lessons on hash functions, signatures, and elliptic curve cryptography

import { BitcoinLesson } from './foundations';

export const cryptographyLessons: BitcoinLesson[] = [
  {
    id: 'hash-functions',
    title: 'Cryptographic Hash Functions: SHA-256 & RIPEMD-160',
    description: 'Master how Bitcoin uses hash functions for addresses, mining, and data integrity verification.',
    duration: 55,
    difficulty: 'intermediate',
    type: 'article',
    completed: false,
    xpReward: 70,
    content: `
# Cryptographic Hash Functions in Bitcoin

## What is a Hash Function?

A **cryptographic hash function** takes an input of any size and produces a fixed-size output (the "hash" or "digest"). Bitcoin primarily uses **SHA-256** (Secure Hash Algorithm 256-bit).

### Properties of Cryptographic Hashes:

1. **Deterministic**: Same input always produces same output
2. **Fast Computation**: Quick to calculate hash from input
3. **Avalanche Effect**: Tiny input change = completely different output
4. **One-Way**: Impossible to reverse (find input from hash)
5. **Collision Resistant**: Nearly impossible to find two inputs with same hash

### Example:
\`\`\`
Input: "Hello Bitcoin"
SHA-256: 7c0f9a3b1e4d2c5a8b6f... (64 hex characters = 256 bits)

Input: "hello Bitcoin" (lowercase 'h')
SHA-256: 9d2e1f8c4b7a3e6d5c8f... (completely different!)
\`\`\`

## SHA-256 in Bitcoin

Bitcoin uses SHA-256 extensively:

### 1. **Block Hashing** (Proof of Work)
\`\`\`python
# Mining process (simplified)
def mine_block(block_header, target):
    nonce = 0
    while True:
        hash = sha256(sha256(block_header + nonce))  # Double SHA-256!
        if hash < target:
            return nonce  # Found valid block!
        nonce += 1
\`\`\`

### 2. **Transaction IDs**
Every transaction gets a unique ID:
\`\`\`
txid = SHA256(SHA256(transaction_data))
\`\`\`

### 3. **Merkle Trees**
Efficiently prove transaction inclusion:
\`\`\`
         Root Hash
        /          \\
    Hash01      Hash23
    /    \\      /    \\
  Tx0   Tx1   Tx2   Tx3
\`\`\`

## RIPEMD-160 for Addresses

Bitcoin addresses use **RIPEMD-160** (160-bit hash) for shorter addresses:

\`\`\`python
# Creating a Bitcoin address (P2PKH)
public_key = "04a1b2c3..."  # 65 bytes uncompressed
sha256_hash = SHA256(public_key)  # 32 bytes
ripemd160_hash = RIPEMD160(sha256_hash)  # 20 bytes
address = Base58Check(0x00 + ripemd160_hash)  # 1A1zP1...
\`\`\`

### Why RIPEMD-160?
- **Shorter addresses**: 160 bits vs 256 bits
- **Additional security layer**: Two different hash functions
- **Quantum resistance**: Harder to reverse both hashes

## Double Hashing Pattern

Bitcoin **always** double-hashes with SHA-256:

\`\`\`python
hash = SHA256(SHA256(data))
\`\`\`

### Why Double Hash?
1. **Length Extension Attack Prevention**: Single SHA-256 vulnerable
2. **Conservative Security**: Belt and suspenders approach
3. **Historical Convention**: Satoshi's design choice

## Practical Exercise: Hash a Block Header

\`\`\`python
import hashlib

# Simplified block header (actual is 80 bytes)
block_header = {
    'version': 1,
    'prev_block': '0000000000000000000...',
    'merkle_root': 'abc123...',
    'timestamp': 1609459200,
    'bits': 0x1d00ffff,
    'nonce': 2083236893
}

# Serialize to bytes
header_bytes = serialize(block_header)

# Double SHA-256
hash1 = hashlib.sha256(header_bytes).digest()
hash2 = hashlib.sha256(hash1).hexdigest()

print(f"Block Hash: {hash2}")
# Output: 000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f
\`\`\`

## Hash Function Security

### Current Status (2026):
- ✅ **SHA-256**: No practical attacks known
- ✅ **RIPEMD-160**: Still secure for Bitcoin's use case
- ⚠️ **Quantum Computing**: Grover's algorithm could reduce security to 2^128 operations (still safe)

### What If SHA-256 Breaks?
1. **Soft Fork**: Upgrade to SHA-3 or BLAKE3
2. **Address Reuse**: Old addresses might be vulnerable
3. **Mining**: New PoW algorithm needed

## Key Takeaways

✅ Hash functions are Bitcoin's foundation for security  
✅ SHA-256 is used for mining, txids, and merkle trees  
✅ RIPEMD-160 shortens addresses while adding security  
✅ Double hashing prevents length extension attacks  
✅ One-way property makes Bitcoin irreversible  

## Test Your Knowledge

1. Why does Bitcoin use double SHA-256 instead of single?
2. What would happen if two blocks had the same hash?
3. How does the avalanche effect help mining security?
4. Why is RIPEMD-160 safe even though it's "only" 160 bits?

`,
    resources: [
      {
        title: 'SHA-256 Specification (NIST)',
        type: 'documentation',
        url: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf',
        description: 'Official SHA-256 standard from NIST',
        free: true
      },
      {
        title: 'Bitcoin Developer Guide - Hashing',
        type: 'documentation',
        url: 'https://developer.bitcoin.org/devguide/cryptography.html',
        description: 'How Bitcoin uses cryptographic hashing',
        free: true
      },
      {
        title: 'Programming Bitcoin (Chapter 4)',
        type: 'book',
        url: 'https://www.oreilly.com/library/view/programming-bitcoin/9781492031482/',
        description: 'Deep dive into Bitcoin cryptography by Jimmy Song',
        free: false
      }
    ]
  },
  {
    id: 'digital-signatures',
    title: 'ECDSA & Digital Signatures: How Bitcoin Proves Ownership',
    description: 'Learn how elliptic curve cryptography enables Bitcoin to prove coin ownership without revealing private keys.',
    duration: 65,
    difficulty: 'intermediate',
    type: 'article',
    completed: false,
    xpReward: 80,
    content: `
# Digital Signatures in Bitcoin

## The Ownership Problem

**How do you prove you own bitcoin without revealing your password?**

Answer: **Digital Signatures** using Elliptic Curve Cryptography (ECDSA)

## Public Key Cryptography Basics

Bitcoin uses **asymmetric cryptography**:

\`\`\`
Private Key (secret) → Public Key (shareable) → Bitcoin Address
      256 bits              33/65 bytes              25-34 chars
\`\`\`

### Key Properties:
- **Private Key** → Can derive public key
- **Public Key** → CANNOT derive private key (one-way)
- **Signature** → Proves you have private key without revealing it

## Elliptic Curve Digital Signature Algorithm (ECDSA)

Bitcoin uses the **secp256k1** curve (chosen by Satoshi):

\`\`\`
y² = x³ + 7  (over a finite field)
\`\`\`

### Why secp256k1?
- **Efficient**: Fast signature generation/verification
- **Well-tested**: No known backdoors (unlike NIST curves)
- **256-bit security**: Same as SHA-256

### Visual Representation:
\`\`\`
    y
    |     . Points on the curve
    |   .   .
    | .       .
    |_________x
  Curve: y² = x³ + 7
\`\`\`

## Creating a Signature

### Step 1: Generate Private Key
\`\`\`python
import secrets

# Generate random 256-bit number
private_key = secrets.randbits(256)
# Must be: 0 < private_key < n (curve order)
\`\`\`

### Step 2: Derive Public Key
\`\`\`python
# Multiply generator point G by private key
public_key = private_key * G

# Result: Point (x, y) on the elliptic curve
# Compressed: 33 bytes (02/03 prefix + x coordinate)
# Uncompressed: 65 bytes (04 prefix + x + y)
\`\`\`

### Step 3: Sign a Message (Transaction)
\`\`\`python
def sign_message(message, private_key):
    # 1. Hash the message
    z = SHA256(message)
    
    # 2. Generate random k (nonce)
    k = random_nonce()  # MUST be random & unique!
    
    # 3. Calculate signature (r, s)
    R = k * G  # Point on curve
    r = R.x    # x-coordinate of R
    s = (z + r * private_key) / k mod n
    
    return (r, s)  # The signature!
\`\`\`

### Step 4: Verify Signature
\`\`\`python
def verify_signature(message, signature, public_key):
    (r, s) = signature
    z = SHA256(message)
    
    # Calculate point on curve
    u1 = z / s mod n
    u2 = r / s mod n
    R = u1 * G + u2 * public_key
    
    # Verify
    return R.x == r  # True if valid!
\`\`\`

## Bitcoin Transaction Signing

### What Gets Signed?
\`\`\`python
# Transaction data to sign:
tx_data = {
    'version': 2,
    'inputs': [{
        'prev_tx': 'abc123...',
        'prev_index': 0,
        'scriptSig': ''  # Empty during signing!
    }],
    'outputs': [{
        'value': 50000,
        'scriptPubKey': 'OP_DUP OP_HASH160 ... OP_EQUALVERIFY OP_CHECKSIG'
    }],
    'locktime': 0
}

# Sign
signature = sign(SHA256(tx_data), private_key)

# Add signature to input
tx_data['inputs'][0]['scriptSig'] = signature + public_key
\`\`\`

### Signature Format (DER Encoding)
\`\`\`
30 [length] 02 [r_length] [r_value] 02 [s_length] [s_value] 01
│     │     │      │          │      │      │         │      └─ SIGHASH_ALL
│     │     │      │          │      │      │         └─ s value
│     │     │      │          │      │      └─ s length
│     │     │      │          │      └─ INTEGER marker
│     │     │      │          └─ r value  
│     │     │      └─ r length
│     │     └─ INTEGER marker
│     └─ total length
└─ SEQUENCE marker
\`\`\`

## The k-Value Vulnerability

**CRITICAL**: Never reuse the same k (nonce) for two signatures!

### Why?
If you sign two different messages with the same k:
\`\`\`python
s1 = (z1 + r * private_key) / k
s2 = (z2 + r * private_key) / k

# Attacker can calculate:
private_key = (s1*z2 - s2*z1) / (s1 - s2) * r  # Your key is STOLEN!
\`\`\`

### Famous Exploit:
- **PlayStation 3 hack (2010)**: Sony reused k → private key leaked
- **Blockchain.info bug (2014)**: Bad RNG → users' keys stolen
- **Multiple Bitcoin thefts**: Always use RFC 6979 deterministic k!

## Signature Types (SIGHASH Flags)

Bitcoin supports different signature types:

| Flag | Value | Meaning |
|------|-------|---------|
| **SIGHASH_ALL** | 0x01 | Sign all inputs & outputs (default) |
| **SIGHASH_NONE** | 0x02 | Sign inputs only (anyone can change outputs) |
| **SIGHASH_SINGLE** | 0x03 | Sign corresponding input/output pair |
| **SIGHASH_ANYONECANPAY** | 0x80 | Sign only this input (others can add inputs) |

### Use Cases:
- **ALL**: Normal transactions (99% of cases)
- **NONE**: Blank checks (dangerous!)
- **SINGLE**: Partial transactions
- **ANYONECANPAY**: Crowdfunding (everyone adds inputs)

## Schnorr Signatures (Taproot Upgrade)

In 2021, Bitcoin added **Schnorr signatures** via Taproot (BIP 340):

### Advantages over ECDSA:
✅ **Simpler math**: No DER encoding overhead  
✅ **Provably secure**: Mathematically proven secure  
✅ **Batch verification**: Verify multiple signatures faster  
✅ **Key aggregation**: Combine multiple pubkeys into one  
✅ **Better privacy**: Multi-sig looks like single-sig  

### Schnorr Signing:
\`\`\`python
# Simpler than ECDSA!
R = k * G
e = SHA256(R || P || m)  # Hash challenge
s = k + e * private_key

signature = (R, s)  # Just 64 bytes!
\`\`\`

## Practical Exercise: Sign Your First Transaction

\`\`\`python
from bitcoin import *

# 1. Create private key
private_key = random_key()
print(f"Private Key: {private_key}")

# 2. Derive public key
public_key = privtopub(private_key)
print(f"Public Key: {public_key}")

# 3. Create Bitcoin address
address = pubtoaddr(public_key)
print(f"Address: {address}")

# 4. Sign a message
message = "I control this Bitcoin address"
signature = ecdsa_sign(message, private_key)
print(f"Signature: {signature}")

# 5. Verify signature
is_valid = ecdsa_verify(message, signature, public_key)
print(f"Valid: {is_valid}")  # True!
\`\`\`

## Security Best Practices

1. **Never share private keys**: Not even with "support"
2. **Use deterministic k**: RFC 6979 or BIP 340
3. **Verify before broadcasting**: Always test signatures
4. **Hardware wallets**: Keep keys offline
5. **Multisig**: Require multiple signatures

## Key Takeaways

✅ ECDSA lets you prove ownership without revealing private key  
✅ secp256k1 curve provides 256-bit security  
✅ Never reuse k-values (nonce reuse = key theft)  
✅ Schnorr signatures are newer, better, simpler  
✅ SIGHASH flags control what parts of transaction are signed  

## Test Your Knowledge

1. Why can't you derive a private key from a public key?
2. What happens if you reuse a k-value?
3. When would you use SIGHASH_ANYONECANPAY?
4. What's the difference between ECDSA and Schnorr?

`,
    resources: [
      {
        title: 'Mastering Bitcoin (Chapter 4)',
        type: 'book',
        url: 'https://github.com/bitcoinbook/bitcoinbook',
        description: 'Keys, Addresses, Wallets - comprehensive guide',
        free: true
      },
      {
        title: 'BIP 340: Schnorr Signatures',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki',
        description: 'Official Schnorr signature specification',
        free: true
      },
      {
        title: 'secp256k1 Library',
        type: 'tool',
        url: 'https://github.com/bitcoin-core/secp256k1',
        description: 'Optimized C library for Bitcoin cryptography',
        free: true
      },
      {
        title: 'RFC 6979: Deterministic ECDSA',
        type: 'documentation',
        url: 'https://tools.ietf.org/html/rfc6979',
        description: 'Standard for generating deterministic k-values',
        free: true
      }
    ]
  },
  {
    id: 'addresses-wallets',
    title: 'Bitcoin Addresses & Wallet Types',
    description: 'Understand address formats (Legacy, SegWit, Taproot), derivation paths, and HD wallet architecture.',
    duration: 50,
    difficulty: 'intermediate',
    type: 'article',
    completed: false,
    xpReward: 70,
    content: `
# Bitcoin Addresses & Wallet Types

## Address Evolution Timeline

\`\`\`
2009: Legacy (P2PKH)     "1..."    Pay-to-PubKey-Hash
2012: P2SH               "3..."    Pay-to-Script-Hash
2017: SegWit (P2WPKH)    "bc1q..."  Native SegWit (Bech32)
2021: Taproot (P2TR)     "bc1p..."  Pay-to-Taproot (Bech32m)
\`\`\`

## Legacy Addresses (P2PKH)

**Format**: Starts with "1"  
**Example**: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa (Satoshi's address)

### How It Works:
\`\`\`python
# Address Creation
1. private_key = random_256_bits()
2. public_key = ECDSA(private_key)
3. sha256_hash = SHA256(public_key)
4. ripemd160_hash = RIPEMD160(sha256_hash)
5. address = Base58Check(0x00 + ripemd160_hash)
\`\`\`

### Script Pattern:
\`\`\`
scriptPubKey: OP_DUP OP_HASH160 <pubKeyHash> OP_EQUALVERIFY OP_CHECKSIG
scriptSig: <signature> <publicKey>
\`\`\`

### Pros/Cons:
✅ Universal support (all wallets)  
✅ Most battle-tested format  
❌ Higher fees (larger tx size)  
❌ No SegWit benefits  

## Pay-to-Script-Hash (P2SH)

**Format**: Starts with "3"  
**Example**: 3J98t1WpEZ73CNmYviecrnyiWrnqRhWNLy

### Use Cases:
- **Multisig wallets**: Require 2-of-3 signatures
- **SegWit wrapped**: bc1 addresses in "3" format
- **Complex scripts**: Time locks, hash locks, etc.

### How It Works:
\`\`\`python
# Multisig 2-of-3 example
redeem_script = "2 <pubkey1> <pubkey2> <pubkey3> 3 OP_CHECKMULTISIG"
script_hash = RIPEMD160(SHA256(redeem_script))
address = Base58Check(0x05 + script_hash)
\`\`\`

### Pros/Cons:
✅ Multisig support  
✅ Complex spending conditions  
✅ Backward compatible  
❌ Still higher fees than native SegWit  

## Native SegWit (P2WPKH)

**Format**: Starts with "bc1q"  
**Example**: bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq

### SegWit Benefits:
- **Lower fees**: ~40% cheaper than Legacy
- **Transaction malleability fix**: Enables Lightning Network
- **Increased block capacity**: More tx per block
- **Better signature security**: Signature data in separate area

### Bech32 Encoding:
\`\`\`python
# Bech32 alphabet (no 0, O, I, 1 confusion)
alphabet = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"

address = bech32_encode("bc", [0] + witness_program)
# bc1 = Bitcoin mainnet
# q = witness version 0
\`\`\`

### Script Pattern:
\`\`\`
scriptPubKey: OP_0 <20-byte-hash>
(No scriptSig - witness data separate!)
\`\`\`

### Pros/Cons:
✅ Lowest fees  
✅ Lightning Network compatible  
✅ Error detection (typo protection)  
❌ Some old exchanges don't support sending to bc1  

## Taproot (P2TR)

**Format**: Starts with "bc1p"  
**Example**: bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr

### Taproot Advantages:
- **Privacy**: All spends look identical
- **Efficiency**: Single-sig & multisig same size
- **Schnorr signatures**: Better math, key aggregation
- **Smart contracts**: Complex scripts hidden until spent

### How It Works:
\`\`\`python
# Taproot tree
      Root
      /  \\
   Script1 Script2
   
# Public spend: Use key path (looks like regular tx)
# Private spend: Reveal script path only when needed
\`\`\`

### Pros/Cons:
✅ Maximum privacy  
✅ Most efficient (lowest fees)  
✅ Future-proof  
⚠️ Newer (2021) - less tooling  

## HD Wallets (BIP 32)

**Hierarchical Deterministic Wallets** generate infinite addresses from one seed:

### Derivation Path:
\`\`\`
m / purpose' / coin_type' / account' / change / address_index

Example:
m/84'/0'/0'/0/0  ← First receiving address (SegWit)
│  │   │  │  │ └─ Address 0
│  │   │  │  └─ External chain (receiving)
│  │   │  └─ Account 0
│  │   └─ Bitcoin (0 = BTC)
│  └─ BIP 84 (SegWit)
└─ Master key
\`\`\`

### Standard Paths:

| BIP | Type | Path | Address |
|-----|------|------|---------|
| BIP 44 | Legacy | m/44'/0'/0'/0/x | 1... |
| BIP 49 | P2SH-SegWit | m/49'/0'/0'/0/x | 3... |
| BIP 84 | Native SegWit | m/84'/0'/0'/0/x | bc1q... |
| BIP 86 | Taproot | m/86'/0'/0'/0/x | bc1p... |

### Seed Phrase (BIP 39):
\`\`\`
12 or 24 words → Seed → Master Private Key → All addresses

Example:
"witch collapse practice feed shame open despair creek road again ice least"

This generates your ENTIRE wallet!
\`\`\`

## Wallet Types

### 1. **Hot Wallets** (Internet-Connected)
- **Mobile**: BlueWallet, Muun, Phoenix
- **Desktop**: Electrum, Bitcoin Core, Sparrow
- **Web**: Never recommended (high risk)

✅ Convenient for daily use  
❌ Vulnerable to malware  

### 2. **Cold Wallets** (Offline)
- **Hardware**: Ledger, Trezor, Coldcard
- **Paper**: Printed private keys
- **Air-gapped**: Never touched internet

✅ Maximum security  
❌ Less convenient  

### 3. **Multisig Wallets**
Require multiple signatures (e.g., 2-of-3):

\`\`\`
Your phone (1) + Hardware wallet (2) + Backup key (3)

To spend: Need any 2 of these 3
\`\`\`

✅ No single point of failure  
✅ Protection from theft/loss  
❌ More complex to set up  

## Address Best Practices

### 1. **Never Reuse Addresses**
\`\`\`
❌ BAD:  Use same address multiple times
✅ GOOD: Generate new address for each transaction
\`\`\`

Why? **Privacy** - Address reuse links all transactions together

### 2. **Verify Addresses Carefully**
\`\`\`python
# ALWAYS check first & last characters
address = "bc1qar0srr...wzwf5mdq"
         ────────      ────────
         Check these   and these
\`\`\`

Malware can swap addresses via clipboard!

### 3. **Use the Latest Format**
\`\`\`
2026 Priority:
1st choice: bc1p... (Taproot)
2nd choice: bc1q... (Native SegWit)
3rd choice: 3... (P2SH if needed)
Avoid:      1... (Legacy - higher fees)
\`\`\`

### 4. **Backup Your Seed**
\`\`\`
✅ Write on paper (metal better)
✅ Store in multiple locations
✅ Never digital photos
✅ Never cloud storage
❌ NEVER share with anyone!
\`\`\`

## Practical Exercise: Generate All Address Types

\`\`\`python
from bitcoin import *

# Same private key, different addresses
privkey = "your_private_key_here"
pubkey = privtopub(privkey)

# Legacy
legacy = pubtoaddr(pubkey, magicbyte=0)
print(f"Legacy (P2PKH): {legacy}")

# SegWit
segwit = pubtoaddr(pubkey, magicbyte=5)  # Wrapped
print(f"SegWit (P2SH): {segwit}")

# Native SegWit (bech32)
native_segwit = pubtoaddr(pubkey, addr_type='bech32')
print(f"Native SegWit: {native_segwit}")

# Taproot (would need Schnorr implementation)
# taproot = pubtoaddr(pubkey, addr_type='bech32m')
\`\`\`

## Address Format Comparison

| Feature | Legacy | P2SH | SegWit | Taproot |
|---------|--------|------|--------|---------|
| **Prefix** | 1 | 3 | bc1q | bc1p |
| **Fee** | Highest | High | Low | Lowest |
| **Privacy** | Low | Low | Medium | High |
| **Support** | 100% | 100% | 95% | 80% |
| **Lightning** | ❌ | ✅ | ✅ | ✅ |

## Key Takeaways

✅ Use bc1p (Taproot) or bc1q (SegWit) for lowest fees  
✅ Never reuse addresses (privacy!)  
✅ HD wallets generate infinite addresses from one seed  
✅ Backup your seed phrase safely  
✅ Verify addresses character-by-character  
✅ Multisig adds security without single point of failure  

## Test Your Knowledge

1. What's the difference between bc1q and bc1p addresses?
2. Why should you never reuse Bitcoin addresses?
3. What does m/84'/0'/0'/0/0 mean in HD wallets?
4. When would you use a multisig wallet?

`,
    resources: [
      {
        title: 'BIP 32: HD Wallets',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki',
        description: 'Hierarchical Deterministic Wallets specification',
        free: true
      },
      {
        title: 'BIP 39: Mnemonic Seeds',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki',
        description: 'Seed phrase standard (12/24 words)',
        free: true
      },
      {
        title: 'BIP 84: Native SegWit',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki',
        description: 'Derivation scheme for P2WPKH addresses',
        free: true
      },
      {
        title: 'BIP 86: Taproot',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki',
        description: 'Derivation scheme for P2TR addresses',
        free: true
      },
      {
        title: 'Iancoleman BIP39 Tool',
        type: 'tool',
        url: 'https://iancoleman.io/bip39/',
        description: 'Generate and test HD wallet addresses',
        free: true
      }
    ]
  }
];
