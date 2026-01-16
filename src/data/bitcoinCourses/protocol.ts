// Bitcoin Protocol Deep-Dive - Technical mastery of how Bitcoin actually works
// Covers blockchain, cryptography, consensus, mining, transactions, and Bitcoin Script

import { BitcoinModule } from './foundations';
import { cryptographyLessons } from './cryptography-lessons';
import { miningLessons } from './mining-lessons';
import { scriptLessons } from './script-lessons';

// Module 3: Blockchain & Data Structures
export const blockchainModule: BitcoinModule = {
  id: 'blockchain-fundamentals',
  title: 'Blockchain Architecture & Data Structures',
  description: 'Master the technical architecture of Bitcoin\'s blockchain: block structure, Merkle trees, transaction verification, and chain reorganizations.',
  icon: '🔗',
  color: 'bg-blue-600',
  estimatedDuration: '5-6 hours',
  certificateName: 'Blockchain Architecture Expert',
  lessons: [
    {
      id: 'block-structure',
      title: 'Bitcoin Block Structure & Headers',
      description: 'Deep dive into how blocks are structured, what data they contain, and how they link together to form an immutable chain.',
      duration: 60,
      difficulty: 'intermediate',
      type: 'article',
      completed: false,
      xpReward: 75,
      content: `
# Bitcoin Block Structure & Headers

## What is a Block?

A**block** is a container data structure that aggregates transactions for inclusion in the Bitcoin blockchain.

### Block Components:

\`\`\`
┌─────────────────────────────────┐
│       BLOCK HEADER (80 bytes)   │
├─────────────────────────────────┤
│    Transaction Counter          │
├─────────────────────────────────┤
│    Transaction 1 (Coinbase)     │
├─────────────────────────────────┤
│    Transaction 2                │
├─────────────────────────────────┤
│    Transaction 3                │
├─────────────────────────────────┤
│    ...                          │
├─────────────────────────────────┤
│    Transaction N                │
└─────────────────────────────────┘
\`\`\`

## Block Header Anatomy (80 bytes)

The block header contains exactly 80 bytes of critical information:

\`\`\`
Field                | Size    | Description
---------------------|---------|--------------------------------
Version              | 4 bytes | Block version number
Previous Block Hash  | 32 bytes| Hash of previous block header
Merkle Root          | 32 bytes| Root of transaction Merkle tree
Timestamp            | 4 bytes | Unix timestamp
Difficulty Target    | 4 bytes | Proof-of-work difficulty
Nonce                | 4 bytes | Mining nonce
---------------------|---------|--------------------------------
TOTAL                | 80 bytes|
\`\`\`

### Example (Genesis Block):

\`\`\`json
{
  "version": 1,
  "previousBlockHash": "0000000000000000000000000000000000000000000000000000000000000000",
  "merkleRoot": "4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b",
  "timestamp": 1231006505,
  "bits": 486604799,
  "nonce": 2083236893
}
\`\`\`

## Block Hashing

### The Process:

1. Take the 80-byte header
2. Hash it with SHA-256
3. Hash the result again with SHA-256 (double SHA-256)
4. Result must be below target

\`\`\`python
import hashlib

def double_sha256(data):
    return hashlib.sha256(hashlib.sha256(data).digest()).digest()

def hash_block_header(header):
    # header is 80 bytes
    return double_sha256(header)

# Result must have required number of leading zeros
# Example: 00000000000000000000be90766ec5bf76c96d7c5eeb8e43d9d5e8e2fc6ba02d
\`\`\`

### Block Height vs Block Hash:

**Block Height:** Sequential block number (0, 1, 2, ...)
- Genesis block = height 0
- Current block (2026) ≈ height 870,000

**Block Hash:** Unique identifier
- Changes if ANY bit changes
- Acts as proof of work
- Links blocks together

## The Chain Structure

### How Blocks Link Together:

\`\`\`
Block N-1                    Block N                     Block N+1
┌─────────────────┐         ┌─────────────────┐        ┌─────────────────┐
│ Header:         │         │ Header:         │        │ Header:         │
│  Hash: XXXX     │◄────────│  PrevHash: XXXX │◄───────│  PrevHash: YYYY │
│  ...            │         │  Hash: YYYY     │        │  Hash: ZZZZ     │
│                 │         │  ...            │        │  ...            │
│ Transactions    │         │ Transactions    │        │ Transactions    │
└─────────────────┘         └─────────────────┘        └─────────────────┘
\`\`\`

**Key insight:** You can't change block N-1 without changing its hash, which would invalidate block N, which would invalidate block N+1, etc.

**This creates immutability.**

## Transaction Data

### Coinbase Transaction (First Transaction):

Special transaction that:
1. Creates new bitcoins (block reward)
2. Collects transaction fees
3. No inputs (appears from nothing)
4. Goes to miner's address

\`\`\`json
{
  "txid": "4a5e1e4b...",
  "version": 1,
  "vin": [{
    "coinbase": "04ffff001d0104455468652054696d65732030332f4a616e...",
    "sequence": 4294967295
  }],
  "vout": [{
    "value": 50.00000000,
    "scriptPubKey": {
      "asm": "OP_DUP OP_HASH160 ...",
      "address": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
    }
  }]
}
\`\`\`

### Regular Transactions:

- Input: References previous output (UTXO)
- Output: Creates new UTXO
- Difference: Transaction fee

## Block Size & Weight

### Block Size Evolution:

**Pre-SegWit (before 2017):**
- Maximum: 1 MB
- ~2,500 transactions per block

**Post-SegWit (after 2017):**
- Maximum: 4 MB (weight units)
- ~3,000-4,000 transactions per block
- Signature data moved to witness

### Block Weight Calculation:

\`\`\`
Block Weight = (Base size × 3) + (Total size × 1)
Maximum Weight = 4,000,000 weight units

Example:
Base size: 800 KB (non-witness data)
Witness data: 2.4 MB
Weight = (800,000 × 3) + (3,200,000 × 1) = 5,600,000... TOO BIG!
Must optimize to fit under 4M weight units
\`\`\`

## Block Time & Difficulty

### Target Block Time:

⏱️**10 minutes** (on average)

Why 10 minutes?
- Balance between security and usability
- Time for block propagation
- Reduce orphan blocks
- Manageable blockchain size

### Actual vs Target:

\`\`\`
Recent blocks (last 100):
- Fastest: 0:13 seconds
- Slowest: 47:32 minutes
- Average: ~10 minutes

This is normal! It's a random process (Poisson distribution)
\`\`\`

## Real Block Example

### Block #700,000 (September 11, 2021):

\`\`\`json
{
  "hash": "0000000000000000000590fc0f3eba193a278534220b2b37e9849e1a770ca959",
  "height": 700000,
  "version": 545259520,
  "versionHex": "20800000",
  "merkleroot": "8d5e3c5ad3d03d22...",
  "time": 1631352020,
  "mediantime": 1631349134,
  "nonce": 352130114,
  "bits": "17136aa2",
  "difficulty": 17590403066255.55,
  "chainwork": "0000000000000000000000000000000000000000216de5b977a7b6f1e5a3e5f2",
  "nTx": 2453,
  "previousblockhash": "00000000000000000003e0ebf71f69921f28f30e5c0a73f2a6a4e4c0f3fbfe50",
  "nextblockhash": "0000000000000000000a2abf3d7aa1b8...",
  "size": 1368989,
  "weight": 3992829,
  "tx": [
    "8d5e3c5ad3d03d22..." // 2453 transactions
  ]
}
\`\`\`

**Special block:** 700,000th milestone, contains taproot activation signaling.

## Block Validation Rules

A valid block must:

1. ✅ Block header hash < difficulty target
2. ✅ Block size within limits
3. ✅ First transaction is coinbase
4. ✅ Only one coinbase transaction
5. ✅ All transactions valid
6. ✅ Merkle root matches transactions
7. ✅ Timestamp reasonable (within 2 hours)
8. ✅ Previous block exists
9. ✅ Block reward correct for height
10. ✅ No double-spends

### Validation Code (Simplified):

\`\`\`python
def validate_block(block, blockchain):
    # 1. Check proof of work
    if block.hash >= block.target:
        return False
    
    # 2. Check previous block exists
    if block.prev_hash not in blockchain:
        return False
    
    # 3. Validate all transactions
    for tx in block.transactions:
        if not validate_transaction(tx, blockchain):
            return False
    
    # 4. Check coinbase reward
    expected_reward = get_block_reward(block.height) + block.total_fees()
    if block.coinbase.output > expected_reward:
        return False
    
    # 5. Verify Merkle root
    calculated_root = calculate_merkle_root(block.transactions)
    if calculated_root != block.merkle_root:
        return False
    
    return True
\`\`\`

## Orphan Blocks & Stale Blocks

### What are Orphan Blocks?

When two miners find blocks simultaneously:

\`\`\`
Height 699999 ───┬──► Block A (Miner 1)
                 │
                 └──► Block B (Miner 2)
\`\`\`

**Resolution:** Next block determines winner
- If Block A gets next block → Chain A wins
- If Block B gets next block → Chain B wins
- Loser becomes "orphan" or "stale"

**Frequency:** ~1-2% of blocks become orphans

### Economic Impact:

- Orphaned blocks: Miner gets NOTHING
- Incentivizes well-connected nodes
- Drives pool centralization (unfortunately)
- ~$200,000+ lost per orphan (at current prices)

## Block Explorer Deep Dive

### Using Block Explorers:

Popular explorers:
- Blockstream.info
- Mempool.space
- Blockchain.com
- BTC.com

### What to Look For:

1.**Block hash** - Unique identifier
2.**Height** - Position in chain
3.**Timestamp** - When mined
4.**Miner** - Who found it (often pool)
5.**Size/Weight** - Block capacity used
6.**Transaction count** - Number of txs
7.**Fees** - Total fees collected
8.**Reward** - Coinbase amount

## Hands-On Exercise

### Task: Analyze a Recent Block

1. Go to mempool.space
2. Find the latest block
3. Answer these questions:
   - What's the block hash?
   - How many transactions?
   - What was the fee rate?
   - How full was the block?
   - Who mined it?

### Bonus Challenge:

Find these special blocks:
- Genesis block (0)
- Pizza block (57,043)
- First halving block (210,000)
- SegWit activation (481,824)
- Taproot activation (709,632)

## Key Takeaways

1. 🔗**Blocks are linked** by including previous hash
2. 🔢**80 bytes** is all it takes for proof of work
3. ⏱️**10 minutes** average, but highly variable
4. 🔐**Immutability** comes from computational cost
5. 💰**Miners** are paid via coinbase transaction
6. 📊**Block explorers** are your best friend

---

*"The steady addition of a constant amount of new coins is analogous to gold miners expending resources to add gold to circulation. In our case, it is CPU time and electricity that is expended."* - Satoshi Nakamoto

**Next:** Merkle Trees & Transaction Verification 🌳
      `,
      resources: [
        {
          title: 'Mempool.space',
          type: 'tool',
          url: 'https://mempool.space',
          description: 'Best Bitcoin block explorer with visualizations',
          free: true
        },
        {
          title: 'Bitcoin Developer Guide - Blocks',
          type: 'documentation',
          url: 'https://developer.bitcoin.org/devguide/block_chain.html',
          description: 'Official Bitcoin block structure documentation',
          free: true
        },
        {
          title: 'Mastering Bitcoin Chapter 9',
          type: 'book',
          url: 'https://github.com/bitcoinbook/bitcoinbook',
          description: 'Andreas Antonopoulos - The Blockchain (Free online)',
          free: true
        }
      ]
    }
  ]
};

