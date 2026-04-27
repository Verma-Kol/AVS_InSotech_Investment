import React from 'react';

export default function MFPurchase({ onOpenModal }) {
  return (
    <div>
      <div className="rbi-info-box">
        <div className="rbi-header">
          <span className="rbi-tag">RBI</span>
          <span style={{ fontSize: '11px', fontWeight: 600 }}>
            Mutual Fund Investment — Allowed Categories Only (Liquid / Debt / Gilt)
          </span>
        </div>
        <div className="rbi-text">
          UCBs can invest only in Liquid, Overnight, Gilt, and Debt Mutual Funds.
          Equity / Hybrid funds are strictly prohibited.
        </div>
      </div>

      <div className="alert-banner warning">
        ⚠️ Checker approval required for investment ≥ ₹25 Lakhs
      </div>

      <div className="two-col">
        {/* LEFT FORM */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">➕ New MF Purchase</span>
          </div>

          <div className="card-body">
            <div className="form-grid">

              <div className="form-group">
                <label className="form-label">AMC Name</label>
                <select className="form-select">
                  <option>HDFC AMC</option>
                  <option>SBI Mutual Fund</option>
                  <option>ICICI Prudential</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Scheme</label>
                <select className="form-select">
                  <option>HDFC Liquid Fund</option>
                  <option>SBI Overnight Fund</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Investment Amount (₹)</label>
                <input className="form-input" defaultValue="50,00,000" />
              </div>

              <div className="form-group">
                <label className="form-label">NAV</label>
                <input className="form-input readonly" value="₹1,284.56" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Units (Auto)</label>
                <input className="form-input readonly" value="38,923.42" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Purchase Date</label>
                <input className="form-input" type="date" />
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button className="topbar-btn btn-outline">Save Draft</button>
              <button className="topbar-btn btn-primary" onClick={() => onOpenModal('checker')}>
                Submit ▶
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">📊 Investment Preview</span>
          </div>

          <div className="card-body">
            <div className="alert-banner info">
              Estimated Annual Yield: 7.2%
            </div>

            <div style={{ marginTop: '10px' }}>
              <div style={{ fontSize: '12px' }}>Expected Value (1 Yr)</div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>₹53,60,000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}