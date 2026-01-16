// Bitcoin Foundations - Comprehensive history, philosophy, and economics
// This module covers Bitcoin from inception to current stage

export interface BitcoinLesson {
  id: string;
  title: string;
  description: string;
  content: string;
  duration: number; // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  type: 'video' | 'article' | 'interactive' | 'quiz' | 'code';
  resources: Resource[];
  completed: boolean;
  xpReward: number;
}

export interface Resource {
  title: string;
  type: 'book' | 'article' | 'video' | 'documentation' | 'tool' | 'course';
  url: string;
  description: string;
  free: boolean;
}

export interface BitcoinModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: BitcoinLesson[];
  estimatedDuration: string;
  certificateName?: string;
}

// Module 1: Bitcoin Genesis & History
export const bitcoinGenesisModule: BitcoinModule = {
  id: 'bitcoin-genesis',
  title: 'Bitcoin Genesis & History',
  description: 'Explore Bitcoin from its philosophical roots through the cypherpunk movement to Satoshi Nakamoto\'s groundbreaking invention and its evolution from 2009 to 2026.',
  icon: 'Scroll',
  color: 'bg-orange-600',
  estimatedDuration: '4-5 hours',
  certificateName: 'Bitcoin Foundations - Genesis',
  lessons: [
    {
      id: 'pre-bitcoin-history',
      title: 'The Cypherpunk Movement & Digital Cash Pioneers',
      description: 'Discover the ideological and technical foundations that led to Bitcoin: from the cypherpunk manifesto to early digital cash experiments.',
      duration: 45,
      difficulty: 'beginner',
      type: 'article',
      completed: false,
      xpReward: 50,
      content: `
# The Cypherpunk Movement & Digital Cash Pioneers

## The Cypherpunk Manifesto (1993)

The story of Bitcoin begins decades before Satoshi Nakamoto's whitepaper. In the early 1990s, a group of cryptographers, mathematicians, and computer scientists came together around a radical idea:**privacy through cryptography**.

### Key Cypherpunk Principles:
1.**Privacy is a fundamental human right**
2.**Cryptography empowers individuals**
3.**Code is speech - protect it**
4.**Decentralization prevents tyranny**

### Notable Cypherpunks:
- **Eric Hughes** - Wrote the Cypherpunk Manifesto
- **Tim May** - Crypto Anarchist Manifesto
- **Adam Back** - Inventor of Hashcash (Bitcoin's PoW predecessor)
- **Wei Dai** - Creator of b-money concept
- **Nick Szabo** - Bit Gold architect, smart contracts pioneer
- **Hal Finney** - RPOW creator, first Bitcoin recipient

## The Double-Spending Problem

Before Bitcoin, every digital cash system faced the same fundamental challenge:**How do you prevent someone from spending the same digital coin twice?**

### Failed Approaches:

#### 1.**DigiCash (1989-1998)** - David Chaum
- ✅ Innovation: Blind signatures for privacy
- ❌ Fatal Flaw: Centralized - relied on a company
- 📉 Result: Company went bankrupt, system died

#### 2.**E-Gold (1996-2009)** - Douglas Jackson
- ✅ Innovation: Gold-backed digital currency
- ❌ Fatal Flaw: Centralized - single point of failure
- 📉 Result: Shut down by US government

#### 3.**b-money (1998)** - Wei Dai
- ✅ Innovation: Distributed ledger concept
- ❌ Fatal Flaw: Never implemented - theoretical only
- 🌟 Impact: Inspired Bitcoin

#### 4.**Bit Gold (1998-2005)** - Nick Szabo
- ✅ Innovation: Proof-of-work for money creation
- ❌ Fatal Flaw: Never implemented - too complex
- 🌟 Impact: Blueprint for Bitcoin

#### 5.**Hashcash (1997)** - Adam Back
- ✅ Innovation: Proof-of-work for spam prevention
- 🌟 Impact: Became Bitcoin's mining algorithm

## The Missing Piece

All these attempts lacked one crucial element:**decentralized consensus without a trusted third party**. They needed a way to:

1. ✅ Verify transactions without a central authority
2. ✅ Prevent double-spending without a database owner
3. ✅ Reach agreement across a distributed network
4. ✅ Secure the system against attacks
5. ✅ Make it economically sustainable

**This is what Satoshi Nakamoto solved in 2008.**

## Timeline of Innovation

\`\`\`
1976 - Public Key Cryptography (Diffie-Hellman)
1991 - Timestamping digital documents (Haber & Stornetta)
1993 - Cypherpunk Mailing List founded
1997 - Hashcash (Adam Back)
1998 - b-money concept (Wei Dai)
1998 - Bit Gold concept (Nick Szabo)
2004 - RPOW - Reusable Proof of Work (Hal Finney)
2008 - Bitcoin Whitepaper (Satoshi Nakamoto) ⚡
2009 - Bitcoin Network launches 🚀
\`\`\`

## Key Takeaways

✨**Bitcoin didn't appear from nowhere** - it's the culmination of decades of cryptographic research and failed experiments.

✨**Decentralization was the breakthrough** - removing the single point of failure was the key innovation.

✨**Open source was essential** - transparency builds trust without authority.

✨**Economic incentives matter** - Bitcoin aligned incentives to secure the network.

## Deep Dive Questions

1. Why did centralized digital cash systems fail?
2. What made the double-spending problem so difficult to solve?
3. How did Hashcash influence Bitcoin's design?
4. What key insights from Bit Gold and b-money did Satoshi use?

---

*"We must defend our own privacy if we expect to have any. We must come together and create systems which allow anonymous transactions to take place."* - Eric Hughes, Cypherpunk Manifesto, 1993
      `,
      resources: [
        {
          title: 'Cypherpunk Manifesto',
          type: 'article',
          url: 'https://www.activism.net/cypherpunk/manifesto.html',
          description: 'Eric Hughes original 1993 manifesto',
          free: true
        },
        {
          title: 'Bitcoin\'s Academic Pedigree',
          type: 'article',
          url: 'https://queue.acm.org/detail.cfm?id=3136559',
          description: 'Academic paper tracing Bitcoin\'s intellectual history',
          free: true
        },
        {
          title: 'The Cypherpunks Mailing List Archives',
          type: 'documentation',
          url: 'https://mailing-list-archive.cryptoanarchy.wiki/',
          description: 'Original discussions that led to Bitcoin',
          free: true
        },
        {
          title: 'Digital Gold by Nathaniel Popper',
          type: 'book',
          url: 'https://www.amazon.com/Digital-Gold-Bitcoin-Millionaires-Reinvent/dp/006236250X',
          description: 'Comprehensive history of Bitcoin\'s early days',
          free: false
        }
      ]
    },
    {
      id: 'satoshi-whitepaper',
      title: 'Satoshi Nakamoto & The Bitcoin Whitepaper',
      description: 'Deep dive into the legendary Bitcoin whitepaper, Satoshi\'s identity mystery, and the revolutionary vision that changed money forever.',
      duration: 60,
      difficulty: 'beginner',
      type: 'article',
      completed: false,
      xpReward: 75,
      content: `
# Satoshi Nakamoto & The Bitcoin Whitepaper

## Who is Satoshi Nakamoto?

**The greatest mystery in computer science history.**

On October 31, 2008, someone using the pseudonym "Satoshi Nakamoto" posted a revolutionary paper to the Cryptography Mailing List. To this day, nobody knows who Satoshi really is (or was).

### What We Know:
- 📧 Email: satoshi@vistomail.com (defunct)
- 💻 Likely Japanese timezone (based on posting patterns)
- 🧠 Expert in: cryptography, economics, C++ programming
- 💰 ~1 million BTC (~$60 billion in 2026) - never moved
- 👻 Disappeared: April 2011 - "moved on to other things"

### Likely Candidates (Debunked):
- ❌ Hal Finney - Writing style doesn't match
- ❌ Nick Szabo - Consistently denied
- ❌ Craig Wright - Court cases rejected claims
- ❌ Dorian Nakamoto - Case of mistaken identity
- ❌ Elon Musk - Doesn't have the cryptography expertise

### Most Probable Theory:
**A small group of cypherpunks** working under one pseudonym, combining expertise in cryptography, economics, and software engineering.

## The Whitepaper: 9 Pages That Changed Everything

**Title:** "Bitcoin: A Peer-to-Peer Electronic Cash System"  
**Published:** October 31, 2008  
**Length:** 9 pages, 8 sections  
**References:** 8 academic papers

### Paper Structure:

\`\`\`
1. Introduction
   - The problem: trust-based systems
   - The solution: cryptographic proof

2. Transactions
   - Electronic coins as chain of signatures
   - Solving double-spending

3. Timestamp Server
   - Proof of sequential events

4. Proof-of-Work
   - CPU power as voting mechanism
   - Hashcash implementation

5. Network
   - How nodes operate
   - Longest chain rule

6. Incentive
   - Mining rewards
   - Transaction fees

7. Reclaiming Disk Space
   - Merkle trees for efficiency

8. Simplified Payment Verification
   - Lightweight clients

9. Combining and Splitting Value
   - Transaction inputs/outputs

10. Privacy
    - Public keys as pseudonyms

11. Calculations
    - Attack probability analysis

12. Conclusion
    - Electronic payment system
\`\`\`

## Key Innovations

### 1.**Blockchain Data Structure**
- Blocks linked by cryptographic hashes
- Immutable history of transactions
- Anyone can verify everything

### 2.**Proof-of-Work Consensus**
- No central authority needed
- Majority = most computational power
- Economic cost to attack

### 3.**Decentralized Network**
- Peer-to-peer topology
- No single point of failure
- Censorship resistance

### 4.**Economic Incentives**
- Mining rewards align incentives
- Transaction fees sustain long-term
- Honest behavior is profitable

### 5.**Limited Supply**
- Maximum 21 million coins
- Predictable issuance schedule
- Halving every 210,000 blocks

## The Whitepaper's Elegant Simplicity

What makes the Bitcoin whitepaper brilliant isn't complexity—it's**simplicity**.

### Satoshi's Writing Style:
✅ Clear and concise  
✅ No unnecessary jargon  
✅ Practical solutions over theory  
✅ Math when needed, not for show  
✅ Addressing obvious objections  

### Revolutionary Aspects:
1.**Solves Byzantine Generals Problem** - Consensus without trust
2.**Digital scarcity** - First time digital objects are truly scarce
3.**Permissionless** - Anyone can participate
4.**Open source** - Transparency creates trust
5.**Opt-in money** - Voluntary adoption

## Satoshi's Email Announcement

**Subject:** Bitcoin P2P e-cash paper  
**Date:** October 31, 2008  
**To:** Cryptography Mailing List

> "I've been working on a new electronic cash system that's fully peer-to-peer, with no trusted third party.
> 
> The paper is available at:
> http://www.bitcoin.org/bitcoin.pdf
> 
> The main properties:
> - Double-spending is prevented with a peer-to-peer network.
> - No mint or other trusted parties.
> - Participants can be anonymous.
> - New coins are made from Hashcash style proof-of-work.
> - The proof-of-work for new coin generation also powers the network to prevent double-spending."

## Initial Reactions

### James A. Donald (First Reply):
> "We very, very much need such a system, but the way I understand your proposal, it does not seem to scale to the required size."

**Satoshi's Response:**
> "Long before the network gets anywhere near as large as that, it would be safe for users to use Simplified Payment Verification (section 8) to check for double spending, which only requires having the chain of block headers, or about 12KB per day."

*Spoiler: Satoshi was right. Lightning Network solves this.*

### Hal Finney (November 2008):
> "Bitcoin seems to be a very promising idea. I like the idea of basing security on the assumption that the CPU power of honest participants outweighs that of the attacker."

*Hal would become the first person to receive Bitcoin.*

## The Genesis Block (January 3, 2009)

Satoshi didn't just write a paper—**he built it**.

### Block #0 Details:
- **Timestamp:** January 3, 2009, 18:15:05 GMT
- **Reward:** 50 BTC (unspendable)
- **Difficulty:** 1
- **Nonce:** 2,083,236,893

### Hidden Message in Genesis Block:
\`\`\`
"The Times 03/Jan/2009 Chancellor on brink of second bailout for banks"
\`\`\`

This headline from the London Times was:
1. ⏰**Proof of date** - Bitcoin couldn't exist before this
2. 💸**Political statement** - A critique of the financial system
3. 🎯**Bitcoin's purpose** - An alternative to bank bailouts

## Satoshi's Vision

From Satoshi's writings and code, we can extract core principles:

### 1.**Sound Money**
> "The root problem with conventional currency is all the trust that's required to make it work. The central bank must be trusted not to debase the currency, but the history of fiat currencies is full of breaches of that trust."

### 2.**Financial Inclusion**
> "The nature of Bitcoin is such that once version 0.1 was released, the core design was set in stone for the rest of its existence."

### 3.**Censorship Resistance**
> "Governments are good at cutting off the heads of a centrally controlled networks like Napster, but pure P2P networks like Gnutella and Tor seem to be holding their own."

### 4.**Privacy Through Pseudonymity**
> "The possibility to be anonymous or pseudonymous relies on you not revealing any identifying information about yourself in connection with the bitcoin addresses you use."

### 5.**Limited Supply**
> "It might make sense just to get some in case it catches on. If enough people think the same way, that becomes a self fulfilling prophecy."

## Satoshi's Disappearance

### Timeline:
- **2008:** Published whitepaper
- **2009:** Mined genesis block, early development
- **2010:** Handed over repository access to Gavin Andresen
- **December 2010:** Last post on BitcoinTalk.org
- **April 2011:** Last known private email - "I've moved on to other things"
- **2011-Present:** Complete silence

### Theories About Disappearance:
1.**Privacy Protection** - Recognized Bitcoin's growth made identity dangerous
2.**Decentralization** - Removed central figure to make Bitcoin truly decentralized
3.**Legal Concerns** - Creating money could bring government scrutiny
4.**Mission Complete** - Built self-sustaining system, job done
5.**Death** - Some speculate Hal Finney was Satoshi (died 2014)

## Why Satoshi's Identity Doesn't Matter

Bitcoin's greatest feature:**It doesn't need Satoshi**.

✨**Code is open source** - Anyone can verify and improve  
✨**Network is decentralized** - No single point of control  
✨**Consensus is mathematical** - Trust in math, not people  
✨**Satoshi's coins haven't moved** - No influence on supply  

## Reading the Whitepaper (Action Item)

📖**Your Assignment:** Read the actual Bitcoin whitepaper!

- **URL:** bitcoin.org/bitcoin.pdf
- **Time:** 20-30 minutes
- **Tip:** Don't worry if you don't understand everything first time
- **Approach:** Read it multiple times - understanding deepens with experience

## Quiz Questions

1. When was the Bitcoin whitepaper published?
2. What message did Satoshi embed in the genesis block?
3. Name three key innovations in Bitcoin.
4. Why does Satoshi's anonymity actually help Bitcoin?
5. What was the first reply to Satoshi's announcement?

---

*"It's very attractive to the libertarian viewpoint if we can explain it properly. I'm better with code than with words though."* - Satoshi Nakamoto, November 14, 2008
      `,
      resources: [
        {
          title: 'Bitcoin Whitepaper (Original)',
          type: 'documentation',
          url: 'https://bitcoin.org/bitcoin.pdf',
          description: 'The original 9-page paper by Satoshi Nakamoto',
          free: true
        },
        {
          title: 'Satoshi\'s Emails & Forum Posts',
          type: 'documentation',
          url: 'https://satoshi.nakamotoinstitute.org/',
          description: 'Complete archive of Satoshi\'s communications',
          free: true
        },
        {
          title: 'The Book of Satoshi',
          type: 'book',
          url: 'https://www.amazon.com/Book-Satoshi-Collected-Writings-Nakamoto/dp/0996061312',
          description: 'Collected writings of Bitcoin creator Satoshi Nakamoto',
          free: false
        },
        {
          title: 'Bitcoin Whitepaper Explained (Video)',
          type: 'video',
          url: 'https://www.youtube.com/watch?v=bBC-nXj3Ng4',
          description: '3Blue1Brown visual explanation of Bitcoin',
          free: true
        }
      ]
    },
    {
      id: 'bitcoin-timeline',
      title: 'Bitcoin Evolution: 2009 to 2026',
      description: 'Journey through Bitcoin\'s 17-year history: from pizza day to institutional adoption, major upgrades, and global impact.',
      duration: 50,
      difficulty: 'beginner',
      type: 'article',
      completed: false,
      xpReward: 60,
      content: `
# Bitcoin Evolution: 2009 to 2026

A comprehensive timeline of Bitcoin's journey from experimental internet money to global financial asset.

## 🚀 The Genesis Era (2009-2010)

### January 3, 2009: Genesis Block
- First Bitcoin block mined by Satoshi
- 50 BTC reward (now worth ~$3M)
- "Chancellor on brink of second bailout for banks"

### January 12, 2009: First Transaction
- Satoshi → Hal Finney
- 10 BTC transferred
- Block 170 in the blockchain
- Hal's tweet: "Running bitcoin"

### October 5, 2009: First Exchange Rate
- New Liberty Standard: $1 = 1,309.03 BTC
- Based on cost of electricity for mining
- Bitcoin worth $0.000764

### May 22, 2010:**Bitcoin Pizza Day** 🍕
- Laszlo Hanyecz buys 2 pizzas for 10,000 BTC
- First real-world transaction
- Those BTC now worth ~$600 million
- Celebrated annually by Bitcoin community

### July 18, 2010: Mt. Gox Opens
- Jed McCaleb launches Bitcoin exchange
- Would become largest exchange...
- ...before spectacular collapse in 2014

### December 2010: Satoshi Disappears
- Last forum post
- Handed control to Gavin Andresen
- Bitcoin must survive without creator

## 📈 Growth & Growing Pains (2011-2013)

### February 2011: Parity with USD
- 1 BTC = $1 USD for first time
- Market cap reaches $1 million
- Media attention begins

### June 2011: First Major Bubble
- Price reaches $31
- Then crashes to $2
- 94% decline - first of many
- Mt. Gox hacked: 850,000 BTC stolen (discovered in 2014)

### April 2013: Cyprus Banking Crisis
- Bail-ins confiscate depositors' money
- Bitcoin seen as safe haven
- Price rises from $13 to $266

### October 2013: Silk Road Shutdown
- FBI arrests Ross Ulbricht
- 144,000 BTC seized
- Bitcoin survives despite bad press
- Proves: Bitcoin ≠ Silk Road

### November 2013: First Major Bull Run
- Price reaches $1,163
- Senate hearings (surprisingly positive)
- China demand explodes
- Then crashes 80% to $200

## 🏗️ Infrastructure Era (2014-2016)

### 2014: The Mt. Gox Collapse
- February: Mt. Gox halts withdrawals
- 850,000 BTC "lost" (later found some)
- 70% of all Bitcoin trading
- Market crashes, trust shattered
- **Lesson:** Not your keys, not your coins

### January 2015: Bitstamp Hack
- 19,000 BTC stolen
- Exchange survives, rebuilds trust
- Security becomes priority

### August 2015: Bitcoin XT Fork Attempt
- Block size debate intensifies
- Gavin Andresen vs Bitcoin Core
- First signs of governance challenges
- XT fails, Core continues

### 2016: Halving Year
- July 9: Second halving (25 → 12.5 BTC)
- Price: $650
- Mining becomes professional
- ASICs dominate

## 🌍 Institutional Interest (2017-2018)

### 2017: The Epic Bull Run
- January: $1,000
- June: $3,000
- September: China bans ICOs
- November: $10,000
- **December: $19,783** - All-time high
- ICO mania, altcoin season
- Mainstream media frenzy

### December 2017: CME & CBOE Futures
- First Bitcoin derivatives on regulated exchanges
- Institutional infrastructure begins
- Market reaches $327B cap

### The Great Crypto Winter (2018)
- Price crashes from $19k to $3,200 (84% drop)
- ICO projects disappear
- "Bitcoin is dead" articles (293rd time)
- Builders keep building

### August 2017: SegWit Activates
- Segregated Witness upgrade
- Fixes transaction malleability
- Enables Lightning Network
- Block size debate "resolution"

### August 2017: Bitcoin Cash Fork
- Community splits over block size
- BCH created with 8MB blocks
- "Hash war" drama
- Bitcoin (BTC) remains dominant

## ⚡ Lightning & Layer 2 (2018-2020)

### March 2018: Lightning Network Launches
- Mainnet beta released
- Instant, cheap transactions
- Layer 2 scaling solution
- Network grows to 10,000+ nodes

### 2019: Bear Market Building
- Price stable around $3k-$10k
- Lightning capacity grows
- Institutional interest quietly building
- Fidelity launches crypto division

### May 2020: Third Halving
- Block reward: 12.5 → 6.25 BTC
- Price: $8,500
- COVID-19 pandemic raging
- Governments printing trillions

## 🚀 Institutional Era (2020-2021)

### August 2020: MicroStrategy
- Michael Saylor buys $250M BTC
- Corporate treasury strategy
- Publicly endorses Bitcoin
- Opens floodgates

### October 2020: Square/PayPal
- PayPal adds Bitcoin buying
- Square buys $50M BTC
- 300+ million users gain access
- Legitimacy milestone

### December 2020: $20k Broken
- New all-time high
- Institutional FOMO begins
- "Digital gold" narrative

### 2021: The Year of Institutions

**February:** Tesla buys $1.5B Bitcoin
**March:** Bitcoin hits $60,000
**April:** Coinbase IPO - $86B valuation
**June:** El Salvador adopts Bitcoin as legal tender
**September:** Bitcoin becomes legal tender in El Salvador
**October:** First Bitcoin ETF (BITO) launches in US
**November:** Bitcoin reaches $69,000 - ATH

### 2021: Taproot Upgrade
- November activation
- Schnorr signatures
- Improved privacy & efficiency
- Enables complex smart contracts

## 📉 2022: The Crash Year

### Terra/Luna Collapse (May 2022)
- $40B algorithmic stablecoin implodes
- Domino effect across crypto
- Bitcoin drops from $45k to $28k
- Contagion spreads

### Three Arrows Capital Bankruptcy (June)
- Major hedge fund collapses
- $3B in losses
- Lenders exposed (Celsius, Voyager)

### Celsius & Voyager Bankruptcy (July)
- Centralized lenders freeze withdrawals
- Billions in customer funds trapped
- "Not your keys" lesson repeated

### FTX Collapse (November 2022)
- Sam Bankman-Fried's empire crumbles
- $8B in customer funds missing
- Bitcoin drops to $15,500
- Worst disaster in crypto history
- **Key lesson:** Bitcoin ≠ crypto companies

### 2022 Results:
- ❌ Price: -65% ($69k → $16k)
- ✅ Bitcoin network: 100% uptime
- ✅ Lightning Network: Continues growing
- ✅ Self-custody: Proves its importance

## 🏛️ Regulation & Recovery (2023-2024)

### 2023: Banking Crisis
- March: Silicon Valley Bank fails
- Signature Bank shut down
- Confidence in traditional banking shaken
- Bitcoin rises as alternative

### January 2024: Spot Bitcoin ETFs Approved! 🎉
- SEC approves 11 spot Bitcoin ETFs
- BlackRock, Fidelity, Grayscale
- Institutional access simplified
- Historic moment for legitimacy

### April 2024: Fourth Halving
- Block reward: 6.25 → 3.125 BTC
- Only 450 BTC created daily
- Price: $63,000
- Post-halving rally begins

### 2024: Institutional Adoption Accelerates
- Sovereign wealth funds enter
- More countries explore adoption
- Bitcoin in retirement accounts (401k)
- Wall Street fully engaged

## 🌟 Today: 2026 Status

### Current State (January 2026):
- **Price:** ~$60,000
- **Market Cap:** ~$1.2 trillion
- **Lightning Network:** 50,000+ nodes, $500M+ capacity
- **Nodes:** 15,000+ full nodes
- **Mining:** 400+ EH/s hash rate
- **ATH:** $69,000 (November 2021)

### Adoption Metrics:
- 📱 500+ million Bitcoin users worldwide
- 🏦 Major banks offer Bitcoin services
- 🏪 100,000+ merchants accept Bitcoin
- ⚡ Lightning: 1M+ payments daily
- 🌍 5+ countries: Bitcoin legal tender
- 🏛️ 20+ spot ETFs globally

### Technical Progress:
- ✅ Taproot activated (2021)
- ⚡ Lightning Network matured
- 🔐 Hardware wallet ubiquity
- 🎨 Ordinals & Bitcoin NFTs (2023)
- 🔗 Cross-chain bridges improving
- 📡 Satellite nodes operational

### Regulatory Status:
- 🇺🇸 USA: Regulated as commodity (CFTC)
- 🇪🇺 EU: MiCA framework implemented
- 🇸🇻 El Salvador: Legal tender since 2021
- 🇨🇦 Central African Republic: Adopted 2022
- 🇯🇵 Japan: Property since 2017
- 🌍 50+ countries: Legal & regulated

## 📊 Key Statistics (2009-2026)

### Price Performance:
- **2009:** $0.0008
- **2013:** $1,100 (1st ATH)
- **2017:** $19,783 (2nd ATH)
- **2021:** $69,000 (3rd ATH)
- **2026:** $60,000
- **ROI:** +7,500,000,000% from 2009

### Network Growth:
- **Transactions:** 900+ million total
- **Blocks:** 870,000+
- **Addresses:** 1+ billion
- **Lightning channels:** 80,000+

### Halving Schedule:
- 2009: 50 BTC per block
- 2012: 25 BTC (1st halving)
- 2016: 12.5 BTC (2nd halving)
- 2020: 6.25 BTC (3rd halving)
- 2024: 3.125 BTC (4th halving)
- 2028: 1.5625 BTC (next halving)
- 2140: 0 BTC (21M cap reached)

## 🎓 Lessons from History

### 1. Bitcoin Survives Everything
- Exchange collapses ✅
- Government bans ✅
- Hard forks ✅
- Market crashes ✅
- Bad press ✅
- 400+ "death" declarations ✅

### 2. Volatility is a Feature
- 80%+ drawdowns are normal
- Long-term trend: up and to the right
- "Time in market > timing the market"

### 3. Centralization is a Bug
- Mt. Gox, FTX, Celsius, etc.
- All failed centralized entities
- Bitcoin itself: 100% uptime since 2009
- Self-custody is the way

### 4. Patience Pays
- Every holder with 4+ year horizon: profitable
- Best strategy: Dollar-cost average
- "Few understand this" - until they do

### 5. Technology Improves
- 2009: Command line only
- 2026: User-friendly apps
- Lightning makes Bitcoin usable as cash
- Always evolving, never finished

## 🔮 Looking Forward

### Next Challenges:
- 📈 Scalability (Lightning adoption)
- 🔐 Privacy enhancements
- 🌍 Global regulatory clarity
- ⚡ Energy transition
- 🎓 Education & understanding

### Potential Catalysts:
- More nation-state adoption
- Fed pivot to sound money
- Global currency crisis
- Further ETF approvals
- Lightning breakthrough apps

---

*"The nature of Bitcoin is such that once version 0.1 was released, the core design was set in stone for the rest of its lifetime."* - Satoshi Nakamoto

**Bitcoin is only 17 years old. We're still incredibly early.** 🚀
      `,
      resources: [
        {
          title: '99 Bitcoins - Bitcoin Obituaries',
          type: 'article',
          url: 'https://99bitcoins.com/bitcoin-obituaries/',
          description: 'Every time Bitcoin was declared dead (474 times and counting)',
          free: true
        },
        {
          title: 'Bitcoin Magazine Archives',
          type: 'article',
          url: 'https://bitcoinmagazine.com/',
          description: 'Historical articles from Bitcoin\'s journey',
          free: true
        },
        {
          title: 'The Blocksize War',
          type: 'book',
          url: 'https://www.amazon.com/Blocksize-War-controls-Bitcoins-protocol/dp/B08YQMC2WM',
          description: 'Jonathan Bier - The battle for Bitcoin\'s protocol',
          free: false
        },
        {
          title: 'Bitcoin Timeline Interactive',
          type: 'tool',
          url: 'https://bitcointimeline.com/',
          description: 'Interactive visual timeline of Bitcoin history',
          free: true
        }
      ]
    }
  ]
};

