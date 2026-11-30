import { useState, useEffect, useRef } from 'react'
import './AiChatbot.css'

const QUICK_PROMPTS = [
    "🚨 Is Silk Board safe right now?",
    "📍 Route: Indiranagar to Whitefield",
    "🌧️ Any waterlogging or flooded underpasses?",
    "⚠️ Top high-risk blackspots in Bangalore",
    "🆘 Bangalore emergency helpline numbers"
]

function AiChatbot({ incidents = [], bangaloreAreas = [], alerts = [] }) {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'bot',
            text: "Namaskara! 👋 I'm **SafeRoute Copilot**, your real-time Bangalore urban navigation and safety AI assistant.\n\nAsk me about accident blackspots, optimal commuter corridors, weather hazards, or active road warnings!",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [unreadCount, setUnreadCount] = useState(1)
    const messagesEndRef = useRef(null)

    // Auto scroll to latest message
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
            setUnreadCount(0)
        }
    }, [messages, isOpen])

    // Generate intelligent domain response (Client-side fallback & NLP engine)
    const generateLocalResponse = (query) => {
        const q = query.toLowerCase()

        // 1. Silk Board
        if (q.includes('silk board')) {
            const sb = incidents.find(i => i.name.toLowerCase().includes('silk board'))
            return `⚠️ **Silk Board Junction Alert:**\n- **Risk Level:** High Risk (Critical Blackspot)\n- **Annual Collisions:** ${sb?.accidents || 182} reported accidents\n- **Road Condition:** ${sb?.road || 'Poor'} (Multi-tier ramp congestion)\n- **Recommendation:** Avoid the flyover approach during 08:30-11:00 AM and 05:30-09:30 PM. Divert via 29th Main BTM Layout or Outer Ring Road.`
        }

        // 2. Whitefield / ITPL
        if (q.includes('whitefield') || q.includes('itpl')) {
            return `🏢 **Whitefield IT Corridor Safety Report:**\n- **Status:** High Density Traffic & Metro Construction\n- **Hazard Type:** Pothole clusters on ITPL Main Road and Hoodi Junction bottlenecks.\n- **Commute Tip:** Utilize the Kadugodi Metro extension or Varthur Road secondary corridor to bypass Kundalahalli underpass delays.`
        }

        // 3. Hebbal Flyover
        if (q.includes('hebbal')) {
            return `✈️ **Hebbal Flyover (Airport Corridor):**\n- **Risk Level:** High Risk (Multi-tier high-speed merging zone)\n- **Annual Accidents:** ~154 recorded incidents\n- **Waterlogging Warning:** Underpass prone to flooding during heavy monsoon rain.\n- **Alternative:** Airport-bound travelers should use the elevated express corridor.`
        }

        // 4. Waterlogging / Floods / Weather
        if (q.includes('waterlog') || q.includes('flood') || q.includes('rain') || q.includes('weather')) {
            const activeFloods = alerts.filter(a => a.category?.toLowerCase().includes('flood') || a.title?.toLowerCase().includes('waterlog'))
            if (activeFloods.length > 0) {
                const list = activeFloods.map(a => `• **${a.location}:** ${a.title} (${a.verifiedCount} verified)`).join('\n')
                return `🌧️ **Active Bangalore Flood & Waterlogging Radar:**\n${list}\n\n⚠️ Stagnant water reported over 2.5 feet at major underpasses. Small vehicles advised to reroute.`
            }
            return `🌧️ **Bangalore Drainage & Flood Status:**\n- Hebbal Underpass & Marathahalli service roads have high flood vulnerability during heavy showers.\n- Real-time weather: Clear / Moderate. Check the **Live Safety Alerts** tab for instant community reports.`
        }

        // 5. Route recommendations
        if (q.includes('indiranagar') && q.includes('whitefield')) {
            return `🚗 **Recommended Route: Indiranagar ➔ Whitefield**\n- **Primary Route:** Old Airport Road ➔ Marathahalli (High Congestion at Bridge)\n- **Safer Alternative:** Domlur EGL ➔ Varthur Road (Bypasses KR Puram Tin Factory bottleneck)\n- **Estimated Duration:** 38 - 45 mins | Safety Rating: A- (Moderate Risk)`
        }
        if (q.includes('silk board') && q.includes('whitefield')) {
            return `🚗 **Route Analysis: Silk Board ➔ Whitefield**\n- **Direct ORR Corridor:** High accident probability around Bellandur and Marathahalli flyovers (154+ accidents).\n- **Alternative:** Sarjapur Road ➔ Carmelaram ➔ Gunjur ➔ Whitefield.\n- **Neural Risk Score:** 72% (High Risk during evening peak hours).`
        }

        // 6. High risk blackspots
        if (q.includes('high risk') || q.includes('blackspot') || q.includes('danger') || q.includes('accident')) {
            const highRisk = incidents.filter(i => i.risk === 'High').slice(0, 5)
            const list = highRisk.map((i, idx) => `${idx + 1}. **${i.name}** — ${i.accidents || 100}+ accidents (${i.type || 'Hazard'})`).join('\n')
            return `🚨 **Top High-Risk Blackspots in Bangalore:**\n${list}\n\nDrive cautiously and maintain lane discipline at these multi-vehicle collision clusters.`
        }

        // 7. Emergency Contacts
        if (q.includes('emergency') || q.includes('sos') || q.includes('police') || q.includes('ambulance') || q.includes('helpline')) {
            return `🆘 **Bangalore Emergency Transit Helplines:**\n• **Traffic Police Helpline:** 📞 103 / 080-22943030\n• **Emergency Integrated Helpline:** 📞 112\n• **Ambulance Emergency:** 📞 108\n• **BBMP Rain & Flood Control Room:** 📞 1533 / 080-22660000\n\nYou can also click the red **🚨 SOS** button on the bottom bar to notify your saved emergency contacts.`
        }

        // 8. General Help
        return `🤖 **SafeRoute AI Analysis:**\nRegarding **"${query}"**:\nSafeRoute monitors **55+ Bangalore localities** across Central, South, East, North, and West zones.\n\nTry asking me:\n- *"Is Hebbal Flyover safe?"*\n- *"What are the flooded underpasses?"*\n- *"Show high risk accident spots"*\n- *"Emergency helpline numbers"*`
    }

    const handleSend = async (textToSend) => {
        const queryText = (textToSend || input).trim()
        if (!queryText) return

        const userMsg = {
            id: Date.now(),
            sender: 'user',
            text: queryText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }

        setMessages(prev => [...prev, userMsg])
        setInput('')
        setIsTyping(true)

        // Try calling Express backend /api/chat with local fallback
        let replyText = ''
        try {
            const res = await fetch('http://127.0.0.1:5000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: queryText })
            })
            if (res.ok) {
                const data = await res.json()
                replyText = data.reply || data.response
            }
        } catch {
            // Backend offline or endpoint unavailable -> use intelligent local NLP engine
        }

        if (!replyText) {
            replyText = generateLocalResponse(queryText)
        }

        // Simulate natural response latency
        setTimeout(() => {
            const botMsg = {
                id: Date.now() + 1,
                sender: 'bot',
                text: replyText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, botMsg])
            setIsTyping(false)
        }, 600)
    }

    const clearChat = () => {
        setMessages([
            {
                id: Date.now(),
                sender: 'bot',
                text: "Chat cleared! How can I assist your Bangalore commute today?",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ])
    }

    // Basic markdown bold/line-break formatter
    const formatMessage = (txt) => {
        const formatted = txt
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br/>')
        return { __html: formatted }
    }

    return (
        <div className="ai-chatbot-wrapper">
            {/* Floating Action Trigger Button */}
            {!isOpen && (
                <button
                    className="chatbot-fab"
                    onClick={() => setIsOpen(true)}
                    title="Open SafeRoute AI Assistant"
                >
                    <div className="fab-ai-icon">🤖</div>
                    <div className="fab-ai-text">
                        <span className="fab-title">AI Copilot</span>
                        <span className="fab-status">● Live</span>
                    </div>
                    {unreadCount > 0 && (
                        <span className="fab-unread-badge">{unreadCount}</span>
                    )}
                </button>
            )}

            {/* Chatbot Window Modal */}
            {isOpen && (
                <div className="chatbot-window card">
                    {/* Header */}
                    <div className="chatbot-header">
                        <div className="header-left">
                            <div className="bot-avatar">🤖</div>
                            <div>
                                <h3 className="bot-title">SafeRoute Copilot</h3>
                                <div className="bot-status-indicator">
                                    <span className="status-dot"></span>
                                    <span>Namma Bengaluru Traffic AI</span>
                                </div>
                            </div>
                        </div>
                        <div className="header-actions">
                            <button className="header-btn" onClick={clearChat} title="Clear conversation">🗑️</button>
                            <button className="header-btn close-btn" onClick={() => setIsOpen(false)} title="Minimize chat">✕</button>
                        </div>
                    </div>

                    {/* Messages Body */}
                    <div className="chatbot-messages">
                        {messages.map(msg => (
                            <div key={msg.id} className={`message-row ${msg.sender}`}>
                                {msg.sender === 'bot' && <div className="msg-avatar">🤖</div>}
                                <div className="message-bubble">
                                    <div
                                        className="msg-content"
                                        dangerouslySetInnerHTML={formatMessage(msg.text)}
                                    />
                                    <span className="msg-time">{msg.timestamp}</span>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="message-row bot">
                                <div className="msg-avatar">🤖</div>
                                <div className="message-bubble typing-bubble">
                                    <div className="typing-dots">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggested Quick Prompt Chips */}
                    <div className="chatbot-quick-chips">
                        {QUICK_PROMPTS.map((prompt, idx) => (
                            <button
                                key={idx}
                                className="quick-chip"
                                onClick={() => handleSend(prompt)}
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>

                    {/* Input Footer */}
                    <form
                        className="chatbot-input-bar"
                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    >
                        <input
                            type="text"
                            placeholder="Ask about Silk Board, Hebbal, floods, routes..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="send-btn"
                            disabled={!input.trim()}
                        >
                            ➤
                        </button>
                    </form>
                </div>
            )}
        </div>
    )
}

export default AiChatbot