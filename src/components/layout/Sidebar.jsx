import { 
  BarChart3, ShieldCheck, PlusCircle, Briefcase, Landmark, Building2, 
  LineChart, PhoneCall, FileText, Clock, CircleDollarSign, 
  TrendingDown, Repeat, RefreshCcw, Target, Receipt, 
  ClipboardList, Search, Settings 
} from 'lucide-react';

const navSections = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', icon: BarChart3, text: 'Dashboard' },
      { id: 'compliance', icon: ShieldCheck, text: 'SLR / CRR Compliance' },
    ]
  },
  {
    label: 'Investment Entry',
    items: [
      { id: 'new_investment', icon: PlusCircle, text: 'New Investment' },
      { id: 'portfolio', icon: Briefcase, text: 'Portfolio Management' },
    ]
  },
  {
    label: 'Market Instruments',
    items: [
      { id: 'gsec', icon: Landmark, text: 'G-Sec / SDL / T-Bills' },
      { id: 'fd_bonds', icon: Building2, text: 'FD & Bonds' },
      { id: 'mutual_fund', icon: LineChart, text: 'Mutual Funds' },
      { id: 'call_money', icon: PhoneCall, text: 'Call / Notice Money' },
      { id: 'cp_cd', icon: FileText, text: 'CP / CD Market' },
    ]
  },
  {
    label: 'Operations',
    items: [
      { id: 'maturity', icon: Clock, text: 'Maturity Tracker', badge: '7' },
      { id: 'interest', icon: CircleDollarSign, text: 'Interest & Income' },
      { id: 'valuation', icon: TrendingDown, text: 'Valuation (MTM)' },
      { id: 'transfer', icon: Repeat, text: 'Category Transfer' },
      { id: 'renewal', icon: RefreshCcw, text: 'FD / CP Renewal' },
    ]
  },
  {
    label: 'Limits & Control',
    items: [
      { id: 'limits', icon: Target, text: 'Investment Limits' },
      { id: 'dealslip', icon: Receipt, text: 'Deal Slips' },
    ]
  },
  {
    label: 'Reports & Audit',
    items: [
      { id: 'reports', icon: ClipboardList, text: 'Reports' },
      { id: 'rbi_returns', icon: Landmark, text: 'RBI Returns' },
      { id: 'audit', icon: Search, text: 'Audit Trail' },
      { id: 'master', icon: Settings, text: 'Masters' },
    ]
  },
];

export default function Sidebar({ activeScreen, onNavigate }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className="brand">AVS InSoTech</div>
        <div className="sub">Treasury System v2.0</div>
      </div>

      {navSections.map((section, si) => (
        <div className="sidebar-section" key={si}>
          <div className="sidebar-section-label">{section.label}</div>
          {section.items.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${activeScreen === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <item.icon size={16} strokeWidth={2.5} className="icon" /> {item.text}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </div>
      ))}

      <div className="sidebar-footer">
        <div className="user-chip">
          <div className="user-avatar">TM</div>
          <div>
            <div className="user-name">Treasury Manager</div>
            <div className="user-role">Maker · Branch HO</div>
          </div>
        </div>
      </div>
    </nav>
  );
}
