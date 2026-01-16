// Bitcoin Mining & Consensus Lessons - Module 5
// Proof of Work, difficulty adjustment, mining economics, and network security

import { BitcoinLesson } from './foundations';

export const miningLessons: BitcoinLesson[] = [
  {
    id: 'proof-of-work',
    title: 'Proof of Work: Bitcoin\'s Consensus Mechanism',
    description: 'Understand how Proof of Work secures Bitcoin, prevents double-spending, and achieves distributed consensus without central authority.',
    duration: 50,
    difficulty: 'intermediate',
    type: 'article',
    completed: false,
    xpReward: 75,
    content: `
# Proof of Work: Bitcoin's Consensus Mechanism

## The Byzantine Generals Problem

Before Bitcoin, distributed systems had a fundamental problem: **How do independent parties agree on truth when some might be dishonest?**

### The Problem:
\`\`\`
Generals surround a city, must coordinate attack
- Attack together = win
- Attack separately = lose
- Some generals might be traitors
- Messages can be intercepted

How do honest generals reach consensus?
\`\`\`

**Satoshi's Solution:** Proof of Work + Longest Chain Rule

## What is Proof of Work?

**Proof of Work (PoW)** requires miners to solve a computationally expensive puzzle to add blocks to the blockchain.

### The Puzzle:
\`\`\`
Find nonce where: SHA256(SHA256(block_header)) < target

Example:
Block #700,000:
- Target: 0000000000000000000a...
- Hash:   00000000000000000008...  ✅ Valid! (hash < target)

If hash doesn't start with enough zeros, try next nonce.
\`\`\`

### Key Properties:
✅ **Hard to solve**: Requires billions of attempts  
✅ **Easy to verify**: Single hash computation  
✅ **Unforgeable**: Can't fake the work  
✅ **Random**: No shortcuts, pure brute force  

## How Mining Works

### Step-by-Step Process:

#### 1. **Assemble Block**
\`\`\`python
block = {
    'version': 2,
    'prev_block_hash': '000000000000000000023f...',
    'merkle_root': 'a1b2c3d4...',  # All transactions
    'timestamp': 1640000000,
    'bits': 0x170d21b9,  # Difficulty target
    'nonce': 0  # Start here
}
\`\`\`

#### 2. **Try Nonces**
\`\`\`python
target = bits_to_target(block['bits'])

for nonce in range(2**32):
    block['nonce'] = nonce
    hash = double_sha256(serialize(block))
    
    if hash < target:
        print(f"FOUND BLOCK! Nonce: {nonce}")
        broadcast(block)
        break
\`\`\`

#### 3. **Check Result**
\`\`\`
Attempt 1:  hash = 8a9f3b2c... ❌ Too high
Attempt 2:  hash = 6d4e1a7b... ❌ Too high
...
Attempt 2,083,236,893: hash = 00000000... ✅ SUCCESS!
\`\`\`

### Mining Statistics (2026):
- **Hash Rate**: ~600 EH/s (600 quintillion hashes/second)
- **Block Time**: ~10 minutes average
- **Difficulty**: Adjusts every 2016 blocks (~2 weeks)
- **Energy**: ~150 TWh/year

## Difficulty Adjustment

Bitcoin targets **10-minute block intervals**. If blocks come too fast or slow, difficulty adjusts.

### The Algorithm:
\`\`\`python
# Every 2016 blocks (2 weeks)
expected_time = 2016 * 10 * 60  # 2 weeks in seconds
actual_time = last_block_time - first_block_time

# Calculate adjustment
adjustment = expected_time / actual_time
new_difficulty = old_difficulty * adjustment

# Limit adjustment to 4x up or 0.25x down
new_difficulty = clamp(new_difficulty, old * 0.25, old * 4)
\`\`\`

### Example:
\`\`\`
If 2016 blocks took 1 week instead of 2:
- Blocks coming too fast!
- Difficulty increases 2x
- Harder to find blocks
- Returns to ~10 min/block
\`\`\`

### Historical Difficulty:
\`\`\`
2009: 1 (Satoshi's laptop)
2013: 3,000,000 (GPU mining)
2017: 1,000,000,000 (ASIC farms)
2021: 20,000,000,000 (Industrial scale)
2026: 70,000,000,000+ (Current)
\`\`\`

## Why Proof of Work Works

### 1. **Sybil Resistance**
Can't create fake nodes to outvote honest ones:
\`\`\`
❌ Proof of Person: Create fake identities
❌ Proof of Stake: Buy majority of coins
✅ Proof of Work: Must spend real energy
\`\`\`

### 2. **Incentive Alignment**
Attacking is expensive:
\`\`\`
To 51% attack:
- Need 51% of hash power ($10B+ in hardware)
- Burn $1M+ per hour in electricity
- Destroy Bitcoin = destroy your investment
- More profitable to mine honestly
\`\`\`

### 3. **Nakamoto Consensus**
Longest chain wins:
\`\`\`
Chain A: [Block 1] → [Block 2] → [Block 3]  (most work)
Chain B: [Block 1] → [Block 2']              (less work)

All nodes follow Chain A (longest = most work = truth)
\`\`\`

### 4. **Irreversibility**
Old blocks become immutable:
\`\`\`
Block #700,000 (current)
Block #699,999
Block #699,998
...
Block #690,000 (10,000 blocks deep)

To rewrite block #690,000:
- Must redo all 10,000 blocks
- Requires billions of dollars
- Meanwhile, honest chain grows
- Practically impossible
\`\`\`

## Block Rewards & Halvings

Miners earn:
1. **Block Subsidy** (newly created bitcoin)
2. **Transaction Fees** (paid by users)

### Halving Schedule:
\`\`\`
Block      Year    Subsidy    Total Supply
0          2009    50 BTC     0
210,000    2012    25 BTC     10,500,000
420,000    2016    12.5 BTC   15,750,000
630,000    2020    6.25 BTC   18,375,000
840,000    2024    3.125 BTC  19,687,500
1,050,000  2028    1.5625 BTC 20,343,750
...
6,930,000  2140    0.00000001 ~21,000,000 (max)
\`\`\`

### Fee Market Evolution:
\`\`\`
2009-2013: Fees negligible (~0.01%)
2014-2017: Fees growing (~5%)
2017-2021: Fee spikes during congestion (~10-50%)
2022-2026: Fees become primary income (~30%+)
2140+:     100% fee-based security model
\`\`\`

## Mining Centralization Concerns

### Geographic Distribution (2026):
\`\`\`
🇺🇸 USA:    25% (cheap energy in Texas, Wyoming)
🇨🇳 China:  15% (down from 65% in 2020)
🇰🇿 Kazakhstan: 12%
🇷🇺 Russia: 10%
🇨🇦 Canada: 8%
Other:      30%
\`\`\`

### Pool Concentration:
\`\`\`
Top 4 pools control ~55% of hash rate

⚠️ Risk: Pools could collude
✅ Mitigation: Miners can switch pools instantly
\`\`\`

### Solutions:
- **Stratum V2**: Lets miners choose transactions
- **P2Pool**: Decentralized mining pool
- **Ocean Mining**: Non-custodial pool

## Energy Consumption Debate

### Critics Say:
- "Bitcoin uses more energy than Argentina!"
- "Bad for environment"
- "Wasteful"

### Bitcoin's Response:
1. **Renewable Energy**: 52%+ from renewables (2026)
2. **Grid Balancing**: Mines shut down during peak demand
3. **Stranded Energy**: Uses energy that would be wasted
4. **Methane Reduction**: Flare gas capture
5. **Securing $1T+**: Energy secures immense value

### Energy Mix (2026):
\`\`\`
52% Renewable (hydro, solar, wind, geothermal)
25% Natural gas (often stranded/flared)
18% Coal
5% Nuclear
\`\`\`

## 51% Attack

### What Could Attacker Do?
✅ Double-spend their own coins  
✅ Prevent confirmations (censor transactions)  
✅ Revert recent blocks  

### What They CANNOT Do:
❌ Steal others' coins (need private keys)  
❌ Create bitcoin out of thin air  
❌ Change consensus rules  
❌ Rewrite old history (too expensive)  

### Attack Cost (2026):
\`\`\`
Hardware: $12B+ for 51% hash rate
Electricity: $2M+ per hour
Opportunity cost: Mining honestly more profitable

Total: Economically irrational
\`\`\`

## Alternative Consensus: Why Not Proof of Stake?

| Feature | Proof of Work | Proof of Stake |
|---------|---------------|----------------|
| **Security** | Thermodynamic (energy) | Economic (money) |
| **Cost to Attack** | $10B+ equipment + energy | Buy 51% of coins |
| **Centralization** | Equipment + electricity | Wealth concentration |
| **Objectivity** | Physical work verifiable | Subjective (nothing at stake) |
| **Fair Launch** | Anyone can mine | Early adopters control |

Bitcoin chose PoW for **objective finality** and **permissionless entry**.

## Mining Hardware Evolution

\`\`\`
2009: CPU       (10 MH/s)     Satoshi's laptop
2010: GPU       (100 MH/s)    Gaming cards  
2013: ASIC      (1 TH/s)      Purpose-built chips
2017: ASIC Gen2 (14 TH/s)     More efficient
2021: ASIC Gen3 (110 TH/s)    Cutting edge
2026: ASIC Gen4 (250 TH/s)    State of the art
\`\`\`

### ASIC Advantages:
✅ 100,000x more efficient than CPUs  
✅ Profitable only for Bitcoin mining  
✅ Miners economically invested  

## Key Takeaways

✅ Proof of Work solves Byzantine Generals Problem  
✅ Difficulty adjusts every 2016 blocks to maintain 10-min intervals  
✅ Mining becomes harder every halving (deflationary)  
✅ 51% attacks are economically irrational  
✅ Energy secures $1+ trillion network  
✅ Most mining uses renewable/stranded energy  

## Test Your Knowledge

1. Why does Bitcoin use double SHA-256 for mining?
2. What happens if blocks are mined faster than 10 minutes?
3. Why can't an attacker steal your coins with 51% hash rate?
4. When will the last bitcoin be mined?

`,
    resources: [
      {
        title: 'Bitcoin Mining Explained',
        type: 'video',
        url: 'https://www.youtube.com/watch?v=bBC-nXj3Ng4',
        description: '3Blue1Brown visual explanation of mining',
        free: true
      },
      {
        title: 'Bitcoin Mining Council',
        type: 'article',
        url: 'https://bitcoinminingcouncil.com/',
        description: 'Industry data on mining energy and sustainability',
        free: true
      },
      {
        title: 'Mastering Bitcoin: Chapter 10',
        type: 'book',
        url: 'https://github.com/bitcoinbook/bitcoinbook',
        description: 'Mining and Consensus chapter',
        free: true
      }
    ]
  },
  {
    id: 'mining-economics',
    title: 'Mining Economics: Profitability, Pools & Hardware',
    description: 'Learn the business side of mining: costs, revenue, pool selection, and hardware ROI calculations.',
    duration: 45,
    difficulty: 'intermediate',
    type: 'article',
    completed: false,
    xpReward: 65,
    content: `
# Mining Economics & Profitability

## Is Mining Profitable?

**It depends** on 4 factors:
1. **Hash Rate** (your mining power)
2. **Bitcoin Price** (revenue)
3. **Electricity Cost** (biggest expense)
4. **Mining Difficulty** (competition)

## Profitability Calculation

\`\`\`python
# Mining Profitability Formula

daily_btc = (your_hashrate / network_hashrate) * blocks_per_day * block_reward

daily_revenue = daily_btc * btc_price

daily_cost = (power_consumption_kw * 24 * electricity_price)

daily_profit = daily_revenue - daily_cost

# Break-even time
hardware_cost = 5000  # USD
break_even_days = hardware_cost / daily_profit
\`\`\`

### Example (2026):
\`\`\`
Equipment: Antminer S21 Pro
Hash Rate: 250 TH/s
Power: 3,000W
Cost: $4,500

Network Hash Rate: 600 EH/s
BTC Price: $95,000
Electricity: $0.06/kWh

Daily BTC: (250/600,000,000) * 144 * 3.125 = 0.000234 BTC
Daily Revenue: 0.000234 * $95,000 = $22.23
Daily Cost: 3 kW * 24h * $0.06 = $4.32

Daily Profit: $17.91
Break-even: $4,500 / $17.91 = 251 days
\`\`\`

## Electricity Cost: Make or Break

| Location | Cost/kWh | Profitability |
|----------|----------|---------------|
| Venezuela | $0.01 | ✅✅✅ Highly profitable |
| Texas, USA | $0.04 | ✅✅ Very profitable |
| China (was) | $0.06 | ✅ Profitable |
| Germany | $0.35 | ❌ Unprofitable |
| Denmark | $0.40 | ❌❌ Very unprofitable |

**Sweet spot**: < $0.08/kWh for profitability

## Mining Pools

### Why Join a Pool?

**Solo Mining:**
\`\`\`
Chance of finding block: 0.000042% per day (1 ASIC)
Expected time: 6.5 years
High variance, unpredictable income
\`\`\`

**Pool Mining:**
\`\`\`
Share tiny portion of block rewards
Predictable daily income
2-3% pool fee
Most miners join pools
\`\`\`

### Top Mining Pools (2026):

| Pool | Hash Rate | Fee | Payout |
|------|-----------|-----|--------|
| **Foundry USA** | 28% | 0% | FPPS |
| **AntPool** | 18% | 2.5% | PPS+ |
| **F2Pool** | 12% | 2.5% | PPS+ |
| **Binance Pool** | 10% | 2.5% | FPPS |
| **ViaBTC** | 8% | 2% | PPS |

### Payout Methods:

**PPS (Pay Per Share):**
- Fixed payment per share submitted
- Pool takes variance risk
- Higher fees (2-4%)

**FPPS (Full Pay Per Share):**
- PPS + transaction fees
- Most popular
- 1-3% fees

**PPLNS (Pay Per Last N Shares):**
- Only paid if pool finds block
- No fee or low fee
- More variance

## Hardware Selection

### Home Mining (Hobby):
\`\`\`
Antminer S19 XP: 140 TH/s, 3,010W, $2,500
Whatsminer M50S: 130 TH/s, 3,300W, $2,200
Loud, hot, requires 220V outlet
\`\`\`

### Industrial Mining:
\`\`\`
Containers with 100+ machines
Dedicated transformer
Cooling infrastructure
Total investment: $5M - $50M+
\`\`\`

### Efficiency Metric: J/TH
\`\`\`
Lower = better

2013 ASICs: 1,000+ J/TH
2017 ASICs: 100 J/TH
2021 ASICs: 30 J/TH
2026 ASICs: 12 J/TH (state of art)
\`\`\`

## Mining Operation Costs

### CapEx (Capital Expenditure):
- **Hardware**: $2K - $5K per machine
- **Infrastructure**: Electrical, cooling, racks
- **Facility**: Warehouse, security
- **Initial inventory**: 100+ machines minimum

### OpEx (Operating Expenses):
- **Electricity**: 60-80% of operating cost
- **Maintenance**: Replacement parts, repairs
- **Labor**: Technicians, security
- **Internet**: High uptime connection
- **Insurance**: Equipment, business liability

### Example Industrial Setup:
\`\`\`
1,000 ASICs at $3,000 each: $3M
Facility buildout: $500K
Working capital: $500K

Total investment: $4M

Monthly revenue (at $95K BTC): $280K
Monthly electricity ($0.05/kWh): $110K
Monthly OpEx: $30K

Monthly net profit: $140K
ROI: 28.5 months
\`\`\`

## Risk Factors

### 1. **Price Volatility**
\`\`\`
BTC drops 50% → Revenue cuts in half
Fixed costs remain → Thin margins
Many miners shut down → Difficulty drops
\`\`\`

### 2. **Difficulty Increases**
\`\`\`
More miners join → Difficulty rises
Your share shrinks → Less BTC earned
Must upgrade hardware → Expensive
\`\`\`

### 3. **Hardware Depreciation**
\`\`\`
Year 1: Cutting edge, profitable
Year 2: Still profitable
Year 3: Breaking even
Year 4: Obsolete, sell as scrap
\`\`\`

### 4. **Regulatory Risk**
\`\`\`
China banned mining (2021) → 65% of hash rate migrated
Kazakhstan energy crisis (2022) → Restrictions
Texas heat waves → Rolling blackouts
\`\`\`

### 5. **Halving Events**
\`\`\`
Every 4 years, block reward cuts in half
Revenue drops 50% overnight
Unprofitable miners exit
Difficulty adjusts downward (slowly)
\`\`\`

## Cloud Mining: Generally a Scam

**Warning Signs:**
- ❌ Guaranteed returns (impossible in Bitcoin)
- ❌ No proof of hardware
- ❌ Ponzi-like referral bonuses
- ❌ Withdrawal restrictions

**Reality:**
- Most cloud mining = scams
- Better to buy BTC directly
- If it sounds too good to be true, it is

## Alternative: Mining ETFs & Stocks

Can't mine yourself? Invest in miners:

### Public Mining Companies:
- **Marathon Digital (MARA)**
- **Riot Platforms (RIOT)**
- **CleanSpark (CLSK)**
- **Cipher Mining (CIFR)**

**Pros:**
✅ Exposure to mining profitability  
✅ No hardware hassle  
✅ Liquid (sell anytime)  

**Cons:**
❌ Company risk (management, debt)  
❌ Stock market correlation  
❌ Fees and expenses  

## Home Mining: Still Worth It?

### Pros:
✅ Support network decentralization  
✅ Educational experience  
✅ Earn sats  
✅ Heat your home (BitHeat!)  

### Cons:
❌ Noise (70-80 dB, like vacuum cleaner)  
❌ Heat (3kW space heater)  
❌ Electricity cost may exceed revenue  
❌ Hardware becomes obsolete  

### Verdict:
**Hobby mining** = Learn + support network  
**Profit mining** = Need cheap electricity (<$0.06/kWh)  

## Key Takeaways

✅ Profitability = hash rate / difficulty / price / electricity  
✅ Electricity cost is the #1 factor (60-80% of OpEx)  
✅ Join pools for predictable income  
✅ Hardware depreciates quickly (3-4 year lifecycle)  
✅ Avoid cloud mining (99% scams)  
✅ Home mining = hobby, industrial = business  

## Test Your Knowledge

1. If BTC price doubles but difficulty doubles, what happens to profit?
2. Why is electricity cost more important than hash rate?
3. What's the difference between PPS and PPLNS?
4. When should you NOT mine Bitcoin?

`,
    resources: [
      {
        title: 'WhatToMine Calculator',
        type: 'tool',
        url: 'https://whattomine.com/',
        description: 'Calculate mining profitability for any hardware',
        free: true
      },
      {
        title: 'Braiins Pool',
        type: 'tool',
        url: 'https://braiins.com/pool',
        description: 'Transparent mining pool with Stratum V2',
        free: true
      },
      {
        title: 'Mining Hardware Comparison',
        type: 'article',
        url: 'https://miningpoolstats.stream/asic',
        description: 'Compare ASIC efficiency and profitability',
        free: true
      }
    ]
  },
  {
    id: 'network-security',
    title: 'Network Security & Attack Vectors',
    description: 'Explore Bitcoin security model, potential attacks (51%, Sybil, Eclipse), and defense mechanisms.',
    duration: 55,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 80,
    content: `
# Bitcoin Network Security & Attack Vectors

## Bitcoin's Security Model

Bitcoin security relies on **cryptographic proofs** + **economic incentives**:

\`\`\`
Layer 1: Cryptography (hash functions, signatures)
Layer 2: Proof of Work (thermodynamic security)
Layer 3: Game Theory (mining incentives)
Layer 4: Network Topology (peer-to-peer)
\`\`\`

## Attack Vector #1: 51% Attack

### What Is It?
Controlling >50% of network hash rate to:
- **Double-spend** your own transactions
- **Censor** specific transactions
- **Revert** recent blocks

### What You CANNOT Do:
❌ Steal coins from others (need private keys)  
❌ Create new coins (violates consensus rules)  
❌ Change past history (too expensive)  

### Attack Cost (2026):
\`\`\`
Network hash rate: 600 EH/s
Hardware cost: $12B+ for 51%
Electricity: $2M+/hour to operate
Opportunity cost: Mining honestly more profitable

Result: Economically irrational
\`\`\`

### Historical 51% Attacks:
- **Bitcoin**: NEVER successfully attacked
- **Bitcoin Gold**: 51% attacked (2018, 2020)
- **Ethereum Classic**: Multiple 51% attacks
- **Vertcoin**: 51% attacked (2018)

**Why Bitcoin is safe**: Too expensive + too visible

### Defense Mechanisms:
1. **Immense hash rate**: Harder to acquire 51%
2. **Checkpoint blocks**: Core devs can reject deep reorgs
3. **Community vigilance**: Large reorg → emergency response
4. **Economic deterrent**: Attack destroys attacker's investment

## Attack Vector #2: Sybil Attack

### What Is It?
Creating many fake nodes to:
- **Surround target** (eclipse attack)
- **Manipulate network** view
- **DoS attacks** (flood network)

### Example:
\`\`\`
Attacker spins up 10,000 fake nodes
Your node connects to attacker's nodes only
Attacker feeds you fake blockchain
\`\`\`

### Bitcoin's Defense:
1. **PoW = Cost**: Each block requires real work
2. **Diverse connections**: Connect to multiple peers
3. **IP address diversity**: Prefer different subnets
4. **Node reputation**: Track peer behavior
5. **Initial Block Download**: Use checkpoints

### Not a Threat Because:
- Can't fake Proof of Work
- Can't create fake blocks
- Only affects network view, not consensus

## Attack Vector #3: Eclipse Attack

### What Is It?
Isolating a specific node from the honest network:

\`\`\`
[Honest Network] ← [Firewall] → [Your Node] ← [Attacker Nodes]
                                      ↓
                              Sees only attacker's chain
\`\`\`

### Attack Steps:
1. Fill victim's peer list with attacker IPs
2. Force victim to restart (exploit, DDoS)
3. Victim reconnects to attacker nodes only
4. Feed victim fake/old blockchain

### Consequences:
- **Merchants**: Accept 0-conf tx (double-spend risk)
- **Miners**: Mine on wrong chain (waste effort)
- **Users**: Can't see real transactions

### Defense:
\`\`\`python
# Bitcoin Core protections
- Persistent peer connections (anchors)
- Diverse subnet connections
- Outbound connection limits
- Proof-of-work for new peers
- Block-relay-only connections

# User actions
- Run your own full node
- Use multiple nodes
- Check blockchain explorers
\`\`\`

## Attack Vector #4: Selfish Mining

### What Is It?
Miners **withhold found blocks** to gain unfair advantage:

\`\`\`
1. Miner finds Block A
2. Keeps it secret, mines Block B
3. Honest network finds Block A'
4. Attacker releases A + B (longer chain)
5. Honest A' orphaned, attacker wins both blocks
\`\`\`

### Requirements:
- 30%+ hash rate (theoretical minimum)
- Good network propagation
- Some luck

### Why It Doesn't Work:
- **Risky**: Might lose withheld block
- **Unprofitable**: Expected value lower than honest mining
- **Detectable**: Unusual block patterns
- **Never observed**: No evidence in 15+ years

## Attack Vector #5: Time-Jacking

### What Is It?
Manipulating victim's system clock to fork them off network:

\`\`\`
1. Attacker sends peers with fake timestamps
2. Victim's clock shifts by 70+ minutes
3. Victim accepts blocks from "future"
4. Victim splits from honest network
\`\`\`

### Defense:
- Bitcoin Core limits clock adjustment (70 min max)
- Use NTP (Network Time Protocol)
- Check system time regularly

**Status**: Patched, no longer a threat

## Attack Vector #6: Transaction Malleability

### What Was It?
Changing transaction ID without invalidating signature:

\`\`\`
Original: txid = abc123...
Malleable: txid = def456... (same tx, different ID!)
\`\`\`

### Problem:
- **Wallets** track txid for confirmations
- **Exchanges** used txid for accounting
- **Lightning** needed fixed txids for channels

### The Fix: **SegWit (2017)**
- Moved signatures out of txid calculation
- Made txids immutable
- Enabled Lightning Network

**Status**: Solved by SegWit

## Attack Vector #7: Quantum Computing

### The Threat:
**Shor's Algorithm** (quantum) could:
- Break ECDSA (steal coins from reused addresses)
- Break SHA-256 (find hash collisions for mining)

### Timeline:
\`\`\`
2026: Quantum computers have ~1,000 qubits
      Need ~1 million qubits for attack
      
2030-2035: Might reach dangerous level
2040+: Likely quantum-resistant upgrade needed
\`\`\`

### Bitcoin's Protection:
1. **Don't reuse addresses**: Pubkey hidden until spent
2. **Post-quantum crypto**: Can soft fork to upgrade
3. **SHA-256**: Requires 2^128 ops even with quantum
4. **Time to upgrade**: Decades of warning

### Quantum-Resistant Roadmap:
\`\`\`
Phase 1: Research (2025-2030)
Phase 2: BIP proposal (2030-2035)
Phase 3: Soft fork activation (2035-2040)
Phase 4: Transition period (10+ years)
\`\`\`

## Attack Vector #8: BGP Hijacking

### What Is It?
Attacking internet routing to partition Bitcoin network:

\`\`\`
ISP A announces: "I control routes to Bitcoin nodes"
Traffic redirected to attacker
Attacker isolates nodes/countries
\`\`\`

### Real Examples:
- 2014: 30% of Litecoin hash rate hijacked
- 2018: Amazon AWS BGP hijack

### Bitcoin's Vulnerability:
- Relies on internet infrastructure
- ISPs can manipulate routing
- Miners/nodes could be partitioned

### Defenses:
- **Satellite communication** (Blockstream)
- **Mesh networks** (goTenna)
- **Tor hidden services** (routing diversity)
- **FIBRE network** (fast block relay)

## Attack Vector #9: Regulatory/Legal

### Government Actions:
- **Mining bans**: China (2021), other countries
- **Node restrictions**: Illegal to run full node
- **Exchange controls**: KYC/AML requirements
- **Protocol changes**: Forced backdoors

### Bitcoin's Resilience:
✅ **Borderless**: Hash rate migrates  
✅ **Pseudonymous**: Can't ban users  
✅ **Open-source**: Can't force backdoors  
✅ **Decentralized**: No company to sue  

### Real Examples:
- China ban (2021) → Hash rate went from 65% to 0% → Network unaffected
- India proposed ban → Withdrawn after backlash
- El Salvador adoption → Bitcoin legal tender

## Network Health Metrics

### Hash Rate Distribution:
\`\`\`
More distributed = more secure

2020: China 65% ⚠️ Centralized
2026: USA 25%, multi-country 75% ✅ Better
\`\`\`

### Node Count:
\`\`\`
~17,000 reachable nodes (2026)
~100,000+ total nodes (estimated)

More nodes = harder to attack
\`\`\`

### Pool Concentration:
\`\`\`
Top 4 pools: ~55% of hash rate

⚠️ Risk if pools collude
✅ Miners can switch instantly
\`\`\`

## Security Best Practices

### For Users:
1. ✅ Run your own full node
2. ✅ Use hardware wallet
3. ✅ Never reuse addresses
4. ✅ Verify with multiple block explorers
5. ✅ Wait 6+ confirmations for large amounts

### For Merchants:
1. ✅ Run multiple nodes
2. ✅ Use Lightning for small transactions
3. ✅ 1-3 confirmations for medium amounts
4. ✅ 6+ confirmations for large amounts
5. ✅ Monitor for unusual activity

### For Miners:
1. ✅ Join decentralized pools
2. ✅ Use Stratum V2 (choose tx)
3. ✅ Diverse network connections
4. ✅ Secure hardware
5. ✅ Geographic distribution

## Key Takeaways

✅ 51% attack is economically irrational ($12B+ cost)  
✅ Sybil attacks can't fake Proof of Work  
✅ Eclipse attacks mitigated by diverse connections  
✅ Quantum computing is 10-15 years away (time to upgrade)  
✅ Network is more decentralized than ever  
✅ Running a full node improves your security  

## Test Your Knowledge

1. Why hasn't Bitcoin been 51% attacked?
2. What's the difference between Sybil and Eclipse attacks?
3. How does SegWit prevent transaction malleability?
4. What should you do to protect against quantum computers?

`,
    resources: [
      {
        title: 'Bitcoin Security Analysis',
        type: 'article',
        url: 'https://bitcoin.org/en/secure-your-wallet',
        description: 'Official security recommendations',
        free: true
      },
      {
        title: '51% Attack Cost Calculator',
        type: 'tool',
        url: 'https://www.crypto51.app/',
        description: 'Real-time 51% attack cost estimates',
        free: true
      },
      {
        title: 'Network Stats',
        type: 'tool',
        url: 'https://bitnodes.io/',
        description: 'Bitcoin node distribution and health',
        free: true
      }
    ]
  }
];
