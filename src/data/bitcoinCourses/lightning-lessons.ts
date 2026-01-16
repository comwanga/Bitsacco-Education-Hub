// Lightning Network Lessons - Modules 11 & 12
// Running Lightning nodes and building Lightning applications

import { BitcoinLesson } from './foundations';

// Module 11: Running Lightning Nodes
export const lightningNodeLessons: BitcoinLesson[] = [
  {
    id: 'lightning-setup',
    title: 'Setting Up Your Lightning Node',
    description: 'Install and configure a Lightning Network node: LND, Core Lightning, or Eclair implementations.',
    duration: 55,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 90,
    content: `
# Setting Up a Lightning Node

## Lightning Network Overview

The **Lightning Network** is Bitcoin's Layer 2 payment solution:

\`\`\`
Benefits:
✅ Instant payments (milliseconds)
✅ Micropayments (sub-satoshi)
✅ Low fees (~1 satoshi)
✅ Scalable (millions TPS)
✅ Private (off-chain routing)

How it works:
1. Open payment channel (on-chain tx)
2. Transact off-chain (unlimited)
3. Close channel (on-chain settlement)
\`\`\`

### Payment Channel Basics:

\`\`\`
Alice ←→ Lightning Channel ←→ Bob

Open:    Alice funds 1 BTC → 2-of-2 multisig
State 0: Alice: 1.0 BTC | Bob: 0.0 BTC

Payment: Alice pays Bob 0.3 BTC (off-chain)
State 1: Alice: 0.7 BTC | Bob: 0.3 BTC

Payment: Bob pays Alice 0.1 BTC (off-chain)
State 2: Alice: 0.8 BTC | Bob: 0.2 BTC

Close:   Broadcast latest state → settle on-chain
         Alice gets 0.8 BTC, Bob gets 0.2 BTC
\`\`\`

## Lightning Implementations

Three major implementations:

| Implementation | Language | Organization | Best For |
|----------------|----------|--------------|----------|
| **LND** | Go | Lightning Labs | General purpose, most popular |
| **Core Lightning (CLN)** | C | Blockstream | Plugins, customization |
| **Eclair** | Scala | ACINQ | Mobile, embedded |

### Choosing an Implementation:

\`\`\`
LND (Lightning Network Daemon):
✅ Most widely used (60%+ nodes)
✅ Best documentation
✅ REST + gRPC API
✅ Good for routing nodes

Core Lightning:
✅ Most flexible (plugin system)
✅ Lightweight
✅ JSON-RPC API
✅ Good for developers

Eclair:
✅ JVM-based
✅ Mobile-friendly
✅ Good for Android apps
\`\`\`

## Installing LND

### Prerequisites:

\`\`\`bash
# System requirements
- Bitcoin Core (synced, pruned OK)
- 2GB RAM minimum
- 50GB disk space
- Stable internet

# Install Bitcoin Core first
# See Module 7 for Bitcoin Core setup
\`\`\`

### Installation (Linux/Mac):

\`\`\`bash
# Download LND
wget https://github.com/lightningnetwork/lnd/releases/download/v0.17.3-beta/lnd-linux-amd64-v0.17.3-beta.tar.gz

# Extract
tar -xzf lnd-linux-amd64-v0.17.3-beta.tar.gz

# Move to path
sudo mv lnd-linux-amd64-v0.17.3-beta/lnd /usr/local/bin/
sudo mv lnd-linux-amd64-v0.17.3-beta/lncli /usr/local/bin/

# Verify
lnd --version
# lnd version 0.17.3-beta
\`\`\`

### Configuration (lnd.conf):

\`\`\`ini
[Application Options]
# Mainnet
; bitcoin.mainnet=1

# Testnet (recommended for learning)
bitcoin.testnet=1

# Node alias
alias=MyLightningNode

# Colors (for graph visualization)
color=#68F442

# Listen ports
listen=0.0.0.0:9735

# RPC server
rpclisten=localhost:10009

# REST API
restlisten=localhost:8080

[Bitcoin]
bitcoin.active=1
bitcoin.node=bitcoind

[Bitcoind]
bitcoind.rpchost=localhost
bitcoind.rpcuser=bitcoinrpc
bitcoind.rpcpass=your_password
bitcoind.zmqpubrawblock=tcp://127.0.0.1:28332
bitcoind.zmqpubrawtx=tcp://127.0.0.1:28333
\`\`\`

### Starting LND:

\`\`\`bash
# Start LND
lnd

# Output:
# [INF] LTND: Version: 0.17.3-beta
# [INF] LTND: Opening the main database...
# [INF] LTND: Waiting for wallet encryption password...

# Create wallet (new terminal)
lncli create

# Enter password (secure!)
# Write down seed phrase (24 words)
# CRITICAL: Backup seed phrase securely!

# Check status
lncli getinfo
\`\`\`

## Core Lightning Setup

\`\`\`bash
# Install Core Lightning
sudo apt-get install -y autoconf automake build-essential git libtool
git clone https://github.com/ElementsProject/lightning.git
cd lightning
./configure
make
sudo make install

# Configuration (~/.lightning/config)
cat > ~/.lightning/config << EOF
network=testnet
log-level=debug
bitcoin-rpcuser=bitcoinrpc
bitcoin-rpcpassword=your_password
EOF

# Start Core Lightning
lightningd --daemon

# CLI interface
lightning-cli getinfo
\`\`\`

## Initial Setup

### 1. Get Testnet Bitcoin:

\`\`\`bash
# Get on-chain address
lncli newaddress p2wkh

# Output: bc1q...
# Get testnet coins: https://testnet-faucet.mempool.co

# Check balance
lncli walletbalance
\`\`\`

### 2. Open Your First Channel:

\`\`\`bash
# Connect to a peer (example: ACINQ testnet node)
lncli connect 03864ef025fde8fb587d989186ce6a4a186895ee44a926bfc370e2c366597a3f8f@34.239.230.56:9735

# Check connected peers
lncli listpeers

# Open channel (0.01 BTC = 1,000,000 sats)
lncli openchannel 03864ef025fde8fb587d989186ce6a4a186895ee44a926bfc370e2c366597a3f8f 1000000

# Wait for 3 confirmations (~30 minutes)

# Check channels
lncli listchannels

# Output shows:
# - Local balance (your side)
# - Remote balance (peer's side)
# - Channel capacity
# - Active status
\`\`\`

### 3. Make Your First Payment:

\`\`\`bash
# Create invoice (recipient)
lncli addinvoice --amt 1000 --memo "Test payment"

# Copy payment request (starts with lntb...)

# Pay invoice (sender)
lncli payinvoice lntb1...

# Check payment status
lncli listpayments
\`\`\`

## Node Management

### Monitoring:

\`\`\`bash
# Node info
lncli getinfo

# Channel status
lncli listchannels

# Peer connections
lncli listpeers

# Pending channels
lncli pendingchannels

# Routing fees collected
lncli feereport

# Forwarding history
lncli fwdinghistory
\`\`\`

### Backup:

\`\`\`bash
# CRITICAL: Backup channel state
# Method 1: Static Channel Backup (SCB)
lncli exportchanbackup --all --output_file backup.db

# Method 2: Seed phrase (already backed up during wallet creation)

# Restore from backup
lncli restorechanbackup --multi_file backup.db
\`\`\`

### Channel Management:

\`\`\`bash
# Close channel cooperatively
lncli closechannel <funding_txid> <output_index>

# Force close (if peer offline)
lncli closechannel --force <funding_txid> <output_index>

# Close all channels
lncli closeallchannels

# List closed channels
lncli closedchannels
\`\`\`

## Advanced Configuration

### Routing Node Setup:

\`\`\`ini
# lnd.conf additions for routing
[Application Options]
# Allow zero-conf channels (risky!)
; protocol.option-scid-alias=true
; protocol.zero-conf=true

# Watchtower (prevent fraud)
wtclient.active=true
wtclient.private-tower-uris=<tower_pubkey>@<tower_host>:9911

# Autopilot (automatic channel management)
autopilot.active=true
autopilot.maxchannels=10
autopilot.allocation=0.6

# Fee settings
bitcoin.feerate=10
\`\`\`

### Tor for Privacy:

\`\`\`ini
[tor]
tor.active=true
tor.socks=9050
tor.control=9051
tor.v3=true
\`\`\`

\`\`\`bash
# Start with Tor
lnd --tor.active --tor.v3
\`\`\`

## Monitoring Tools

### 1. RTL (Ride The Lightning):

\`\`\`bash
# Web UI for LND/CLN
npm install -g rtl

# Configure
rtl --config

# Access: http://localhost:3000
\`\`\`

### 2. ThunderHub:

\`\`\`bash
# Modern web interface
git clone https://github.com/apotdevin/thunderhub.git
cd thunderhub
npm install
npm run build
npm start

# Access: http://localhost:3000
\`\`\`

### 3. lntop:

\`\`\`bash
# Terminal UI
go install github.com/edouardparis/lntop@latest
lntop
\`\`\`

## Security Best Practices

\`\`\`
✅ Backup seed phrase offline (metal backup)
✅ Enable 2FA on any web interfaces
✅ Use strong RPC password
✅ Firewall: Only open port 9735
✅ Regular channel backups (SCB)
✅ Monitor for force closes
✅ Use watchtowers
✅ Never share macaroon files
✅ Keep software updated
\`\`\`

## Troubleshooting

### Channel Not Opening:

\`\`\`bash
# Check Bitcoin Core sync
bitcoin-cli getblockchaininfo

# Check LND sync
lncli getinfo

# Verify peer connection
lncli listpeers

# Check mempool
lncli pendingchannels
\`\`\`

### Payment Failed:

\`\`\`bash
# Check route
lncli queryroutes <destination_pubkey> <amount>

# Check channel balances
lncli listchannels

# Increase fee limit
lncli payinvoice --fee_limit 100 <invoice>
\`\`\`

### Peer Offline:

\`\`\`bash
# Disconnect
lncli disconnect <pubkey>

# Reconnect
lncli connect <pubkey>@<host>:<port>
\`\`\`

## Key Takeaways

✅ Lightning Network enables instant, cheap Bitcoin payments  
✅ Three main implementations: LND, Core Lightning, Eclair  
✅ Payment channels allow unlimited off-chain transactions  
✅ Always backup seed phrase and channel state  
✅ Start on testnet to learn safely  
✅ Use monitoring tools (RTL, ThunderHub)  
✅ Security: watchtowers, backups, strong passwords  

## Test Your Knowledge

1. What are the three major Lightning implementations?
2. How does a payment channel work?
3. Why is backing up channel state critical?
4. What's the difference between cooperative and force close?

`,
    resources: [
      {
        title: 'LND Documentation',
        type: 'documentation',
        url: 'https://docs.lightning.engineering/',
        description: 'Official LND documentation and guides',
        free: true
      },
      {
        title: 'Core Lightning Docs',
        type: 'documentation',
        url: 'https://docs.corelightning.org/',
        description: 'Core Lightning (CLN) documentation',
        free: true
      },
      {
        title: 'Mastering the Lightning Network',
        type: 'book',
        url: 'https://github.com/lnbook/lnbook',
        description: 'Free book on Lightning Network',
        free: true
      },
      {
        title: 'Lightning Network Explorer',
        type: 'tool',
        url: 'https://1ml.com/',
        description: 'Explore Lightning Network topology',
        free: true
      }
    ]
  },
  {
    id: 'lightning-operations',
    title: 'Operating a Lightning Node: Channels, Routing & Liquidity',
    description: 'Master Lightning node operations: channel management, routing strategies, liquidity, and earning routing fees.',
    duration: 60,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 95,
    content: `
# Operating a Lightning Node

## Channel Management

Channels are the core of Lightning Network operations.

### Opening Channels Strategically:

\`\`\`
Channel Selection Criteria:
1. Node uptime (>99%)
2. Channel count (well-connected)
3. Capacity (larger = more routing)
4. Fee rates (competitive)
5. Reputation (established nodes)

Find good peers:
- amboss.space (node rankings)
- 1ml.com (network explorer)
- Lightning Network+
\`\`\`

### Channel Sizing:

\`\`\`bash
# Small channels (< 1M sats)
Use: Testing, personal use
Risk: Low routing capacity

# Medium channels (1-5M sats)
Use: Regular routing, good balance
Risk: Moderate

# Large channels (> 5M sats)
Use: Serious routing, high volume
Risk: High capital requirement

# Example: Open 2M sat channel
lncli openchannel <pubkey> 2000000 0 --sat_per_vbyte 10
\`\`\`

### Balanced Channels:

\`\`\`
Goal: 50/50 local/remote balance

Unbalanced channel:
Local: 900K sats | Remote: 100K sats
→ Can only SEND 900K
→ Can only RECEIVE 100K
→ Poor routing capability

Balanced channel:
Local: 500K sats | Remote: 500K sats
→ Can send OR receive 500K
→ Better routing, more fees
\`\`\`

### Rebalancing Channels:

\`\`\`bash
# Method 1: Circular rebalancing (use lncli)
# Send payment to yourself through different route

# Method 2: Loop Out (Lightning Labs)
# Convert Lightning → on-chain
lncli loop out 500000

# Method 3: Loop In
# Convert on-chain → Lightning
lncli loop in 500000

# Method 4: Manual submarine swap
# Use services like Boltz, FixedFloat
\`\`\`

## Routing Strategy

Earn fees by routing payments:

### How Routing Works:

\`\`\`
Alice wants to pay Dave (no direct channel)

Route: Alice → Bob → Charlie → Dave

Each hop takes tiny fee:
Alice pays: 1,000,100 sats
Bob keeps: 50 sats (fee)
Charlie keeps: 50 sats (fee)
Dave receives: 1,000,000 sats

Your node earns fees by being in the route!
\`\`\`

### Setting Routing Fees:

\`\`\`bash
# Check current fees
lncli feereport

# Update channel fees
lncli updatechanpolicy \\
  --base_fee_msat 1000 \\
  --fee_rate 0.000001 \\
  --time_lock_delta 40 \\
  --chan_point <funding_txid>:<output_index>

# Fee components:
# base_fee_msat: Fixed fee per payment (millsats)
# fee_rate: Proportional fee (ppm - parts per million)
# time_lock_delta: CLTV delta (security parameter)

# Example calculation:
# For 100,000 sat payment:
# Base: 1 sat
# Rate: 100 ppm = 0.01% = 10 sats
# Total: 11 sats
\`\`\`

### Fee Strategy:

\`\`\`
Low fees (< 50 ppm):
+ More routing volume
+ Good for inbound liquidity
- Lower profit per tx

Medium fees (50-500 ppm):
+ Balanced volume/profit
+ Standard market rate

High fees (> 500 ppm):
+ Higher profit margin
- Less routing activity
+ Good for scarce routes

Dynamic pricing:
- Increase fees when channel unbalances
- Decrease fees to attract routing
\`\`\`

## Liquidity Management

**Liquidity** = ability to send/receive payments

### Inbound vs Outbound:

\`\`\`
Outbound Liquidity (Local balance):
- Your sats in channels
- Ability to SEND payments
- Ability to RECEIVE routing

Inbound Liquidity (Remote balance):
- Peer's sats in your channels
- Ability to RECEIVE payments
- Ability to SEND routing

Problem: New nodes have 100% outbound, 0% inbound!
\`\`\`

### Getting Inbound Liquidity:

\`\`\`bash
# Method 1: Buy liquidity
# Services: LightningLabs Pool, Amboss Magma, LNBIG

# Method 2: Loop Out
# Spend your sats on-chain, receive on Lightning
lncli loop out --amt 1000000

# Method 3: Circular rebalancing
# Pay yourself through network

# Method 4: Ask for channels
# Lightning Network+ (swap with other nodes)

# Method 5: Spend Lightning
# Buy things, send to exchanges
\`\`\`

### Pool (Lightning Labs):

\`\`\`bash
# Lightning liquidity marketplace
# Buy/sell inbound liquidity

# Install Pool
wget https://github.com/lightninglabs/pool/releases/...
tar -xzf pool-*.tar.gz
sudo mv pool /usr/local/bin/

# Create account
pool accounts new

# List orders
pool orders list

# Submit bid (buy inbound liquidity)
pool orders submit bid \\
  --amt 5000000 \\
  --acct_key <account_key> \\
  --lease_duration 2016 # blocks

# Check active leases
pool leases list
\`\`\`

## Automated Management

### LND Autopilot:

\`\`\`ini
# lnd.conf
[autopilot]
autopilot.active=true
autopilot.maxchannels=10
autopilot.allocation=0.6
autopilot.minchansize=100000
autopilot.maxchansize=5000000
\`\`\`

\`\`\`bash
# Enable at runtime
lncli autopilot enable

# Query scores
lncli autopilot scores

# Disable
lncli autopilot disable
\`\`\`

### charge-lnd (Fee Manager):

\`\`\`bash
# Automated fee management
pip3 install charge-lnd

# Config (charge.config)
[default]
strategy = proportional
base_fee_msat = 1000
min_fee_ppm = 1
max_fee_ppm = 5000

[high-traffic]
# Nodes with high routing
node.id = 03abcd...
fee_ppm = 100

[low-liquidity]
# Rebalance needed
chan.max_local_ratio = 0.8
fee_ppm = 500

# Run
charge-lnd --config charge.config
\`\`\`

### rebalance-lnd:

\`\`\`bash
# Automated rebalancing
git clone https://github.com/C-Otto/rebalance-lnd
cd rebalance-lnd
npm install

# Run rebalance
./rebalance.js -t <target_channel> -f <source_channel> -a 100000
\`\`\`

## Network Analysis

### Finding Routing Opportunities:

\`\`\`bash
# Analyze network topology
lncli describegraph > graph.json

# Find central nodes
# Use: BOS (Balance of Satoshis)
bos find --out <amount>

# Check route to node
lncli queryroutes <pubkey> <amount>

# Probe payment
# Test if route exists without paying
bos probe <invoice>
\`\`\`

### Metrics to Track:

\`\`\`
1. Routing Success Rate
   Target: > 95%

2. Average Fee Earned
   Benchmark: 10-50 sats/route

3. Channel Utilization
   Target: 30-70% (balanced)

4. Uptime
   Target: > 99.9%

5. Forwards per Day
   Varies by strategy

6. Total Fees Earned
   Track weekly/monthly
\`\`\`

## Advanced Tools

### Balance of Satoshis (BOS):

\`\`\`bash
# Swiss Army knife for Lightning
npm install -g balanceofsatoshis

# Rebalance
bos rebalance --out <channel> --in <channel>

# Open channels
bos open <pubkey> --amount 1000000

# Chart fees
bos chart-fees-earned --days 30

# Find routes
bos find --out 100000

# Probe routes
bos probe <invoice>

# Telegram bot
bos telegram
\`\`\`

### LNDManage:

\`\`\`bash
# Channel analysis and management
git clone https://github.com/bitromortac/lndmanage
cd lndmanage
pip install -r requirements.txt

# Status overview
./lndmanage.py status

# Recommend channels
./lndmanage.py recommend

# Rebalance
./lndmanage.py rebalance
\`\`\`

### LNDg (LND GUI):

\`\`\`bash
# Web-based node management
git clone https://github.com/cryptosharks131/lndg
cd lndg
python initialize.py

# Start
python manage.py runserver

# Access: http://localhost:8000
# Features:
# - Channel management
# - Automated rebalancing
# - Fee optimization
# - Routing analytics
\`\`\`

## Watchtowers

Protect against channel fraud:

### How Watchtowers Work:

\`\`\`
Problem: Peer broadcasts old channel state (steals funds)

Solution: Watchtower monitors blockchain
1. Detects old state broadcast
2. Automatically broadcasts penalty tx
3. You keep all channel funds (penalty)

Cost: Small fee to watchtower
\`\`\`

### Setting Up Watchtower:

\`\`\`bash
# Connect to public watchtower
lncli wtclient add \\
  <tower_pubkey>@<tower_host>:9911

# Check tower status
lncli wtclient tower <tower_pubkey>

# List towers
lncli wtclient towers

# Run your own tower
# lnd.conf
[watchtower]
watchtower.active=true
watchtower.listen=0.0.0.0:9911
\`\`\`

## Earning Strategies

### 1. Strategic Positioning:

\`\`\`
Connect to:
- Exchange nodes (high volume)
- Merchant nodes (receive payments)
- Well-connected hubs (routing)
- Underconnected valuable nodes (arbitrage)
\`\`\`

### 2. Liquidity Provider:

\`\`\`
Open large channels to:
- New merchants (need inbound)
- Popular services
- Growing nodes

Charge premium fees for scarce liquidity
\`\`\`

### 3. Multi-Channel Strategy:

\`\`\`
Example allocation (10M sats):
- 2x 2M channels to exchanges
- 2x 1.5M channels to merchants
- 3x 1M channels to routing nodes

Diversify to reduce risk
\`\`\`

## Performance Optimization

### Channel Efficiency:

\`\`\`bash
# Identify inefficient channels
lncli listchannels | jq '.channels[] | select(.active==false)'

# Close dormant channels
# (No routing for 30+ days)

# Replace with better peers
\`\`\`

### Fee Optimization:

\`\`\`python
# Dynamic fee adjustment script
import lnd_grpc

def adjust_fees(channel):
    if channel.local_balance > channel.capacity * 0.8:
        # Too much outbound, lower fees
        return 10  # ppm
    elif channel.local_balance < channel.capacity * 0.2:
        # Too much inbound, raise fees
        return 500  # ppm
    else:
        return 100  # balanced
\`\`\`

## Key Takeaways

✅ Balance channels for maximum routing capability  
✅ Set competitive fees (50-500 ppm typical)  
✅ Manage inbound/outbound liquidity actively  
✅ Use rebalancing to optimize channel states  
✅ Leverage tools: BOS, LNDManage, charge-lnd  
✅ Connect strategically to high-volume nodes  
✅ Monitor metrics: success rate, fees, uptime  
✅ Use watchtowers for security  

## Test Your Knowledge

1. What's the difference between inbound and outbound liquidity?
2. How do you earn routing fees?
3. Why is channel balancing important?
4. What tools can automate node management?

`,
    resources: [
      {
        title: 'Balance of Satoshis',
        type: 'tool',
        url: 'https://github.com/alexbosworth/balanceofsatoshis',
        description: 'Command-line Lightning node management',
        free: true
      },
      {
        title: 'Amboss Space',
        type: 'tool',
        url: 'https://amboss.space/',
        description: 'Lightning Network monitoring and liquidity',
        free: true
      },
      {
        title: 'Lightning Labs Pool',
        type: 'tool',
        url: 'https://lightning.engineering/pool/',
        description: 'Lightning liquidity marketplace',
        free: true
      },
      {
        title: 'Lightning Node Management Guide',
        type: 'article',
        url: 'https://www.lightningnode.info/',
        description: 'Comprehensive node operation guide',
        free: true
      }
    ]
  }
];

