import React, { useState } from 'react';

// export default function MutualFund({ onOpenModal }) {
export default function MutualFund({ onOpenModal, onNavigate }){
  const [activeTab, setActiveTab] = useState('mf-portfolio');

  const tabs = [
    { id: 'mf-portfolio', label: '📂 MF Portfolio' },
    { id: 'mf-new', label: '➕ New Purchase' },
    { id: 'mf-redeem', label: '💸 Redemption' },
    { id: 'mf-nav', label: '📊 NAV History' },
    { id: 'mf-div', label: '💰 Dividend / IDCW' },
  ];

  return (
    <div>
      <div className="rbi-info-box">
        <div className="rbi-header">
          <span className="rbi-tag">RBI CIRCULAR</span>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--navy)' }}>UCB Investment in Mutual Funds — Master Circular UBD.BPD.(PCB)/MC.No.4 | SEBI AMFI Guidelines</span>
        </div>
        <div className="rbi-text">UCBs may invest in Mutual Funds (Liquid/Debt/Gilt categories ONLY) subject to: (1) Annual Board-approved Investment Policy specifically permitting MF, (2) Investment only in SEBI-registered AMCs, (3) Only Liquid, Ultra-Short, Gilt, and Short-term debt funds permitted, (4) NO equity/hybrid/sectoral funds. (5) MF investment to be treated as AFS. NAV-based MTM quarterly. (6) Redemption proceeds to savings/current account only.</div>
      </div>

      <div className="alert-banner info">ℹ️ Board Resolution No. BOM/2026/INV/04 dt. 01-Apr-2026 — MF investment up to ₹10 Crore approved for FY 2026-27.</div>

      <div className="report-cards-5">
        <div className="report-card"><div className="rc-label">Total MF Investment</div><div className="rc-value">₹8.76 Cr</div></div>
        <div className="report-card"><div className="rc-label">Current Market Value</div><div className="rc-value" style={{ color: 'var(--success)' }}>₹8.92 Cr</div></div>
        <div className="report-card"><div className="rc-label">Unrealised Gain</div><div className="rc-value" style={{ color: 'var(--success)' }}>+₹16.0 L</div></div>
        <div className="report-card"><div className="rc-label">Board Approved Limit</div><div className="rc-value">₹10.00 Cr</div></div>
        <div className="report-card"><div className="rc-label">Available Headroom</div><div className="rc-value" style={{ color: 'var(--navy)' }}>₹1.24 Cr</div></div>
      </div>

      <div className="tab-bar">
        {tabs.map(tab => (
          <div key={tab.id} className={`tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </div>
        ))}
      </div>

      {/* MF Portfolio Tab */}
      {activeTab === 'mf-portfolio' && (
        <div>
          <div className="live-rate-box" style={{ marginBottom: '14px' }}>
            <div className="lr-title">📡 Today's NAV — Live (as per AMFI)</div>
            <div className="lr-grid">
              <div className="lr-item"><div className="lr-label">HDFC Liquid Fund</div><div className="lr-rate">₹1,284.56</div><div className="lr-change lr-up">▲ +0.018%</div></div>
              <div className="lr-item"><div className="lr-label">SBI Overnight Fund</div><div className="lr-rate">₹1,142.33</div><div className="lr-change lr-up">▲ +0.017%</div></div>
              <div className="lr-item"><div className="lr-label">Aditya BSL Gilt Fund</div><div className="lr-rate">₹54.82</div><div className="lr-change lr-down">▼ -0.12%</div></div>
              <div className="lr-item"><div className="lr-label">ICICI Pru Short Term</div><div className="lr-rate">₹51.34</div><div className="lr-change lr-flat">→ 0.00%</div></div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">📂 Mutual Fund Holdings</span>
              <button className="btn-sm gold">Export Statement</button>
              {/* <button className="btn-sm purple" onClick={() => setActiveTab('mf-new')}>+ Purchase</button> */}
              <button className="btn-sm purple" onClick={() => onNavigate('mf_purchase')}>+ Purchase</button>
            </div>
            <div className="card-body" style={{ padding: 0 }}>
              <table className="data-table">
                <thead>
                  <tr><th>Folio No.</th><th>AMC / Scheme Name</th><th>Fund Type</th><th>Units Held</th><th>Avg. Cost NAV</th><th>Purchase Amt (₹)</th><th>Current NAV</th><th>Market Value (₹)</th><th>Gain/(Loss)</th><th>Classification</th><th>Action</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td>HDFC/LF/0045</td><td><b>HDFC Liquid Fund – Growth</b></td><td><span className="badge active">Liquid</span></td>
                    <td>25,847.32</td><td>₹1,280.23</td><td>₹3,30,98,000</td><td>₹1,284.56</td><td>₹3,32,10,430</td>
                    <td style={{ color: 'var(--success)' }}>+₹1,12,430</td><td><span className="badge afs">AFS</span></td>
                    <td><div style={{ display: 'flex', gap: '4px' }}><button className="btn-sm gold" onClick={() => onOpenModal('mfRedeem')}>Redeem</button><button className="btn-sm outline"onClick={() => onNavigate('mf_view')}>View</button></div></td>
                  </tr>
                  <tr>
                    <td>SBI/ONF/1122</td><td><b>SBI Overnight Fund – Growth</b></td><td><span className="badge active">Overnight</span></td>
                    <td>17,510.44</td><td>₹1,141.00</td><td>₹1,99,76,000</td><td>₹1,142.33</td><td>₹2,00,09,580</td>
                    <td style={{ color: 'var(--success)' }}>+₹33,580</td><td><span className="badge afs">AFS</span></td>
                    <td><div style={{ display: 'flex', gap: '4px' }}><button className="btn-sm gold" onClick={() => onOpenModal('mfRedeem')}>Redeem</button><button className="btn-sm outline"onClick={() => onNavigate('mf_view')}>
  View
</button></div></td>
                  </tr>
                  <tr>
                    <td>ABSL/GF/0337</td><td><b>Aditya BSL Gilt Fund – Growth</b></td><td><span className="badge htm">Gilt</span></td>
                    <td>3,28,640.18</td><td>₹55.10</td><td>₹1,80,07,000</td><td>₹54.82</td><td>₹1,79,15,290</td>
                    <td style={{ color: 'var(--danger)' }}>-₹91,710</td><td><span className="badge afs">AFS</span></td>
                    <td><div style={{ display: 'flex', gap: '4px' }}><button className="btn-sm danger" onClick={() => onNavigate('mf_provision')}>
  Provision
</button><button className="btn-sm outline"onClick={() => onNavigate('mf_view')}>
  View
</button></div></td>
                  </tr>
                  <tr>
                    <td>ICICI/ST/2281</td><td><b>ICICI Pru Short Term Fund</b></td><td><span className="badge cd">Short Debt</span></td>
                    <td>2,66,050.00</td><td>₹51.10</td><td>₹1,35,98,000</td><td>₹51.34</td><td>₹1,36,62,000</td>
                    <td style={{ color: 'var(--success)' }}>+₹64,000</td><td><span className="badge afs">AFS</span></td>
                    <td><div style={{ display: 'flex', gap: '4px' }}><button className="btn-sm gold" onClick={() => onOpenModal('mfRedeem')}>Redeem</button><button className="btn-sm outline">View</button></div></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="two-col">
            <div className="card">
              <div className="card-header"><span className="card-title">🏦 Board Limit Utilization — MF</span></div>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}><span>Board Approved Limit</span><b>₹10.00 Cr</b></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}><span>Current Investment (Cost)</span><b>₹8.76 Cr</b></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '10px' }}><span>Available Headroom</span><b style={{ color: 'var(--success)' }}>₹1.24 Cr</b></div>
                <div className="progress-bar"><div className="progress-fill fill-purple" style={{ width: '87.6%' }}></div></div>
                <div style={{ fontSize: '10px', color: 'var(--purple)', marginTop: '4px' }}>87.6% of board limit utilized</div>
                <div className="rbi-info-box" style={{ marginTop: '12px' }}>
                  <div className="rbi-header"><span className="rbi-tag">RBI</span><span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--navy)' }}>Permitted Fund Categories for UCBs</span></div>
                  <div className="rbi-text">✅ Liquid Fund | ✅ Overnight Fund | ✅ Gilt Fund | ✅ Short-Term Debt Fund | ❌ Equity/Hybrid/ELSS/Thematic NOT permitted</div>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">📊 MF Portfolio Allocation</span></div>
              <div className="card-body">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '3px' }}><span>HDFC Liquid Fund</span><b>37.7%</b></div><div className="progress-bar"><div className="progress-fill fill-navy" style={{ width: '37.7%' }}></div></div></div>
                  <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '3px' }}><span>SBI Overnight Fund</span><b>22.8%</b></div><div className="progress-bar"><div className="progress-fill fill-gold" style={{ width: '22.8%' }}></div></div></div>
                  <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '3px' }}><span>Aditya BSL Gilt Fund</span><b>20.5%</b></div><div className="progress-bar"><div className="progress-fill fill-purple" style={{ width: '20.5%' }}></div></div></div>
                  <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '3px' }}><span>ICICI Pru Short Term</span><b>15.5%</b></div><div className="progress-bar"><div className="progress-fill fill-teal" style={{ width: '15.5%' }}></div></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MF New Purchase Tab */}
      {activeTab === 'mf-new' && (
        <div>
          <div className="alert-banner warning">⚠️ Checker approval required for MF purchases ≥ ₹25 Lakhs. Board limit: ₹10 Cr (Available: ₹1.24 Cr)</div>
          <div className="two-col">
            <div className="card">
              <div className="card-header"><span className="card-title">➕ New MF Purchase Entry</span></div>
              <div className="card-body">
                <div className="form-section">
                  <div className="form-section-title">Fund Selection</div>
                  <div className="form-grid">
                    <div className="form-group"><label className="form-label">AMC Name <span className="req">*</span> <span className="rbi-note">SEBI REGD</span></label>
                      <select className="form-select"><option>-- Select SEBI Registered AMC --</option><option defaultValue>HDFC Asset Management Co. Ltd.</option><option>SBI Funds Management Pvt. Ltd.</option><option>Aditya Birla Sun Life AMC Ltd.</option><option>ICICI Prudential AMC Ltd.</option><option>Nippon India MF</option></select>
                    </div>
                    <div className="form-group"><label className="form-label">Scheme Name <span className="req">*</span></label>
                      <select className="form-select"><option>HDFC Liquid Fund – Direct Growth</option><option>HDFC Overnight Fund</option><option>HDFC Gilt Fund</option></select>
                    </div>
                    <div className="form-group"><label className="form-label">Fund Category <span className="rbi-note">RBI PERMITTED</span></label>
                      <select className="form-select"><option>Liquid Fund</option><option>Overnight Fund</option><option>Gilt Fund (Short/Long)</option><option>Short Duration Debt Fund</option></select>
                      <div className="form-hint rbi">ℹ️ Equity / Hybrid / ELSS / Sectoral — NOT permitted for UCBs</div>
                    </div>
                    <div className="form-group"><label className="form-label">Plan Type</label>
                      <select className="form-select"><option>Direct Plan – Growth</option><option>Direct Plan – IDCW (Payout)</option></select>
                    </div>
                    <div className="form-group"><label className="form-label">AMFI Scheme Code</label><input className="form-input" defaultValue="119533" /></div>
                    <div className="form-group"><label className="form-label">ISIN</label><input className="form-input" defaultValue="INF179KB1ET0" /></div>
                  </div>
                </div>
                <div className="form-section">
                  <div className="form-section-title">Investment Amount</div>
                  <div className="form-grid">
                    <div className="form-group"><label className="form-label">Investment Amount (₹) <span className="req">*</span></label><input className="form-input" defaultValue="50,00,000" /></div>
                    <div className="form-group"><label className="form-label">Purchase Date <span className="req">*</span></label><input className="form-input" type="date" defaultValue="2026-04-15" /></div>
                    <div className="form-group"><label className="form-label">Applicable NAV (₹)</label><input className="form-input readonly" defaultValue="₹1,284.56 (T+1 Liquid)" readOnly /></div>
                    <div className="form-group"><label className="form-label">Estimated Units</label><input className="form-input readonly" defaultValue="38,923.42" readOnly /><div className="form-hint">Based on today's NAV</div></div>
                    <div className="form-group"><label className="form-label">Settlement Mode</label><select className="form-select"><option>RTGS / NEFT</option><option>Cheque</option></select></div>
                    <div className="form-group"><label className="form-label">Investment Classification</label><select className="form-select"><option>AFS – Available for Sale</option></select><div className="form-hint rbi">MF investments to be classified as AFS per RBI</div></div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <button className="topbar-btn btn-outline">Save Draft</button>
                  <button className="topbar-btn btn-primary" onClick={() => onOpenModal('checker')}>Submit for Checker ▶</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">🔍 Pre-Purchase Compliance Check</span></div>
              <div className="card-body">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { ok: true, title: '✅ Fund Category Permitted', sub: 'Liquid Fund — RBI UCB approved category' },
                    { ok: true, title: '✅ AMC is SEBI Registered', sub: 'HDFC AMC — SEBI Regn. MF/015/98' },
                    { ok: true, title: '✅ Board Limit Available', sub: '₹1.24 Cr headroom | This purchase ₹0.50 Cr' },
                    { ok: true, title: '✅ Investment Policy Valid', sub: 'Board approved — valid till 31-Mar-2027' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', background: 'var(--success-bg)', borderRadius: '7px' }}>
                      <div><div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--success)' }}>{item.title}</div><div style={{ fontSize: '10px', color: 'var(--gray-400)' }}>{item.sub}</div></div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', background: 'var(--warning-bg)', borderRadius: '7px' }}>
                    <div><div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--warning)' }}>⚠️ Checker Required</div><div style={{ fontSize: '10px', color: 'var(--gray-400)' }}>Amount ≥ ₹25 Lakh — Dual control mandatory</div></div>
                  </div>
                </div>
                <div style={{ marginTop: '14px', background: 'var(--navy)', borderRadius: '8px', padding: '14px' }}>
                  <div style={{ color: 'rgba(255,255,255,.5)', fontSize: '10px', textTransform: 'uppercase', marginBottom: '6px' }}>Expected Income — HDFC Liquid (Annualized)</div>
                  <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: '24px', color: 'var(--gold)' }}>₹3,72,500</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,.5)' }}>On ₹50L @ 7.45% for 1 year</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MF Redemption Tab */}
      {activeTab === 'mf-redeem' && (
        <div>
          <div className="alert-banner info">ℹ️ Liquid Fund redemption proceeds credited by T+1. Gilt/Debt funds T+2. Proceeds must be credited to bank's own account only.</div>
          <div className="two-col">
            <div className="card">
              <div className="card-header"><span className="card-title">💸 Redemption Request</span></div>
              <div className="card-body">
                <div className="form-grid">
                  <div className="form-group"><label className="form-label">Select Folio <span className="req">*</span></label><select className="form-select"><option>HDFC/LF/0045 – HDFC Liquid Fund</option><option>SBI/ONF/1122 – SBI Overnight</option></select></div>
                  <div className="form-group"><label className="form-label">Redemption Type</label><select className="form-select"><option>Amount Based</option><option>Units Based</option><option>Full Redemption</option></select></div>
                  <div className="form-group"><label className="form-label">Redemption Amount (₹)</label><input className="form-input" defaultValue="50,00,000" /></div>
                  <div className="form-group"><label className="form-label">Units to Redeem (Auto)</label><input className="form-input readonly" defaultValue="38,923.42" readOnly /></div>
                  <div className="form-group"><label className="form-label">Applicable NAV (₹)</label><input className="form-input readonly" defaultValue="₹1,284.56" readOnly /></div>
                  <div className="form-group"><label className="form-label">Redemption Date</label><input className="form-input" type="date" defaultValue="2026-04-15" /></div>
                  <div className="form-group"><label className="form-label">Credit Account</label><select className="form-select"><option>RBL Bank – 409000907555</option></select><div className="form-hint rbi">Proceeds to own bank account only (RBI norm)</div></div>
                  <div className="form-group"><label className="form-label">Reason for Redemption <span className="req">*</span></label><select className="form-select"><option>Liquidity Requirement</option><option>SLR Maintenance</option><option>Better Yield Reinvestment</option><option>Limit Rebalancing</option></select></div>
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '14px' }}>
                  <button className="topbar-btn btn-outline">Cancel</button>
                  <button className="topbar-btn btn-primary" onClick={() => onOpenModal('checker')}>Submit Redemption Request</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">📊 Redemption Impact</span></div>
              <div className="card-body">
                <div style={{ background: 'var(--navy)', borderRadius: '8px', padding: '14px', marginBottom: '14px' }}>
                  <div style={{ color: 'rgba(255,255,255,.5)', fontSize: '10px', textTransform: 'uppercase', marginBottom: '4px' }}>Estimated Redemption Value</div>
                  <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: '26px', color: 'var(--gold)' }}>₹50,01,122</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,.5)' }}>After exit load (Nil — Liquid Fund)</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '8px', background: 'var(--gray-50)', borderRadius: '6px' }}><span>Gain on Redemption</span><b style={{ color: 'var(--success)' }}>+₹1,122</b></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '8px', background: 'var(--gray-50)', borderRadius: '6px' }}><span>Exit Load</span><b>Nil (Held &gt; 7 days)</b></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '8px', background: 'var(--gray-50)', borderRadius: '6px' }}><span>TDS (if applicable)</span><b>Nil (Bank entity)</b></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '8px', background: 'var(--info-bg)', borderRadius: '6px' }}><span>Credit Expected</span><b style={{ color: 'var(--info)' }}>T+1 (16-Apr-2026)</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NAV History Tab */}
      {activeTab === 'mf-nav' && (
        <div className="card"><div className="card-body" style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>NAV History charts — 30d/90d/1Y trend for all held schemes (Integration with AMFI NAV feed)</div></div>
      )}

      {/* Dividend Tab */}
      {activeTab === 'mf-div' && (
        <div className="card"><div className="card-body" style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>Dividend / IDCW receipts log — payout credited, reinvested units tracking</div></div>
      )}
    </div>
  );
}
