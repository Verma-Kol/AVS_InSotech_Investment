import React from 'react';

export default function MFProvision({ onNavigate }) {
  return (
    <div>

      {/* RBI Info */}
      <div className="rbi-info-box">
        <div className="rbi-header">
          <span className="rbi-tag">RBI</span>
          <span style={{ fontSize: '11px', fontWeight: 600 }}>
            MTM Provision — AFS Mutual Fund Investments
          </span>
        </div>
        <div className="rbi-text">
          As per RBI guidelines, AFS category investments must be marked-to-market.
          Net depreciation (if any) must be provided in P&L.
        </div>
      </div>

      <div className="alert-banner danger">
        ⚠️ This fund has unrealised loss. Provision required.
      </div>

      <div className="two-col">

        {/* LEFT SIDE */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">📉 Provision Calculation</span>
          </div>

          <div className="card-body">

            <div className="form-grid">

              <div className="form-group">
                <label className="form-label">Folio</label>
                <input className="form-input readonly" value="ABSL/GF/0337" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Scheme</label>
                <input className="form-input readonly" value="Aditya BSL Gilt Fund" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Book Value (₹)</label>
                <input className="form-input readonly" value="₹1,80,07,000" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Market Value (₹)</label>
                <input className="form-input readonly" value="₹1,79,15,290" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Depreciation (₹)</label>
                <input className="form-input readonly" value="₹91,710" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Provision %</label>
                <input className="form-input" defaultValue="100%" />
              </div>

              <div className="form-group">
                <label className="form-label">Provision Amount (₹)</label>
                <input className="form-input readonly" value="₹91,710" readOnly />
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button className="topbar-btn btn-outline" onClick={() => onNavigate('mutual_fund')}>
                Cancel
              </button>
              <button className="topbar-btn btn-danger">
                Create Provision Entry
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">📊 Impact Analysis</span>
          </div>

          <div className="card-body">

            <div style={{ background: 'var(--danger-bg)', padding: '14px', borderRadius: '8px', marginBottom: '12px' }}>
              <div style={{ fontSize: '11px', color: 'var(--danger)' }}>Total MTM Loss</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--danger)' }}>
                ₹91,710
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">P&L Impact</label>
              <input className="form-input readonly" value="Expense (Provision)" readOnly />
            </div>

            <div className="form-group">
              <label className="form-label">Accounting Entry</label>
              <textarea
                className="form-textarea readonly"
                rows="3"
                value={`Dr. Profit & Loss A/c ₹91,710
Cr. Investment Provision A/c ₹91,710`}
                readOnly
              />
            </div>

            <div className="alert-banner info">
              ℹ️ Provision is required only for net depreciation across AFS portfolio.
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}