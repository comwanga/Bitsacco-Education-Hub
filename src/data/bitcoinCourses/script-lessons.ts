// Bitcoin Script Lessons - Module 6
// Stack-based scripting language, standard scripts, and advanced covenant proposals

import { BitcoinLesson } from './foundations';

export const scriptLessons: BitcoinLesson[] = [
  {
    id: 'script-basics',
    title: 'Bitcoin Script Fundamentals: Stack-Based Programming',
    description: 'Learn Bitcoin\'s Forth-like scripting language: opcodes, stack operations, and how transactions are validated.',
    duration: 60,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 85,
    content: `
# Bitcoin Script Fundamentals

## What is Bitcoin Script?

Bitcoin Script is a **stack-based**, **Forth-like** programming language used to define spending conditions for bitcoin.

### Key Characteristics:
- ✅ **Stack-based**: Operations use a Last-In-First-Out stack
- ✅ **Not Turing-complete**: No loops (prevents infinite execution)
- ✅ **Deterministic**: Same input = same output always
- ✅ **Minimal**: Simple opcodes, limited operations

### Why Not Turing-Complete?
\`\`\`
❌ No loops → Can't hang/freeze
❌ No recursion → Predictable execution
✅ Every script terminates → Network safety
✅ Fee calculation possible → No surprises
\`\`\`

## The Stack Data Structure

All operations work on a **stack**:

\`\`\`
Stack (LIFO - Last In, First Out):

Push 5:    [5]
Push 3:    [5, 3]
OP_ADD:    [8]      (pops 3 and 5, pushes 8)
\`\`\`

### Example: Simple Addition
\`\`\`
Script: 2 3 OP_ADD 5 OP_EQUAL

Execution:
1. [2]              Push 2
2. [2, 3]           Push 3
3. [5]              OP_ADD (2+3=5)
4. [5, 5]           Push 5
5. [1]              OP_EQUAL (5==5, true)
6. SUCCESS          Stack top is true
\`\`\`

## Basic Opcodes

### Constants (0x00-0x60):
\`\`\`
OP_0 / OP_FALSE     Push empty array (false)
OP_1 - OP_16        Push numbers 1-16
OP_PUSHDATA1        Push next N bytes
\`\`\`

### Flow Control:
\`\`\`
OP_IF               Execute if top is true
OP_ELSE             Execute if top is false
OP_ENDIF            End conditional
OP_VERIFY           Fail if top is false
OP_RETURN           Fail immediately (used for OP_RETURN outputs)
\`\`\`

### Stack Operations:
\`\`\`
OP_DUP              Duplicate top item
OP_DROP             Remove top item
OP_SWAP             Swap top two items
OP_ROT              Rotate top 3 items
\`\`\`

### Arithmetic:
\`\`\`
OP_ADD              a + b
OP_SUB              a - b
OP_MUL              a * b (DISABLED)
OP_DIV              a / b (DISABLED)
OP_NEGATE           -a
\`\`\`

### Comparison:
\`\`\`
OP_EQUAL            Check equality
OP_EQUALVERIFY      OP_EQUAL + OP_VERIFY
OP_LESSTHAN         a < b
OP_GREATERTHAN      a > b
\`\`\`

### Cryptography:
\`\`\`
OP_RIPEMD160        RIPEMD160 hash
OP_SHA256           SHA256 hash
OP_HASH160          RIPEMD160(SHA256(x))
OP_HASH256          SHA256(SHA256(x))
OP_CHECKSIG         Verify ECDSA signature
OP_CHECKMULTISIG    Verify M-of-N signatures
\`\`\`

## Transaction Validation

When spending bitcoin, two scripts combine:

\`\`\`
scriptSig (from input)  +  scriptPubKey (from previous output)

Example P2PKH:
scriptSig:      <signature> <pubkey>
scriptPubKey:   OP_DUP OP_HASH160 <pubKeyHash> OP_EQUALVERIFY OP_CHECKSIG

Combined: <sig> <pubkey> OP_DUP OP_HASH160 <pubKeyHash> OP_EQUALVERIFY OP_CHECKSIG
\`\`\`

### Execution Flow:
\`\`\`
1. []                           Empty stack
2. [sig]                        Push signature
3. [sig, pubkey]                Push pubkey
4. [sig, pubkey, pubkey]        OP_DUP
5. [sig, pubkey, pkh']          OP_HASH160
6. [sig, pubkey, pkh', pkh]     Push expected hash
7. [sig, pubkey]                OP_EQUALVERIFY (hashes match!)
8. [1]                          OP_CHECKSIG (sig valid!)
9. SUCCESS                      Top is true
\`\`\`

## Standard Script Types

### 1. Pay-to-PubKey-Hash (P2PKH)
**Format:** 1... addresses

\`\`\`
scriptPubKey:
OP_DUP OP_HASH160 <pubKeyHash> OP_EQUALVERIFY OP_CHECKSIG

scriptSig:
<signature> <publicKey>

Use: Regular transactions (95% of legacy tx)
\`\`\`

### 2. Pay-to-Script-Hash (P2SH)
**Format:** 3... addresses

\`\`\`
scriptPubKey:
OP_HASH160 <scriptHash> OP_EQUAL

scriptSig:
<data> <redeemScript>

Use: Multisig, complex conditions
\`\`\`

### 3. Pay-to-Witness-PubKey-Hash (P2WPKH)
**Format:** bc1q... addresses

\`\`\`
scriptPubKey:
OP_0 <20-byte-pubkey-hash>

Witness:
<signature> <publicKey>

Use: Native SegWit (lower fees)
\`\`\`

### 4. Pay-to-Witness-Script-Hash (P2WSH)
**Format:** bc1q... (longer)

\`\`\`
scriptPubKey:
OP_0 <32-byte-script-hash>

Witness:
<data> <witnessScript>

Use: SegWit multisig, complex scripts
\`\`\`

### 5. Pay-to-Taproot (P2TR)
**Format:** bc1p... addresses

\`\`\`
scriptPubKey:
OP_1 <32-byte-x-only-pubkey>

Witness (key path):
<signature>

Witness (script path):
<data> <script> <control>

Use: Maximum privacy & efficiency
\`\`\`

## Multisig Scripts

Require multiple signatures (M-of-N):

### 2-of-3 Multisig:
\`\`\`
scriptPubKey:
OP_2 <pubkey1> <pubkey2> <pubkey3> OP_3 OP_CHECKMULTISIG

scriptSig:
OP_0 <sig1> <sig2>

Execution:
1. Stack: [0, sig1, sig2, 2, pk1, pk2, pk3, 3]
2. OP_CHECKMULTISIG verifies 2 of 3 signatures
3. Result: [1] (success)
\`\`\`

**Note:** OP_0 required due to OP_CHECKMULTISIG bug (one extra value popped)

## Time Locks

### CLTV (CheckLockTimeVerify):
\`\`\`
Script: <timestamp> OP_CHECKLOCKTIMEVERIFY OP_DROP <normal script>

Example: Can't spend until Jan 1, 2027
<1735689600> OP_CHECKLOCKTIMEVERIFY OP_DROP OP_DUP OP_HASH160 <pkh> OP_EQUALVERIFY OP_CHECKSIG

Use: Time-locked payments, vesting
\`\`\`

### CSV (CheckSequenceVerify):
\`\`\`
Script: <blocks> OP_CHECKSEQUENCEVERIFY OP_DROP <normal script>

Example: Must wait 144 blocks after confirmation
<144> OP_CHECKSEQUENCEVERIFY OP_DROP ...

Use: Lightning channels, relative time locks
\`\`\`

## Hash Locks (HTLCs)

**Hash Time-Locked Contracts** - Core of Lightning Network:

\`\`\`
Script:
OP_IF
    OP_HASH256 <hash> OP_EQUALVERIFY <pubkey_A>
OP_ELSE
    <timeout> OP_CHECKLOCKTIMEVERIFY OP_DROP <pubkey_B>
OP_ENDIF
OP_CHECKSIG

Two spend paths:
1. Alice provides preimage: unlocks immediately
2. Bob waits for timeout: gets refund
\`\`\`

## OP_RETURN: Data Storage

\`\`\`
scriptPubKey: OP_RETURN <data>

Characteristics:
- Provably unspendable
- Not added to UTXO set
- Can store 80 bytes of data
- Used for: timestamps, proofs, tokens

Example: Store "Hello Bitcoin"
OP_RETURN 0x48656c6c6f20426974636f696e
\`\`\`

## Disabled Opcodes

Some opcodes are disabled for security:

\`\`\`
❌ OP_CAT          String concatenation (re-enable proposed)
❌ OP_MUL          Multiplication (overflow risk)
❌ OP_DIV          Division (division by zero)
❌ OP_LSHIFT       Bit shifting
❌ OP_RSHIFT       Bit shifting

Disabled in 2010 after vulnerabilities found
\`\`\`

## Script Limitations

### Size Limits:
- **scriptPubKey**: 10,000 bytes max
- **scriptSig**: 1,650 bytes max (pre-SegWit)
- **Witness**: Virtually unlimited (SegWit)
- **Stack items**: 520 bytes each max

### Execution Limits:
- **Opcodes**: 201 max per script
- **Stack depth**: 1,000 items max
- **Sig operations**: 80,000 weight units per block

## Practical Examples

### Example 1: Anyone-Can-Spend
\`\`\`
scriptPubKey: OP_TRUE

scriptSig: (empty)

Result: Always succeeds (useful for testing)
\`\`\`

### Example 2: Math Puzzle
\`\`\`
scriptPubKey: OP_ADD 7 OP_EQUAL

scriptSig: 3 4

Execution:
[3, 4] → OP_ADD → [7] → Push 7 → [7, 7] → OP_EQUAL → [1]
SUCCESS!
\`\`\`

### Example 3: Signature + Hash Lock
\`\`\`
scriptPubKey:
OP_HASH256 <hash> OP_EQUALVERIFY <pubkey> OP_CHECKSIG

scriptSig:
<signature> <preimage>

Must provide both:
1. Correct preimage (hash lock)
2. Valid signature (ownership)
\`\`\`

## Debugging Scripts

### Tools:
1. **btcdeb**: Interactive script debugger
   \`\`\`bash
   btcdeb '[script]' '[stack]'
   \`\`\`

2. **Bitcoin Script Playground**: Online visualizer

3. **bitcoin-cli**: Test with regtest

### Common Errors:
\`\`\`
SCRIPT_ERR_STACK_SIZE        Stack too large
SCRIPT_ERR_OP_COUNT          Too many opcodes
SCRIPT_ERR_SIG_DER           Invalid signature encoding
SCRIPT_ERR_EVAL_FALSE        Script evaluated to false
SCRIPT_ERR_VERIFY            OP_VERIFY failed
\`\`\`

## Key Takeaways

✅ Bitcoin Script is stack-based, not Turing-complete  
✅ scriptSig + scriptPubKey combine for validation  
✅ Standard types: P2PKH, P2SH, P2WPKH, P2WSH, P2TR  
✅ Time locks enable delayed execution (CLTV, CSV)  
✅ Hash locks enable atomic swaps (HTLCs)  
✅ OP_RETURN stores arbitrary data (unspendable)  
✅ Disabled opcodes protect network security  

## Test Your Knowledge

1. Why is Bitcoin Script not Turing-complete?
2. What does OP_DUP do to the stack?
3. How does a 2-of-3 multisig work?
4. What's the difference between CLTV and CSV?

`,
    resources: [
      {
        title: 'Bitcoin Script Wiki',
        type: 'documentation',
        url: 'https://en.bitcoin.it/wiki/Script',
        description: 'Complete reference of all Bitcoin opcodes',
        free: true
      },
      {
        title: 'btcdeb - Script Debugger',
        type: 'tool',
        url: 'https://github.com/bitcoin-core/btcdeb',
        description: 'Interactive Bitcoin Script debugger',
        free: true
      },
      {
        title: 'Bitcoin Script Playground',
        type: 'tool',
        url: 'https://bitcoin-script-debugger.visvirial.com/',
        description: 'Online visual script debugger',
        free: true
      },
      {
        title: 'Mastering Bitcoin: Chapter 7',
        type: 'book',
        url: 'https://github.com/bitcoinbook/bitcoinbook',
        description: 'Advanced Transactions and Scripting',
        free: true
      }
    ]
  },
  {
    id: 'advanced-scripts',
    title: 'Advanced Scripts: Miniscript & Tapscript',
    description: 'Explore modern Bitcoin scripting: Miniscript for policy composition, Tapscript for Taproot, and covenant proposals.',
    duration: 55,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 90,
    content: `
# Advanced Bitcoin Scripts

## The Problem with Raw Script

Writing Bitcoin Script is **hard** and **error-prone**:

\`\`\`
❌ Easy to make mistakes
❌ Hard to analyze security
❌ Difficult to compose policies
❌ No standard patterns
❌ Poor tooling
\`\`\`

**Solutions:**
1. **Miniscript** - Structured, composable scripts
2. **Tapscript** - Taproot's scripting language
3. **OP_CAT** - Proposed covenant opcodes

## Miniscript: Policy Language

**Miniscript** is a structured way to write Bitcoin Scripts with:
- ✅ Human-readable policies
- ✅ Automatic script generation
- ✅ Provable security properties
- ✅ Easy composition

### Policy → Miniscript → Bitcoin Script

\`\`\`
Policy (what you want):
"Alice AND (Bob OR Charlie)"

Miniscript:
and_v(v:pk(Alice),or_b(pk(Bob),s:pk(Charlie)))

Bitcoin Script (generated):
<Alice_pubkey> OP_CHECKSIGVERIFY 
<Bob_pubkey> OP_CHECKSIG 
OP_NOTIF <Charlie_pubkey> OP_CHECKSIG OP_ENDIF
\`\`\`

### Miniscript Fragments

#### Basic Fragments:
\`\`\`
pk(KEY)              Signature by KEY
after(T)             After absolute time T
older(N)             After N blocks
hash256(H)           Preimage of SHA256(SHA256(x)) = H
\`\`\`

#### Composition:
\`\`\`
and_v(X,Y)           X AND Y
or_b(X,Y)            X OR Y
thresh(K,X1,...,Xn)  K-of-N threshold
\`\`\`

### Example Policies

#### 1. Simple Multisig:
\`\`\`
Policy: "2-of-3 multisig"

Miniscript:
thresh(2,pk(A),pk(B),pk(C))

Properties:
- Type: B (satisfied path exists)
- Malleability: non-malleable
- Resources: 3 keys, 2 sigs
\`\`\`

#### 2. Inheritance Wallet:
\`\`\`
Policy: 
"Alice's key, OR (Bob AND Charlie after 1 year)"

Miniscript:
or_d(pk(Alice),and_v(v:pk(Bob),and_v(v:pk(Charlie),after(52560))))

Use case: Normal spending vs inheritance
\`\`\`

#### 3. Degrading Multisig:
\`\`\`
Policy:
"2-of-3 normally, OR 3-of-3 after 6 months"

Miniscript:
or_d(
  thresh(2,pk(A),pk(B),pk(C)),
  and_v(v:after(26280),thresh(3,pk(A),pk(B),pk(C)))
)

Use case: Lost key recovery
\`\`\`

### Type System

Miniscript types ensure correctness:

\`\`\`
B: Basic (can be satisfied)
V: Verify (ends with OP_VERIFY)
K: Key (pubkey on stack)
W: Wrapped (needs wrapper)

Example:
pk(A): "Bdu" type
  B = basic satisfaction
  d = requires signature
  u = usable in disjunction
\`\`\`

### Analysis Properties

Miniscript can prove:

1. **Satisfiability**: Can this be spent?
2. **Non-malleability**: Can attacker change witness?
3. **Maximum cost**: Worst-case execution cost
4. **Script size**: How large is the script?

\`\`\`python
from miniscript import Policy

policy = Policy.from_string("pk(A)")
script = policy.compile()

print(f"Satisfiable: {policy.is_satisfiable()}")
print(f"Max witness size: {policy.max_witness_size()}")
print(f"Script size: {len(script)} bytes")
\`\`\`

## Tapscript: Taproot's Scripting

**Tapscript** is Bitcoin Script adapted for Taproot:

### Key Changes:

1. **Schnorr Signatures** (OP_CHECKSIG uses Schnorr)
2. **Removed disabled opcodes** (cleaner)
3. **New opcodes**: OP_CHECKSIGADD
4. **Leaf version**: Upgradeable scripts

### OP_CHECKSIGADD

Replaces OP_CHECKMULTISIG:

\`\`\`
Old (OP_CHECKMULTISIG):
OP_2 <pk1> <pk2> <pk3> OP_3 OP_CHECKMULTISIG

New (OP_CHECKSIGADD):
<pk1> OP_CHECKSIG <pk2> OP_CHECKSIGADD <pk3> OP_CHECKSIGADD OP_2 OP_EQUAL

Benefits:
- Batch verification
- No dummy element bug
- More flexible
\`\`\`

### Taproot Script Trees

Scripts organized in Merkle tree:

\`\`\`
        Root
       /    \\
    Hash1  Hash2
    /  \\      \\
  ScriptA ScriptB ScriptC

Spend paths:
1. Key path: Use aggregated pubkey (private)
2. Script path: Reveal only one script
\`\`\`

### Example Taproot Script:

\`\`\`python
# Create Taproot with multiple spend paths

# Path 1: Key path (cooperatively)
internal_key = aggregate_keys([alice, bob, charlie])

# Path 2: Script paths (non-cooperative)
script_a = "2-of-3 multisig"  # Normal
script_b = "1-of-3 after timeout"  # Recovery

# Build Taproot tree
taproot = TaprootTree()
taproot.add_script(script_a)
taproot.add_script(script_b)
merkle_root = taproot.root()

# Output pubkey
output_key = internal_key + merkle_root

# Spending:
# Option 1: All sign (key path) - looks like regular tx
# Option 2: Use script_a (reveal only script_a)
# Option 3: Use script_b (reveal only script_b)
\`\`\`

## Covenant Proposals

**Covenants** restrict how bitcoin can be spent in the future.

### Why Covenants?

\`\`\`
Current: Control WHO can spend
Covenant: Control HOW coins can be spent

Use cases:
- Vaults (freeze stolen coins)
- Payment pools
- Congestion control
- Token systems
\`\`\`

### OP_CHECKTEMPLATEVERIFY (CTV)

**BIP 119** - Restrict outputs:

\`\`\`
scriptPubKey:
<hash> OP_CHECKTEMPLATEVERIFY

Validates that spending tx outputs match hash

Example use: Vault
1. Send to CTV address
2. Can only spend to pre-defined addresses
3. Attacker can't steal (outputs fixed)
\`\`\`

### OP_CAT (Proposed)

Concatenate two strings:

\`\`\`
Before: [a, b]
OP_CAT
After: [ab]

Enables:
- Covenants (inspect tx data)
- BitVM (Bitcoin VM in script)
- Tree signatures
- Lamport signatures (quantum-resistant)
\`\`\`

### OP_TXHASH (Proposed)

Access transaction fields:

\`\`\`
OP_TXHASH <flags>

Flags select what to hash:
- Inputs
- Outputs
- Amounts
- Scripts

Enables: Flexible covenants
\`\`\`

### Comparison:

| Proposal | Complexity | Power | Status |
|----------|------------|-------|--------|
| **CTV** | Simple | Limited | BIP 119 |
| **CAT** | Medium | High | Draft |
| **TXHASH** | Complex | Very High | Research |

## Vault Scripts

Protect against theft:

### Two-Step Vault:

\`\`\`
Step 1: Announce withdrawal (to CTV address)
  → Funds locked for 24 hours
  → Broadcast to network

Step 2: Complete withdrawal (after delay)
  → If legit: Complete withdrawal
  → If stolen: Emergency recovery

Script:
if <24_hours> passed:
  normal withdrawal
else:
  emergency_key can recover
\`\`\`

### Example CTV Vault:

\`\`\`python
# Create vault
vault_address = create_ctv_vault(
    owner_key=alice_key,
    recovery_key=cold_storage_key,
    delay_blocks=144  # 24 hours
)

# Deposit
send_to_address(vault_address, 1.0)

# Withdraw (2 steps)
announce_tx = create_withdrawal_announcement(
    vault_utxo,
    destination=alice_normal_address
)
broadcast(announce_tx)  # Public announcement

# Wait 24 hours...
time.sleep(24 * 3600)

# Complete
final_tx = complete_withdrawal(announce_tx)
broadcast(final_tx)

# If stolen (within 24h):
recovery_tx = emergency_recovery(
    announce_tx,
    to=cold_storage_key
)
broadcast(recovery_tx)  # Intercept!
\`\`\`

## State Chains

Transfer ownership off-chain:

\`\`\`
UTXO: 1 BTC locked in state chain

Off-chain transfers:
Alice → Bob: Sign tx giving Bob control
Bob → Charlie: Sign tx giving Charlie control
Charlie → Dave: Sign tx giving Dave control

On-chain: Only 2 transactions (lock, unlock)
Off-chain: Infinite transfers
\`\`\`

## Payment Pools

Shared UTXO between many users:

\`\`\`
100 users share 1 UTXO (100 BTC)

Benefits:
- 1 UTXO instead of 100 (saves space)
- Internal transfers = signature changes
- Only settle on-chain when needed

Enabled by: Covenants + Taproot
\`\`\`

## BitVM: Bitcoin Virtual Machine

Execute arbitrary programs using Bitcoin Script:

\`\`\`
Idea:
1. Compile program to logic gates
2. Encode as Taproot tree
3. Verify execution via challenge-response

Result: Turing-complete Bitcoin (off-chain)

Use: Bridges, ZK proofs, complex contracts
\`\`\`

## Tools for Advanced Scripts

### 1. Miniscript Compiler:
\`\`\`bash
# Rust
cargo install miniscript

# Python
pip install miniscript
\`\`\`

### 2. Bitcoin Dev Kit (BDK):
\`\`\`rust
use bdk::descriptor;

let desc = "wsh(multi(2,key1,key2,key3))";
let wallet = Wallet::new(desc, network)?;
\`\`\`

### 3. Sapio (CTV):
\`\`\`rust
#[derive(Contract)]
struct Vault {
    owner: PublicKey,
    timeout: u32,
}
\`\`\`

## Key Takeaways

✅ Miniscript makes Bitcoin Script composable and safe  
✅ Tapscript uses Schnorr + OP_CHECKSIGADD  
✅ Taproot trees hide unused scripts for privacy  
✅ CTV enables simple covenants (vaults)  
✅ OP_CAT + TXHASH enable powerful covenants  
✅ Advanced scripts enable vaults, pools, state chains  

## Test Your Knowledge

1. What problem does Miniscript solve?
2. How is Tapscript different from legacy Script?
3. What are covenants used for?
4. How do vaults protect against theft?

`,
    resources: [
      {
        title: 'Miniscript Website',
        type: 'documentation',
        url: 'http://bitcoin.sipa.be/miniscript/',
        description: 'Official Miniscript documentation by Pieter Wuille',
        free: true
      },
      {
        title: 'BIP 341: Taproot',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki',
        description: 'Taproot specification with Tapscript',
        free: true
      },
      {
        title: 'BIP 119: CHECKTEMPLATEVERIFY',
        type: 'documentation',
        url: 'https://github.com/bitcoin/bips/blob/master/bip-0119.mediawiki',
        description: 'Covenant proposal for vaults',
        free: true
      },
      {
        title: 'Bitcoin Dev Kit (BDK)',
        type: 'tool',
        url: 'https://bitcoindevkit.org/',
        description: 'Build wallets with Miniscript support',
        free: true
      }
    ]
  },
  {
    id: 'script-security',
    title: 'Script Security & Common Vulnerabilities',
    description: 'Learn about script vulnerabilities, malleability issues, and best practices for secure script design.',
    duration: 45,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 75,
    content: `
# Bitcoin Script Security

## Historical Vulnerabilities

### 1. OP_LSHIFT Overflow (2010)

**The Bug:**
\`\`\`
OP_LSHIFT could shift bits beyond integer bounds
→ Memory corruption
→ Consensus failure

Script: 1 1000 OP_LSHIFT
Result: CRASH
\`\`\`

**Fix:** Disabled OP_LSHIFT, OP_RSHIFT, and other risky opcodes

### 2. OP_CHECKMULTISIG Off-by-One

**The Bug:**
\`\`\`
OP_CHECKMULTISIG pops one extra value from stack
→ Must add OP_0 before signatures
→ "One too many" bug

Correct: OP_0 <sig1> <sig2> ... OP_CHECKMULTISIG
Without OP_0: SCRIPT_ERR_INVALID_STACK_OPERATION
\`\`\`

**Status:** Bug remains (backward compatibility), documented

### 3. SegWit Malleability Fix (2017)

**The Problem:**
\`\`\`
Transaction ID = hash(entire tx including signatures)
Attacker can modify signature → different txid
Same transaction, different ID

Impact:
- Wallet tracking breaks
- Lightning channels impossible
- Double-spend confusion
\`\`\`

**SegWit Solution:**
\`\`\`
New txid = hash(tx WITHOUT signatures)
Signatures in separate "witness" data
Txids now immutable!

Result: Lightning Network enabled
\`\`\`

## Script Malleability

**What is it?**
Changing script without invalidating it.

### Example:
\`\`\`
Original scriptSig: <sig> <pubkey>
Malleable: OP_0 OP_DROP <sig> <pubkey>
           ^^^ Attacker adds useless opcodes

Same result, different script!
\`\`\`

### Dangers:
- Contract protocols break (Lightning, DLCs)
- Fee bumping (CPFP) fails
- Multi-step protocols fail

### Protection:
✅ Use SegWit (witness data immutable)  
✅ Use P2WSH (script hash protected)  
✅ Avoid custom scriptSig when possible  

## Common Script Mistakes

### 1. Missing OP_VERIFY

\`\`\`
❌ BAD:
OP_HASH160 <hash> OP_EQUAL <pubkey> OP_CHECKSIG

If hash check fails, OP_CHECKSIG still runs!
Attacker can satisfy with different preimage + signature

✅ GOOD:
OP_HASH160 <hash> OP_EQUALVERIFY <pubkey> OP_CHECKSIG

OP_EQUALVERIFY fails immediately if hash wrong
\`\`\`

### 2. Stack Manipulation Errors

\`\`\`
❌ BAD:
<A> <B> OP_ADD OP_DROP 5 OP_EQUAL

Intende: A + B = 5
Reality: Adds then drops result, compares 5 to random value

✅ GOOD:
<A> <B> OP_ADD 5 OP_EQUAL

Actually checks A + B = 5
\`\`\`

### 3. Time Lock Confusion

\`\`\`
❌ BAD:
<timestamp> OP_CHECKLOCKTIMEVERIFY <pubkey> OP_CHECKSIG
           
Missing OP_DROP! CLTV doesn't consume value

✅ GOOD:
<timestamp> OP_CHECKLOCKTIMEVERIFY OP_DROP <pubkey> OP_CHECKSIG

Properly removes time value from stack
\`\`\`

### 4. Signature Reuse

\`\`\`
❌ BAD: Same pubkey in multiple places
OP_DUP OP_CHECKSIG OP_SWAP OP_CHECKSIG

Single signature satisfies both checks!

✅ GOOD: Different pubkeys
<pk1> OP_CHECKSIG <pk2> OP_CHECKSIGVERIFY

Requires two different signatures
\`\`\`

## Resource Exhaustion Attacks

### 1. Script Size Limits

**Limits (pre-SegWit):**
\`\`\`
scriptPubKey: 10,000 bytes max
scriptSig: 1,650 bytes max (20,000 for P2SH redeem)

Attack: Create huge scripts → slow validation
Protection: Hard limits enforced
\`\`\`

### 2. Opcode Count

\`\`\`
Maximum: 201 opcodes per script

Attack: 10,000 nested OP_DUP operations
Protection: Count enforced during validation
\`\`\`

### 3. Stack Depth

\`\`\`
Maximum: 1,000 items on stack

Attack: Push 1,000 values, consume memory
Protection: Stack size checked
\`\`\`

### 4. Signature Operations

\`\`\`
Maximum: 80,000 sigops per block

Attack: Block full of OP_CHECKSIG
Protection: Sigop counting, weight limits
\`\`\`

## SegWit Script Security

### Witness Version

SegWit scripts have version bytes:

\`\`\`
v0: OP_0 <hash>     (Original SegWit)
v1: OP_1 <pubkey>   (Taproot)
v2-16: Future upgrades

Unknown versions: Anyone-can-spend NOW
                  Future soft fork: Add rules
\`\`\`

**Warning:** Don't send to unknown versions!

### Witness Malleability

\`\`\`
Witness data CAN be malleated:
- Add extra witness stack items
- Reorder items (if script allows)

Protection:
- Strict DER encoding enforced
- NULLDUMMY rule (multisig dummy must be OP_0)
- Cleanstack rule (exactly one TRUE on stack)
\`\`\`

## P2SH Security Considerations

### Collision Attacks

\`\`\`
P2SH uses HASH160 (160 bits)

Birthday attack cost: 2^80 operations
Current tech: ~2^90 is limit

Verdict: Safe for now, but...
SHA256 (P2WSH) is better (2^128 security)
\`\`\`

### Redeemscript Malleability

\`\`\`
Problem: Attacker can add OP_DROP opcodes to redeem script

Original: <pk1> <pk2> OP_2 OP_CHECKMULTISIG
Malleable: OP_0 OP_DROP <pk1> <pk2> OP_2 OP_CHECKMULTISIG

Same hash? NO (good!)
Protection: Hash locks in exact script
\`\`\`

## Taproot Security

### Key Path Spending

\`\`\`
Most secure path: Key path
- Looks like regular signature
- Maximum privacy
- No script revealed
- Schnorr signature (provably secure)
\`\`\`

### Script Path Security

\`\`\`
Reveals:
- Exact script used
- Path through Merkle tree
- Control block

Doesn't reveal:
- Other scripts in tree
- Internal pubkey (only tweak)
\`\`\`

### Quantum Resistance

\`\`\`
Taproot key path:
- Exposes pubkey when spending
- Vulnerable to quantum (Shor's algorithm)

Script path:
- Can use hash locks
- Can use Lamport signatures (quantum-safe)
- More future-proof
\`\`\`

## Best Practices

### 1. Use Standard Scripts

\`\`\`
✅ P2PKH, P2WPKH: Single signature
✅ P2SH, P2WSH: Multisig, time locks
✅ P2TR: Taproot (key + script paths)

❌ Custom scripts: High risk, poor wallet support
\`\`\`

### 2. Prefer SegWit

\`\`\`
✅ Lower fees (40% discount)
✅ Malleability protection
✅ Better security properties
✅ Future-proof
\`\`\`

### 3. Always Use OP_VERIFY

\`\`\`
OP_EQUALVERIFY > OP_EQUAL
OP_CHECKSIGVERIFY > OP_CHECKSIG (for preconditions)

Fails fast, prevents bypass attacks
\`\`\`

### 4. Test on Testnet/Regtest

\`\`\`bash
# Create regtest environment
bitcoin-cli -regtest createwallet "test"

# Test custom scripts
bitcoin-cli -regtest decodes cript "script_hex"
bitcoin-cli -regtest testmempoolaccept "[\"tx_hex\"]"

# Debug execution
btcdeb --txin="tx_hex" --tx="spending_tx_hex"
\`\`\`

### 5. Use Miniscript

\`\`\`
✅ Analyzed for security
✅ Correct by construction
✅ Tooling available
✅ Composable

vs Raw script:
❌ Easy to make mistakes
❌ Hard to audit
❌ No safety guarantees
\`\`\`

## Audit Checklist

When reviewing scripts:

- [ ] All conditions can be satisfied?
- [ ] All branches tested?
- [ ] No malleable components?
- [ ] OP_VERIFY used correctly?
- [ ] Stack properly managed?
- [ ] No resource exhaustion?
- [ ] Time locks correct?
- [ ] Signature checks secure?
- [ ] Follows standards?
- [ ] Tested on testnet?

## Future Considerations

### Quantum Threats

\`\`\`
Timeline: 2030-2040 (estimated)

Protection:
1. Don't reuse addresses (hide pubkey)
2. Use hash locks (Lamport signatures)
3. Prepare OP_CAT upgrade (quantum sigs)
4. Monitor quantum computing progress
\`\`\`

### Covenant Risks

\`\`\`
New opcodes = new attack surface

CTV: Limited, well-analyzed
CAT: Powerful, needs more research
TXHASH: Very powerful, careful design needed
\`\`\`

## Key Takeaways

✅ Use standard scripts when possible  
✅ Prefer SegWit for malleability protection  
✅ Always use OP_VERIFY for preconditions  
✅ Test thoroughly on testnet/regtest  
✅ Miniscript reduces security risks  
✅ Be aware of resource limits  
✅ Quantum computing is 10-15 years away  

## Test Your Knowledge

1. Why does OP_CHECKMULTISIG need a dummy OP_0?
2. How does SegWit prevent transaction malleability?
3. What's wrong with: OP_HASH160 <hash> OP_EQUAL <pubkey> OP_CHECKSIG?
4. Why should you avoid custom scripts?

`,
    resources: [
      {
        title: 'Common Bitcoin Script Vulnerabilities',
        type: 'article',
        url: 'https://bitcoin.stackexchange.com/questions/tagged/script',
        description: 'Stack Exchange discussions on script security',
        free: true
      },
      {
        title: 'Script Test Vectors',
        type: 'tool',
        url: 'https://github.com/bitcoin/bitcoin/tree/master/src/test/data',
        description: 'Bitcoin Core script test cases',
        free: true
      },
      {
        title: 'btcdeb Tutorial',
        type: 'documentation',
        url: 'https://github.com/kallewoof/btcdeb/blob/master/doc/btcdeb.md',
        description: 'Debug Bitcoin scripts step-by-step',
        free: true
      }
    ]
  }
];
