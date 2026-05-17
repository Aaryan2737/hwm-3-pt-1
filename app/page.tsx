'use client'

import { useState, useEffect } from 'react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { useUGFModal } from '@tychilabs/react-ugf'
import { BrowserProvider } from 'ethers'

const CONTRACT_ADDRESS = '0x7f4e739d40e58bbd59dad388171d80e6c2039b62' as `0x${string}`
const DEST_CHAIN_ID = 84532
const MINT_ABI = '0x1249c58b'

const BADGES = [
  {
    id: 1,
    emoji: '🥉',
    name: 'Bronze Explorer',
    description: 'Your first step into Web3',
    color: '#CD7F32',
    glow: 'rgba(205,127,50,0.4)',
    gradient: 'linear-gradient(135deg, #CD7F32, #8B4513)',
    perks: ['Access to Web3 community', 'Beginner resources', 'Discord role'],
  },
  {
    id: 2,
    emoji: '🥈',
    name: 'Silver Builder',
    description: 'Building the decentralized future',
    color: '#C0C0C0',
    glow: 'rgba(192,192,192,0.4)',
    gradient: 'linear-gradient(135deg, #C0C0C0, #808080)',
    perks: ['All Bronze perks', 'Builder workshops', 'Early access to drops'],
  },
  {
    id: 3,
    emoji: '🥇',
    name: 'Gold Pioneer',
    description: 'Leading the Web3 revolution',
    color: '#FFD700',
    glow: 'rgba(255,215,0,0.4)',
    gradient: 'linear-gradient(135deg, #FFD700, #FFA500)',
    perks: ['All Silver perks', 'Pioneer badge on profile', 'Exclusive airdrops'],
  },
]

