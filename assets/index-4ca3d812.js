var ce=Object.defineProperty;var le=(o,t,i)=>t in o?ce(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var _=(o,t,i)=>(le(o,typeof t!="symbol"?t+"":t,i),i);import{r as k,a as de,R as te}from"./vendor-b1791c80.js";import{C as T,X as pe,S as A,T as ue,A as he,a as me,b as D,B as $,c as z,d as q,E as ie,P as V,e as ge,f as ye,g as j,h as ne,i as Y,Z as be,j as X,k as J,F as fe,D as ke,l as we,m as Q,W as ve,V as xe,H as Se,U as Pe,M as Z,n as Be,G as Ce,L as Te}from"./icons-8b0fc874.js";import{m as P,A as Ae}from"./animations-57ef0978.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function i(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(n){if(n.ep)return;n.ep=!0;const r=i(n);fetch(n.href,r)}})();var se={exports:{}},O={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ne=k,Le=Symbol.for("react.element"),Me=Symbol.for("react.fragment"),Ie=Object.prototype.hasOwnProperty,Ee=Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Oe={key:!0,ref:!0,__self:!0,__source:!0};function oe(o,t,i){var a,n={},r=null,c=null;i!==void 0&&(r=""+i),t.key!==void 0&&(r=""+t.key),t.ref!==void 0&&(c=t.ref);for(a in t)Ie.call(t,a)&&!Oe.hasOwnProperty(a)&&(n[a]=t[a]);if(o&&o.defaultProps)for(a in t=o.defaultProps,t)n[a]===void 0&&(n[a]=t[a]);return{$$typeof:Le,type:o,key:r,ref:c,props:n,_owner:Ee.current}}O.Fragment=Me;O.jsx=oe;O.jsxs=oe;se.exports=O;var e=se.exports,W={},ee=de;W.createRoot=ee.createRoot,W.hydrateRoot=ee.hydrateRoot;const _e={id:"bitcoin-genesis",title:"Bitcoin Genesis & History",description:"Explore Bitcoin from its philosophical roots through the cypherpunk movement to Satoshi Nakamoto's groundbreaking invention and its evolution from 2009 to 2026.",icon:"Scroll",color:"bg-orange-600",estimatedDuration:"4-5 hours",certificateName:"Bitcoin Foundations - Genesis",lessons:[{id:"pre-bitcoin-history",title:"The Cypherpunk Movement & Digital Cash Pioneers",description:"Discover the ideological and technical foundations that led to Bitcoin: from the cypherpunk manifesto to early digital cash experiments.",duration:45,difficulty:"beginner",type:"article",completed:!1,xpReward:50,content:`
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
      `,resources:[{title:"Cypherpunk Manifesto",type:"article",url:"https://www.activism.net/cypherpunk/manifesto.html",description:"Eric Hughes original 1993 manifesto",free:!0},{title:"Bitcoin's Academic Pedigree",type:"article",url:"https://queue.acm.org/detail.cfm?id=3136559",description:"Academic paper tracing Bitcoin's intellectual history",free:!0},{title:"The Cypherpunks Mailing List Archives",type:"documentation",url:"https://mailing-list-archive.cryptoanarchy.wiki/",description:"Original discussions that led to Bitcoin",free:!0},{title:"Digital Gold by Nathaniel Popper",type:"book",url:"https://www.amazon.com/Digital-Gold-Bitcoin-Millionaires-Reinvent/dp/006236250X",description:"Comprehensive history of Bitcoin's early days",free:!1}]},{id:"satoshi-whitepaper",title:"Satoshi Nakamoto & The Bitcoin Whitepaper",description:"Deep dive into the legendary Bitcoin whitepaper, Satoshi's identity mystery, and the revolutionary vision that changed money forever.",duration:60,difficulty:"beginner",type:"article",completed:!1,xpReward:75,content:`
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
      `,resources:[{title:"Bitcoin Whitepaper (Original)",type:"documentation",url:"https://bitcoin.org/bitcoin.pdf",description:"The original 9-page paper by Satoshi Nakamoto",free:!0},{title:"Satoshi's Emails & Forum Posts",type:"documentation",url:"https://satoshi.nakamotoinstitute.org/",description:"Complete archive of Satoshi's communications",free:!0},{title:"The Book of Satoshi",type:"book",url:"https://www.amazon.com/Book-Satoshi-Collected-Writings-Nakamoto/dp/0996061312",description:"Collected writings of Bitcoin creator Satoshi Nakamoto",free:!1},{title:"Bitcoin Whitepaper Explained (Video)",type:"video",url:"https://www.youtube.com/watch?v=bBC-nXj3Ng4",description:"3Blue1Brown visual explanation of Bitcoin",free:!0}]},{id:"bitcoin-timeline",title:"Bitcoin Evolution: 2009 to 2026",description:"Journey through Bitcoin's 17-year history: from pizza day to institutional adoption, major upgrades, and global impact.",duration:50,difficulty:"beginner",type:"article",completed:!1,xpReward:60,content:`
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
      `,resources:[{title:"99 Bitcoins - Bitcoin Obituaries",type:"article",url:"https://99bitcoins.com/bitcoin-obituaries/",description:"Every time Bitcoin was declared dead (474 times and counting)",free:!0},{title:"Bitcoin Magazine Archives",type:"article",url:"https://bitcoinmagazine.com/",description:"Historical articles from Bitcoin's journey",free:!0},{title:"The Blocksize War",type:"book",url:"https://www.amazon.com/Blocksize-War-controls-Bitcoins-protocol/dp/B08YQMC2WM",description:"Jonathan Bier - The battle for Bitcoin's protocol",free:!1},{title:"Bitcoin Timeline Interactive",type:"tool",url:"https://bitcointimeline.com/",description:"Interactive visual timeline of Bitcoin history",free:!0}]}]},Re={id:"bitcoin-economics",title:"Bitcoin Economics & Philosophy",description:"Understanding Bitcoin through the lens of Austrian economics, sound money principles, and monetary theory.",icon:"💰",color:"bg-yellow-600",estimatedDuration:"3-4 hours",certificateName:"Bitcoin Economics Expert",lessons:[{id:"sound-money",title:"Sound Money Principles & the 21M Cap",description:"Why scarcity matters, how Bitcoin implements absolute scarcity, and the economic implications of a fixed supply.",duration:40,difficulty:"intermediate",type:"article",completed:!1,xpReward:60,content:`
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
      `,resources:[{title:"Bitcoin Stock-to-Flow Model",type:"article",url:"https://medium.com/@100trillionUSD/modeling-bitcoins-value-with-scarcity-91fa0fc03e25",description:"PlanB's original Stock-to-Flow analysis",free:!0},{title:"The Bitcoin Standard",type:"book",url:"https://saifedean.com/thebitcoinstandard/",description:"Saifedean Ammous - Economics of sound money",free:!1},{title:"Bitcoin Halving Countdown",type:"tool",url:"https://www.bitcoinhalvingcountdown.com/",description:"Track the next halving event",free:!0},{title:"Clark Moody Bitcoin Dashboard",type:"tool",url:"https://bitcoin.clarkmoody.com/dashboard/",description:"Real-time Bitcoin statistics and metrics",free:!0}]}]},F=[_e,Re],He=[{id:"hash-functions",title:"Cryptographic Hash Functions: SHA-256 & RIPEMD-160",description:"Master how Bitcoin uses hash functions for addresses, mining, and data integrity verification.",duration:55,difficulty:"intermediate",type:"article",completed:!1,xpReward:70,content:`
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

`,resources:[{title:"SHA-256 Specification (NIST)",type:"documentation",url:"https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf",description:"Official SHA-256 standard from NIST",free:!0},{title:"Bitcoin Developer Guide - Hashing",type:"documentation",url:"https://developer.bitcoin.org/devguide/cryptography.html",description:"How Bitcoin uses cryptographic hashing",free:!0},{title:"Programming Bitcoin (Chapter 4)",type:"book",url:"https://www.oreilly.com/library/view/programming-bitcoin/9781492031482/",description:"Deep dive into Bitcoin cryptography by Jimmy Song",free:!1}]},{id:"digital-signatures",title:"ECDSA & Digital Signatures: How Bitcoin Proves Ownership",description:"Learn how elliptic curve cryptography enables Bitcoin to prove coin ownership without revealing private keys.",duration:65,difficulty:"intermediate",type:"article",completed:!1,xpReward:80,content:`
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

`,resources:[{title:"Mastering Bitcoin (Chapter 4)",type:"book",url:"https://github.com/bitcoinbook/bitcoinbook",description:"Keys, Addresses, Wallets - comprehensive guide",free:!0},{title:"BIP 340: Schnorr Signatures",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki",description:"Official Schnorr signature specification",free:!0},{title:"secp256k1 Library",type:"tool",url:"https://github.com/bitcoin-core/secp256k1",description:"Optimized C library for Bitcoin cryptography",free:!0},{title:"RFC 6979: Deterministic ECDSA",type:"documentation",url:"https://tools.ietf.org/html/rfc6979",description:"Standard for generating deterministic k-values",free:!0}]},{id:"addresses-wallets",title:"Bitcoin Addresses & Wallet Types",description:"Understand address formats (Legacy, SegWit, Taproot), derivation paths, and HD wallet architecture.",duration:50,difficulty:"intermediate",type:"article",completed:!1,xpReward:70,content:`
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

`,resources:[{title:"BIP 32: HD Wallets",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki",description:"Hierarchical Deterministic Wallets specification",free:!0},{title:"BIP 39: Mnemonic Seeds",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki",description:"Seed phrase standard (12/24 words)",free:!0},{title:"BIP 84: Native SegWit",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki",description:"Derivation scheme for P2WPKH addresses",free:!0},{title:"BIP 86: Taproot",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki",description:"Derivation scheme for P2TR addresses",free:!0},{title:"Iancoleman BIP39 Tool",type:"tool",url:"https://iancoleman.io/bip39/",description:"Generate and test HD wallet addresses",free:!0}]}],De=[{id:"proof-of-work",title:"Proof of Work: Bitcoin's Consensus Mechanism",description:"Understand how Proof of Work secures Bitcoin, prevents double-spending, and achieves distributed consensus without central authority.",duration:50,difficulty:"intermediate",type:"article",completed:!1,xpReward:75,content:`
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

`,resources:[{title:"Bitcoin Mining Explained",type:"video",url:"https://www.youtube.com/watch?v=bBC-nXj3Ng4",description:"3Blue1Brown visual explanation of mining",free:!0},{title:"Bitcoin Mining Council",type:"article",url:"https://bitcoinminingcouncil.com/",description:"Industry data on mining energy and sustainability",free:!0},{title:"Mastering Bitcoin: Chapter 10",type:"book",url:"https://github.com/bitcoinbook/bitcoinbook",description:"Mining and Consensus chapter",free:!0}]},{id:"mining-economics",title:"Mining Economics: Profitability, Pools & Hardware",description:"Learn the business side of mining: costs, revenue, pool selection, and hardware ROI calculations.",duration:45,difficulty:"intermediate",type:"article",completed:!1,xpReward:65,content:`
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

`,resources:[{title:"WhatToMine Calculator",type:"tool",url:"https://whattomine.com/",description:"Calculate mining profitability for any hardware",free:!0},{title:"Braiins Pool",type:"tool",url:"https://braiins.com/pool",description:"Transparent mining pool with Stratum V2",free:!0},{title:"Mining Hardware Comparison",type:"article",url:"https://miningpoolstats.stream/asic",description:"Compare ASIC efficiency and profitability",free:!0}]},{id:"network-security",title:"Network Security & Attack Vectors",description:"Explore Bitcoin security model, potential attacks (51%, Sybil, Eclipse), and defense mechanisms.",duration:55,difficulty:"advanced",type:"article",completed:!1,xpReward:80,content:`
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

`,resources:[{title:"Bitcoin Security Analysis",type:"article",url:"https://bitcoin.org/en/secure-your-wallet",description:"Official security recommendations",free:!0},{title:"51% Attack Cost Calculator",type:"tool",url:"https://www.crypto51.app/",description:"Real-time 51% attack cost estimates",free:!0},{title:"Network Stats",type:"tool",url:"https://bitnodes.io/",description:"Bitcoin node distribution and health",free:!0}]}],je=[{id:"script-basics",title:"Bitcoin Script Fundamentals: Stack-Based Programming",description:"Learn Bitcoin's Forth-like scripting language: opcodes, stack operations, and how transactions are validated.",duration:60,difficulty:"advanced",type:"article",completed:!1,xpReward:85,content:`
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

`,resources:[{title:"Bitcoin Script Wiki",type:"documentation",url:"https://en.bitcoin.it/wiki/Script",description:"Complete reference of all Bitcoin opcodes",free:!0},{title:"btcdeb - Script Debugger",type:"tool",url:"https://github.com/bitcoin-core/btcdeb",description:"Interactive Bitcoin Script debugger",free:!0},{title:"Bitcoin Script Playground",type:"tool",url:"https://bitcoin-script-debugger.visvirial.com/",description:"Online visual script debugger",free:!0},{title:"Mastering Bitcoin: Chapter 7",type:"book",url:"https://github.com/bitcoinbook/bitcoinbook",description:"Advanced Transactions and Scripting",free:!0}]},{id:"advanced-scripts",title:"Advanced Scripts: Miniscript & Tapscript",description:"Explore modern Bitcoin scripting: Miniscript for policy composition, Tapscript for Taproot, and covenant proposals.",duration:55,difficulty:"advanced",type:"article",completed:!1,xpReward:90,content:`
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

`,resources:[{title:"Miniscript Website",type:"documentation",url:"http://bitcoin.sipa.be/miniscript/",description:"Official Miniscript documentation by Pieter Wuille",free:!0},{title:"BIP 341: Taproot",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki",description:"Taproot specification with Tapscript",free:!0},{title:"BIP 119: CHECKTEMPLATEVERIFY",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0119.mediawiki",description:"Covenant proposal for vaults",free:!0},{title:"Bitcoin Dev Kit (BDK)",type:"tool",url:"https://bitcoindevkit.org/",description:"Build wallets with Miniscript support",free:!0}]},{id:"script-security",title:"Script Security & Common Vulnerabilities",description:"Learn about script vulnerabilities, malleability issues, and best practices for secure script design.",duration:45,difficulty:"advanced",type:"article",completed:!1,xpReward:75,content:`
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
bitcoin-cli -regtest testmempoolaccept "["tx_hex"]"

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

`,resources:[{title:"Common Bitcoin Script Vulnerabilities",type:"article",url:"https://bitcoin.stackexchange.com/questions/tagged/script",description:"Stack Exchange discussions on script security",free:!0},{title:"Script Test Vectors",type:"tool",url:"https://github.com/bitcoin/bitcoin/tree/master/src/test/data",description:"Bitcoin Core script test cases",free:!0},{title:"btcdeb Tutorial",type:"documentation",url:"https://github.com/kallewoof/btcdeb/blob/master/doc/btcdeb.md",description:"Debug Bitcoin scripts step-by-step",free:!0}]}],We={id:"blockchain-fundamentals",title:"Blockchain Architecture & Data Structures",description:"Master the technical architecture of Bitcoin's blockchain: block structure, Merkle trees, transaction verification, and chain reorganizations.",icon:"🔗",color:"bg-blue-600",estimatedDuration:"5-6 hours",certificateName:"Blockchain Architecture Expert",lessons:[{id:"block-structure",title:"Bitcoin Block Structure & Headers",description:"Deep dive into how blocks are structured, what data they contain, and how they link together to form an immutable chain.",duration:60,difficulty:"intermediate",type:"article",completed:!1,xpReward:75,content:`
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
      `,resources:[{title:"Mempool.space",type:"tool",url:"https://mempool.space",description:"Best Bitcoin block explorer with visualizations",free:!0},{title:"Bitcoin Developer Guide - Blocks",type:"documentation",url:"https://developer.bitcoin.org/devguide/block_chain.html",description:"Official Bitcoin block structure documentation",free:!0},{title:"Mastering Bitcoin Chapter 9",type:"book",url:"https://github.com/bitcoinbook/bitcoinbook",description:"Andreas Antonopoulos - The Blockchain (Free online)",free:!0}]}]},Fe={id:"bitcoin-cryptography",title:"Bitcoin Cryptography Deep-Dive",description:"Master the cryptographic foundations of Bitcoin: hash functions, digital signatures, elliptic curves, and Schnorr signatures.",icon:"Lock",color:"bg-purple-600",estimatedDuration:"6-7 hours",certificateName:"Bitcoin Cryptography Expert",lessons:He},Ue={id:"consensus-mining",title:"Proof of Work & Mining",description:"Understand Nakamoto consensus, the mining process, difficulty adjustment, and network security.",icon:"⛏️",color:"bg-gray-600",estimatedDuration:"4-5 hours",certificateName:"Bitcoin Mining Expert",lessons:De},Ke={id:"bitcoin-script",title:"Bitcoin Script & Smart Contracts",description:"Learn Bitcoin's stack-based scripting language, standard script types, and advanced covenant proposals.",icon:"FileText",color:"bg-green-600",estimatedDuration:"5-6 hours",certificateName:"Bitcoin Script Master",lessons:je},U=[We,Fe,Ue,Ke],Ge=[{id:"wallet-development",title:"Building Bitcoin Wallets: Architecture & Best Practices",description:"Learn to build secure Bitcoin wallets: key management, address generation, HD wallets, and transaction signing.",duration:70,difficulty:"advanced",type:"article",completed:!1,xpReward:100,content:`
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

`,resources:[{title:"bitcoinjs-lib",type:"tool",url:"https://github.com/bitcoinjs/bitcoinjs-lib",description:"JavaScript Bitcoin library for wallet development",free:!0},{title:"BIP 32: HD Wallets",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki",description:"Hierarchical Deterministic Wallets specification",free:!0},{title:"BIP 39: Mnemonic Code",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki",description:"Mnemonic seed phrase standard",free:!0},{title:"Bitcoin Dev Kit (BDK)",type:"tool",url:"https://bitcoindevkit.org/",description:"Rust-based Bitcoin wallet library",free:!0}]},{id:"transaction-building",title:"Transaction Construction & Broadcasting",description:"Master transaction creation: inputs, outputs, fees, RBF, CPFP, PSBTs, and transaction broadcasting.",duration:65,difficulty:"advanced",type:"article",completed:!1,xpReward:95,content:`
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

`,resources:[{title:"BIP 174: PSBTs",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki",description:"Partially Signed Bitcoin Transactions standard",free:!0},{title:"BIP 125: RBF",type:"documentation",url:"https://github.com/bitcoin/bips/blob/master/bip-0125.mediawiki",description:"Replace-By-Fee specification",free:!0},{title:"Mempool.space API",type:"documentation",url:"https://mempool.space/docs/api/rest",description:"Bitcoin blockchain and mempool API",free:!0},{title:"Bitcoin Transaction Guide",type:"article",url:"https://developer.bitcoin.org/devguide/transactions.html",description:"Official Bitcoin developer guide",free:!0}]},{id:"rpc-apis",title:"Bitcoin Core RPC & Blockchain APIs",description:"Integrate with Bitcoin: RPC commands, REST APIs, Electrum servers, and building blockchain applications.",duration:55,difficulty:"advanced",type:"article",completed:!1,xpReward:85,content:`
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

`,resources:[{title:"Bitcoin Core RPC Reference",type:"documentation",url:"https://developer.bitcoin.org/reference/rpc/",description:"Complete Bitcoin Core RPC command reference",free:!0},{title:"Blockstream API Docs",type:"documentation",url:"https://github.com/Blockstream/esplora/blob/master/API.md",description:"Blockstream Esplora API documentation",free:!0},{title:"Electrum Protocol",type:"documentation",url:"https://electrumx-spesmilo.readthedocs.io/en/latest/protocol.html",description:"Electrum server protocol specification",free:!0},{title:"Mempool.space API",type:"documentation",url:"https://mempool.space/docs/api/rest",description:"Mempool.space REST API docs",free:!0}]}],$e={id:"dev-environment",title:"Bitcoin Development Environment Setup",description:"Set up your Bitcoin development environment with Bitcoin Core, programming libraries, and essential tools.",icon:"💻",color:"bg-indigo-600",estimatedDuration:"3-4 hours",certificateName:"Bitcoin Developer - Certified",lessons:[{id:"bitcoin-core-setup",title:"Installing & Running Bitcoin Core",description:"Install Bitcoin Core, understand configuration options, and run your first Bitcoin node.",duration:45,difficulty:"intermediate",type:"code",completed:!1,xpReward:80,content:`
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
  progress: (.verificationprogress * 100 | tostring + "%"),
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
      `,resources:[{title:"Bitcoin Core Official Site",type:"documentation",url:"https://bitcoincore.org/",description:"Download and documentation for Bitcoin Core",free:!0},{title:"Bitcoin Core RPC Documentation",type:"documentation",url:"https://developer.bitcoin.org/reference/rpc/",description:"Complete RPC command reference",free:!0},{title:"Bitcoin Core Config Generator",type:"tool",url:"https://jlopp.github.io/bitcoin-core-config-generator/",description:"Interactive bitcoin.conf generator",free:!0},{title:"Learning Bitcoin from the Command Line",type:"course",url:"https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line",description:"Comprehensive Bitcoin Core tutorial",free:!0}]}]},ze={id:"bitcoin-app-dev",title:"Building Bitcoin Applications",description:"Learn to build Bitcoin wallets, create transactions, and develop payment processing applications.",icon:"🛠️",color:"bg-cyan-600",estimatedDuration:"8-10 hours",certificateName:"Bitcoin Application Developer",lessons:Ge},K=[$e,ze],qe=[{id:"lightning-setup",title:"Setting Up Your Lightning Node",description:"Install and configure a Lightning Network node: LND, Core Lightning, or Eclair implementations.",duration:55,difficulty:"advanced",type:"article",completed:!1,xpReward:90,content:`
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

`,resources:[{title:"LND Documentation",type:"documentation",url:"https://docs.lightning.engineering/",description:"Official LND documentation and guides",free:!0},{title:"Core Lightning Docs",type:"documentation",url:"https://docs.corelightning.org/",description:"Core Lightning (CLN) documentation",free:!0},{title:"Mastering the Lightning Network",type:"book",url:"https://github.com/lnbook/lnbook",description:"Free book on Lightning Network",free:!0},{title:"Lightning Network Explorer",type:"tool",url:"https://1ml.com/",description:"Explore Lightning Network topology",free:!0}]},{id:"lightning-operations",title:"Operating a Lightning Node: Channels, Routing & Liquidity",description:"Master Lightning node operations: channel management, routing strategies, liquidity, and earning routing fees.",duration:60,difficulty:"advanced",type:"article",completed:!1,xpReward:95,content:`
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

`,resources:[{title:"Balance of Satoshis",type:"tool",url:"https://github.com/alexbosworth/balanceofsatoshis",description:"Command-line Lightning node management",free:!0},{title:"Amboss Space",type:"tool",url:"https://amboss.space/",description:"Lightning Network monitoring and liquidity",free:!0},{title:"Lightning Labs Pool",type:"tool",url:"https://lightning.engineering/pool/",description:"Lightning liquidity marketplace",free:!0},{title:"Lightning Node Management Guide",type:"article",url:"https://www.lightningnode.info/",description:"Comprehensive node operation guide",free:!0}]}],Ve=[{id:"lightning-development",title:"Lightning Network Development: Building Payment Apps",description:"Build Lightning-enabled applications: accept payments, send money, manage invoices, and integrate LND/CLN.",duration:65,difficulty:"advanced",type:"article",completed:!1,xpReward:100,content:`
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

`,resources:[{title:"LND gRPC API Reference",type:"documentation",url:"https://lightning.engineering/api-docs/api/lnd/",description:"Complete LND API documentation",free:!0},{title:"Lightning Labs Builder Guide",type:"documentation",url:"https://docs.lightning.engineering/the-lightning-network/lightning-overview",description:"Official Lightning development guide",free:!0},{title:"Polar",type:"tool",url:"https://lightningpolar.com/",description:"Lightning Network development environment",free:!0},{title:"LNURL Specifications",type:"documentation",url:"https://github.com/lnurl/luds",description:"Lightning URL protocol specs",free:!0}]},{id:"lightning-advanced",title:"Advanced Lightning: LSPs, LSPS, Channel Factories & Eltoo",description:"Explore cutting-edge Lightning technology: Lightning Service Providers, channel factories, eltoo, and future protocols.",duration:50,difficulty:"advanced",type:"article",completed:!1,xpReward:85,content:`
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
const API_KEY = ({}).VOLTAGE_API_KEY;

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

`,resources:[{title:"LSPS Specifications",type:"documentation",url:"https://github.com/BitcoinAndLightningLayerSpecs/lsp",description:"Lightning Service Provider specs",free:!0},{title:"Eltoo Paper",type:"article",url:"https://blockstream.com/eltoo.pdf",description:"Research paper on eltoo protocol",free:!0},{title:"Lightning Labs Loop",type:"tool",url:"https://lightning.engineering/loop/",description:"Submarine swap service",free:!0},{title:"BOLT 12: Offers",type:"documentation",url:"https://github.com/lightning/bolts/blob/master/12-offer-encoding.md",description:"Reusable payment codes specification",free:!0}]}],Ye={id:"lightning-fundamentals",title:"Lightning Network Fundamentals",description:"Master the Lightning Network: payment channels, HTLCs, routing, and why Lightning is Bitcoin's scaling solution.",icon:"Zap",color:"bg-yellow-500",estimatedDuration:"5-6 hours",certificateName:"Lightning Network Fundamentals",lessons:[{id:"lightning-intro",title:"Why Lightning Network? The Bitcoin Scaling Challenge",description:"Understand Bitcoin's scaling limitations and how the Lightning Network provides instant, cheap payments while maintaining decentralization.",duration:45,difficulty:"beginner",type:"article",completed:!1,xpReward:70,content:`
# Why Lightning Network? The Bitcoin Scaling Challenge

## The Bitcoin Scaling Trilemma

Bitcoin faces a fundamental trade-off between three properties:

\`\`\`
         Decentralization
              /\\
             /  \\
            /    \\
           /      \\
          /        \\
         /          \\
        /            \\
       /______________\\
  Security          Scalability
\`\`\`

**The Trilemma:** You can only optimize for 2 of the 3.

### Bitcoin's Choice:
✅**Decentralization** - Anyone can run a node  
✅**Security** - Immutable, censorship-resistant  
❌**Scalability** - Limited transactions per second  

## Bitcoin's Throughput Limitations

### On-Chain Capacity:

\`\`\`
Block size: 1-4 MB (depending on SegWit usage)
Block time: ~10 minutes
Transactions per block: ~2,500-4,000

Throughput: 4-7 transactions per second (TPS)
\`\`\`

### Global Payment Comparison:

\`\`\`
System          | TPS      | Notes
----------------|----------|------------------
Bitcoin         | 4-7      | On-chain only
Visa            | 1,700    | Average
Visa (peak)     | 65,000   | Theoretical max
PayPal          | 193      | Average
Mastercard      | 5,000    | Theoretical
Lightning       | Millions | Per channel
\`\`\`

**Problem:** Bitcoin can't handle global payment volume on-chain.

## Why Not Just Increase Block Size?

### The Big Block Debate (2015-2017):

**Big Block Argument:**
- Increase block size to 8MB, 32MB, 128MB
- More transactions per block
- Lower fees

**Small Block Argument:**
- Larger blocks = more expensive to validate
- Fewer people can run nodes
- Centralization risk

### What Happened:

1.**2017:** Bitcoin Cash forks with 8MB blocks
2.**2017:** Bitcoin activates SegWit (modest increase)
3.**2018:** BCH increases to 32MB
4.**Result:** Bitcoin remains dominant, BCH loses relevance

### Why Small Blocks Won:

\`\`\`python
# Cost to run a node

# Bitcoin (1-4 MB blocks):
yearly_data = 1 * 365 * 144 * 1.5  # ~80 GB/year
node_cost = $50  # Raspberry Pi can run it
centralization = "Low"

# Big Block Bitcoin (128 MB blocks):
yearly_data = 128 * 365 * 144 * 1.5  # ~10 TB/year
node_cost = $2000+  # Data center required
centralization = "High"
\`\`\`

**Conclusion:** Big blocks trade decentralization for throughput. Not worth it.

## Enter the Lightning Network ⚡

### The Vision:

**"What if most transactions didn't need to be on-chain?"**

### Core Idea:

1. Open payment channel with someone (1 on-chain tx)
2. Do infinite transactions between you (0 on-chain txs)
3. Close channel when done (1 on-chain tx)

**Result:** 2 on-chain transactions, unlimited payments

## How Payment Channels Work

### Basic Two-Party Channel:

\`\`\`
Alice                                    Bob
  |                                       |
  |-------- Opening Transaction -------->| (On-chain)
  |    (Alice: 10 BTC, Bob: 0 BTC)      |
  |                                       |
  |<-- Pay 1 BTC (Alice→Bob) ---------->| (Off-chain)
  |    (Alice: 9 BTC, Bob: 1 BTC)       |
  |                                       |
  |<-- Pay 0.5 BTC (Bob→Alice) -------->| (Off-chain)
  |    (Alice: 9.5 BTC, Bob: 0.5 BTC)   |
  |                                       |
  |<-- Pay 2 BTC (Alice→Bob) ---------->| (Off-chain)
  |    (Alice: 7.5 BTC, Bob: 2.5 BTC)   |
  |                                       |
  |<------ Closing Transaction ---------|  (On-chain)
  |    (Final: Alice 7.5, Bob 2.5)      |
\`\`\`

**Efficiency:** 100 payments, 2 on-chain transactions!

### The Magic: Multi-Hop Routing

You don't need a direct channel with everyone:

\`\`\`
Alice ---channel--- Bob ---channel--- Charlie ---channel--- Dave

Alice wants to pay Dave:
Alice → Bob → Charlie → Dave

All instant, all atomic (succeeds completely or fails completely)
\`\`\`

## Lightning Network Architecture

### Network Topology:

\`\`\`
                    Bob's Shop
                        |
                        |
    Alice -------- Routing Node -------- Charlie
                        |
                        |
                  Dave's Service
\`\`\`

### Components:

1.**Payment Channels** - Direct connections
2.**Routing Nodes** - Forward payments
3.**HTLCs** - Hash Time-Locked Contracts
4.**Onion Routing** - Privacy-preserving pathfinding

## Lightning Network Benefits

### 1.**Instant Payments** ⚡
- Settlement: Milliseconds (not 10 minutes)
- No waiting for confirmations
- True point-of-sale experience

### 2.**Cheap Fees** 💰
- Typical fee: 0-10 satoshis (fraction of a cent)
- On-chain fee: $1-10+ (depending on demand)
- **99% cost reduction**

### 3.**Scalability** 📈
- Millions of transactions per second possible
- Per-channel capacity
- Network scales with users

### 4.**Privacy** 🔒
- Payments are not broadcast to blockchain
- Onion routing hides sender/receiver
- Better than on-chain privacy

### 5.**Micro-payments** 💸
- Sub-satoshi payments possible
- Enable new business models
- Streaming sats (pay per second)

### 6.**Programmable Money** 🤖
- Conditional payments
- Streaming payments
- Programmatic refunds

## Real-World Use Cases

### 1.**Point of Sale**
*Buy coffee with Bitcoin*
- Instant confirmation
- No waiting
- Tiny fees

### 2.**Streaming Payments**
*Pay per second for content*
- Watch video: pay per second
- Listen to music: sat streaming
- No subscriptions needed

### 3.**Cross-Border Remittances**
*Send money internationally*
- Instant settlement
- Minimal fees
- No intermediaries

### 4.**Gaming**
*Micro-transactions in games*
- Pay per action
- True digital ownership
- No payment processor

### 5.**Content Creation**
*Monetize content directly*
- Value4Value model
- No platform fees
- Direct artist-to-fan

## Lightning Network Stats (2026)

### Network Size:
- **Nodes:** 50,000+
- **Channels:** 80,000+
- **Capacity:** $500M+ in BTC
- **Growth:** 200%+ since 2023

### Transaction Volume:
- **Monthly payments:** 30M+
- **Average payment:** $5-20
- **Success rate:** 95%+

### Major Services:
- ✅ Strike (payments app)
- ✅ Cash App (Lightning integrated)
- ✅ Wallet of Satoshi
- ✅ Phoenix Wallet
- ✅ Breez Wallet
- ✅ Twitter tips (deprecated but was huge)
- ✅ El Salvador (Chivo wallet)

## The BOLT Specifications

**BOLT** = Basis of Lightning Technology

\`\`\`
BOLT #1: Base Protocol
BOLT #2: Peer Protocol for Channel Management
BOLT #3: Bitcoin Transaction & Script Formats
BOLT #4: Onion Routing Protocol
BOLT #5: Recommendations for On-chain Transaction Handling
BOLT #7: P2P Node and Channel Discovery
BOLT #8: Encrypted and Authenticated Transport
BOLT #9: Assigned Feature Flags
BOLT #10: DNS Bootstrap and Assisted Node Location
BOLT #11: Invoice Protocol for Lightning Payments
\`\`\`

These documents define how Lightning works - like Bitcoin's whitepaper.

## Lightning vs Other Solutions

### Layer 2 Scaling Approaches:

\`\`\`
Solution         | Trust Model    | Speed    | Privacy
-----------------|---------------|----------|--------
Lightning        | Trustless     | Instant  | High
Liquid (sidechain)| Federated    | 1 min    | Medium
PayPal/Exchanges | Custodial     | Instant  | Low
State Channels   | Trustless     | Instant  | High
\`\`\`

**Lightning is the only trustless, instant, scalable solution for Bitcoin.**

## Common Misconceptions

### ❌ Myth 1: "Lightning isn't Bitcoin"
**✅ Reality:** Lightning uses real Bitcoin, on-chain settlement

### ❌ Myth 2: "Lightning centralizes Bitcoin"
**✅ Reality:** Anyone can run a Lightning node, no permission needed

### ❌ Myth 3: "Lightning requires big hubs"
**✅ Reality:** Network is distributed, many routing options

### ❌ Myth 4: "Lightning is unreliable"
**✅ Reality:** 95%+ success rate, improving constantly

### ❌ Myth 5: "Lightning will replace on-chain"
**✅ Reality:** Lightning complements Bitcoin, doesn't replace it

## The Future of Lightning

### Current Development:

1.**Channel Factories** - Open multiple channels with one tx
2.**Splicing** - Add/remove funds from channels without closing
3.**Dual-Funded Channels** - Both parties contribute
4.**Multi-Path Payments** - Split large payments
5.**Watchtowers** - Security for mobile users
6.**Eltoo** - Simplified channel updates
7.**PTLCs** - Better privacy than HTLCs

### Potential Impact:

\`\`\`
If Lightning succeeds:
- Bitcoin becomes global payment rail
- Millions of transactions per second
- Pennies in fees for any amount
- Financial inclusion worldwide
- True peer-to-peer economy
\`\`\`

## Getting Started with Lightning

### For Users:
1. Download a Lightning wallet (Phoenix, Breez, Wallet of Satoshi)
2. Add some sats
3. Make your first Lightning payment
4. Experience the magic! ⚡

### For Developers:
1. Understand payment channels
2. Learn HTLC concepts
3. Study BOLT specifications
4. Run a Lightning node
5. Build Lightning apps

### For Node Operators:
1. Set up Bitcoin full node
2. Install Lightning implementation (LND, C-Lightning, Eclair)
3. Open channels
4. Manage liquidity
5. Earn routing fees

## Key Takeaways

1. ⚡**Lightning is necessary** - Bitcoin can't scale on-chain alone
2. 🚀**Instant & cheap** - Millisecond settlement, tiny fees
3. 🔐**Trustless** - No intermediaries, cryptographic security
4. 🌐**Global scaling** - Millions of TPS possible
5. 🔮**The future** - Critical for Bitcoin's success as money

---

*"Bitcoin is the base layer, the settlement layer. Lightning is the transaction layer."* - Elizabeth Stark, Lightning Labs CEO

**Next:** Deep dive into payment channels and HTLCs! 🎓
      `,resources:[{title:"Lightning Network Whitepaper",type:"documentation",url:"https://lightning.network/lightning-network-paper.pdf",description:"Original Lightning Network paper by Poon & Dryja",free:!0},{title:"Mastering the Lightning Network",type:"book",url:"https://github.com/lnbook/lnbook",description:"Free book by Antonopoulos, Osuntokun, Pickhardt",free:!0},{title:"Lightning Network Stats",type:"tool",url:"https://1ml.com/",description:"Real-time Lightning Network statistics",free:!0},{title:"BOLT Specifications",type:"documentation",url:"https://github.com/lightning/bolts",description:"Official Lightning Network protocol specifications",free:!0}]}]},Xe={id:"lightning-node-operation",title:"Running a Lightning Node",description:"Learn to set up, operate, and maintain a Lightning Network node. Channel management, liquidity, and earning routing fees.",icon:"🖥️",color:"bg-orange-500",estimatedDuration:"6-8 hours",certificateName:"Lightning Node Operator",lessons:qe},Je={id:"lightning-development",title:"Lightning Network Development",description:"Build Lightning Network applications using LND, C-Lightning APIs, WebLN, and modern Lightning development tools.",icon:"⚡",color:"bg-amber-500",estimatedDuration:"8-10 hours",certificateName:"Lightning Network Developer",lessons:Ve},G=[Ye,Xe,Je],Qe=[{id:"bitcoin-standard",title:"The Bitcoin Standard",description:"The decentralized alternative to central banking. Explores the history of money, economics of sound money, and Bitcoin's role as the hardest money ever created.",category:"books",type:"book",url:"https://saifedean.com/thebitcoinstandard/",author:"Saifedean Ammous",free:!1,difficulty:"beginner",tags:["economics","history","sound-money","austrian-economics"],rating:5,featured:!0},{id:"mastering-bitcoin",title:"Mastering Bitcoin",description:"The technical Bible of Bitcoin. Comprehensive guide to Bitcoin protocol, cryptography, and development. Essential for developers.",category:"books",type:"book",url:"https://github.com/bitcoinbook/bitcoinbook",author:"Andreas M. Antonopoulos",free:!0,difficulty:"intermediate",tags:["technical","development","protocol","comprehensive"],rating:5,featured:!0},{id:"programming-bitcoin",title:"Programming Bitcoin",description:"Learn how to program Bitcoin from scratch. Build your own Bitcoin library in Python. Perfect for developers who want to truly understand Bitcoin.",category:"books",type:"book",url:"https://programmingbitcoin.com/",author:"Jimmy Song",free:!1,difficulty:"advanced",tags:["development","python","hands-on","technical"],rating:5,featured:!0},{id:"mastering-lightning",title:"Mastering the Lightning Network",description:"Complete guide to Lightning Network. From fundamentals to running nodes to building Lightning apps.",category:"books",type:"book",url:"https://github.com/lnbook/lnbook",author:"Andreas M. Antonopoulos, Olaoluwa Osuntokun, René Pickhardt",free:!0,difficulty:"intermediate",tags:["lightning","layer-2","scaling","development"],rating:5,featured:!0},{id:"blocksize-war",title:"The Blocksize War",description:"The battle for control of Bitcoin's protocol. Essential history of Bitcoin's governance and the block size debate.",category:"books",type:"book",url:"https://www.amazon.com/Blocksize-War-controls-Bitcoins-protocol/dp/B08YQMC2WM",author:"Jonathan Bier",free:!1,difficulty:"intermediate",tags:["history","governance","scaling","politics"],rating:5,featured:!0},{id:"layered-money",title:"Layered Money",description:"From Gold and Dollars to Bitcoin and Central Bank Digital Currencies. Understanding money through its layers.",category:"books",type:"book",url:"https://www.layeredmoney.com/",author:"Nik Bhatia",free:!1,difficulty:"intermediate",tags:["economics","monetary-theory","history","cbdc"],rating:4.5},{id:"digital-gold",title:"Digital Gold",description:"The untold story of Bitcoin. Journalistic account of Bitcoin's early days and the characters who shaped it.",category:"books",type:"book",url:"https://www.amazon.com/Digital-Gold-Bitcoin-Millionaires-Reinvent/dp/006236250X",author:"Nathaniel Popper",free:!1,difficulty:"beginner",tags:["history","story","early-days","non-technical"],rating:4.5},{id:"book-of-satoshi",title:"The Book of Satoshi",description:"Collected writings of Bitcoin creator Satoshi Nakamoto. Every email and forum post, organized and annotated.",category:"books",type:"book",url:"https://www.amazon.com/Book-Satoshi-Collected-Writings-Nakamoto/dp/0996061312",author:"Phil Champagne",free:!1,difficulty:"all",tags:["satoshi","history","primary-source","philosophy"],rating:4.5}],Ze=[{id:"mit-bitcoin",title:"MIT Bitcoin and Cryptocurrency Technologies",description:"Free course from MIT covering Bitcoin fundamentals, cryptography, consensus, and blockchain applications.",category:"courses",type:"online-course",url:"https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/",author:"Gary Gensler",free:!0,difficulty:"intermediate",tags:["academic","comprehensive","mit","video-lectures"],rating:5,featured:!0},{id:"chaincode-seminars",title:"Chaincode Labs Seminars",description:"Technical seminars by leading Bitcoin developers. Deep dives into Bitcoin Core, Lightning, and protocol development.",category:"courses",type:"video-series",url:"https://learning.chaincode.com/",author:"Chaincode Labs",free:!0,difficulty:"advanced",tags:["technical","development","expert-level","bitcoin-core"],rating:5,featured:!0},{id:"saylor-bitcoin",title:"Saylor Academy - Bitcoin for Everybody",description:"Free comprehensive course on Bitcoin for all skill levels. From basics to advanced topics.",category:"courses",type:"online-course",url:"https://learn.saylor.org/course/view.php?id=500",author:"Saylor Academy",free:!0,difficulty:"beginner",tags:["comprehensive","free","structured","beginner-friendly"],rating:4.5,featured:!0},{id:"btc-learning-command-line",title:"Learning Bitcoin from the Command Line",description:"Comprehensive tutorial for Bitcoin Core. Learn by doing through command-line exercises.",category:"courses",type:"tutorial",url:"https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line",author:"Blockchain Commons",free:!0,difficulty:"intermediate",tags:["practical","bitcoin-core","hands-on","cli"],rating:5}],et=[{id:"bitcoin-org-dev-docs",title:"Bitcoin.org Developer Documentation",description:"Official Bitcoin protocol documentation. Reference guide for developers.",category:"documentation",type:"documentation",url:"https://developer.bitcoin.org/",free:!0,difficulty:"intermediate",tags:["official","reference","protocol","comprehensive"],rating:5,featured:!0},{id:"bitcoin-whitepaper",title:"Bitcoin: A Peer-to-Peer Electronic Cash System",description:"The original Bitcoin whitepaper by Satoshi Nakamoto. 9 pages that changed the world.",category:"documentation",type:"research-paper",url:"https://bitcoin.org/bitcoin.pdf",author:"Satoshi Nakamoto",free:!0,difficulty:"intermediate",tags:["whitepaper","satoshi","original","must-read"],rating:5,featured:!0},{id:"bolt-specs",title:"Lightning Network BOLT Specifications",description:"Official Lightning Network protocol specifications. The BOLTs (Basis of Lightning Technology).",category:"documentation",type:"documentation",url:"https://github.com/lightning/bolts",free:!0,difficulty:"advanced",tags:["lightning","protocol","specifications","technical"],rating:5,featured:!0},{id:"bitcoin-optech",title:"Bitcoin Optech",description:"Bitcoin Operations Technology Group. Weekly newsletter and documentation of Bitcoin tech.",category:"documentation",type:"newsletter",url:"https://bitcoinops.org/",free:!0,difficulty:"advanced",tags:["technical","weekly","newsletter","up-to-date"],rating:5,featured:!0},{id:"bips",title:"Bitcoin Improvement Proposals (BIPs)",description:"Official Bitcoin improvement proposals. How Bitcoin evolves through community consensus.",category:"documentation",type:"documentation",url:"https://github.com/bitcoin/bips",free:!0,difficulty:"advanced",tags:["bips","protocol","improvements","technical"],rating:5}],tt=[{id:"bitcoin-core",title:"Bitcoin Core",description:"The reference Bitcoin node implementation. Essential for development and running a full node.",category:"tools",type:"tool",url:"https://bitcoincore.org/",free:!0,difficulty:"intermediate",tags:["node","core","essential","open-source"],rating:5,featured:!0},{id:"bitcoinjs-lib",title:"BitcoinJS",description:"Bitcoin JavaScript library for node.js and browsers. Build Bitcoin apps in JavaScript/TypeScript.",category:"tools",type:"tool",url:"https://github.com/bitcoinjs/bitcoinjs-lib",free:!0,difficulty:"intermediate",tags:["javascript","library","development","transactions"],rating:5,featured:!0},{id:"btcpay-server",title:"BTCPay Server",description:"Self-hosted Bitcoin payment processor. Accept Bitcoin payments without third parties.",category:"tools",type:"tool",url:"https://btcpayserver.org/",free:!0,difficulty:"intermediate",tags:["payments","merchant","self-hosted","lightning"],rating:5,featured:!0},{id:"mempool-space",title:"Mempool.space",description:"Best Bitcoin block explorer with real-time mempool visualization. Open source.",category:"tools",type:"tool",url:"https://mempool.space/",free:!0,difficulty:"beginner",tags:["explorer","visualization","mempool","free"],rating:5,featured:!0},{id:"polar",title:"Polar - Lightning Network Testing",description:"One-click Lightning Network for local app development and testing.",category:"tools",type:"tool",url:"https://lightningpolar.com/",free:!0,difficulty:"intermediate",tags:["lightning","testing","development","docker"],rating:5},{id:"bitcoin-cli",title:"Bitcoin CLI Cheat Sheet",description:"Comprehensive Bitcoin Core command-line reference. Every RPC command explained.",category:"tools",type:"documentation",url:"https://github.com/ChristopherA/Learning-Bitcoin-from-the-Command-Line/blob/master/A1_0_Appendix_Bitcoin_Core_Commands.md",free:!0,difficulty:"intermediate",tags:["cli","reference","commands","bitcoin-core"],rating:4.5}],it=[{id:"aantonop-youtube",title:"Andreas Antonopoulos YouTube Channel",description:"The Bitcoin educator. Hundreds of talks on Bitcoin, Lightning, and cryptocurrency.",category:"videos",type:"video-series",url:"https://www.youtube.com/@aantonop",author:"Andreas M. Antonopoulos",free:!0,difficulty:"all",tags:["education","talks","comprehensive","expert"],rating:5,featured:!0},{id:"3blue1brown-bitcoin",title:"3Blue1Brown - How Bitcoin Works",description:"Visual, intuitive explanation of how Bitcoin works. Perfect introduction.",category:"videos",type:"video-series",url:"https://www.youtube.com/watch?v=bBC-nXj3Ng4",author:"3Blue1Brown",free:!0,difficulty:"beginner",tags:["visual","beginner","animation","math"],rating:5,featured:!0},{id:"bitcoin-magazine-youtube",title:"Bitcoin Magazine YouTube",description:"Bitcoin news, interviews, and educational content.",category:"videos",type:"video-series",url:"https://www.youtube.com/@BitcoinMagazine",free:!0,difficulty:"all",tags:["news","interviews","education","current"],rating:4.5}],nt=[{id:"bitcoin-audible",title:"Bitcoin Audible",description:"Guy Swann reads and discusses the best Bitcoin content. Perfect for commutes.",category:"podcasts",type:"podcast",url:"https://bitcoinaudible.com/",author:"Guy Swann",free:!0,difficulty:"all",tags:["education","audiobook","comprehensive","daily"],rating:5,featured:!0},{id:"what-bitcoin-did",title:"What Bitcoin Did",description:"Peter McCormack interviews Bitcoin experts, entrepreneurs, and thought leaders.",category:"podcasts",type:"podcast",url:"https://www.whatbitcoindid.com/",author:"Peter McCormack",free:!0,difficulty:"intermediate",tags:["interviews","weekly","comprehensive","beginner-friendly"],rating:5,featured:!0},{id:"stephan-livera",title:"Stephan Livera Podcast",description:"Technical Bitcoin podcast. Austrian economics, protocol development, and Lightning.",category:"podcasts",type:"podcast",url:"https://stephanlivera.com/",author:"Stephan Livera",free:!0,difficulty:"advanced",tags:["technical","austrian","expert","lightning"],rating:5}],st=[{id:"bitcoin-stackexchange",title:"Bitcoin Stack Exchange",description:"Q&A site for Bitcoin developers and enthusiasts. Best place to get technical answers.",category:"community",type:"forum",url:"https://bitcoin.stackexchange.com/",free:!0,difficulty:"all",tags:["qa","technical","community","help"],rating:5,featured:!0},{id:"bitcoin-dev-mailing-list",title:"Bitcoin-Dev Mailing List",description:"Technical development discussions for Bitcoin Core. Where protocol changes are discussed.",category:"community",type:"forum",url:"https://lists.linuxfoundation.org/mailman/listinfo/bitcoin-dev",free:!0,difficulty:"advanced",tags:["development","protocol","technical","expert"],rating:5},{id:"reddit-bitcoin",title:"r/Bitcoin",description:"The main Bitcoin subreddit. News, discussions, and Bitcoin culture.",category:"community",type:"forum",url:"https://reddit.com/r/bitcoin",free:!0,difficulty:"all",tags:["community","news","discussion","culture"],rating:4},{id:"reddit-bitcoin-beginners",title:"r/BitcoinBeginners",description:"Friendly Bitcoin community for newcomers. No question too basic.",category:"community",type:"forum",url:"https://reddit.com/r/bitcoinbeginners",free:!0,difficulty:"beginner",tags:["beginner","questions","friendly","learning"],rating:4.5}],N=[...Qe,...Ze,...et,...tt,...it,...nt,...st];function ot(){return N.filter(o=>o.free)}function at(){return N.filter(o=>o.featured)}function rt(o){const t=o.toLowerCase();return N.filter(i=>i.title.toLowerCase().includes(t)||i.description.toLowerCase().includes(t)||i.tags.some(a=>a.toLowerCase().includes(t)))}const ct={absoluteBeginner:["bitcoin-standard","digital-gold","3blue1brown-bitcoin","saylor-bitcoin","reddit-bitcoin-beginners"],developer:["mastering-bitcoin","programming-bitcoin","bitcoin-org-dev-docs","bitcoinjs-lib","chaincode-seminars","bitcoin-stackexchange"],lightning:["mastering-lightning","bolt-specs","polar","btcpay-server","stephan-livera"],economist:["bitcoin-standard","layered-money","bitcoin-audible","what-bitcoin-did"]},R=[...F,...U,...K,...G],lt=[{id:"foundations",title:"Bitcoin Foundations",description:"Learn Bitcoin from inception to current stage - history, economics, and philosophy",modules:F,estimatedHours:8,difficulty:"beginner",icon:"BookOpen",color:"from-orange-600 to-red-600"},{id:"protocol",title:"Bitcoin Protocol",description:"Master the technical architecture - blockchain, cryptography, consensus, and Script",modules:U,estimatedHours:22,difficulty:"intermediate",icon:"🔗",color:"from-blue-600 to-purple-600"},{id:"development",title:"Bitcoin Development",description:"Build Bitcoin applications - wallets, transactions, and payment processing",modules:K,estimatedHours:18,difficulty:"advanced",icon:"💻",color:"from-cyan-600 to-blue-600"},{id:"lightning",title:"Lightning Network",description:"Master Bitcoin's Layer 2 - payment channels, node operation, and Lightning development",modules:G,estimatedHours:19,difficulty:"advanced",icon:"Zap",color:"from-yellow-500 to-orange-500"}];R.length,R.reduce((o,t)=>o+t.lessons.length,0),lt.reduce((o,t)=>o+t.estimatedHours,0),R.reduce((o,t)=>o+t.lessons.reduce((i,a)=>{var n;return i+(((n=a.resources)==null?void 0:n.length)||0)},0),0);const dt=({content:o})=>{const t=i=>{const a=i.split(`
`),n=[];let r=[],c=[],m=!1,f="";const g=()=>{r.length>0&&(n.push(e.jsx("ul",{className:"space-y-2 my-4",children:r.map((l,h)=>e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-orange-500 mt-1",children:"•"}),e.jsx("span",{dangerouslySetInnerHTML:{__html:x(l)}})]},h))},`list-${n.length}`)),r=[])},S=()=>{c.length>0&&(n.push(e.jsxs("div",{className:"my-6 rounded-lg overflow-hidden border border-gray-700",children:[f&&e.jsxs("div",{className:"bg-gray-900 px-4 py-2 text-xs text-gray-400 border-b border-gray-700 flex items-center gap-2",children:[e.jsx(me,{className:"w-4 h-4"}),f]}),e.jsx("pre",{className:"bg-gray-900/50 p-4 overflow-x-auto",children:e.jsx("code",{className:"text-sm text-gray-300 font-mono",children:c.join(`
`)})})]},`code-${n.length}`)),c=[],f="")},x=l=>l.replace(/\*\*(.*?)\*\*/g,'<strong class="text-white font-semibold">$1</strong>').replace(/`([^`]+)`/g,'<code class="px-2 py-0.5 bg-gray-900 text-orange-400 rounded text-sm font-mono">$1</code>').replace(/\[(.*?)\]\((.*?)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" class="text-orange-500 hover:text-orange-400 underline">$1</a>');return a.forEach((l,h)=>{var s,u,w,y,L,M,I,d;if(l.trim().startsWith("```")){m?(S(),m=!1):(g(),m=!0,f=l.trim().substring(3));return}if(m){c.push(l);return}if(l.startsWith("# "))g(),n.push(e.jsx("h2",{className:"text-3xl font-bold text-white mt-8 mb-4 first:mt-0",children:l.substring(2)},h));else if(l.startsWith("## "))g(),n.push(e.jsx("h3",{className:"text-2xl font-bold text-white mt-8 mb-3 border-b border-gray-700 pb-2",children:l.substring(3)},h));else if(l.startsWith("### "))g(),n.push(e.jsx("h4",{className:"text-xl font-semibold text-white mt-6 mb-3",children:l.substring(4)},h));else if(l.startsWith("#### "))g(),n.push(e.jsx("h5",{className:"text-lg font-semibold text-orange-400 mt-4 mb-2",children:l.substring(5)},h));else if(l.match(/^-\s*•\s*(.*)/)){const p=((s=l.match(/^-\s*•\s*(.*)/))==null?void 0:s[1])||"";r.push(p)}else if(l.match(/^-\s*✓\s*(.*)/)){g();const p=((u=l.match(/^-\s*✓\s*(.*)/))==null?void 0:u[1])||"";n.push(e.jsxs("div",{className:"flex items-start gap-3 my-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20",children:[e.jsx(T,{className:"w-5 h-5 text-green-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-gray-300",dangerouslySetInnerHTML:{__html:x(p)}})]},h))}else if(l.match(/^-\s*×\s*(.*)/)){g();const p=((w=l.match(/^-\s*×\s*(.*)/))==null?void 0:w[1])||"";n.push(e.jsxs("div",{className:"flex items-start gap-3 my-2 p-3 bg-red-500/10 rounded-lg border border-red-500/20",children:[e.jsx(pe,{className:"w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-gray-300",dangerouslySetInnerHTML:{__html:x(p)}})]},h))}else if(l.match(/^-\s*Impact:\s*(.*)/)){g();const p=((y=l.match(/^-\s*Impact:\s*(.*)/))==null?void 0:y[1])||"";n.push(e.jsxs("div",{className:"flex items-start gap-3 my-2 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20",children:[e.jsx(A,{className:"w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-gray-300",dangerouslySetInnerHTML:{__html:x(p)}})]},h))}else if(l.match(/^-\s*Result:\s*(.*)/)){g();const p=((L=l.match(/^-\s*Result:\s*(.*)/))==null?void 0:L[1])||"";n.push(e.jsxs("div",{className:"flex items-start gap-3 my-2 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20",children:[e.jsx(ue,{className:"w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-gray-300",dangerouslySetInnerHTML:{__html:x(p)}})]},h))}else if(l.match(/^-\s+(.*)/)){const p=((M=l.match(/^-\s+(.*)/))==null?void 0:M[1])||"";r.push(p)}else if(l.match(/^\d+\.\s+(.*)/)){g();const p=((I=l.match(/^\d+\.\s+(.*)/))==null?void 0:I[1])||"",b=((d=l.match(/^(\d+)\./))==null?void 0:d[1])||"";n.push(e.jsxs("div",{className:"flex items-start gap-3 my-2",children:[e.jsxs("span",{className:"text-orange-500 font-semibold min-w-[24px]",children:[b,"."]}),e.jsx("span",{className:"text-gray-300",dangerouslySetInnerHTML:{__html:x(p)}})]},h))}else if(l.startsWith("> "))g(),n.push(e.jsx("blockquote",{className:"border-l-4 border-orange-500 pl-4 py-2 my-4 italic text-gray-400 bg-gray-900/30",children:l.substring(2)},h));else if(l.trim()==="---")g(),n.push(e.jsx("hr",{className:"my-8 border-gray-700"},h));else if(l.match(/^!\s+\*\*(.*?)\*\*:\s*(.*)/)){g();const p=l.match(/^!\s+\*\*(.*?)\*\*:\s*(.*)/),b=(p==null?void 0:p[1])||"",B=(p==null?void 0:p[2])||"";n.push(e.jsx("div",{className:"my-4 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx(he,{className:"w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-orange-400 mb-1",children:b}),e.jsx("div",{className:"text-gray-300",dangerouslySetInnerHTML:{__html:x(B)}})]})]})},h))}else l.trim()!==""?(g(),n.push(e.jsx("p",{className:"text-gray-300 leading-relaxed my-3",dangerouslySetInnerHTML:{__html:x(l)}},h))):l.trim()===""&&n.length>0&&g()}),g(),S(),n};return e.jsx("div",{className:"lesson-content",children:t(o)})};class v{static initializeProgress(){return{userId:this.generateUserId(),lastActive:Date.now(),totalLessonsCompleted:0,totalTimeSpent:0,tracks:{},modules:{},lessons:{},certificates:[]}}static loadProgress(){try{const t=localStorage.getItem(this.STORAGE_KEY);if(!t)return null;const i=JSON.parse(t);return i.version!==this.VERSION?(console.warn("Progress version mismatch, migrating..."),this.migrateProgress(i)):i.progress}catch(t){return console.error("Failed to load progress:",t),null}}static saveProgress(t){try{const i={version:this.VERSION,progress:t,savedAt:Date.now()};localStorage.setItem(this.STORAGE_KEY,JSON.stringify(i))}catch(i){console.error("Failed to save progress:",i),i instanceof DOMException&&i.name==="QuotaExceededError"&&(console.warn("localStorage quota exceeded, clearing old data..."),this.clearOldProgress())}}static completeLesson(t,i,a,n,r){const c=`${i}-${a}-${n}`,m=t.lessons[c];return t.lessons[c]={lessonId:n,moduleId:a,trackId:i,completed:!0,completedAt:Date.now(),lastAccessedAt:Date.now(),timeSpent:((m==null?void 0:m.timeSpent)||0)+r,bookmarked:(m==null?void 0:m.bookmarked)||!1,notes:m==null?void 0:m.notes},t.currentLesson={trackId:i,moduleId:a,lessonId:n},t=this.updateModuleProgress(t,i,a),t=this.updateTrackProgress(t,i),t.totalLessonsCompleted=Object.values(t.lessons).filter(f=>f.completed).length,t.totalTimeSpent+=r,t.lastActive=Date.now(),t}static toggleBookmark(t,i,a,n){const r=`${i}-${a}-${n}`;return t.lessons[r]?t.lessons[r].bookmarked=!t.lessons[r].bookmarked:t.lessons[r]={lessonId:n,moduleId:a,trackId:i,completed:!1,lastAccessedAt:Date.now(),timeSpent:0,bookmarked:!0},t.lastActive=Date.now(),t}static accessLesson(t,i,a,n){const r=`${i}-${a}-${n}`;return t.lessons[r]?t.lessons[r].lastAccessedAt=Date.now():t.lessons[r]={lessonId:n,moduleId:a,trackId:i,completed:!1,lastAccessedAt:Date.now(),timeSpent:0,bookmarked:!1},t.currentLesson={trackId:i,moduleId:a,lessonId:n},t.lastActive=Date.now(),t}static updateModuleProgress(t,i,a){var g;const n=`${i}-${a}`,r=Object.values(t.lessons).filter(S=>S.trackId===i&&S.moduleId===a),c=r.filter(S=>S.completed).length,m=r.length,f=m>0?Math.round(c/m*100):0;return t.modules[n]={moduleId:a,trackId:i,completedLessons:c,totalLessons:m,percentComplete:f,startedAt:((g=t.modules[n])==null?void 0:g.startedAt)||Date.now(),completedAt:f===100?Date.now():void 0,certificateEarned:!1},t}static updateTrackProgress(t,i){var m;const a=Object.values(t.modules).filter(f=>f.trackId===i),n=a.filter(f=>f.percentComplete===100).length,r=a.length,c=r>0?Math.round(n/r*100):0;return t.tracks[i]={trackId:i,completedModules:n,totalModules:r,percentComplete:c,startedAt:((m=t.tracks[i])==null?void 0:m.startedAt)||Date.now(),completedAt:c===100?Date.now():void 0},t}static getModuleProgress(t,i,a,n){const r=Object.values(t.lessons).filter(c=>c.trackId===i&&c.moduleId===a&&c.completed).length;return n>0?Math.round(r/n*100):0}static getTrackProgress(t,i,a){const r=Object.values(t.modules).filter(c=>c.trackId===i).filter(c=>c.percentComplete===100).length;return a>0?Math.round(r/a*100):0}static isLessonCompleted(t,i,a,n){var c;const r=`${i}-${a}-${n}`;return((c=t.lessons[r])==null?void 0:c.completed)||!1}static isLessonBookmarked(t,i,a,n){var c;const r=`${i}-${a}-${n}`;return((c=t.lessons[r])==null?void 0:c.bookmarked)||!1}static exportProgress(){const t=this.loadProgress();return JSON.stringify(t,null,2)}static importProgress(t){try{const i=JSON.parse(t);return this.saveProgress(i),!0}catch(i){return console.error("Failed to import progress:",i),!1}}static resetProgress(){localStorage.removeItem(this.STORAGE_KEY)}static clearOldProgress(){const t=this.loadProgress();t&&(Object.values(t.lessons).forEach(i=>{delete i.notes}),this.saveProgress(t))}static migrateProgress(t){return console.warn("Migration not implemented, starting fresh"),this.initializeProgress()}static generateUserId(){return`user-${Date.now()}-${Math.random().toString(36).substr(2,9)}`}}_(v,"STORAGE_KEY","bitcoin-education-progress"),_(v,"VERSION","1.0");const ae=k.createContext(void 0),pt=({children:o})=>{const[t,i]=k.useState(()=>v.loadProgress()||v.initializeProgress());k.useEffect(()=>{const h=setTimeout(()=>{v.saveProgress(t)},500);return()=>clearTimeout(h)},[t]);const a=(h,s,u,w)=>{i(y=>v.completeLesson(y,h,s,u,w))},n=(h,s,u)=>{i(w=>v.toggleBookmark(w,h,s,u))},r=(h,s,u)=>{i(w=>v.accessLesson(w,h,s,u))},c=(h,s,u)=>v.isLessonCompleted(t,h,s,u),m=(h,s,u)=>v.isLessonBookmarked(t,h,s,u),f=(h,s,u)=>v.getModuleProgress(t,h,s,u),g=(h,s)=>v.getTrackProgress(t,h,s),S=()=>{v.resetProgress(),i(v.initializeProgress())},x=()=>v.exportProgress(),l=h=>{const s=v.importProgress(h);if(s){const u=v.loadProgress();u&&i(u)}return s};return e.jsx(ae.Provider,{value:{progress:t,isLessonCompleted:c,isLessonBookmarked:m,completeLesson:a,toggleBookmark:n,accessLesson:r,getModuleProgress:f,getTrackProgress:g,resetProgress:S,exportProgress:x,importProgress:l},children:o})},ut=()=>{const o=k.useContext(ae);if(!o)throw new Error("useProgress must be used within ProgressProvider");return o},H=({items:o})=>e.jsx("nav",{className:"flex items-center gap-2 text-sm text-gray-400 mb-6","aria-label":"Breadcrumb",children:o.map((t,i)=>e.jsxs(te.Fragment,{children:[i>0&&e.jsx(D,{className:"w-4 h-4"}),t.onClick?e.jsx("button",{onClick:t.onClick,className:"hover:text-white transition-colors focus:outline-none focus:text-white","aria-label":`Go to ${t.label}`,children:t.label}):e.jsx("span",{className:"text-white font-medium","aria-current":"page",children:t.label})]},i))}),ht=()=>{const[o,t]=k.useState(null),[i,a]=k.useState(null),[n,r]=k.useState(null),[c,m]=k.useState(Date.now()),{isLessonCompleted:f,isLessonBookmarked:g,completeLesson:S,toggleBookmark:x,accessLesson:l,getModuleProgress:h,getTrackProgress:s,progress:u}=ut(),w=[{id:"foundations",title:"Bitcoin Foundations",description:"Master the history, economics, and philosophy behind Bitcoin",level:"Beginner",icon:e.jsx(ne,{className:"w-6 h-6"}),gradient:"from-orange-500 to-red-600",modules:F,hours:12},{id:"protocol",title:"Bitcoin Protocol",description:"Deep technical understanding of how Bitcoin actually works",level:"Intermediate",icon:e.jsx(Y,{className:"w-6 h-6"}),gradient:"from-blue-500 to-purple-600",modules:U,hours:24,prereq:"Bitcoin Foundations"},{id:"development",title:"Bitcoin Development",description:"Build applications and tools on the Bitcoin network",level:"Advanced",icon:e.jsx(Y,{className:"w-6 h-6"}),gradient:"from-cyan-500 to-blue-600",modules:K,hours:32,prereq:"Bitcoin Protocol"},{id:"lightning",title:"Lightning Network",description:"Master Layer 2 scaling and payment channel technology",level:"Expert",icon:e.jsx(be,{className:"w-6 h-6"}),gradient:"from-yellow-400 to-orange-500",modules:G,hours:28,prereq:"Bitcoin Development"}],y=w.find(d=>d.id===o);k.useEffect(()=>{n&&i&&o&&(l(o,i.id,n.id),m(Date.now()))},[n==null?void 0:n.id]);const L=()=>{n?r(null):i?a(null):o&&t(null)},M=()=>{if(n&&i&&o){const d=Math.round((Date.now()-c)/6e4);S(o,i.id,n.id,d);const p=i.lessons.findIndex(b=>b.id===n.id);p<i.lessons.length-1?r(i.lessons[p+1]):r(null)}},I=()=>{n&&i&&o&&x(o,i.id,n.id)};if(n&&i){const d=f(o,i.id,n.id),p=g(o,i.id,n.id);return e.jsx("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",children:e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[e.jsx(H,{items:[{label:(y==null?void 0:y.title)||"Track",onClick:()=>{r(null),a(null)}},{label:i.title,onClick:()=>r(null)},{label:n.title}]}),e.jsxs("div",{className:"mb-8 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-orange-600/20 to-purple-600/20 blur-3xl -z-10"}),e.jsxs("div",{className:"bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 lg:p-8",children:[e.jsxs("div",{className:"flex items-start justify-between mb-4",children:[e.jsx("div",{className:"flex-1",children:e.jsx("h1",{className:"text-3xl lg:text-4xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent",children:n.title})}),e.jsx("button",{onClick:I,className:`ml-4 p-3 rounded-lg transition-all ${p?"bg-orange-600 text-white":"bg-gray-700 text-gray-300 hover:bg-gray-600"}`,title:p?"Remove bookmark":"Bookmark this lesson",children:e.jsx($,{className:"w-5 h-5"})})]}),e.jsx("p",{className:"text-gray-400 mb-4 text-lg",children:n.description}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:`px-3 py-1.5 rounded-full text-sm font-medium ${n.difficulty==="beginner"?"bg-green-500/20 text-green-400 border border-green-500/30":n.difficulty==="intermediate"?"bg-blue-500/20 text-blue-400 border border-blue-500/30":"bg-purple-500/20 text-purple-400 border border-purple-500/30"}`,children:n.difficulty.charAt(0).toUpperCase()+n.difficulty.slice(1)}),e.jsxs("span",{className:"text-gray-400 flex items-center gap-1.5 bg-gray-900/50 px-3 py-1.5 rounded-full",children:[e.jsx(z,{className:"w-4 h-4"}),n.duration," minutes"]}),e.jsx("span",{className:"text-gray-400 capitalize bg-gray-900/50 px-3 py-1.5 rounded-full",children:n.type}),d&&e.jsxs("span",{className:"flex items-center gap-1.5 bg-green-500/20 text-green-400 px-3 py-1.5 rounded-full border border-green-500/30",children:[e.jsx(T,{className:"w-4 h-4"}),"Completed"]})]})]})]}),e.jsx("div",{className:"bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 lg:p-12 mb-8 shadow-2xl",children:e.jsx(dt,{content:n.content})}),!d&&e.jsx("div",{className:"mb-8 p-6 bg-gradient-to-r from-orange-600/20 to-purple-600/20 border border-orange-500/30 rounded-xl",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold text-white mb-1",children:"Ready to continue?"}),e.jsx("p",{className:"text-gray-400 text-sm",children:"Mark this lesson as complete to track your progress"})]}),e.jsxs("button",{onClick:M,className:"px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2 font-medium",children:[e.jsx(T,{className:"w-5 h-5"}),"Complete Lesson"]})]})}),n.resources&&n.resources.length>0&&e.jsxs("div",{className:"mb-8",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white mb-4 flex items-center gap-2",children:[e.jsx(q,{className:"w-6 h-6 text-orange-500"}),"Additional Resources"]}),e.jsx("div",{className:"grid gap-3",children:n.resources.map((b,B)=>e.jsx("a",{href:b.url,target:"_blank",rel:"noopener noreferrer",className:"block p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-orange-500/50 hover:bg-gray-800/70 transition-all group",children:e.jsxs("div",{className:"flex items-start justify-between gap-4",children:[e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("h3",{className:"text-white font-semibold group-hover:text-orange-400 transition-colors",children:b.title}),e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-medium ${b.free?"bg-green-500/20 text-green-400":"bg-orange-500/20 text-orange-400"}`,children:b.free?"Free":"Paid"})]}),e.jsx("p",{className:"text-sm text-gray-400 mb-2",children:b.description}),e.jsx("div",{className:"flex items-center gap-3 text-xs text-gray-500",children:e.jsx("span",{className:"capitalize bg-gray-900/50 px-2 py-1 rounded",children:b.type})})]}),e.jsx(ie,{className:"w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors flex-shrink-0"})]})},B))})]}),e.jsx("button",{onClick:L,className:"w-full py-4 rounded-xl font-semibold transition-all bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700",children:"Back to Lessons"})]})})}if(i){const d=h(o,i.id,i.lessons.length);return e.jsx("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",children:e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[e.jsx(H,{items:[{label:(y==null?void 0:y.title)||"Track",onClick:()=>{a(null),t(null)}},{label:i.title}]}),e.jsxs("div",{className:"mb-8 p-6 bg-gray-800/50 border border-gray-700 rounded-xl",children:[e.jsx("h1",{className:"text-2xl font-bold text-white mb-3",children:i.title}),e.jsx("p",{className:"text-gray-300 mb-3",children:i.description}),e.jsxs("div",{className:"flex items-center justify-between gap-4",children:[e.jsx("p",{className:"text-gray-400 text-sm",children:i.estimatedDuration}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("span",{className:"text-gray-400",children:"Progress:"}),e.jsxs("span",{className:"text-orange-400 font-semibold",children:[d,"%"]})]})]}),d>0&&e.jsx("div",{className:"mt-4 h-2 bg-gray-700 rounded-full overflow-hidden",children:e.jsx(P.div,{initial:{width:0},animate:{width:`${d}%`},className:"h-full bg-gradient-to-r from-orange-500 to-orange-600"})})]}),e.jsx("div",{className:"space-y-4",children:i.lessons.map((p,b)=>{const B=f(o,i.id,p.id),C=g(o,i.id,p.id);return e.jsx(P.div,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{delay:b*.05},onClick:()=>r(p),className:"group cursor-pointer bg-gray-800/50 border border-gray-700 rounded-xl p-5 hover:border-orange-500/50 transition-all",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:`p-2 rounded-lg flex-shrink-0 ${B?"bg-green-500/20":"bg-gray-700"}`,children:B?e.jsx(T,{className:"w-5 h-5 text-green-400"}):e.jsx(V,{className:"w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors"})}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-start justify-between gap-4 mb-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-white group-hover:text-orange-400 transition-colors",children:p.title}),C&&e.jsx($,{className:"w-5 h-5 text-orange-400 flex-shrink-0"})]}),e.jsx("p",{className:"text-gray-400 text-sm mb-3",children:p.description}),e.jsxs("div",{className:"flex items-center gap-3 text-xs",children:[e.jsx("span",{className:`px-2 py-1 rounded ${p.difficulty==="beginner"?"bg-green-500/20 text-green-400":p.difficulty==="intermediate"?"bg-blue-500/20 text-blue-400":"bg-purple-500/20 text-purple-400"}`,children:p.difficulty}),e.jsxs("span",{className:"text-gray-500",children:[p.duration," min"]}),e.jsx("span",{className:"text-gray-500 capitalize",children:p.type})]})]})]})},p.id)})})]})})}return y?e.jsx("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",children:e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[e.jsx(H,{items:[{label:y.title,onClick:()=>t(null)},{label:"Modules"}]}),e.jsxs("div",{className:"mb-8",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:`p-4 bg-gradient-to-br ${y.gradient} rounded-xl`,children:y.icon}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-3xl font-bold text-white",children:y.title}),e.jsx("p",{className:"text-gray-400",children:y.description})]})]}),e.jsxs("div",{className:"flex items-center gap-6 text-sm text-gray-400",children:[e.jsx("span",{className:`px-3 py-1 rounded-full ${y.level==="Beginner"?"bg-green-500/20 text-green-400":y.level==="Intermediate"?"bg-blue-500/20 text-blue-400":y.level==="Advanced"?"bg-purple-500/20 text-purple-400":"bg-orange-500/20 text-orange-400"}`,children:y.level}),e.jsxs("span",{children:[y.modules.length," modules"]}),e.jsxs("span",{children:[y.hours,"+ hours"]})]})]}),e.jsx("div",{className:"grid gap-6",children:y.modules.map((d,p)=>{const b=h(y.id,d.id,d.lessons.length);return e.jsx(P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:p*.1},onClick:()=>a(d),className:"group cursor-pointer bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all",children:e.jsxs("div",{className:"flex items-start justify-between",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors",children:d.title}),e.jsx("p",{className:"text-gray-300 mb-4",children:d.description}),e.jsxs("div",{className:"flex items-center gap-4 text-sm text-gray-400",children:[e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx(q,{className:"w-4 h-4"}),e.jsxs("span",{children:[d.lessons.length," lessons"]})]}),e.jsx("span",{children:d.estimatedDuration}),b>0&&e.jsxs("div",{className:"flex items-center gap-1 text-green-400",children:[e.jsx(T,{className:"w-4 h-4"}),e.jsxs("span",{children:[b,"% complete"]})]})]}),b>0&&e.jsx("div",{className:"mt-4",children:e.jsx("div",{className:"h-2 bg-gray-700 rounded-full overflow-hidden",children:e.jsx("div",{className:`h-full bg-gradient-to-r ${y.gradient} transition-all`,style:{width:`${b}%`}})})})]}),e.jsx(D,{className:"w-6 h-6 text-gray-400 group-hover:text-orange-400 group-hover:translate-x-1 transition-all flex-shrink-0 ml-4"})]})},d.id)})})]})}):e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",children:[e.jsxs("div",{className:"relative overflow-hidden",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-orange-600/10 to-purple-600/10"}),e.jsx("div",{className:"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20",children:e.jsxs(P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"text-center",children:[e.jsx("h1",{className:"text-5xl md:text-6xl font-bold text-white mb-6",children:"Master Bitcoin"}),e.jsx("p",{className:"text-xl text-gray-300 mb-4 max-w-3xl mx-auto",children:"A comprehensive, structured curriculum from Bitcoin basics to advanced development"}),e.jsx("p",{className:"text-gray-400 mb-8",children:"Progressive learning paths for everyone - from beginners to expert developers"}),e.jsxs("div",{className:"flex justify-center gap-8 mt-12 flex-wrap",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl font-bold text-orange-500",children:u.totalLessonsCompleted}),e.jsx("div",{className:"text-sm text-gray-400",children:"Lessons Completed"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl font-bold text-orange-500",children:Math.round(u.totalTimeSpent/60)}),e.jsx("div",{className:"text-sm text-gray-400",children:"Hours Learned"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl font-bold text-orange-500",children:u.certificates.length}),e.jsx("div",{className:"text-sm text-gray-400",children:"Certificates"})]})]})]})})]}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20",children:[u.currentLesson&&e.jsx(P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"mb-12 p-6 bg-gradient-to-r from-orange-600/20 to-purple-600/20 border border-orange-500/30 rounded-xl",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-400 mb-1",children:"Continue Learning"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"Resume where you left off"}),e.jsxs("p",{className:"text-gray-300 text-sm mt-1",children:[u.totalLessonsCompleted," lessons completed"]})]}),e.jsxs("button",{onClick:()=>{const{trackId:d,moduleId:p,lessonId:b}=u.currentLesson;t(d);const B=w.find(C=>C.id===d);if(B){const C=B.modules.find(E=>E.id===p);if(C){a(C);const E=C.lessons.find(re=>re.id===b);E&&r(E)}}},className:"px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2",children:[e.jsx(V,{className:"w-5 h-5"}),"Resume"]})]})}),e.jsxs("div",{className:"mb-12",children:[e.jsx("h2",{className:"text-3xl font-bold text-white mb-3",children:"Choose Your Learning Path"}),e.jsx("p",{className:"text-gray-400",children:"Select a track based on your current knowledge level"})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:w.map((d,p)=>{const b=s(d.id,d.modules.length);return e.jsx(P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:p*.1},onClick:()=>t(d.id),className:"group cursor-pointer",children:e.jsxs("div",{className:"bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-all h-full",children:[e.jsx("div",{className:`h-2 bg-gradient-to-r ${d.gradient}`}),e.jsxs("div",{className:"p-6",children:[e.jsxs("div",{className:"flex items-start justify-between mb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:`p-3 bg-gradient-to-br ${d.gradient} rounded-lg`,children:d.icon}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-white group-hover:text-orange-400 transition-colors",children:d.title}),e.jsx("span",{className:`inline-block px-2 py-1 text-xs font-medium rounded-full mt-1 ${d.level==="Beginner"?"bg-green-500/20 text-green-400":d.level==="Intermediate"?"bg-blue-500/20 text-blue-400":d.level==="Advanced"?"bg-purple-500/20 text-purple-400":"bg-orange-500/20 text-orange-400"}`,children:d.level})]})]}),e.jsx(D,{className:"w-6 h-6 text-gray-400 group-hover:text-orange-400 group-hover:translate-x-1 transition-all"})]}),e.jsx("p",{className:"text-gray-300 mb-4",children:d.description}),e.jsxs("div",{className:"flex items-center gap-4 text-sm text-gray-400",children:[e.jsxs("span",{children:[d.modules.length," modules"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx(z,{className:"w-4 h-4"}),d.hours,"+ hours"]})]}),b>0&&e.jsxs("div",{className:"mt-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-gray-400 mb-1",children:[e.jsx("span",{children:"Your Progress"}),e.jsxs("span",{children:[b,"%"]})]}),e.jsx("div",{className:"h-2 bg-gray-700 rounded-full overflow-hidden",children:e.jsx(P.div,{initial:{width:0},animate:{width:`${b}%`},className:`h-full bg-gradient-to-r ${d.gradient}`})})]}),d.prereq&&e.jsx("div",{className:"mt-4 pt-4 border-t border-gray-700",children:e.jsxs("p",{className:"text-xs text-gray-500",children:["Prerequisite: ",d.prereq]})})]})]})},d.id)})}),e.jsxs("div",{className:"mt-16 grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-6 bg-gray-800/30 border border-gray-700 rounded-xl",children:[e.jsx(ge,{className:"w-8 h-8 text-orange-500 mb-3"}),e.jsx("h3",{className:"text-lg font-semibold text-white mb-2",children:"Progressive Learning"}),e.jsx("p",{className:"text-gray-400 text-sm",children:"Each track builds on the previous one, ensuring solid understanding before advancing."})]}),e.jsxs("div",{className:"p-6 bg-gray-800/30 border border-gray-700 rounded-xl",children:[e.jsx(ye,{className:"w-8 h-8 text-orange-500 mb-3"}),e.jsx("h3",{className:"text-lg font-semibold text-white mb-2",children:"Clear Structure"}),e.jsx("p",{className:"text-gray-400 text-sm",children:"No confusion about what to learn next. Follow the path from beginner to expert."})]}),e.jsxs("div",{className:"p-6 bg-gray-800/30 border border-gray-700 rounded-xl",children:[e.jsx(j,{className:"w-8 h-8 text-orange-500 mb-3"}),e.jsx("h3",{className:"text-lg font-semibold text-white mb-2",children:"Industry Standard"}),e.jsx("p",{className:"text-gray-400 text-sm",children:"Curriculum based on best practices from Bitcoin developers and educators worldwide."})]})]})]})]})},mt=()=>{const[o,t]=k.useState(""),[i,a]=k.useState("all"),[n,r]=k.useState("all"),[c,m]=k.useState(!1),[f,g]=k.useState(!1),S=[{id:"all",label:"All Resources",icon:e.jsx(A,{}),color:"bg-purple-500"},{id:"books",label:"Books",icon:e.jsx(X,{}),color:"bg-blue-500"},{id:"courses",label:"Courses",icon:e.jsx(j,{}),color:"bg-green-500"},{id:"documentation",label:"Documentation",icon:e.jsx(Q,{}),color:"bg-yellow-500"},{id:"tools",label:"Tools",icon:e.jsx(ve,{}),color:"bg-red-500"},{id:"videos",label:"Videos",icon:e.jsx(xe,{}),color:"bg-pink-500"},{id:"podcasts",label:"Podcasts",icon:e.jsx(Se,{}),color:"bg-indigo-500"},{id:"community",label:"Community",icon:e.jsx(Pe,{}),color:"bg-orange-500"}],x=k.useMemo(()=>{let s=N;return o&&(s=rt(o)),i!=="all"&&(s=s.filter(u=>u.category===i)),n!=="all"&&(s=s.filter(u=>u.difficulty===n||u.difficulty==="all")),c&&(s=s.filter(u=>u.free)),f&&(s=s.filter(u=>u.featured)),s},[o,i,n,c,f]),l=s=>{const u=S.find(w=>w.id===s);return u?u.icon:e.jsx(Q,{})},h=s=>{switch(s){case"beginner":return"text-green-400";case"intermediate":return"text-yellow-400";case"advanced":return"text-red-400";default:return"text-gray-400"}};return e.jsx("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 lg:p-8",children:e.jsxs("div",{className:"max-w-7xl mx-auto",children:[e.jsxs("div",{className:"text-center mb-8",children:[e.jsxs("h1",{className:"text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3",children:[e.jsx(X,{className:"w-10 h-10 text-orange-500"}),"Bitcoin Resource Library"]}),e.jsx("p",{className:"text-gray-400 text-lg",children:"Curated collection of the best Bitcoin learning resources - all free and open"})]}),e.jsx("div",{className:"mb-6",children:e.jsxs("div",{className:"relative",children:[e.jsx(J,{className:"absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"}),e.jsx("input",{type:"text",placeholder:"Search resources by title, description, or tags...",value:o,onChange:s=>t(s.target.value),className:"w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"})]})}),e.jsxs("div",{className:"bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[e.jsx(fe,{className:"w-5 h-5 text-gray-400"}),e.jsx("h2",{className:"text-lg font-semibold text-white",children:"Filters"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm text-gray-400 mb-2",children:"Category"}),e.jsx("select",{value:i,onChange:s=>a(s.target.value),className:"w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500",children:S.map(s=>e.jsx("option",{value:s.id,children:s.label},s.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm text-gray-400 mb-2",children:"Difficulty"}),e.jsxs("select",{value:n,onChange:s=>r(s.target.value),className:"w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500",children:[e.jsx("option",{value:"all",children:"All Levels"}),e.jsx("option",{value:"beginner",children:"Beginner"}),e.jsx("option",{value:"intermediate",children:"Intermediate"}),e.jsx("option",{value:"advanced",children:"Advanced"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm text-gray-400 mb-2",children:"Options"}),e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsxs("label",{className:"flex items-center text-white cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:c,onChange:s=>m(s.target.checked),className:"mr-2"}),e.jsx(ke,{className:"w-4 h-4 mr-1 text-green-400"}),"Free Only"]}),e.jsxs("label",{className:"flex items-center text-white cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:f,onChange:s=>g(s.target.checked),className:"mr-2"}),e.jsx(A,{className:"w-4 h-4 mr-1 text-yellow-400"}),"Featured Only"]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm text-gray-400 mb-2",children:"Results"}),e.jsxs("div",{className:"bg-gray-700 rounded-lg px-3 py-2 text-center",children:[e.jsx("span",{className:"text-2xl font-bold text-orange-400",children:x.length}),e.jsx("p",{className:"text-xs text-gray-400",children:"resources found"})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-xl p-6 border border-orange-500/30 mb-8",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-4 flex items-center gap-2",children:[e.jsx(j,{className:"w-6 h-6 text-orange-400"}),"Recommended Learning Paths"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:Object.entries(ct).map(([s,u])=>e.jsxs("div",{className:"bg-gray-800/50 rounded-lg p-4",children:[e.jsx("h3",{className:"font-semibold text-white capitalize mb-2",children:s.replace(/([A-Z])/g," $1").trim()}),e.jsxs("p",{className:"text-sm text-gray-400",children:[u.length," resources"]})]},s))})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:x.map((s,u)=>e.jsx(P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:u*.05},className:`bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-orange-500 transition-all ${s.featured?"ring-2 ring-orange-500/50":""}`,children:e.jsxs("div",{className:`p-4 ${s.featured?"bg-gradient-to-r from-orange-500/20 to-yellow-500/20":""}`,children:[e.jsxs("div",{className:"flex items-start justify-between mb-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[l(s.category),s.featured&&e.jsx(A,{className:"w-4 h-4 text-yellow-400 fill-yellow-400"})]}),s.rating&&e.jsxs("div",{className:"flex items-center gap-1 text-yellow-400",children:[e.jsx(A,{className:"w-4 h-4 fill-yellow-400"}),e.jsx("span",{className:"text-sm font-semibold",children:s.rating})]})]}),e.jsx("h3",{className:"text-lg font-bold text-white mb-2",children:s.title}),s.author&&e.jsxs("p",{className:"text-sm text-gray-400 mb-2",children:["by ",s.author]}),e.jsx("p",{className:"text-sm text-gray-300 mb-3",children:s.description}),e.jsxs("div",{className:"flex flex-wrap gap-2 mb-3",children:[e.jsx("span",{className:`px-2 py-1 rounded text-xs font-medium ${h(s.difficulty)} bg-gray-700`,children:s.difficulty}),e.jsx("span",{className:`px-2 py-1 rounded text-xs font-medium ${s.free?"text-green-400 bg-green-500/20":"text-gray-400 bg-gray-700"}`,children:s.free?"Free":"Paid"})]}),e.jsxs("div",{className:"flex flex-wrap gap-1 mb-4",children:[s.tags.slice(0,3).map(w=>e.jsxs("span",{className:"px-2 py-1 bg-gray-700 rounded text-xs text-gray-300 flex items-center gap-1",children:[e.jsx(we,{className:"w-3 h-3"}),w]},w)),s.tags.length>3&&e.jsxs("span",{className:"px-2 py-1 bg-gray-700 rounded text-xs text-gray-400",children:["+",s.tags.length-3]})]}),e.jsxs("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",className:"w-full bg-orange-600 hover:bg-orange-700 text-white rounded-lg px-4 py-2 flex items-center justify-center gap-2 transition-colors",children:["View Resource",e.jsx(ie,{className:"w-4 h-4"})]})]})},s.id))}),x.length===0&&e.jsxs("div",{className:"text-center py-16",children:[e.jsx("div",{className:"text-gray-500 mb-4",children:e.jsx(J,{className:"w-16 h-16 mx-auto"})}),e.jsx("h3",{className:"text-xl font-semibold text-white mb-2",children:"No resources found"}),e.jsx("p",{className:"text-gray-400",children:"Try adjusting your filters or search query"})]}),e.jsx("div",{className:"mt-12 bg-gray-800 rounded-xl p-6 border border-gray-700",children:e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-6 text-center",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-orange-400",children:N.length}),e.jsx("div",{className:"text-sm text-gray-400",children:"Total Resources"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-green-400",children:ot().length}),e.jsx("div",{className:"text-sm text-gray-400",children:"Free Resources"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-yellow-400",children:at().length}),e.jsx("div",{className:"text-sm text-gray-400",children:"Featured"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-blue-400",children:S.length-1}),e.jsx("div",{className:"text-sm text-gray-400",children:"Categories"})]})]})})]})})},gt=()=>{const[o,t]=k.useState("learning"),[i,a]=k.useState(!1),n=[{id:"learning",label:"Learning Hub",icon:e.jsx(Ce,{className:"w-5 h-5"})},{id:"resources",label:"Resources",icon:e.jsx(Te,{className:"w-5 h-5"})}],r=()=>{switch(o){case"resources":return e.jsx(mt,{});case"learning":default:return e.jsx(ht,{})}};return e.jsxs(pt,{children:[e.jsx("header",{className:"bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"flex items-center justify-between h-16",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("button",{onClick:()=>a(!i),className:"lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700",children:e.jsx(Z,{className:"w-6 h-6"})}),e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("div",{className:"w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center",children:e.jsx(ne,{className:"w-6 h-6 text-white"})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl font-bold text-white",children:"Bitcoin Education Hub"}),e.jsx("p",{className:"text-xs text-gray-400",children:"Comprehensive Bitcoin Learning Platform"})]})]})]}),e.jsx("nav",{className:"hidden lg:flex space-x-1",children:n.map(c=>e.jsx("button",{onClick:()=>t(c.id),className:`px-4 py-2 rounded-lg text-sm font-medium transition-all ${o===c.id?"bg-orange-600 text-white shadow-lg":"text-gray-300 hover:text-white hover:bg-gray-700"}`,children:e.jsxs("div",{className:"flex items-center space-x-2",children:[c.icon,e.jsx("span",{children:c.label})]})},c.id))}),e.jsx("div",{className:"lg:hidden",children:e.jsx("button",{onClick:()=>a(!0),className:"p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg",children:e.jsx(Z,{className:"w-6 h-6"})})})]})})}),e.jsx(Ae,{children:i&&e.jsxs(P.div,{initial:{opacity:0,x:-300},animate:{opacity:1,x:0},exit:{opacity:0,x:-300},className:"fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 border-r border-gray-700 lg:hidden",children:[e.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-gray-700",children:[e.jsx("h2",{className:"text-lg font-semibold text-white",children:"Navigation"}),e.jsx("button",{onClick:()=>a(!1),className:"p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg",children:e.jsx(Be,{className:"w-5 h-5"})})]}),e.jsx("nav",{className:"p-4 space-y-2",children:n.map(c=>e.jsxs("button",{onClick:()=>{t(c.id),a(!1)},className:`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${o===c.id?"bg-orange-600 text-white":"text-gray-300 hover:text-white hover:bg-gray-700"}`,children:[c.icon,e.jsx("span",{className:"font-medium",children:c.label})]},c.id))})]})}),e.jsx("main",{className:"relative",children:e.jsx("div",{className:"max-w-7xl mx-auto",children:r()})}),i&&e.jsx(P.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>a(!1),className:"fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"})]})},yt=async()=>{if("serviceWorker"in navigator)try{const o=await navigator.serviceWorker.register("/Bitsacco-Education-Hub/sw.js",{scope:"/Bitsacco-Education-Hub/"});console.log("Service Worker registered successfully:",o),o.addEventListener("updatefound",()=>{const t=o.installing;t&&t.addEventListener("statechange",()=>{t.state==="installed"&&navigator.serviceWorker.controller&&bt()})})}catch(o){console.error("Service Worker registration failed:",o)}},bt=()=>{const o=document.createElement("div");o.className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50",o.innerHTML=`
    <div class="flex items-center space-x-2">
      <span>🔄</span>
      <span>New version available!</span>
      <button onclick="window.location.reload()" class="bg-white text-green-500 px-2 py-1 rounded text-sm">
        Update
      </button>
    </div>
  `,document.body.appendChild(o),setTimeout(()=>{o.parentNode&&o.parentNode.removeChild(o)},1e4)};yt();W.createRoot(document.getElementById("root")).render(e.jsx(te.StrictMode,{children:e.jsx(gt,{})}));
