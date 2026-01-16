// Application Development Lessons - Module 8
// Building Bitcoin wallets, handling transactions, and integrating with Bitcoin networks

import { BitcoinLesson } from './foundations';

export const developmentLessons: BitcoinLesson[] = [
  {
    id: 'wallet-development',
    title: 'Building Bitcoin Wallets: Architecture & Best Practices',
    description: 'Learn to build secure Bitcoin wallets: key management, address generation, HD wallets, and transaction signing.',
    duration: 70,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 100,
    content: `
# Building Bitcoin Wallets

## Wallet Architecture

A Bitcoin wallet manages:
1. **Private keys** (secret)
2. **Public keys** (derived from private)
3. **Addresses** (derived from public keys)
4. **UTXOs** (unspent transaction outputs)
5. **Transactions** (send/receive)

### Wallet Types:

\`\`\`
┌─────────────────────────────────────────────┐
│            Wallet Types                     │
├─────────────────────────────────────────────┤
│                                             │
│  1. Non-Deterministic (Random)              │
│     - Generate random private keys          │
│     - Must backup each key                  │
│     - ❌ Not recommended (old)              │
│                                             │
│  2. Deterministic (HD Wallet)               │
│     - All keys from single seed             │
│     - 12/24 word mnemonic                   │
│     - ✅ Modern standard (BIP 32/39/44)     │
│                                             │
│  3. Hardware Wallet                         │
│     - Keys never leave device               │
│     - Air-gapped security                   │
│     - ✅ Most secure                        │
│                                             │
└─────────────────────────────────────────────┘
\`\`\`

## HD Wallets (BIP 32/39/44)

**Hierarchical Deterministic** wallets derive all keys from one seed.

### Key Derivation Path:

\`\`\`
m / purpose' / coin_type' / account' / change / address_index

Example: m/84'/0'/0'/0/0

m:              Master key
84':            Purpose (Native SegWit)
0':             Bitcoin mainnet
0':             First account
0:              External chain (receiving)
0:              First address

' = Hardened derivation (cannot derive parent)
\`\`\`

### BIP Standards:

| BIP | Purpose | Path | Address Format |
|-----|---------|------|----------------|
| **BIP 44** | Legacy | m/44'/0'/0' | 1... (P2PKH) |
| **BIP 49** | Nested SegWit | m/49'/0'/0' | 3... (P2SH-P2WPKH) |
| **BIP 84** | Native SegWit | m/84'/0'/0' | bc1q... (P2WPKH) |
| **BIP 86** | Taproot | m/86'/0'/0' | bc1p... (P2TR) |

### Mnemonic (BIP 39):

12 or 24 words → Seed → Master key → All keys

\`\`\`
Example mnemonic:
"witch collapse practice feed shame open despair 
 creek road again ice least"

→ Entropy (128-256 bits)
→ SHA256 checksum
→ Divide into 11-bit groups
→ Map to BIP39 wordlist (2048 words)
\`\`\`

## Building a Simple Wallet

### Step 1: Generate Mnemonic

\`\`\`typescript
import * as bip39 from 'bip39';

// Generate 12-word mnemonic (128 bits entropy)
const mnemonic = bip39.generateMnemonic();
console.log(mnemonic);
// "abandon abandon abandon abandon abandon abandon 
//  abandon abandon abandon abandon abandon about"

// Validate
const isValid = bip39.validateMnemonic(mnemonic);
console.log(isValid); // true

// Convert to seed (512 bits)
const seed = bip39.mnemonicToSeedSync(mnemonic);
console.log(seed.toString('hex'));
\`\`\`

### Step 2: Derive Keys (BIP 32)

\`\`\`typescript
import * as ecc from 'tiny-secp256k1';
import { BIP32Factory } from 'bip32';

const bip32 = BIP32Factory(ecc);

// Create master key from seed
const root = bip32.fromSeed(seed);

// Derive first receiving address (BIP 84 - Native SegWit)
const path = "m/84'/0'/0'/0/0";
const child = root.derivePath(path);

// Get private key
const privateKey = child.privateKey;
console.log('Private Key:', privateKey?.toString('hex'));

// Get public key
const publicKey = child.publicKey;
console.log('Public Key:', publicKey.toString('hex'));
\`\`\`

### Step 3: Generate Address

\`\`\`typescript
import * as bitcoin from 'bitcoinjs-lib';
import { payments } from 'bitcoinjs-lib';

// Create P2WPKH (Native SegWit) address
const { address } = payments.p2wpkh({
  pubkey: publicKey,
  network: bitcoin.networks.bitcoin
});

console.log('Address:', address);
// bc1q...
\`\`\`

### Step 4: Complete Wallet Class

\`\`\`typescript
class HDWallet {
  private root: BIP32Interface;
  private network: bitcoin.Network;
  
  constructor(mnemonic: string, network = bitcoin.networks.bitcoin) {
    const seed = bip39.mnemonicToSeedSync(mnemonic);
    this.root = bip32.fromSeed(seed, network);
    this.network = network;
  }
  
  // Generate receiving address
  getAddress(index: number, account = 0, addressType = 'p2wpkh'): string {
    const paths = {
      p2pkh: \`m/44'/0'/\${account}'/0/\${index}\`,  // Legacy
      p2wpkh: \`m/84'/0'/\${account}'/0/\${index}\`, // Native SegWit
      p2tr: \`m/86'/0'/\${account}'/0/\${index}\`    // Taproot
    };
    
    const path = paths[addressType];
    const child = this.root.derivePath(path);
    
    let payment;
    switch (addressType) {
      case 'p2pkh':
        payment = payments.p2pkh({ pubkey: child.publicKey, network: this.network });
        break;
      case 'p2wpkh':
        payment = payments.p2wpkh({ pubkey: child.publicKey, network: this.network });
        break;
      case 'p2tr':
        const xOnlyPubkey = child.publicKey.slice(1, 33); // Remove prefix
        payment = payments.p2tr({ internalPubkey: xOnlyPubkey, network: this.network });
        break;
    }
    
    return payment.address!;
  }
  
  // Generate change address
  getChangeAddress(index: number, account = 0): string {
    const path = \`m/84'/0'/\${account}'/1/\${index}\`; // 1 = internal chain
    const child = this.root.derivePath(path);
    const { address } = payments.p2wpkh({
      pubkey: child.publicKey,
      network: this.network
    });
    return address!;
  }
  
  // Get private key for signing
  getPrivateKey(index: number, account = 0): Buffer {
    const path = \`m/84'/0'/\${account}'/0/\${index}\`;
    const child = this.root.derivePath(path);
    return child.privateKey!;
  }
  
  // Sign message
  signMessage(message: string, index: number): string {
    const privateKey = this.getPrivateKey(index);
    const messageHash = bitcoin.crypto.sha256(Buffer.from(message));
    const signature = ecc.sign(messageHash, privateKey);
    return signature.toString('hex');
  }
}

// Usage
const wallet = new HDWallet(mnemonic);
const address0 = wallet.getAddress(0); // First address
const address1 = wallet.getAddress(1); // Second address
const changeAddr = wallet.getChangeAddress(0);

console.log('Receiving addresses:', address0, address1);
console.log('Change address:', changeAddr);
\`\`\`

## Key Management Best Practices

### 1. Secure Storage

\`\`\`typescript
// ❌ NEVER store keys in plain text
localStorage.setItem('privateKey', privateKey);

// ✅ Encrypt before storage
import crypto from 'crypto';

function encryptKey(privateKey: Buffer, password: string): string {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(password, salt, 32);
  const iv = crypto.randomBytes(16);
  
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  const encrypted = Buffer.concat([
    cipher.update(privateKey),
    cipher.final()
  ]);
  
  return JSON.stringify({
    encrypted: encrypted.toString('hex'),
    salt: salt.toString('hex'),
    iv: iv.toString('hex')
  });
}

function decryptKey(encryptedData: string, password: string): Buffer {
  const { encrypted, salt, iv } = JSON.parse(encryptedData);
  const key = crypto.scryptSync(password, Buffer.from(salt, 'hex'), 32);
  
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    key,
    Buffer.from(iv, 'hex')
  );
  
  return Buffer.concat([
    decipher.update(Buffer.from(encrypted, 'hex')),
    decipher.final()
  ]);
}
\`\`\`

### 2. Mnemonic Backup

\`\`\`typescript
class WalletBackup {
  // Export encrypted backup
  exportBackup(wallet: HDWallet, password: string): string {
    const backup = {
      version: '1.0',
      created: Date.now(),
      encrypted: encryptKey(wallet.root.privateKey!, password),
      checksum: this.calculateChecksum(wallet.root.publicKey)
    };
    return JSON.stringify(backup);
  }
  
  // Verify backup integrity
  verifyBackup(backup: string, expectedAddress: string): boolean {
    const data = JSON.parse(backup);
    // Verify first address matches
    const wallet = new HDWallet(/* from backup */);
    return wallet.getAddress(0) === expectedAddress;
  }
  
  private calculateChecksum(publicKey: Buffer): string {
    return bitcoin.crypto.hash256(publicKey).toString('hex').slice(0, 8);
  }
}
\`\`\`

### 3. Multi-Signature Wallets

\`\`\`typescript
// 2-of-3 multisig wallet
function createMultisigAddress(pubkeys: Buffer[]): string {
  const { address } = payments.p2wsh({
    redeem: payments.p2ms({
      m: 2, // Required signatures
      pubkeys: pubkeys, // 3 public keys
      network: bitcoin.networks.bitcoin
    })
  });
  return address!;
}

// Generate 3 keys from different seeds
const wallet1 = new HDWallet(mnemonic1);
const wallet2 = new HDWallet(mnemonic2);
const wallet3 = new HDWallet(mnemonic3);

const pubkeys = [
  Buffer.from(wallet1.getAddress(0), 'hex'),
  Buffer.from(wallet2.getAddress(0), 'hex'),
  Buffer.from(wallet3.getAddress(0), 'hex')
];

const multisigAddress = createMultisigAddress(pubkeys);
console.log('2-of-3 Multisig:', multisigAddress);
\`\`\`

## UTXO Management

### Track UTXOs

\`\`\`typescript
interface UTXO {
  txid: string;
  vout: number;
  value: number; // satoshis
  address: string;
  scriptPubKey: string;
  confirmations: number;
}

class UTXOManager {
  private utxos: UTXO[] = [];
  
  async fetchUTXOs(address: string): Promise<UTXO[]> {
    // Use blockchain API (e.g., blockstream.info)
    const response = await fetch(
      \`https://blockstream.info/api/address/\${address}/utxo\`
    );
    this.utxos = await response.json();
    return this.utxos;
  }
  
  // Get total balance
  getBalance(): number {
    return this.utxos.reduce((sum, utxo) => sum + utxo.value, 0);
  }
  
  // Select UTXOs for transaction (coin selection)
  selectCoins(targetAmount: number): UTXO[] {
    // Simple algorithm: largest first
    const sorted = [...this.utxos].sort((a, b) => b.value - a.value);
    
    let selected: UTXO[] = [];
    let total = 0;
    
    for (const utxo of sorted) {
      selected.push(utxo);
      total += utxo.value;
      
      if (total >= targetAmount) {
        break;
      }
    }
    
    if (total < targetAmount) {
      throw new Error('Insufficient funds');
    }
    
    return selected;
  }
}
\`\`\`

## Address Gap Limit

HD wallets use **gap limit** to detect used addresses:

\`\`\`typescript
class AddressScanner {
  private readonly GAP_LIMIT = 20;
  
  async scanAddresses(wallet: HDWallet): Promise<string[]> {
    const usedAddresses: string[] = [];
    let consecutiveUnused = 0;
    let index = 0;
    
    while (consecutiveUnused < this.GAP_LIMIT) {
      const address = wallet.getAddress(index);
      const hasTransactions = await this.checkAddress(address);
      
      if (hasTransactions) {
        usedAddresses.push(address);
        consecutiveUnused = 0;
      } else {
        consecutiveUnused++;
      }
      
      index++;
    }
    
    return usedAddresses;
  }
  
  private async checkAddress(address: string): Promise<boolean> {
    const response = await fetch(
      \`https://blockstream.info/api/address/\${address}\`
    );
    const data = await response.json();
    return data.chain_stats.tx_count > 0;
  }
}
\`\`\`

## Watch-Only Wallets

Track addresses without private keys:

\`\`\`typescript
class WatchOnlyWallet {
  private xpub: string; // Extended public key
  
  constructor(xpub: string) {
    this.xpub = xpub;
  }
  
  getAddress(index: number): string {
    const node = bip32.fromBase58(this.xpub);
    const child = node.derive(0).derive(index);
    const { address } = payments.p2wpkh({
      pubkey: child.publicKey
    });
    return address!;
  }
  
  // Can view transactions, cannot sign
  async getBalance(): Promise<number> {
    let balance = 0;
    for (let i = 0; i < 20; i++) {
      const address = this.getAddress(i);
      balance += await this.fetchBalance(address);
    }
    return balance;
  }
}
\`\`\`

## Wallet Security Checklist

- [ ] Never store private keys unencrypted
- [ ] Use strong password for key encryption
- [ ] Implement mnemonic backup mechanism
- [ ] Validate all user inputs (addresses, amounts)
- [ ] Use gap limit for address discovery
- [ ] Implement rate limiting on API calls
- [ ] Clear sensitive data from memory after use
- [ ] Use hardware wallet integration when possible
- [ ] Implement transaction confirmation before broadcast
- [ ] Log security events (failed auth, etc.)

## Key Takeaways

✅ HD wallets derive all keys from one seed (BIP 32/39/44)  
✅ Mnemonic phrases backup entire wallet (12/24 words)  
✅ Different BIP standards for different address types  
✅ Always encrypt private keys before storage  
✅ Use gap limit (20) for address discovery  
✅ Implement proper UTXO management  
✅ Watch-only wallets track without private keys  

## Test Your Knowledge

1. What's the difference between BIP 44 and BIP 84?
2. Why is the gap limit important?
3. How would you implement a 2-of-3 multisig wallet?
4. What's the advantage of watch-only wallets?

`,
    resources: [
      {
        title: 'bitcoinjs-lib',
        type: 'tool',
        url: 'https://github.com/bitcoinjs/bitcoinjs-lib',
        description: 'JavaScript Bitcoin library for wallet development',
        free: true
      },
      {
        title: 'BIP 32: HD Wallets',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki',
        description: 'Hierarchical Deterministic Wallets specification',
        free: true
      },
      {
        title: 'BIP 39: Mnemonic Code',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki',
        description: 'Mnemonic seed phrase standard',
        free: true
      },
      {
        title: 'Bitcoin Dev Kit (BDK)',
        type: 'tool',
        url: 'https://bitcoindevkit.org/',
        description: 'Rust-based Bitcoin wallet library',
        free: true
      }
    ]
  },
  {
    id: 'transaction-building',
    title: 'Transaction Construction & Broadcasting',
    description: 'Master transaction creation: inputs, outputs, fees, RBF, CPFP, PSBTs, and transaction broadcasting.',
    duration: 65,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 95,
    content: `
# Building Bitcoin Transactions

## Transaction Structure

Bitcoin transactions transform UTXOs:

\`\`\`
┌─────────────────────────────────────┐
│         Transaction                 │
├─────────────────────────────────────┤
│                                     │
│  Inputs (What you spend):           │
│    - Previous tx reference (txid)   │
│    - Output index (vout)            │
│    - scriptSig / Witness            │
│    - Sequence number                │
│                                     │
│  Outputs (Where it goes):           │
│    - Amount (satoshis)              │
│    - scriptPubKey (locking script)  │
│                                     │
│  Metadata:                          │
│    - Version                        │
│    - Locktime                       │
│                                     │
└─────────────────────────────────────┘

Fee = Sum(inputs) - Sum(outputs)
\`\`\`

## Creating a Transaction

### Step 1: Select UTXOs

\`\`\`typescript
import * as bitcoin from 'bitcoinjs-lib';

interface TransactionInput {
  txid: string;
  vout: number;
  value: number;
  privateKey: Buffer;
}

// Target: Send 0.001 BTC (100,000 sats)
const targetAmount = 100000;
const feeRate = 10; // sat/vByte

// Available UTXOs
const utxos: TransactionInput[] = [
  {
    txid: 'abc123...',
    vout: 0,
    value: 50000,
    privateKey: wallet.getPrivateKey(0)
  },
  {
    txid: 'def456...',
    vout: 1,
    value: 80000,
    privateKey: wallet.getPrivateKey(1)
  }
];

// Select coins (simple: use all)
const selectedUTXOs = utxos;
const totalInput = selectedUTXOs.reduce((sum, u) => sum + u.value, 0);
// Total: 130,000 sats
\`\`\`

### Step 2: Calculate Fee

\`\`\`typescript
function estimateTransactionSize(
  numInputs: number,
  numOutputs: number,
  segwit = true
): number {
  // Rough estimates (vBytes)
  if (segwit) {
    return 10 + (numInputs * 68) + (numOutputs * 31);
  } else {
    return 10 + (numInputs * 148) + (numOutputs * 34);
  }
}

const txSize = estimateTransactionSize(2, 2, true); // 2 in, 2 out
const estimatedFee = txSize * feeRate;
console.log(\`Estimated fee: \${estimatedFee} sats\`);

// Calculate change
const changeAmount = totalInput - targetAmount - estimatedFee;
console.log(\`Change: \${changeAmount} sats\`);
\`\`\`

### Step 3: Build Transaction

\`\`\`typescript
async function buildTransaction(
  recipient: string,
  amount: number,
  utxos: TransactionInput[],
  changeAddress: string,
  feeRate: number
): Promise<bitcoin.Transaction> {
  
  const psbt = new bitcoin.Psbt({ network: bitcoin.networks.bitcoin });
  
  // Add inputs
  for (const utxo of utxos) {
    // Fetch previous tx to get scriptPubKey
    const prevTx = await fetchTransaction(utxo.txid);
    
    psbt.addInput({
      hash: utxo.txid,
      index: utxo.vout,
      witnessUtxo: {
        script: prevTx.outs[utxo.vout].script,
        value: utxo.value
      }
    });
  }
  
  // Add recipient output
  psbt.addOutput({
    address: recipient,
    value: amount
  });
  
  // Calculate fee and change
  const totalInput = utxos.reduce((sum, u) => sum + u.value, 0);
  const txSize = estimateTransactionSize(utxos.length, 2, true);
  const fee = txSize * feeRate;
  const change = totalInput - amount - fee;
  
  // Add change output (if > dust limit)
  if (change > 546) { // 546 sats = dust limit
    psbt.addOutput({
      address: changeAddress,
      value: change
    });
  }
  
  return psbt;
}

// Usage
const psbt = await buildTransaction(
  'bc1q...', // recipient
  100000,   // amount
  utxos,    // selected UTXOs
  'bc1q...', // change address
  10        // fee rate
);
\`\`\`

### Step 4: Sign Transaction

\`\`\`typescript
function signTransaction(
  psbt: bitcoin.Psbt,
  privateKeys: Buffer[]
): bitcoin.Transaction {
  
  // Sign each input with corresponding key
  privateKeys.forEach((privateKey, index) => {
    psbt.signInput(index, ECPair.fromPrivateKey(privateKey));
  });
  
  // Validate signatures
  if (!psbt.validateSignaturesOfAllInputs()) {
    throw new Error('Invalid signatures');
  }
  
  // Finalize (add scriptWitness)
  psbt.finalizeAllInputs();
  
  // Extract signed transaction
  const tx = psbt.extractTransaction();
  return tx;
}

const signedTx = signTransaction(psbt, utxos.map(u => u.privateKey));
console.log('Signed tx hex:', signedTx.toHex());
\`\`\`

### Step 5: Broadcast Transaction

\`\`\`typescript
async function broadcastTransaction(tx: bitcoin.Transaction): Promise<string> {
  const txHex = tx.toHex();
  
  // Option 1: Use blockchain API
  const response = await fetch('https://blockstream.info/api/tx', {
    method: 'POST',
    body: txHex
  });
  
  const txid = await response.text();
  return txid;
}

const txid = await broadcastTransaction(signedTx);
console.log('Transaction broadcast! TXID:', txid);
console.log(\`Track: https://mempool.space/tx/\${txid}\`);
\`\`\`

## PSBTs: Partially Signed Bitcoin Transactions

**BIP 174** - Standard for multi-party transaction signing:

\`\`\`typescript
// Use case: Hardware wallet, multisig, CoinJoin

// Party 1: Create PSBT
const psbt = new bitcoin.Psbt();
psbt.addInput({...});
psbt.addOutput({...});

// Encode PSBT (base64)
const psbtBase64 = psbt.toBase64();

// → Send to hardware wallet or other party

// Party 2: Sign PSBT
const receivedPsbt = bitcoin.Psbt.fromBase64(psbtBase64);
receivedPsbt.signInput(0, keyPair);

// → Send back signed PSBT

// Party 1: Finalize and broadcast
psbt.combine(receivedPsbt); // Merge signatures
psbt.finalizeAllInputs();
const tx = psbt.extractTransaction();
await broadcastTransaction(tx);
\`\`\`

### PSBT Workflow:

\`\`\`
Creator   →  Creates PSBT with inputs/outputs
   ↓
Updater   →  Adds witness UTXOs, HD paths
   ↓
Signer(s) →  Add signatures (can be multiple parties)
   ↓
Combiner  →  Merges partially signed PSBTs
   ↓
Finalizer →  Adds scriptWitness, finalizes
   ↓
Extractor →  Extracts broadcast-ready tx
\`\`\`

## Fee Estimation

### Dynamic Fee Rates:

\`\`\`typescript
async function estimateFee(): Promise<{
  fastestFee: number;
  halfHourFee: number;
  hourFee: number;
}> {
  const response = await fetch(
    'https://mempool.space/api/v1/fees/recommended'
  );
  return await response.json();
}

// Usage
const fees = await estimateFee();
console.log('Fast (next block):', fees.fastestFee, 'sat/vB');
console.log('Medium (30 min):', fees.halfHourFee, 'sat/vB');
console.log('Slow (1 hour):', fees.hourFee, 'sat/vB');
\`\`\`

### Fee Calculation:

\`\`\`
Fee = Transaction Size (vBytes) × Fee Rate (sat/vB)

SegWit discount:
Weight = (Base size × 3) + Total size
vBytes = Weight / 4

Example:
Base: 100 bytes (no witness)
Total: 200 bytes (with witness)
Weight: (100 × 3) + 200 = 500
vBytes: 500 / 4 = 125 vB

Fee at 10 sat/vB: 125 × 10 = 1,250 sats
\`\`\`

## Replace-By-Fee (RBF)

**BIP 125** - Replace unconfirmed transaction with higher fee:

\`\`\`typescript
// Original transaction (enable RBF)
function createRBFTransaction(
  utxos: TransactionInput[],
  outputs: Output[],
  feeRate: number
): bitcoin.Psbt {
  
  const psbt = new bitcoin.Psbt();
  
  // Add inputs with sequence < 0xfffffffe (enables RBF)
  utxos.forEach(utxo => {
    psbt.addInput({
      hash: utxo.txid,
      index: utxo.vout,
      sequence: 0xfffffffd, // RBF enabled
      witnessUtxo: {
        script: utxo.script,
        value: utxo.value
      }
    });
  });
  
  // Add outputs...
  
  return psbt;
}

// Replace with higher fee
async function replaceTransaction(
  originalTx: bitcoin.Transaction,
  newFeeRate: number
): Promise<bitcoin.Transaction> {
  
  const psbt = new bitcoin.Psbt();
  
  // Same inputs (re-sign)
  originalTx.ins.forEach((input, i) => {
    psbt.addInput({
      hash: input.hash,
      index: input.index,
      sequence: input.sequence,
      witnessUtxo: {
        script: originalTx.outs[i].script,
        value: originalTx.outs[i].value
      }
    });
  });
  
  // Adjust outputs to increase fee
  const newFee = calculateFee(originalTx.virtualSize(), newFeeRate);
  
  // Reduce change output
  psbt.addOutput({
    address: originalTx.outs[0].address,
    value: originalTx.outs[0].value // Keep recipient same
  });
  
  psbt.addOutput({
    address: originalTx.outs[1].address,
    value: originalTx.outs[1].value - (newFee - oldFee) // Reduce change
  });
  
  // Sign and broadcast
  // ...
}
\`\`\`

## Child-Pays-For-Parent (CPFP)

Accelerate stuck transaction by spending its output with high fee:

\`\`\`typescript
async function cpfpTransaction(
  stuckTxid: string,
  stuckVout: number,
  newFeeRate: number
): Promise<bitcoin.Transaction> {
  
  const psbt = new bitcoin.Psbt();
  
  // Spend output from stuck transaction
  psbt.addInput({
    hash: stuckTxid,
    index: stuckVout,
    witnessUtxo: {
      script: stuckUtxo.script,
      value: stuckUtxo.value
    }
  });
  
  // Pay to self with high fee
  const fee = calculateFee(txSize, newFeeRate);
  
  // Fee high enough to cover BOTH transactions
  // effectiveFeeRate = (stuckFee + childFee) / (stuckSize + childSize)
  
  psbt.addOutput({
    address: myAddress,
    value: stuckUtxo.value - fee // High fee
  });
  
  // Sign and broadcast
  // Miners will include both parent and child
  
  return psbt.extractTransaction();
}
\`\`\`

## Batch Transactions

Save fees by combining multiple payments:

\`\`\`typescript
function batchTransaction(
  payments: Array<{ address: string; amount: number }>,
  utxos: TransactionInput[],
  feeRate: number
): bitcoin.Psbt {
  
  const psbt = new bitcoin.Psbt();
  
  // Single input set
  utxos.forEach(utxo => {
    psbt.addInput({
      hash: utxo.txid,
      index: utxo.vout,
      witnessUtxo: {
        script: utxo.script,
        value: utxo.value
      }
    });
  });
  
  // Multiple outputs
  payments.forEach(payment => {
    psbt.addOutput({
      address: payment.address,
      value: payment.amount
    });
  });
  
  // Add change output
  const totalInput = utxos.reduce((sum, u) => sum + u.value, 0);
  const totalOutput = payments.reduce((sum, p) => sum + p.amount, 0);
  const txSize = estimateTransactionSize(utxos.length, payments.length + 1);
  const fee = txSize * feeRate;
  const change = totalInput - totalOutput - fee;
  
  if (change > 546) {
    psbt.addOutput({
      address: changeAddress,
      value: change
    });
  }
  
  return psbt;
}

// Example: Pay 10 people in one transaction
const payments = [
  { address: 'bc1q...', amount: 10000 },
  { address: 'bc1q...', amount: 20000 },
  // ... 8 more
];

const batchTx = batchTransaction(payments, utxos, 5);
// Saves ~90% on fees vs 10 separate transactions!
\`\`\`

## Transaction Types

### 1. Simple Payment (P2WPKH)

\`\`\`typescript
// 1 input → 2 outputs (recipient + change)
const tx = await buildTransaction(
  'bc1qrecipient...', // to
  100000,            // amount
  [utxo],           // from
  'bc1qchange...',   // change
  10                // fee rate
);
// Size: ~140 vB
// Fee: ~1,400 sats
\`\`\`

### 2. Multisig Transaction (2-of-3)

\`\`\`typescript
const psbt = new bitcoin.Psbt();
psbt.addInput({
  hash: multisigUtxo.txid,
  index: multisigUtxo.vout,
  witnessUtxo: {
    script: p2wsh.output,
    value: multisigUtxo.value
  },
  witnessScript: p2ms.output // 2-of-3 script
});

// Sign with 2 of 3 keys
psbt.signInput(0, keyPair1);
psbt.signInput(0, keyPair2);
// keyPair3 not needed

psbt.finalizeAllInputs();
\`\`\`

### 3. Time-Locked Transaction

\`\`\`typescript
const psbt = new bitcoin.Psbt();

// Set locktime (Unix timestamp or block height)
psbt.setLocktime(1735689600); // Jan 1, 2027

psbt.addInput({
  hash: utxo.txid,
  index: utxo.vout,
  sequence: 0xfffffffe, // Required for locktime
  witnessUtxo: {
    script: utxo.script,
    value: utxo.value
  }
});

// Cannot be mined before locktime!
\`\`\`

## Testing Transactions

### Testnet:

\`\`\`typescript
// Switch to testnet
const network = bitcoin.networks.testnet;

const wallet = new HDWallet(mnemonic, network);
const address = wallet.getAddress(0);
console.log('Testnet address:', address);
// tb1q... or 2N... (testnet prefixes)

// Get testnet coins
// Faucet: https://testnet-faucet.mempool.co
\`\`\`

### Regtest (Local):

\`\`\`bash
# Start regtest node
bitcoind -regtest -daemon

# Generate blocks
bitcoin-cli -regtest generatetoaddress 101 <address>

# Send transaction
bitcoin-cli -regtest sendtoaddress <address> 1.0

# Mine block
bitcoin-cli -regtest generatetoaddress 1 <address>
\`\`\`

## Key Takeaways

✅ Transactions transform UTXOs with inputs and outputs  
✅ Fee = inputs - outputs (no explicit fee field)  
✅ PSBTs enable multi-party signing workflows  
✅ RBF allows replacing with higher fee  
✅ CPFP accelerates by spending output  
✅ Batch transactions save significant fees  
✅ Always test on testnet/regtest first  

## Test Your Knowledge

1. How do you calculate transaction fee?
2. What's the difference between RBF and CPFP?
3. When should you use PSBTs?
4. Why is batching transactions efficient?

`,
    resources: [
      {
        title: 'BIP 174: PSBTs',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki',
        description: 'Partially Signed Bitcoin Transactions standard',
        free: true
      },
      {
        title: 'BIP 125: RBF',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0125.mediawiki',
        description: 'Replace-By-Fee specification',
        free: true
      },
      {
        title: 'Mempool.space API',
        type: 'documentation',
        url: 'https://mempool.space/docs/api/rest',
        description: 'Bitcoin blockchain and mempool API',
        free: true
      },
      {
        title: 'Bitcoin Transaction Guide',
        type: 'article',
        url: 'https://developer.bitcoin.org/devguide/transactions.html',
        description: 'Official Bitcoin developer guide',
        free: true
      }
    ]
  },
  {
    id: 'rpc-apis',
    title: 'Bitcoin Core RPC & Blockchain APIs',
    description: 'Integrate with Bitcoin: RPC commands, REST APIs, Electrum servers, and building blockchain applications.',
    duration: 55,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 85,
    content: `
# Bitcoin RPC & APIs

## Bitcoin Core RPC

**Remote Procedure Call** - Communicate with Bitcoin Core node

### Setup Bitcoin Core:

\`\`\`bash
# Install Bitcoin Core
# Download from bitcoin.org

# Configure (bitcoin.conf)
server=1
rpcuser=bitcoinrpc
rpcpassword=YOUR_SECURE_PASSWORD
rpcport=8332

# Testnet
testnet=1
[test]
rpcport=18332

# Start Bitcoin Core
bitcoind -daemon

# Check status
bitcoin-cli getblockchaininfo
\`\`\`

### Basic RPC Commands:

\`\`\`bash
# Blockchain info
bitcoin-cli getblockchaininfo
bitcoin-cli getbestblockhash
bitcoin-cli getblockcount

# Network info
bitcoin-cli getnetworkinfo
bitcoin-cli getpeerinfo
bitcoin-cli getconnectioncount

# Wallet commands
bitcoin-cli getnewaddress
bitcoin-cli getbalance
bitcoin-cli listunspent
bitcoin-cli sendtoaddress <address> <amount>

# Transaction info
bitcoin-cli getrawtransaction <txid> true
bitcoin-cli gettransaction <txid>
bitcoin-cli decoderawtransaction <hex>

# Block info
bitcoin-cli getblock <blockhash>
bitcoin-cli getblockhash <height>
\`\`\`

### RPC via HTTP:

\`\`\`typescript
import axios from 'axios';

class BitcoinRPC {
  private url: string;
  private auth: { username: string; password: string };
  
  constructor(
    host = 'localhost',
    port = 8332,
    username = 'bitcoinrpc',
    password: string
  ) {
    this.url = \`http://\${host}:\${port}\`;
    this.auth = { username, password };
  }
  
  async call(method: string, params: any[] = []): Promise<any> {
    const response = await axios.post(
      this.url,
      {
        jsonrpc: '1.0',
        id: Date.now(),
        method,
        params
      },
      { auth: this.auth }
    );
    
    if (response.data.error) {
      throw new Error(response.data.error.message);
    }
    
    return response.data.result;
  }
  
  // Blockchain methods
  async getBlockchainInfo() {
    return await this.call('getblockchaininfo');
  }
  
  async getBlockCount(): Promise<number> {
    return await this.call('getblockcount');
  }
  
  async getBlockHash(height: number): Promise<string> {
    return await this.call('getblockhash', [height]);
  }
  
  async getBlock(hash: string): Promise<any> {
    return await this.call('getblock', [hash, 2]); // verbosity=2
  }
  
  // Transaction methods
  async getRawTransaction(txid: string): Promise<any> {
    return await this.call('getrawtransaction', [txid, true]);
  }
  
  async sendRawTransaction(hex: string): Promise<string> {
    return await this.call('sendrawtransaction', [hex]);
  }
  
  async decodeRawTransaction(hex: string): Promise<any> {
    return await this.call('decoderawtransaction', [hex]);
  }
  
  // Wallet methods
  async getNewAddress(label = '', addressType = 'bech32'): Promise<string> {
    return await this.call('getnewaddress', [label, addressType]);
  }
  
  async getBalance(): Promise<number> {
    return await this.call('getbalance');
  }
  
  async listUnspent(
    minconf = 1,
    maxconf = 9999999,
    addresses?: string[]
  ): Promise<any[]> {
    return await this.call('listunspent', [minconf, maxconf, addresses]);
  }
  
  async sendToAddress(
    address: string,
    amount: number,
    comment = ''
  ): Promise<string> {
    return await this.call('sendtoaddress', [address, amount, comment]);
  }
}

// Usage
const rpc = new BitcoinRPC('localhost', 18332, 'bitcoinrpc', 'password');

const info = await rpc.getBlockchainInfo();
console.log('Chain:', info.chain);
console.log('Blocks:', info.blocks);
console.log('Sync:', info.verificationprogress * 100, '%');

const address = await rpc.getNewAddress();
console.log('New address:', address);
\`\`\`

## REST API (Bitcoin Core)

**RESTful interface** - HTTP requests without authentication

### Enable REST:

\`\`\`bash
# bitcoin.conf
rest=1
\`\`\`

### REST Endpoints:

\`\`\`typescript
class BitcoinREST {
  private baseUrl: string;
  
  constructor(host = 'localhost', port = 8332) {
    this.baseUrl = \`http://\${host}:\${port}/rest\`;
  }
  
  // Get block by hash
  async getBlock(hash: string): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/block/\${hash}.json\`);
    return await response.json();
  }
  
  // Get block headers
  async getHeaders(count: number, hash: string): Promise<any> {
    const response = await fetch(
      \`\${this.baseUrl}/headers/\${count}/\${hash}.json\`
    );
    return await response.json();
  }
  
  // Get transaction
  async getTx(txid: string): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/tx/\${txid}.json\`);
    return await response.json();
  }
  
  // Get UTXO set info
  async getUtxos(
    txid: string,
    vouts: number[]
  ): Promise<any> {
    const voutString = vouts.join('-');
    const response = await fetch(
      \`\${this.baseUrl}/getutxos/\${txid}-\${voutString}.json\`
    );
    return await response.json();
  }
  
  // Get blockchain info
  async getChainInfo(): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/chaininfo.json\`);
    return await response.json();
  }
  
  // Get mempool info
  async getMempoolInfo(): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/mempool/info.json\`);
    return await response.json();
  }
  
  // Get mempool contents
  async getMempoolContents(): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/mempool/contents.json\`);
    return await response.json();
  }
}

// Usage
const rest = new BitcoinREST();
const blockHash = await rpc.getBestBlockHash();
const block = await rest.getBlock(blockHash);
console.log('Block:', block.height, 'Txs:', block.tx.length);
\`\`\`

## Third-Party APIs

### 1. Blockstream.info

\`\`\`typescript
class BlockstreamAPI {
  private baseUrl = 'https://blockstream.info/api';
  
  // Address info
  async getAddress(address: string): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/address/\${address}\`);
    return await response.json();
  }
  
  // Address transactions
  async getAddressTxs(address: string): Promise<any[]> {
    const response = await fetch(\`\${this.baseUrl}/address/\${address}/txs\`);
    return await response.json();
  }
  
  // Address UTXOs
  async getAddressUtxos(address: string): Promise<any[]> {
    const response = await fetch(\`\${this.baseUrl}/address/\${address}/utxo\`);
    return await response.json();
  }
  
  // Transaction
  async getTx(txid: string): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/tx/\${txid}\`);
    return await response.json();
  }
  
  // Transaction hex
  async getTxHex(txid: string): Promise<string> {
    const response = await fetch(\`\${this.baseUrl}/tx/\${txid}/hex\`);
    return await response.text();
  }
  
  // Broadcast transaction
  async broadcast(txHex: string): Promise<string> {
    const response = await fetch(\`\${this.baseUrl}/tx\`, {
      method: 'POST',
      body: txHex
    });
    return await response.text(); // Returns txid
  }
  
  // Block by hash
  async getBlock(hash: string): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/block/\${hash}\`);
    return await response.json();
  }
  
  // Block height
  async getBlockHeight(height: number): Promise<string> {
    const response = await fetch(\`\${this.baseUrl}/block-height/\${height}\`);
    return await response.text(); // Returns block hash
  }
  
  // Latest blocks
  async getBlocks(startHeight?: number): Promise<any[]> {
    const url = startHeight
      ? \`\${this.baseUrl}/blocks/\${startHeight}\`
      : \`\${this.baseUrl}/blocks\`;
    const response = await fetch(url);
    return await response.json();
  }
  
  // Fee estimates
  async getFeeEstimates(): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/fee-estimates\`);
    return await response.json();
  }
}

// Usage
const api = new BlockstreamAPI();

const address = 'bc1q...';
const addrInfo = await api.getAddress(address);
console.log('Balance:', addrInfo.chain_stats.funded_txo_sum / 1e8, 'BTC');

const utxos = await api.getAddressUtxos(address);
console.log('UTXOs:', utxos.length);

const fees = await api.getFeeEstimates();
console.log('Fast fee:', fees['1'], 'sat/vB');
\`\`\`

### 2. Mempool.space

\`\`\`typescript
class MempoolAPI {
  private baseUrl = 'https://mempool.space/api';
  
  // Recommended fees
  async getRecommendedFees(): Promise<{
    fastestFee: number;
    halfHourFee: number;
    hourFee: number;
    economyFee: number;
    minimumFee: number;
  }> {
    const response = await fetch(\`\${this.baseUrl}/v1/fees/recommended\`);
    return await response.json();
  }
  
  // Mempool info
  async getMempoolInfo(): Promise<any> {
    const response = await fetch(\`\${this.baseUrl}/mempool\`);
    return await response.json();
  }
  
  // Recent blocks
  async getRecentBlocks(): Promise<any[]> {
    const response = await fetch(\`\${this.baseUrl}/v1/blocks\`);
    return await response.json();
  }
  
  // Mining pools
  async getMiningPools(timeperiod = '1m'): Promise<any> {
    const response = await fetch(
      \`\${this.baseUrl}/v1/mining/pools/\${timeperiod}\`
    );
    return await response.json();
  }
  
  // Difficulty adjustment
  async getDifficultyAdjustment(): Promise<any> {
    const response = await fetch(
      \`\${this.baseUrl}/v1/difficulty-adjustment\`
    );
    return await response.json();
  }
}
\`\`\`

## Electrum Protocol

**Electrum** - Lightweight SPV client protocol

\`\`\`typescript
import ElectrumClient from 'electrum-client';

class ElectrumAPI {
  private client: ElectrumClient;
  
  async connect() {
    this.client = new ElectrumClient(
      50002, // port
      'electrum.blockstream.info', // host
      'tls' // protocol
    );
    await this.client.connect();
  }
  
  async disconnect() {
    await this.client.close();
  }
  
  // Get balance
  async getBalance(address: string): Promise<any> {
    const scriptHash = this.addressToScriptHash(address);
    return await this.client.blockchainScripthash_getBalance(scriptHash);
  }
  
  // Get transaction history
  async getHistory(address: string): Promise<any[]> {
    const scriptHash = this.addressToScriptHash(address);
    return await this.client.blockchainScripthash_getHistory(scriptHash);
  }
  
  // Get UTXOs
  async getUtxos(address: string): Promise<any[]> {
    const scriptHash = this.addressToScriptHash(address);
    return await this.client.blockchainScripthash_listunspent(scriptHash);
  }
  
  // Broadcast transaction
  async broadcast(txHex: string): Promise<string> {
    return await this.client.blockchainTransaction_broadcast(txHex);
  }
  
  // Subscribe to address
  async subscribe(address: string, callback: (status: string) => void) {
    const scriptHash = this.addressToScriptHash(address);
    await this.client.blockchainScripthash_subscribe(scriptHash);
    this.client.subscribe.on('blockchain.scripthash.subscribe', callback);
  }
  
  private addressToScriptHash(address: string): string {
    // Convert address to script hash (Electrum format)
    const script = bitcoin.address.toOutputScript(address);
    const hash = bitcoin.crypto.sha256(script);
    return Buffer.from(hash.reverse()).toString('hex');
  }
}

// Usage
const electrum = new ElectrumAPI();
await electrum.connect();

const balance = await electrum.getBalance('bc1q...');
console.log('Confirmed:', balance.confirmed / 1e8, 'BTC');

const history = await electrum.getHistory('bc1q...');
console.log('Transactions:', history.length);

await electrum.disconnect();
\`\`\`

## Building a Block Explorer

\`\`\`typescript
interface BlockExplorer {
  // Display recent blocks
  getRecentBlocks(count: number): Promise<BlockSummary[]>;
  
  // Display block details
  getBlockDetails(hash: string): Promise<BlockDetails>;
  
  // Search (address, tx, block)
  search(query: string): Promise<SearchResult>;
  
  // Address page
  getAddressPage(address: string): Promise<AddressPage>;
}

class SimpleBlockExplorer implements BlockExplorer {
  private api: BlockstreamAPI;
  
  constructor() {
    this.api = new BlockstreamAPI();
  }
  
  async getRecentBlocks(count: number): Promise<BlockSummary[]> {
    const blocks = await this.api.getBlocks();
    return blocks.slice(0, count).map(b => ({
      height: b.height,
      hash: b.id,
      time: new Date(b.timestamp * 1000),
      txCount: b.tx_count,
      size: b.size,
      weight: b.weight
    }));
  }
  
  async getBlockDetails(hash: string): Promise<BlockDetails> {
    const block = await this.api.getBlock(hash);
    const txs = await Promise.all(
      block.tx.slice(0, 10).map(txid => this.api.getTx(txid))
    );
    
    return {
      height: block.height,
      hash: block.id,
      time: new Date(block.timestamp * 1000),
      difficulty: block.difficulty,
      nonce: block.nonce,
      size: block.size,
      weight: block.weight,
      transactions: txs.map(tx => ({
        txid: tx.txid,
        fee: tx.fee,
        size: tx.size,
        weight: tx.weight
      }))
    };
  }
  
  async search(query: string): Promise<SearchResult> {
    // Detect query type
    if (query.length === 64) {
      // Might be txid or block hash
      try {
        const tx = await this.api.getTx(query);
        return { type: 'transaction', data: tx };
      } catch {
        const block = await this.api.getBlock(query);
        return { type: 'block', data: block };
      }
    } else if (query.startsWith('bc1') || query.startsWith('1')) {
      // Bitcoin address
      const address = await this.api.getAddress(query);
      return { type: 'address', data: address };
    } else if (!isNaN(Number(query))) {
      // Block height
      const hash = await this.api.getBlockHeight(Number(query));
      const block = await this.api.getBlock(hash);
      return { type: 'block', data: block };
    }
    
    throw new Error('Invalid query');
  }
  
  async getAddressPage(address: string): Promise<AddressPage> {
    const [info, txs, utxos] = await Promise.all([
      this.api.getAddress(address),
      this.api.getAddressTxs(address),
      this.api.getAddressUtxos(address)
    ]);
    
    return {
      address,
      balance: info.chain_stats.funded_txo_sum - info.chain_stats.spent_txo_sum,
      totalReceived: info.chain_stats.funded_txo_sum,
      totalSent: info.chain_stats.spent_txo_sum,
      txCount: info.chain_stats.tx_count,
      transactions: txs.slice(0, 50),
      utxos
    };
  }
}
\`\`\`

## Key Takeaways

✅ Bitcoin Core RPC provides full node access  
✅ REST API offers lightweight HTTP interface  
✅ Third-party APIs (Blockstream, Mempool.space) easy to use  
✅ Electrum protocol for lightweight SPV clients  
✅ Always handle API rate limits and errors  
✅ Cache frequently accessed data  
✅ Use testnet for development  

## Test Your Knowledge

1. What's the difference between RPC and REST?
2. When should you use Electrum protocol?
3. How do you broadcast a transaction via API?
4. What information does a block explorer need?

`,
    resources: [
      {
        title: 'Bitcoin Core RPC Reference',
        type: 'documentation',
        url: 'https://developer.bitcoin.org/reference/rpc/',
        description: 'Complete Bitcoin Core RPC command reference',
        free: true
      },
      {
        title: 'Blockstream API Docs',
        type: 'documentation',
        url: 'https://github.com/Blockstream/esplora/blob/master/API.md',
        description: 'Blockstream Esplora API documentation',
        free: true
      },
      {
        title: 'Electrum Protocol',
        type: 'documentation',
        url: 'https://electrumx-spesmilo.readthedocs.io/en/latest/protocol.html',
        description: 'Electrum server protocol specification',
        free: true
      },
      {
        title: 'Mempool.space API',
        type: 'documentation',
        url: 'https://mempool.space/docs/api/rest',
        description: 'Mempool.space REST API docs',
        free: true
      }
    ]
  }
];
