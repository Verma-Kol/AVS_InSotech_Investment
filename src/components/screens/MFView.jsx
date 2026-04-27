import React from 'react';

export default function MFView({ onNavigate }) {
  return (
    <div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">📊 Mutual Fund Details</span>
          <button className="btn-sm outline" onClick={() => onNavigate('mutual_fund')}>
            ⬅ Back
          </button>
        </div>

        <div className="card-body">

          <div className="two-col">

            {/* LEFT DETAILS */}
            <div>

              <div className="form-group">
                <label className="form-label">Folio Number</label>
                <input className="form-input readonly" value="HDFC/LF/0045" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">AMC</label>
                <input className="form-input readonly" value="HDFC Asset Management" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Scheme</label>
                <input className="form-input readonly" value="HDFC Liquid Fund – Growth" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Fund Type</label>
                <input className="form-input readonly" value="Liquid Fund" readOnly />
              </div>

            </div>

            {/* RIGHT DETAILS */}
            <div>

              <div className="form-group">
                <label className="form-label">Units Held</label>
                <input className="form-input readonly" value="25,847.32" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Avg NAV</label>
                <input className="form-input readonly" value="₹1,280.23" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Current NAV</label>
                <input className="form-input readonly" value="₹1,284.56" readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Market Value</label>
                <input className="form-input readonly" value="₹3,32,10,430" readOnly />
              </div>

            </div>

          </div>

          {/* GAIN LOSS */}
          <div className="card" style={{ marginTop: '16px' }}>
            <div className="card-body">

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Investment Value</span>
                <b>₹3,30,98,000</b>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Current Value</span>
                <b>₹3,32,10,430</b>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Gain / Loss</span>
                <b style={{ color: 'var(--success)' }}>+₹1,12,430</b>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}