// Module 2: Bitcoin Economics & Philosophy
export const bitcoinEconomicsModule: BitcoinModule = {
  id: 'bitcoin-economics',
  title: 'Bitcoin Economics & Philosophy',
  description: 'Understanding Bitcoin through the lens of Austrian economics, sound money principles, and monetary theory.',
  icon: '💰',
  color: 'bg-yellow-600',
  estimatedDuration: '3-4 hours',
  certificateName: 'Bitcoin Economics Expert',
  lessons: [
    {
      id: 'sound-money',
      title: 'Sound Money Principles & the 21M Cap',
      description: 'Why scarcity matters, how Bitcoin implements absolute scarcity, and the economic implications of a fixed supply.',
      duration: 40,
      difficulty: 'intermediate',
      type: 'article',
      completed: false,
      xpReward: 60,
      content: `
# Sound Money Principles & the 21M Cap

## What is "Sound Money"?

**Sound money** has specific characteristics that make it a reliable store of value and medium of exchange over time.

### The 7 Properties of Sound Money:

1.**Durability** - Must last over time
2.**Portability** - Easy to transport
3.**Divisibility** - Can be divided into smaller units
4.**Fungibility** - Each unit interchangeable
5.**Scarcity** - Limited supply
6.**Recognizability** - Easy to identify and verify
7.**Difficult to counterfeit** - Hard to fake

### How Bitcoin Scores:

| Property | Gold | Fiat | Bitcoin |
|----------|------|------|---------|
| Durability | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Portability | ⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Divisibility | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Fungibility | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Scarcity | ⭐⭐⭐⭐ | ⭐ | ⭐⭐⭐⭐⭐ |
| Recognizability | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Counterfeit Resistance | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

**Bitcoin is the most sound money ever created.**

## The 21 Million Bitcoin Cap

### Why 21 Million?

Nobody knows exactly why Satoshi chose 21 million, but here's what we do know:

\`\`\`python
# Bitcoin's supply schedule (simplified)
initial_reward = 50  # BTC per block
halving_interval = 210000  # blocks
total_halvings = 32  # until reward becomes 0

total_supply = sum(
    50 / (2** i) * 210000 
    for i in range(32)
)
# Result: 20,999,999.9769 BTC ≈ 21 million
\`\`\`

### The Supply Schedule:

\`\`\`
Block Range        | Reward  | Period       | Total BTC Created
-------------------|---------|--------------|------------------
0 - 210,000        | 50 BTC  | 2009-2012   | 10,500,000
210,001 - 420,000  | 25 BTC  | 2012-2016   | 5,250,000
420,001 - 630,000  | 12.5    | 2016-2020   | 2,625,000
630,001 - 840,000  | 6.25    | 2020-2024   | 1,312,500
840,001 - 1,050,000| 3.125   | 2024-2028   | 656,250
...
~6,930,000 - end   | 0.00000001| ~2140      | ~0.00000210
-------------------|---------|--------------|------------------
TOTAL                                       | 20,999,999.9769
\`\`\`

### Current Status (2026):
- ✅**Mined:** ~19.8 million BTC (94%)
- ⏳**Remaining:** ~1.2 million BTC (6%)
- 📅**Last coin:** Year 2140
- ⛏️**Current reward:** 3.125 BTC per block

## Absolute Scarcity vs Relative Scarcity

### Relative Scarcity (Gold, Silver, etc.)

**Problem:** As price increases, production increases

\`\`\`
Gold price ↑ → More mining profitable → Supply increases
Supply increases → Price pressure downward → New equilibrium
\`\`\`

**Stock-to-Flow Ratio:**
- Gold: ~62 (62 years of production to match current stock)
- Silver: ~22
- Average: Deteriorates with increased production

### Absolute Scarcity (Bitcoin)

**Revolution:** Supply is completely fixed regardless of demand

\`\`\`
Bitcoin price ↑ → More mining? NO! Supply unchanged
More miners → Higher difficulty → Same 3.125 BTC/block
Price goes to $1M → Still 3.125 BTC every ~10 minutes
\`\`\`

**Stock-to-Flow Ratio:**
- Bitcoin today: ~60
- Bitcoin 2028: ~120
- Bitcoin 2032: ~240
- Bitcoin 2140:**∞ (infinite)**

## The Halving Mechanism

### What Happens Every 210,000 Blocks (~4 years)?

1. Mining reward cuts in half
2. Inflation rate cuts in half
3. Supply issuance dramatically slows

### Historical Halvings:

**First Halving (November 28, 2012)**
- Reward: 50 → 25 BTC
- Price at halving: $12
- Price 1 year later: $1,000 (+8,233%)

**Second Halving (July 9, 2016)**
- Reward: 25 → 12.5 BTC
- Price at halving: $650
- Price 1 year later: $2,500 (+285%)

**Third Halving (May 11, 2020)**
- Reward: 12.5 → 6.25 BTC
- Price at halving: $8,500
- Price 1 year later: $55,000 (+547%)

**Fourth Halving (April 2024)**
- Reward: 6.25 → 3.125 BTC
- Price at halving: $63,000
- Current (2026): $60,000

### Future Halvings:
- 2028: 3.125 → 1.5625 BTC
- 2032: 1.5625 → 0.78125 BTC
- 2036: 0.78125 → 0.390625 BTC
- ...
- 2140: Final satoshi mined

## Bitcoin's Disinflationary Model

### Current Inflation Rate (2026):
\`\`\`
New BTC per day: 450 BTC
Current supply: 19.8M BTC
Annual inflation: (450 × 365) / 19,800,000 = 0.83%
\`\`\`

### Inflation Rate Over Time:

\`\`\`
Year | BTC Issued/Year | Supply | Inflation Rate
-----|-----------------|--------|---------------
2009 | 2,625,000      | 2.6M   | ~100%
2012 | 1,312,500      | 10.5M  | ~12.5%
2016 | 656,250        | 15.8M  | ~4.2%
2020 | 328,125        | 18.4M  | ~1.8%
2024 | 164,063        | 19.7M  | ~0.83%
2028 | 82,031         | 19.9M  | ~0.41%
2032 | 41,016         | 20.0M  | ~0.20%
2140 | 0              | 21.0M  | 0%
\`\`\`

**Compare to fiat:**
- USD inflation (2020-2023): ~15% cumulative
- Bitcoin inflation (2020-2023): ~2.5%

## Why This Matters: Stock-to-Flow Model

### The Concept:
**Stock-to-Flow (SF) = Current Stock / Annual Flow**

- High SF = Scarce asset
- Low SF = Abundant resource

### Comparisons:

\`\`\`
Asset         | Stock-to-Flow | Characteristics
--------------|---------------|----------------
Coffee        | 0.1          | Consumed quickly
Oil           | 0.5          | Strategic commodity
Silver        | 22           | Precious metal
Gold          | 62           | Store of value
Bitcoin 2026  | 60           | Digital gold
Bitcoin 2028  | 120          |**Scarcer than gold**
Bitcoin 2140  | ∞            |**Perfectly scarce**
\`\`\`

### The Model's Prediction:

According to PlanB's Stock-to-Flow model:
- SF = 60 → Price ≈ $50,000-100,000
- SF = 120 (post-2028) → Price ≈ $250,000-500,000
- SF = ∞ (post-2140) → Price ≈ ???

**Note:** Model is controversial but interesting framework

## The Economic Implications

### 1.**Deflationary Currency**

Traditional view: "Deflation is bad - people won't spend"

Bitcoin reality:
- People still spend (you're always spending Bitcoin if opportunity cost)
- Incentivizes saving over consumption
- Rewards delayed gratification
- Aligns with sustainable living

### 2.**Time Preference**

**High time preference:** Consume now, future be damned  
**Low time preference:** Save now, invest in future

Bitcoin encourages low time preference:
- Money appreciates over time
- Incentivizes planning
- Builds wealth through patience
- Supports long-term thinking

### 3.**Cantillon Effect Eliminated**

**Cantillon Effect:** First recipients of new money benefit most

Fiat system:
1. Central bank prints money
2. Banks get it first
3. They buy assets before prices rise
4. By time YOU get it, things cost more

Bitcoin system:
1. New Bitcoin earned by miners
2. Must sell to cover costs
3. Market distribution
4. Fair and transparent

### 4.**Savings Technology**

Bitcoin = The hardest money ever created

\`\`\`
Hardness = Difficulty to produce / Existing stock

Gold: Hard (expensive to mine)
Fiat: Soft (costless to print)
Bitcoin: Absolutely hard (fixed supply)
\`\`\`

## Lost Bitcoins

### Estimated Lost: 3-4 million BTC

Reasons:
- Lost private keys
- Death without backup
- Satoshi's 1M BTC (likely never moving)
- Sent to wrong addresses
- Forgotten paper wallets
- Hard drive disasters

**Actual circulating supply:** ~17M BTC (not 21M)

This makes Bitcoin even scarcer!

## The 21M Guarantee

### Can the 21M cap be changed?

**Technically:** Yes, it's just code  
**Realistically:** No, impossible

Why?

1.**Economic Incentive:** Current holders would never agree
2.**Network Consensus:** Needs >95% node agreement
3.**Fork Result:** Would create a new coin (like BCH)
4.**Value Proposition:** 21M cap IS Bitcoin's value
5.**Credible Commitment:** Breaking it destroys trust forever

### What IF someone tried?

1. Proposes change to code
2. Most nodes reject
3. Proposer's chain becomes altcoin
4. Bitcoin continues on original chain
5. New coin has no value (why trust cap #2?)

**The 21M cap is Bitcoin's most sacred rule.**

## Quiz Time! 🧠

1. Why is Bitcoin considered absolutely scarce?
2. When will the last Bitcoin be mined?
3. What happens every 210,000 blocks?
4. How many Bitcoins are issued daily in 2026?
5. What is Stock-to-Flow ratio?
6. Can the 21M cap be changed? Why/why not?

## Action Items

1. ✅ Calculate Bitcoin's current inflation rate
2. ✅ Compare to your local fiat currency
3. ✅ Set a halving date reminder (2028)
4. ✅ Read more about stock-to-flow model
5. ✅ Understand why scarcity = value

---

*"They're voting with their CPU power, expressing their acceptance of valid blocks by working on extending them and rejecting invalid blocks by refusing to work on them. Any needed rules and incentives can be enforced with this consensus mechanism."* - Satoshi Nakamoto

**Bitcoin: 21 million. Forever. Provably scarce. Absolutely final.** 🟧
      `,
      resources: [
        {
          title: 'Bitcoin Stock-to-Flow Model',
          type: 'article',
          url: 'https://medium.com/@100trillionUSD/modeling-bitcoins-value-with-scarcity-91fa0fc03e25',
          description: 'PlanB\'s original Stock-to-Flow analysis',
          free: true
        },
        {
          title: 'The Bitcoin Standard',
          type: 'book',
          url: 'https://saifedean.com/thebitcoinstandard/',
          description: 'Saifedean Ammous - Economics of sound money',
          free: false
        },
        {
          title: 'Bitcoin Halving Countdown',
          type: 'tool',
          url: 'https://www.bitcoinhalvingcountdown.com/',
          description: 'Track the next halving event',
          free: true
        },
        {
          title: 'Clark Moody Bitcoin Dashboard',
          type: 'tool',
          url: 'https://bitcoin.clarkmoody.com/dashboard/',
          description: 'Real-time Bitcoin statistics and metrics',
          free: true
        }
      ]
    }
  ]
};

export const bitcoinFoundationsModules = [
  bitcoinGenesisModule,
  bitcoinEconomicsModule
];