// Module 4: Cryptography
export const cryptographyModule: BitcoinModule = {
  id: 'bitcoin-cryptography',
  title: 'Bitcoin Cryptography Deep-Dive',
  description: 'Master the cryptographic foundations of Bitcoin: hash functions, digital signatures, elliptic curves, and Schnorr signatures.',
  icon: 'Lock',
  color: 'bg-purple-600',
  estimatedDuration: '6-7 hours',
  certificateName: 'Bitcoin Cryptography Expert',
  lessons: cryptographyLessons
};

// Module 5: Consensus & Mining
export const consensusModule: BitcoinModule = {
  id: 'consensus-mining',
  title: 'Proof of Work & Mining',
  description: 'Understand Nakamoto consensus, the mining process, difficulty adjustment, and network security.',
  icon: '⛏️',
  color: 'bg-gray-600',
  estimatedDuration: '4-5 hours',
  certificateName: 'Bitcoin Mining Expert',
  lessons: miningLessons
};

// Module 6: Bitcoin Script
export const scriptModule: BitcoinModule = {
  id: 'bitcoin-script',
  title: 'Bitcoin Script & Smart Contracts',
  description: 'Learn Bitcoin\'s stack-based scripting language, standard script types, and advanced covenant proposals.',
  icon: 'FileText',
  color: 'bg-green-600',
  estimatedDuration: '5-6 hours',
  certificateName: 'Bitcoin Script Master',
  lessons: scriptLessons
};

export const bitcoinProtocolModules = [
  blockchainModule,
  cryptographyModule,
  consensusModule,
  scriptModule
];