// Module 12: Lightning Development
export const lightningDevLessons: BitcoinLesson[] = [
  {
    id: 'lightning-development',
    title: 'Lightning Network Development: Building Payment Apps',
    description: 'Build Lightning-enabled applications: accept payments, send money, manage invoices, and integrate LND/CLN.',
    duration: 65,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 100,
    content: `
# Lightning Network Development

## Lightning Architecture

Building apps on Lightning requires understanding the stack:

\`\`\`
┌─────────────────────────────────────┐
│      Your Application               │
│  (Web app, API, mobile app)         │
├─────────────────────────────────────┤
│      Lightning Client Library       │
│  (lnd-grpc, lnrpc, CLN REST)        │
├─────────────────────────────────────┤
│      Lightning Node (LND/CLN)       │
│  (Payment channel management)       │
├─────────────────────────────────────┤
│      Bitcoin Core                   │
│  (Blockchain layer)                 │
└─────────────────────────────────────┘
\`\`\`

### Communication Methods:

\`\`\`
LND offers:
1. gRPC - Binary protocol (best performance)
2. REST - HTTP JSON (easier to use)
3. WebSocket - Real-time events

Core Lightning offers:
1. JSON-RPC - Unix socket / HTTP
2. REST (via plugins)
3. WebSocket (via plugins)
\`\`\`

## Setting Up Development Environment

### LND with Node.js:

\`\`\`bash
# Install dependencies
npm init -y
npm install @lightningcurve/lnd-grpc

# Or for REST
npm install axios
\`\`\`

### Authentication:

LND uses **macaroons** for authentication:

\`\`\`typescript
import lndGrpc from '@lightningcurve/lnd-grpc';
import fs from 'fs';

// Read macaroon
const macaroon = fs.readFileSync(
  '/home/user/.lnd/data/chain/bitcoin/testnet/admin.macaroon'
);

// Read TLS cert
const cert = fs.readFileSync(
  '/home/user/.lnd/tls.cert'
);

// Create client
const lnd = await lndGrpc.connect({
  host: 'localhost:10009',
  cert: cert.toString('hex'),
  macaroon: macaroon.toString('hex')
});

console.log('Connected to LND!');
\`\`\`

### Get Node Info:

\`\`\`typescript
async function getNodeInfo() {
  const info = await lnd.lightning.getInfo();
  
  console.log('Alias:', info.alias);
  console.log('Pubkey:', info.identityPubkey);
  console.log('Block Height:', info.blockHeight);
  console.log('Synced:', info.syncedToChain);
  console.log('Channels:', info.numActiveChannels);
  console.log('Peers:', info.numPeers);
  
  return info;
}

await getNodeInfo();
\`\`\`

## Creating and Managing Invoices

### Generate Invoice:

\`\`\`typescript
async function createInvoice(
  amount: number,
  memo: string,
  expiry = 3600
): Promise<string> {
  
  const invoice = await lnd.lightning.addInvoice({
    value: amount, // satoshis
    memo: memo,
    expiry: expiry // seconds
  });
  
  console.log('Payment request:', invoice.paymentRequest);
  console.log('Payment hash:', invoice.rHash);
  
  return invoice.paymentRequest;
}

// Create 1000 sat invoice
const paymentRequest = await createInvoice(
  1000,
  'Coffee purchase'
);

// Display QR code
console.log(\`lightning:\${paymentRequest}\`);
\`\`\`

### Listen for Payments:

\`\`\`typescript
async function watchInvoices() {
  const call = await lnd.lightning.subscribeInvoices({});
  
  call.on('data', (invoice) => {
    if (invoice.settled) {
      console.log('Payment received!');
      console.log('Amount:', invoice.amtPaidSats, 'sats');
      console.log('Memo:', invoice.memo);
      console.log('Hash:', invoice.rHash);
      
      // Trigger your app logic
      fulfillOrder(invoice);
    }
  });
  
  call.on('error', (error) => {
    console.error('Error:', error);
  });
}

await watchInvoices();
\`\`\`

### Check Invoice Status:

\`\`\`typescript
async function checkInvoice(paymentHash: string) {
  const invoice = await lnd.lightning.lookupInvoice({
    rHash: Buffer.from(paymentHash, 'hex')
  });
  
  return {
    settled: invoice.settled,
    amount: invoice.value,
    memo: invoice.memo,
    createdAt: new Date(invoice.creationDate * 1000),
    settledAt: invoice.settled 
      ? new Date(invoice.settleDate * 1000) 
      : null
  };
}
\`\`\`

## Sending Payments

### Pay Invoice:

\`\`\`typescript
async function payInvoice(
  paymentRequest: string,
  timeoutSeconds = 60
): Promise<{
  success: boolean;
  preimage?: string;
  fee?: number;
  error?: string;
}> {
  
  try {
    // Decode invoice first
    const decoded = await lnd.lightning.decodePayReq({
      payReq: paymentRequest
    });
    
    console.log('Sending:', decoded.numSatoshis, 'sats');
    console.log('To:', decoded.destination);
    console.log('Description:', decoded.description);
    
    // Send payment
    const payment = await lnd.lightning.sendPaymentSync({
      paymentRequest: paymentRequest,
      timeoutSeconds: timeoutSeconds
    });
    
    if (payment.paymentError) {
      return {
        success: false,
        error: payment.paymentError
      };
    }
    
    return {
      success: true,
      preimage: payment.paymentPreimage.toString('hex'),
      fee: payment.paymentRoute?.totalFeesMsat / 1000
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

// Usage
const result = await payInvoice('lntb1...');
if (result.success) {
  console.log('Payment successful!');
  console.log('Fee:', result.fee, 'sats');
} else {
  console.log('Payment failed:', result.error);
}
\`\`\`

### Spontaneous Payment (Keysend):

Send without invoice:

\`\`\`typescript
async function keysend(
  destination: string,
  amount: number,
  message?: string
): Promise<any> {
  
  // Generate random preimage
  const preimage = crypto.randomBytes(32);
  const paymentHash = crypto.createHash('sha256')
    .update(preimage)
    .digest();
  
  // Custom TLV records (for message)
  const destCustomRecords = message ? {
    34349334: Buffer.from(message)
  } : {};
  
  const payment = await lnd.lightning.sendPaymentSync({
    dest: Buffer.from(destination, 'hex'),
    amt: amount,
    paymentHash: paymentHash,
    destCustomRecords: destCustomRecords,
    timeoutSeconds: 60
  });
  
  return payment;
}

// Send 100 sats to node
await keysend(
  '03abcd...', // destination pubkey
  100,
  'Thanks for the coffee!'
);
\`\`\`

## Building a Lightning Paywall

\`\`\`typescript
import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const pendingPayments = new Map();

// Request protected content
app.get('/article/:id', async (req, res) => {
  const articleId = req.params.id;
  
  // Generate invoice
  const paymentId = uuidv4();
  const invoice = await createInvoice(
    100, // 100 sats
    \`Access article \${articleId}\`
  );
  
  pendingPayments.set(paymentId, {
    articleId,
    invoice,
    paid: false
  });
  
  res.json({
    paymentId,
    invoice,
    amount: 100,
    message: 'Pay 100 sats to access'
  });
});

// Check payment status
app.get('/check/:paymentId', async (req, res) => {
  const payment = pendingPayments.get(req.params.paymentId);
  
  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }
  
  if (payment.paid) {
    return res.json({
      paid: true,
      content: await getArticle(payment.articleId)
    });
  }
  
  // Check if invoice settled
  const invoice = await checkInvoice(payment.invoice);
  if (invoice.settled) {
    payment.paid = true;
    return res.json({
      paid: true,
      content: await getArticle(payment.articleId)
    });
  }
  
  res.json({ paid: false });
});

// Watch for payments
watchInvoices().then(stream => {
  stream.on('data', (invoice) => {
    if (invoice.settled) {
      // Mark payment as complete
      for (const [id, payment] of pendingPayments) {
        if (payment.invoice === invoice.paymentRequest) {
          payment.paid = true;
        }
      }
    }
  });
});

app.listen(3000);
\`\`\`

## Lightning Address (LNURL)

Implement **Lightning Address** (user@domain.com):

\`\`\`typescript
// .well-known/lnurlp/:username endpoint
app.get('/.well-known/lnurlp/:username', async (req, res) => {
  const username = req.params.username;
  
  // Validate user exists
  const user = await db.getUser(username);
  if (!user) {
    return res.status(404).json({ status: 'ERROR', reason: 'User not found' });
  }
  
  res.json({
    callback: \`https://\${req.hostname}/lnurl/pay/\${username}\`,
    maxSendable: 100000000, // 1 BTC in millisats
    minSendable: 1000, // 1 sat in millisats
    metadata: JSON.stringify([
      ['text/plain', \`Pay to \${username}@\${req.hostname}\`],
      ['text/identifier', \`\${username}@\${req.hostname}\`]
    ]),
    tag: 'payRequest'
  });
});

// Callback endpoint
app.get('/lnurl/pay/:username', async (req, res) => {
  const username = req.params.username;
  const amount = parseInt(req.query.amount); // millisats
  
  if (!amount) {
    return res.status(400).json({ status: 'ERROR', reason: 'Amount required' });
  }
  
  // Create invoice
  const invoice = await createInvoice(
    Math.floor(amount / 1000), // convert to sats
    \`Payment to \${username}\`
  );
  
  res.json({
    pr: invoice,
    routes: [],
    successAction: {
      tag: 'message',
      message: \`Payment sent to \${username}!\`
    }
  });
});

// Now users can receive payments at:
// username@yourdomain.com
\`\`\`

## WebLN (Browser Integration)

\`\`\`typescript
// Check if WebLN available (Alby, Joule extension)
if (window.webln) {
  await window.webln.enable();
  
  // Send payment
  const response = await window.webln.sendPayment('lntb...');
  console.log('Paid:', response.preimage);
  
  // Create invoice
  const invoice = await window.webln.makeInvoice({
    amount: 1000,
    defaultMemo: 'Coffee'
  });
  console.log('Invoice:', invoice.paymentRequest);
}
\`\`\`

## Testing

### Polar (Development Environment):

\`\`\`bash
# Install Polar
# Download from: https://lightningpolar.com/

# Features:
# - Visual network designer
# - Multiple node types (LND, CLN, Eclair)
# - Pre-configured channels
# - Built-in Bitcoin regtest
# - One-click setup

# Perfect for development!
\`\`\`

### Testnet Development:

\`\`\`bash
# Use testnet for integration testing
# Get testnet coins
# Open testnet channels
# Test real network conditions

# Testnet faucets:
# - https://testnet-faucet.mempool.co
# - https://coinfaucet.eu/en/btc-testnet/
\`\`\`

## Production Best Practices

\`\`\`
✅ Use restricted macaroons (not admin)
✅ Implement webhook notifications
✅ Store invoices in database
✅ Handle payment expiry (3600s default)
✅ Implement retry logic for failed payments
✅ Monitor node health
✅ Set up alerting (channels closing, etc.)
✅ Rate limit API endpoints
✅ Use HTTPS for all connections
✅ Backup channel state regularly
\`\`\`

## Key Takeaways

✅ Lightning apps connect via gRPC, REST, or RPC  
✅ Macaroons authenticate LND requests  
✅ Create invoices with addInvoice, monitor with subscribeInvoices  
✅ Pay with sendPayment or sendPaymentSync  
✅ Keysend enables invoiceless payments  
✅ Lightning Address simplifies UX (user@domain.com)  
✅ WebLN enables browser wallets  
✅ Use Polar for local development  

## Test Your Knowledge

1. What are macaroons used for?
2. How do you monitor incoming payments?
3. What's the difference between paying an invoice and keysend?
4. How does Lightning Address work?

`,
    resources: [
      {
        title: 'LND gRPC API Reference',
        type: 'documentation',
        url: 'https://lightning.engineering/api-docs/api/lnd/',
        description: 'Complete LND API documentation',
        free: true
      },
      {
        title: 'Lightning Labs Builder Guide',
        type: 'documentation',
        url: 'https://docs.lightning.engineering/the-lightning-network/lightning-overview',
        description: 'Official Lightning development guide',
        free: true
      },
      {
        title: 'Polar',
        type: 'tool',
        url: 'https://lightningpolar.com/',
        description: 'Lightning Network development environment',
        free: true
      },
      {
        title: 'LNURL Specifications',
        type: 'documentation',
        url: 'https://github.com/lnurl/luds',
        description: 'Lightning URL protocol specs',
        free: true
      }
    ]
  },
  {
    id: 'lightning-advanced',
    title: 'Advanced Lightning: LSPs, LSPS, Channel Factories & Eltoo',
    description: 'Explore cutting-edge Lightning technology: Lightning Service Providers, channel factories, eltoo, and future protocols.',
    duration: 50,
    difficulty: 'advanced',
    type: 'article',
    completed: false,
    xpReward: 85,
    content: `
# Advanced Lightning Technology

## Lightning Service Providers (LSPs)

LSPs provide Lightning infrastructure as a service:

### What LSPs Offer:

\`\`\`
Services:
1. On-demand channel opening
2. Inbound liquidity provision
3. Just-in-time (JIT) routing
4. Channel management
5. Backup services
6. API access

Benefits:
✅ Users don't run nodes
✅ Instant Lightning access
✅ No channel management
✅ Mobile-friendly
\`\`\`

### Popular LSPs:

\`\`\`
Voltage:
- Cloud Lightning nodes
- API-first approach
- Enterprise-grade

Breez:
- Mobile-focused
- Non-custodial
- Automated channel management

ACINQ:
- Phoenix wallet provider
- Automated splicing
- Swaps

LNBits:
- Self-hosted accounts
- Virtual Lightning wallets
- Extensions ecosystem
\`\`\`

### Building with LSP:

\`\`\`typescript
// Example: Voltage API
import axios from 'axios';

const VOLTAGE_API = 'https://api.voltage.cloud';
const API_KEY = process.env.VOLTAGE_API_KEY;

class VoltageClient {
  async createNode() {
    const response = await axios.post(
      \`\${VOLTAGE_API}/nodes\`,
      {
        name: 'My Lightning Node',
        network: 'testnet'
      },
      {
        headers: { 'X-API-Key': API_KEY }
      }
    );
    return response.data;
  }
  
  async getNodeInfo(nodeId: string) {
    const response = await axios.get(
      \`\${VOLTAGE_API}/nodes/\${nodeId}\`,
      { headers: { 'X-API-Key': API_KEY } }
    );
    return response.data;
  }
  
  async createInvoice(nodeId: string, amount: number) {
    const response = await axios.post(
      \`\${VOLTAGE_API}/nodes/\${nodeId}/invoices\`,
      { amount },
      { headers: { 'X-API-Key': API_KEY } }
    );
    return response.data;
  }
}
\`\`\`

## LSPS (Lightning Service Provider Specification)

Standardized LSP protocols:

### LSPS1: Channel Purchase

\`\`\`
Client requests channel from LSP:

1. Client: "I need 5M sat channel"
2. LSP: "Costs 10K sats, ETA 10 minutes"
3. Client: Pays invoice
4. LSP: Opens channel
5. Client: Receives inbound liquidity

Use: Mobile wallets, new users
\`\`\`

### LSPS2: JIT Channels

\`\`\`
Just-in-time channel opening:

1. Client receives payment
2. LSP detects insufficient inbound
3. LSP opens channel instantly
4. Payment completes
5. Fee deducted from payment

Use: First-time recipients
\`\`\`

### LSPS3: Channel Management

\`\`\`
Automated channel lifecycle:

- Open channels when needed
- Close dormant channels
- Rebalance automatically
- Splice channels (resize)

Result: Zero-conf user experience
\`\`\`

## Channel Factories

**Multiparty channels** - multiple users share one on-chain UTXO:

### How it Works:

\`\`\`
Traditional:
Alice: 1 UTXO → 1 channel
Bob:   1 UTXO → 1 channel
Carol: 1 UTXO → 1 channel
= 3 on-chain transactions

Channel Factory:
Factory: 1 UTXO → 3 internal channels
Alice ↔ Bob ↔ Carol
= 1 on-chain transaction (3x savings!)
\`\`\`

### Structure:

\`\`\`
┌─────────────────────────────────────┐
│     Channel Factory (On-chain)      │
│                                     │
│  ┌─────────────────────────────┐   │
│  │   Off-chain Channels         │   │
│  │                              │   │
│  │   Alice ←→ Bob  (500K sats)  │   │
│  │   Bob ←→ Carol  (300K sats)  │   │
│  │   Alice ←→ Carol (200K sats) │   │
│  │                              │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘

Internal updates: 0 on-chain tx
Open/close factory: 1 on-chain tx each
\`\`\`

### Benefits:

\`\`\`
✅ Massive scalability (1000s users per UTXO)
✅ Lower on-chain fees
✅ Better privacy (hidden topology)
✅ Instant channel updates

❌ Requires all parties online (interactivity)
❌ Complex management
❌ Not widely deployed yet
\`\`\`

## Eltoo (New Channel Protocol)

**Next-gen payment channels** - solves key Lightning limitations:

### Current Problem (LN-Penalty):

\`\`\`
Issue: Requires storing ALL old states

Channel states:
State 0: Alice 5, Bob 5
State 1: Alice 4, Bob 6
State 2: Alice 3, Bob 7
...
State 1000: Alice 2, Bob 8

Must keep all 1000 states to publish penalty!
Storage: Grows unbounded
Watchtowers: Need all states
\`\`\`

### Eltoo Solution:

\`\`\`
Requires: SIGHASH_ANYPREVOUT (Bitcoin soft fork)

New model:
- Only latest state matters
- Old states can be replaced
- No penalty mechanism needed

Storage: Constant (only current state!)
Watchtowers: Only need latest state
\`\`\`

### How Eltoo Works:

\`\`\`
Update transactions:
Update 1: nSequence = 1
Update 2: nSequence = 2 (can replace Update 1)
Update 3: nSequence = 3 (can replace Update 2)
...

Settlement:
- Any update can be published
- Newer update replaces it
- Eventually highest nSequence wins

No punishment, just replacement!
\`\`\`

### Benefits:

\`\`\`
✅ Simpler backup (just latest state)
✅ Better watchtowers (less data)
✅ No toxic channel states
✅ Multiparty channels easier
✅ Symmetric security

⚠️ Requires APO soft fork
⚠️ Still research phase
\`\`\`

## Submarine Swaps

**On-chain ↔ Off-chain** atomic swaps:

### Loop Out (Lightning → On-chain):

\`\`\`typescript
// Move from Lightning to on-chain

import axios from 'axios';

async function loopOut(amount: number) {
  // 1. Request swap from Loop service
  const swap = await axios.post('https://loop.lightning.today/v1/loop/out', {
    amt: amount,
    max_swap_fee: 5000
  });
  
  // 2. Pay Lightning invoice
  await lnd.lightning.sendPaymentSync({
    payment_request: swap.swap_invoice
  });
  
  // 3. Receive on-chain after delay
  console.log('On-chain address:', swap.htlc_address);
  console.log('Will receive:', amount, 'sats on-chain');
}

// Use case: Convert Lightning → Cold storage
await loopOut(1000000); // 0.01 BTC
\`\`\`

### Loop In (On-chain → Lightning):

\`\`\`typescript
async function loopIn(amount: number) {
  // 1. Request swap
  const swap = await axios.post('https://loop.lightning.today/v1/loop/in', {
    amt: amount
  });
  
  // 2. Send on-chain to swap address
  await bitcoin.sendToAddress(swap.htlc_address, amount);
  
  // 3. Receive Lightning payment
  console.log('Will receive Lightning payment');
}

// Use case: Get inbound liquidity
await loopIn(2000000); // 0.02 BTC
\`\`\`

## Splicing

**Resize channels** without closing:

### Splice Out (Reduce channel):

\`\`\`
Channel before: 5M sats
Splice out: 2M sats → on-chain
Channel after: 3M sats

Benefits:
- No channel closure
- Keeps connectivity
- One transaction
\`\`\`

### Splice In (Increase channel):

\`\`\`
Channel before: 3M sats
Splice in: 2M sats from on-chain
Channel after: 5M sats

Benefits:
- Add liquidity
- No new channel needed
- Maintain channel age
\`\`\`

### Implementation:

\`\`\`bash
# Core Lightning (CLN) supports splicing
lightning-cli splice_init <channel_id> <amount>

# LND: Experimental support coming
# Watch: github.com/lightningnetwork/lnd/pull/7462
\`\`\`

## Trampoline Routing

**Delegated pathfinding** - lightweight clients:

### How it Works:

\`\`\`
Traditional:
Alice calculates full route: Alice → Bob → Charlie → Dave

Trampoline:
Alice sends to Bob: "Forward to Dave"
Bob calculates route: Bob → Charlie → Dave
Dave receives payment

Benefit: Alice doesn't need full network graph
Perfect for mobile!
\`\`\`

### Implementation:

\`\`\`typescript
// Phoenix wallet uses trampoline
const payment = await phoenixAPI.pay({
  destination: dave_pubkey,
  amount: 1000,
  useTrampoline: true // Delegate routing
});
\`\`\`

## Multi-Path Payments (MPP)

Split large payments across multiple routes:

\`\`\`
Problem: Need to pay 5M sats, but max route capacity is 2M

Solution: Split into multiple parts
Part 1: 2M sats via Route A
Part 2: 2M sats via Route B
Part 3: 1M sats via Route C

All parts arrive atomically (all or nothing)
\`\`\`

### Using MPP:

\`\`\`bash
# LND enables MPP by default
lncli payinvoice <invoice>
# Automatically splits if needed

# CLN
lightning-cli pay <invoice>
\`\`\`

## Future Developments

### 1. Channel Factories v2:

\`\`\`
Next-gen factories with:
- Eltoo integration
- Dynamic member addition
- Better liveness requirements
\`\`\`

### 2. PTLCs (Point Time-Locked Contracts):

\`\`\`
Replace HTLCs with PTLCs:
- Better privacy (decorrelation)
- Requires Schnorr signatures (Taproot)
- Stuckless payments
\`\`\`

### 3. Offers (BOLT 12):

\`\`\`
Static, reusable payment codes:
- No invoice expiry
- Request payment from recipient
- Sender privacy
- Recurring payments

Example: QR code at store, works forever
\`\`\`

### 4. Hosted Channels:

\`\`\`
Custodial-lite solution:
- No on-chain footprint
- Instant access
- Trust LSP temporarily
- Upgrade to real channel later
\`\`\`

## Key Takeaways

✅ LSPs provide infrastructure for Lightning apps  
✅ LSPS standardizes LSP communication  
✅ Channel factories scale to 1000s users per UTXO  
✅ Eltoo simplifies channels (requires APO soft fork)  
✅ Submarine swaps convert Lightning ↔ on-chain  
✅ Splicing resizes channels without closing  
✅ Trampoline routing perfect for mobile  
✅ MPP splits large payments across routes  

## Test Your Knowledge

1. What problem do LSPs solve?
2. How do channel factories improve scalability?
3. What advantage does eltoo have over current channels?
4. When would you use submarine swaps?

`,
    resources: [
      {
        title: 'LSPS Specifications',
        type: 'documentation',
        url: 'https://github.com/BitcoinAndLightningLayerSpecs/lsp',
        description: 'Lightning Service Provider specs',
        free: true
      },
      {
        title: 'Eltoo Paper',
        type: 'article',
        url: 'https://blockstream.com/eltoo.pdf',
        description: 'Research paper on eltoo protocol',
        free: true
      },
      {
        title: 'Lightning Labs Loop',
        type: 'tool',
        url: 'https://lightning.engineering/loop/',
        description: 'Submarine swap service',
        free: true
      },
      {
        title: 'BOLT 12: Offers',
        type: 'documentation',
        url: 'https://github.com/lightning/bolts/blob/master/12-offer-encoding.md',
        description: 'Reusable payment codes specification',
        free: true
      }
    ]
  }
];
