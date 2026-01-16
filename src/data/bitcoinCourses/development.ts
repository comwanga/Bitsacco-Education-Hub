// Bitcoin Development - Learn to build Bitcoin applications
// From environment setup to wallet development, transaction creation, and Bitcoin Core

import { BitcoinModule } from './foundations';
import { developmentLessons } from './development-lessons';

// Module 7: Development Environment
export const devEnvironmentModule: BitcoinModule = {
  id: 'dev-environment',
  title: 'Bitcoin Development Environment Setup',
  description: 'Set up your Bitcoin development environment with Bitcoin Core, programming libraries, and essential tools.',
  icon: '💻',
  color: 'bg-indigo-600',
  estimatedDuration: '3-4 hours',
  certificateName: 'Bitcoin Developer - Certified',
  lessons: [
    {
      id: 'bitcoin-core-setup',
      title: 'Installing & Running Bitcoin Core',
      description: 'Install Bitcoin Core, understand configuration options, and run your first Bitcoin node.',
      duration: 45,
      difficulty: 'intermediate',
      type: 'code',
      completed: false,
      xpReward: 80,
      content: `
# Installing & Running Bitcoin Core

## What is Bitcoin Core?

**Bitcoin Core** is the reference implementation of the Bitcoin protocol. It's:
- ✅ The original Bitcoin software (descended from Satoshi's code)
- ✅ Most widely used full node implementation
- ✅ Sets Bitcoin protocol standards
- ✅ Open source and community maintained

### Why Run Bitcoin Core?

1.**Full Validation** - Verify every transaction yourself
2.**Privacy** - Don't rely on third-party servers
3.**Security** - Maximum trust minimization
4.**Network Support** - Help secure the network
5.**Development** - Build Bitcoin applications
6.**Learning** - Best way to understand Bitcoin

## System Requirements

### Minimum:
- **OS:** Windows 10+, macOS 10.15+, Linux
- **CPU:** 2+ cores
- **RAM:** 4 GB
- **Storage:** 600 GB+ (pruned: 10 GB)
- **Internet:** Unlimited bandwidth preferred

### Recommended:
- **CPU:** 4+ cores
- **RAM:** 8 GB+
- **Storage:** 1 TB SSD
- **Internet:** Fast, unlimited

## Installation Guide

### Windows:

\`\`\`powershell
# Download from bitcoin.org/en/download
# Or use winget:
winget install Bitcoin.BitcoinCore

# Verify signature (important!)
# Download SHA256SUMS and SHA256SUMS.asc
gpg --verify SHA256SUMS.asc SHA256SUMS
\`\`\`

### macOS:

\`\`\`bash
# Using Homebrew:
brew install bitcoin

# Or download from bitcoin.org
# Verify signature:
gpg --verify SHA256SUMS.asc SHA256SUMS
\`\`\`

### Linux (Ubuntu/Debian):

\`\`\`bash
# Add Bitcoin PPA
sudo add-apt-repository ppa:bitcoin/bitcoin
sudo apt-get update

# Install
sudo apt-get install bitcoind bitcoin-qt

# Or build from source:
git clone https://github.com/bitcoin/bitcoin.git
cd bitcoin
./autogen.sh
./configure
make
sudo make install
\`\`\`

## Initial Sync (IBD - Initial Block Download)

### What Happens:

1.**Download blockchain** - All blocks since 2009
2.**Verify signatures** - Check every transaction
3.**Validate scripts** - Execute Bitcoin scripts
4.**Build UTXO set** - Current unspent outputs

### Timeline:
- Fast computer + SSD: ~6-12 hours
- Average computer: 1-3 days
- Slow computer: 5-7 days

### Progress Monitoring:

\`\`\`bash
# Check sync status
bitcoin-cli getblockchaininfo

# Watch logs
tail -f ~/.bitcoin/debug.log

# Current progress
echo "Progress: $(bitcoin-cli getblockchaininfo | jq -r .verificationprogress * 100)%"
\`\`\`

## Configuration (bitcoin.conf)

### Location:
- **Windows:** %APPDATA%\\Bitcoin\\bitcoin.conf
- **macOS:** ~/Library/Application Support/Bitcoin/bitcoin.conf
- **Linux:** ~/.bitcoin/bitcoin.conf

### Basic Configuration:

\`\`\`ini
# Network
testnet=0              # 0 for mainnet, 1 for testnet
regtest=0              # 1 for regression testing

# RPC Server
server=1               # Enable RPC server
rpcuser=your_username  # RPC username
rpcpassword=your_secure_password  # RPC password
rpcport=8332           # RPC port (8332 mainnet, 18332 testnet)

# Connection
maxconnections=125     # Max peers

# Pruning (optional - saves disk space)
prune=10000           # Keep only 10GB of blocks
# txindex=1           # DON'T use with prune - indexes all transactions

# Performance
dbcache=4096          # DB cache in MB (more = faster sync)

# Logging
debug=0               # Debug level (0=none, 1=all)
\`\`\`

### Development Configuration:

\`\`\`ini
# For app development
server=1
rpcuser=developer
rpcpassword=development_password_change_this
rpcallowip=127.0.0.1
rpcport=8332

# Enable transaction index (for block explorers)
txindex=1

# ZMQ for notifications
zmqpubrawblock=tcp://127.0.0.1:28332
zmqpubrawtx=tcp://127.0.0.1:28333
\`\`\`

## Running Bitcoin Core

### GUI Version (bitcoin-qt):

\`\`\`bash
# Simply launch the application
bitcoin-qt

# With specific data directory
bitcoin-qt -datadir=/path/to/data

# Testnet mode
bitcoin-qt -testnet
\`\`\`

### Daemon Version (bitcoind):

\`\`\`bash
# Start daemon
bitcoind -daemon

# Check if running
bitcoin-cli getblockchaininfo

# Stop daemon
bitcoin-cli stop
\`\`\`

## Bitcoin-cli (Command Line Interface)

### Basic Commands:

\`\`\`bash
# Network info
bitcoin-cli getnetworkinfo
bitcoin-cli getconnectioncount
bitcoin-cli getpeerinfo

# Blockchain info
bitcoin-cli getblockchaininfo
bitcoin-cli getblockcount
bitcoin-cli getbestblockhash
bitcoin-cli getblock <blockhash>

# Wallet commands
bitcoin-cli createwallet "mywallet"
bitcoin-cli listwallets
bitcoin-cli getnewaddress
bitcoin-cli getbalance
bitcoin-cli sendtoaddress <address> <amount>

# Transaction commands
bitcoin-cli getrawtransaction <txid>
bitcoin-cli decoderawtransaction <hex>
bitcoin-cli gettransaction <txid>

# Mining (regtest only)
bitcoin-cli generatetoaddress <blocks> <address>

# Help
bitcoin-cli help
bitcoin-cli help <command>
\`\`\`

## Network Types

### 1. Mainnet (Production)

Real Bitcoin network:
- Real money
- Real transactions
- Irreversible
- Use with caution

\`\`\`bash
bitcoind  # Default is mainnet
\`\`\`

### 2. Testnet (Public Test Network)

Public testing network:
- Fake bitcoins (no value)
- Free from faucets
- Mimics mainnet
- Anyone can use

\`\`\`bash
bitcoind -testnet

# Get testnet coins
# Visit: testnet.coinfaucet.eu
# Or: bitcoinfaucet.uo1.net
\`\`\`

### 3. Regtest (Regression Test)

Private testing network:
- Complete control
- Instant mining
- No peers needed
- Perfect for development

\`\`\`bash
bitcoind -regtest -daemon

# Mine blocks instantly
bitcoin-cli -regtest generatetoaddress 101 <your_address>

# Now you have 50 BTC (from block 1) spendable!
\`\`\`

## Practical Development Workflow

### Step-by-Step Setup:

\`\`\`bash
# 1. Start regtest node
bitcoind -regtest -daemon -datadir=~/.bitcoin_regtest

# 2. Create wallet
bitcoin-cli -regtest createwallet "dev_wallet"

# 3. Get address
ADDRESS=$(bitcoin-cli -regtest getnewaddress)
echo $ADDRESS

# 4. Mine some blocks
bitcoin-cli -regtest generatetoaddress 101 $ADDRESS

# 5. Check balance (50 BTC from block 1)
bitcoin-cli -regtest getbalance

# 6. Create transaction
bitcoin-cli -regtest sendtoaddress <destination> 1.5

# 7. Mine block to confirm
bitcoin-cli -regtest generatetoaddress 1 $ADDRESS

# 8. Verify transaction
bitcoin-cli -regtest listtransactions
\`\`\`

## Useful Scripts

### Auto-start Script (Linux/Mac):

\`\`\`bash
#!/bin/bash
# start-bitcoin.sh

BITCOIN_DIR=~/.bitcoin
BITCOIN_BIN=/usr/local/bin/bitcoind

if [ ! -d "$BITCOIN_DIR" ]; then
    mkdir -p "$BITCOIN_DIR"
fi

echo "Starting Bitcoin Core..."
$BITCOIN_BIN -daemon -conf=$BITCOIN_DIR/bitcoin.conf

sleep 5

if bitcoin-cli getblockchaininfo &> /dev/null; then
    echo "Bitcoin Core started successfully!"
    bitcoin-cli getblockchaininfo | jq '{blocks, verificationprogress}'
else
    echo "Failed to start Bitcoin Core"
    tail -n 50 $BITCOIN_DIR/debug.log
fi
\`\`\`

### Monitor Script:

\`\`\`bash
#!/bin/bash
# monitor-bitcoin.sh

watch -n 5 '
echo "=== Bitcoin Core Status ===";
bitcoin-cli getblockchaininfo | jq "{
  blocks,
  headers,
  progress: (.verificationprogress * 100 | tostring + \"%\"),
  difficulty,
  chain
}";
echo "";
echo "=== Network ===";
bitcoin-cli getnetworkinfo | jq "{
  connections: .connections,
  version: .subversion
}";
'
\`\`\`

## Docker Setup (Alternative)

Quick start with Docker:

\`\`\`bash
# Pull Bitcoin Core image
docker pull kylemanna/bitcoind

# Run mainnet
docker run -d \\
  --name=bitcoind \\
  -v bitcoin-data:/bitcoin/.bitcoin \\
  -p 8332:8332 \\
  kylemanna/bitcoind

# Run regtest
docker run -d \\
  --name=bitcoin-regtest \\
  -p 18443:18443 \\
  kylemanna/bitcoind \\
  -regtest \\
  -rpcallowip=172.17.0.0/16 \\
  -rpcuser=bitcoin \\
  -rpcpassword=bitcoin
\`\`\`

## Troubleshooting

### Common Issues:

**1. Slow Sync:**
\`\`\`bash
# Increase cache
bitcoind -dbcache=8000

# Use faster storage (SSD)
# Check: iostat -x 5
\`\`\`

**2. RPC Connection Failed:**
\`\`\`bash
# Check bitcoin.conf
# Verify rpcuser and rpcpassword
# Ensure server=1

# Test connection
curl --user username:password \\
  --data-binary '{"jsonrpc":"1.0","id":"test","method":"getblockcount"}' \\
  -H 'content-type: text/plain;' \\
  http://127.0.0.1:8332/
\`\`\`

**3. Disk Space:**
\`\`\`bash
# Enable pruning
bitcoind -prune=10000

# Or use testnet (smaller)
bitcoind -testnet
\`\`\`

## Security Best Practices

1. ✅**Encrypt wallet:** \`bitcoin-cli encryptwallet "passphrase"\`
2. ✅**Backup wallet:** Regular backups of wallet.dat
3. ✅**Strong RPC password:** Use random 32+ characters
4. ✅**Firewall:** Block RPC port from external access
5. ✅**Update regularly:** Keep Bitcoin Core updated
6. ✅**Verify downloads:** Always check GPG signatures

## Next Steps

✅ Bitcoin Core installed and running  
✅ Configuration file created  
✅ Regtest network working  
✅ Basic RPC commands learned  

**Next lesson:** Programming with BitcoinJS/Python libraries! 🚀

---

*"The nature of Bitcoin is such that once version 0.1 was released, the core design was set in stone for the rest of its lifetime."* - Satoshi Nakamoto
      `,
      resources: [
        {
          title: 'Bitcoin Core Official Site',
          type: 'documentation',
          url: 'https://bitcoincore.org/',
          description: 'Download and documentation for Bitcoin Core',
          free: true
        },
        {
          title: 'Bitcoin Core RPC Documentation',
          type: 'documentation',
          url: 'https://developer.bitcoin.org/reference/rpc/',
          description: 'Complete RPC command reference',
          free: true
        },
        {
          title: 'Bitcoin Core Config Generator',
          type: 'tool',
          url: 'https://jlopp.github.io/bitcoin-core-config-generator/',
          description: 'Interactive bitcoin.conf generator',
          free: true
        },
        {
          title: 'Learning Bitcoin from the Command Line',
          type: 'course',
          url: 'https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line',
          description: 'Comprehensive Bitcoin Core tutorial',
          free: true
        }
      ]
    }
  ]
};

// Module 8: Bitcoin Application Development
export const appDevelopmentModule: BitcoinModule = {
  id: 'bitcoin-app-dev',
  title: 'Building Bitcoin Applications',
  description: 'Learn to build Bitcoin wallets, create transactions, and develop payment processing applications.',
  icon: '🛠️',
  color: 'bg-cyan-600',
  estimatedDuration: '8-10 hours',
  certificateName: 'Bitcoin Application Developer',
  lessons: developmentLessons
};

export const bitcoinDevelopmentModules = [
  devEnvironmentModule,
  appDevelopmentModule
];