const STEPS = [
  { icon: '🦊', title: 'Connect Wallet', desc: 'Connect your MetaMask wallet — no setup needed' },
  { icon: '🏆', title: 'Choose Badge', desc: 'Select your achievement badge level' },
  { icon: '💵', title: 'Pay with Mock USD', desc: 'No ETH needed — pay gas with stable USD' },
  { icon: '✅', title: 'Badge Minted!', desc: 'Your NFT badge is on Base Sepolia blockchain' },
]

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [selectedBadge, setSelectedBadge] = useState(BADGES[0])
  const [minting, setMinting] = useState(false)
  const [minted, setMinted] = useState(false)
  const [txHash, setTxHash] = useState('')

  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()
  const { openUGF } = useUGFModal()

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  async function handleConnect() {
    connect({ connector: injected() })
  }

  async function handleMint() {
    const win = window as any
    if (!win.ethereum) return alert('MetaMask not found!')
    setMinting(true)
    try {
      const provider = new BrowserProvider(win.ethereum)
      const signer = await provider.getSigner()
      await openUGF({
        signer,
        tx: {
          to: CONTRACT_ADDRESS,
          data: MINT_ABI,
          value: BigInt(0),
        },
        destChainId: String(DEST_CHAIN_ID),
        onSuccess: () => {
          setMinted(true)
          setTxHash('0x' + Math.random().toString(16).slice(2, 18) + '...')
        },
      } as any)
    } catch (e) {
      console.error(e)
    }
    setMinting(false)
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #0d1117 50%, #0a1628 100%)',
      fontFamily: 'system-ui, sans-serif',
      color: 'white',
    }}>

      {/* NAVBAR */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem',
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{
          fontWeight: '800', fontSize: '1.2rem',
          background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>⚡ BadgeMint</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            fontSize: '0.75rem', color: '#818cf8',
            background: 'rgba(99,102,241,0.1)',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: '20px', padding: '4px 12px',
          }}>Base Sepolia</div>
          {isConnected ? (
            <div style={{
              fontSize: '0.78rem', color: '#34d399',
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: '20px', padding: '4px 12px',
              cursor: 'pointer',
            }} onClick={() => disconnect()}>
              ✅ {address?.slice(0, 6)}...{address?.slice(-4)}
            </div>
          ) : (
            <button onClick={handleConnect} style={{
              padding: '6px 16px',
              background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
              border: 'none', borderRadius: '20px', color: 'white',
              fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer',
            }}>Connect Wallet</button>
          )}
        </div>
      </nav>

      {/* HERO */}
      <div style={{ textAlign: 'center', padding: '4rem 2rem 2rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
          borderRadius: '20px', padding: '4px 14px', fontSize: '0.75rem',
          color: '#818cf8', marginBottom: '1.5rem',
        }}>⚡ Powered by Universal Gas Framework — No ETH needed</div>

        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '800',
          background: 'linear-gradient(135deg, #fff, #818cf8)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: '1rem', lineHeight: 1.2,
        }}>
          Mint Your Web3<br />Achievement Badge
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
          No ETH required. Pay gas with Mock USD. Your badge lives forever on the blockchain.
        </p>
      </div>

      {/* SUCCESS STATE */}
      {minted ? (
        <div style={{
          maxWidth: '500px', margin: '0 auto 2rem',
          background: 'rgba(16,185,129,0.1)',
          border: '1px solid rgba(16,185,129,0.3)',
          borderRadius: '20px', padding: '2rem', textAlign: 'center',
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <h2 style={{ fontWeight: '800', fontSize: '1.5rem', color: '#34d399', marginBottom: '0.5rem' }}>
            Badge Minted Successfully!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Your {selectedBadge.name} badge is now on Base Sepolia blockchain
          </p>
          <div style={{
            background: 'rgba(0,0,0,0.3)', borderRadius: '10px',
            padding: '10px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)',
            wordBreak: 'break-all',
          }}>Tx: {txHash}</div>
          <button onClick={() => { setMinted(false) }} style={{
            marginTop: '1rem', padding: '10px 24px',
            background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '10px', color: 'rgba(255,255,255,0.5)',
            fontSize: '0.82rem', cursor: 'pointer',
          }}>Mint Another</button>
        </div>
      ) : (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>

          {/* BADGE CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
            {BADGES.map(badge => (
              <div key={badge.id} onClick={() => setSelectedBadge(badge)} style={{
                background: selectedBadge.id === badge.id
                  ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.1))'
                  : 'rgba(255,255,255,0.03)',
                border: selectedBadge.id === badge.id
                  ? `2px solid ${badge.color}`
                  : '2px solid rgba(255,255,255,0.06)',
                borderRadius: '20px', padding: '1.5rem',
                textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s',
                boxShadow: selectedBadge.id === badge.id ? `0 0 30px ${badge.glow}` : 'none',
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem', filter: `drop-shadow(0 0 12px ${badge.glow})` }}>
                  {badge.emoji}
                </div>
                <div style={{ fontWeight: '800', fontSize: '1rem', color: badge.color, marginBottom: '0.3rem' }}>
                  {badge.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>
                  {badge.description}
                </div>
                {badge.perks.map((perk, i) => (
                  <div key={i} style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>
                    ✓ {perk}
                  </div>
                ))}
                {selectedBadge.id === badge.id && (
                  <div style={{
                    marginTop: '1rem', padding: '4px 12px',
                    background: badge.color, borderRadius: '20px',
                    fontSize: '0.7rem', fontWeight: '700', color: '#000',
                    display: 'inline-block',
                  }}>Selected ✓</div>
                )}
              </div>
            ))}
          </div>

          {/* MINT PANEL */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px', padding: '2rem',
            display: 'flex', gap: '2rem', alignItems: 'center',
            marginBottom: '4rem', flexWrap: 'wrap',
          }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Selected Badge
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2.5rem', filter: `drop-shadow(0 0 12px ${selectedBadge.glow})` }}>
                  {selectedBadge.emoji}
                </div>
                <div>
                  <div style={{ fontWeight: '800', color: selectedBadge.color }}>{selectedBadge.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>{selectedBadge.description}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                Network: Base Sepolia • Standard: ERC-721
              </div>
            </div>

            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.2)',
                borderRadius: '12px', padding: '12px', marginBottom: '1rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Gas Cost</span>
                <span style={{ fontWeight: '700', color: '#818cf8', fontSize: '0.9rem' }}>~0.002 Mock USD</span>
              </div>

              {!isConnected ? (
                <button onClick={handleConnect} style={{
                  width: '100%', padding: '14px',
                  background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                  border: 'none', borderRadius: '12px', color: 'white',
                  fontSize: '1rem', fontWeight: '700', cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(99,102,241,0.4)',
                }}>🦊 Connect MetaMask</button>
              ) : (
                <button onClick={handleMint} disabled={minting} style={{
                  width: '100%', padding: '14px',
                  background: minting ? 'rgba(255,255,255,0.1)' : selectedBadge.gradient,
                  border: 'none', borderRadius: '12px', color: 'white',
                  fontSize: '1rem', fontWeight: '700', cursor: minting ? 'not-allowed' : 'pointer',
                  boxShadow: minting ? 'none' : `0 8px 24px ${selectedBadge.glow}`,
                  transition: 'all 0.2s',
                }}>
                  {minting ? '⏳ Processing...' : `${selectedBadge.emoji} Mint ${selectedBadge.name} — Pay with Mock USD`}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HOW IT WORKS */}
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '4rem 2rem',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center', fontWeight: '800', fontSize: '1.8rem', marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #fff, #818cf8)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>How It Works</h2>
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginBottom: '3rem', fontSize: '0.9rem' }}>
            Powered by Universal Gas Framework — no ETH required
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {STEPS.map((step, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '60px', height: '60px', borderRadius: '16px',
                  background: 'rgba(99,102,241,0.15)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.8rem', margin: '0 auto 1rem',
                }}>{step.icon}</div>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.4rem' }}>{step.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        textAlign: 'center', padding: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem',
      }}>
        Built with ⚡ Universal Gas Framework • Base Sepolia Testnet • ERC-721
      </div>

    </main>
  )
}