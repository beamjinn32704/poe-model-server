import React, { useState, useCallback, useMemo } from 'react';
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  split,
  HttpLink,
} from '@apollo/client';
import { getMainDefinition } from '@apollo/client/utilities';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { DeviceMonitor } from './components/DeviceMonitor.js';
import { SoteriaLogo } from './components/SoteriaLogo.js';
import {
  HowItWorksPage,
  CompliancePage,
  AboutPage,
  ContactPage,
} from './components/Pages.js';

const isDev = window.location.port === '3000';
const backendHost = isDev ? `${window.location.hostname}:5000` : window.location.host;
const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const httpProtocol = window.location.protocol === 'https:' ? 'https:' : 'http:';

const httpLink = new HttpLink({
  uri: `${httpProtocol}//${backendHost}/graphql`,
});

const wsLink = new GraphQLWsLink(
  createClient({
    url: `${wsProtocol}//${backendHost}/`,
  })
);

const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsLink,
  httpLink
);

const client = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
});

const NAV_ITEMS = [
  { id: 'monitor', label: 'Live Monitor' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'compliance', label: 'Compliance & Specs' },
  { id: 'about', label: 'About & Team' },
  { id: 'contact', label: 'Contact' },
];

const CORRIDOR_NAMES = ['Room 0', 'Hallway 1', 'Hallway 2', 'Hallway 3'];

function getCorridorLabel(ledState) {
  switch (ledState) {
    case 'EVAC_LEFT':
      return '← EVAC LEFT';
    case 'EVAC_RIGHT':
      return 'EVAC RIGHT →';
    case 'DANGER':
      return 'DANGER / STOP';
    case 'OFF':
      return 'OFF';
    case 'SAFE':
      return 'SAFE ROUTE';
    default:
      return 'AWAITING LINK';
  }
}

export default function App() {
  const deviceCount = 4;
  const deviceIds = useMemo(
    () => Array.from({ length: deviceCount }, (_, idx) => idx),
    [deviceCount]
  );

  const [activePage, setActivePage] = useState('monitor');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deviceStates, setDeviceStates] = useState({});

  const handleDeviceUpdate = useCallback((id, state) => {
    setDeviceStates((prev) => {
      const existing = prev[id];
      if (
        existing &&
        existing.loading === state.loading &&
        existing.error === state.error &&
        existing.device === state.device
      ) {
        return prev;
      }
      return { ...prev, [id]: state };
    });
  }, []);

  const summary = useMemo(() => {
    const entries = deviceIds.map((id) => deviceStates[id]).filter(Boolean);
    const connected = entries.filter((e) => e.device && !e.error);
    const dangerCount = connected.filter((e) => e.device.danger).length;
    const evacActive = connected.some((e) => e.device.evacState === 'EVAC');
    const occupiedCount = connected.filter((e) => e.device.occupied).length;
    const offlineCount = entries.filter((e) => e.error).length;
    return {
      connectedCount: connected.length,
      dangerCount,
      evacActive,
      occupiedCount,
      offlineCount,
    };
  }, [deviceIds, deviceStates]);

  const navigate = (pageId) => {
    setActivePage(pageId);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const overallTone =
    summary.dangerCount > 0
      ? 'danger'
      : summary.connectedCount === 0 && summary.offlineCount > 0
      ? 'alert'
      : 'safe';

  const overallBannerText =
    summary.dangerCount > 0
      ? `EVACUATION ACTIVE · ${summary.dangerCount} HAZARD ZONE${summary.dangerCount > 1 ? 'S' : ''}`
      : summary.connectedCount === 0 && summary.offlineCount > 0
      ? 'AWAITING POE MODEL SERVER CONNECTION'
      : 'ALL ZONES CLEAR · SAFE ROUTES ACTIVE';

  return (
    <ApolloProvider client={client}>
      {/* ADT-Style Top Utility Bar */}
      <div className="utility-bar">
        <div className="utility-bar-inner">
          <div className="utility-tag">
            <span className="utility-pill">IPRO 497-615</span>
            <span>Illinois Tech · Power over Ethernet (PoE) Evacuation Guidance</span>
          </div>
          <div className="utility-status">
            <span
              className={`status-dot ${
                summary.dangerCount > 0
                  ? 'danger'
                  : summary.connectedCount > 0
                  ? 'safe'
                  : 'offline'
              }`}
            />
            <span>
              {summary.dangerCount > 0
                ? 'EMERGENCY EVACUATION ACTIVE'
                : summary.connectedCount > 0
                ? `LIVE TELEMETRY (${summary.connectedCount}/${deviceCount} NODES)`
                : 'BACKEND STANDBY'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="main-nav">
        <div className="main-nav-inner">
          <SoteriaLogo variant="light" size={42} onClick={() => navigate('monitor')} />

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((o) => !o)}
          >
            &#9776;
          </button>

          <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="nav-cta"
              onClick={() => navigate('contact')}
            >
              Request a Demo
            </button>
          </nav>
        </div>
      </header>

      {/* Active Page Content */}
      <main>
        {activePage === 'monitor' && (
          <>
            {/* Hero Section */}
            <section className="hero-section">
              <div className="soteria-container">
                <div className="hero-grid">
                  <div>
                    <span className="hero-eyebrow">Smart Occupancy &amp; Emergency Response</span>
                    <h1 className="hero-title">
                      Smarter, Simpler Fire Evacuation Guidance
                    </h1>
                    <p className="hero-subtitle">
                      Using Power over Ethernet (PoE) to dynamically route building occupants away
                      from smoke and heat hazards with calm, high-visibility LED path lighting.
                    </p>
                    <div className="hero-actions">
                      <a
                        href="#live-console"
                        className="btn-primary"
                        style={{ textDecoration: 'none' }}
                      >
                        View Live PoE Console
                      </a>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => navigate('compliance')}
                      >
                        See Hardware Specs &amp; Cost →
                      </button>
                    </div>
                  </div>

                  {/* Live Signage Status Summary */}
                  <div className="system-status-card">
                    <div className="system-status-header">
                      <span className="system-status-label">Raspberry Pi 5 Central Hub</span>
                      <span style={{ fontSize: '0.76rem', color: '#9FB5C2' }}>
                        GraphQL WS · {backendHost}
                      </span>
                    </div>
                    <div className={`signage-banner ${overallTone}`}>
                      <span>{overallBannerText}</span>
                    </div>
                    <div className="hero-metrics-row">
                      <div className="hero-metric">
                        <div className="hero-metric-val">
                          {summary.connectedCount}/{deviceCount}
                        </div>
                        <div className="hero-metric-lbl">PoE Nodes Online</div>
                      </div>
                      <div className="hero-metric">
                        <div
                          className="hero-metric-val"
                          style={{
                            color: summary.dangerCount > 0 ? '#FF7B89' : '#7CF2C4',
                          }}
                        >
                          {summary.dangerCount}
                        </div>
                        <div className="hero-metric-lbl">Active Hazards</div>
                      </div>
                      <div className="hero-metric">
                        <div className="hero-metric-val" style={{ color: '#00A8B5' }}>
                          {summary.occupiedCount}
                        </div>
                        <div className="hero-metric-lbl">Occupied Zones</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Live PoE Monitoring Console (Backend UI Palette) */}
            <section id="live-console" className="console-section">
              <div className="soteria-container">
                <div className="console-header">
                  <div>
                    <div className="console-eyebrow">Real-Time GraphQL Telemetry</div>
                    <h2 className="console-title">Emergency Monitoring &amp; Pathing Console</h2>
                  </div>
                  <div className="console-legend">
                    <span className="legend-chip">
                      <span className="legend-swatch" style={{ background: '#008A59' }} />
                      SAFE ROUTE
                    </span>
                    <span className="legend-chip">
                      <span className="legend-swatch" style={{ background: '#FFB000' }} />
                      EVACUATE DIRECTION
                    </span>
                    <span className="legend-chip">
                      <span className="legend-swatch" style={{ background: '#E0182D' }} />
                      HAZARD / REROUTE
                    </span>
                  </div>
                </div>

                {/* Live Corridor Pathing Strip */}
                <div className="corridor-panel">
                  <div className="corridor-top">
                    <span className="corridor-title">
                      Live Corridor LED Routing (Synced to Model Server)
                    </span>
                    <span style={{ fontSize: '0.8rem', color: '#9FB5C2' }}>
                      Use &ldquo;Test Hazard&rdquo; on any card below to trigger live rerouting
                    </span>
                  </div>
                  <div className="corridor-track">
                    <div className="exit-badge">← EXIT A</div>
                    <div className="corridor-nodes">
                      {deviceIds.map((id) => {
                        const led = deviceStates[id]?.device?.ledState;
                        const ledClass = led ? `led-${led.toLowerCase()}` : '';
                        return (
                          <div key={id} className={`corridor-node ${ledClass}`}>
                            <div className="corridor-node-name">
                              {CORRIDOR_NAMES[id] || `Node ${id}`}
                            </div>
                            <div className="corridor-node-directive">
                              {getCorridorLabel(led)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="exit-badge">EXIT B →</div>
                  </div>
                </div>

                {/* Live GraphQL DeviceMonitor Cards */}
                <div className="device-grid">
                  {deviceIds.map((id) => (
                    <DeviceMonitor
                      key={id}
                      deviceId={id}
                      onDeviceUpdate={handleDeviceUpdate}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Traditional vs. Soteria Comparison (From Site Setup Proposal) */}
            <section className="content-section white">
              <div className="soteria-container">
                <div className="section-header">
                  <span className="section-eyebrow">Why Dynamic Guidance Matters</span>
                  <h2 className="section-title">Traditional Alarms vs. Soteria PoE System</h2>
                </div>
                <div className="two-col-grid">
                  <div className="card-light red-top">
                    <h3>[!] Traditional Static Alarms</h3>
                    <ul>
                      <li>High panic with zero dynamic navigation information.</li>
                      <li>Static exit signs may guide occupants straight toward blocked corridors.</li>
                      <li>Critical 2-minute escape window lost to hesitation in smoke.</li>
                      <li>Over-engineered smart hubs create fragile single points of failure.</li>
                    </ul>
                  </div>
                  <div className="card-light green-top">
                    <h3>[*] Soteria PoE System</h3>
                    <ul>
                      <li>Dynamic Green / Amber / Red directional LED lighting paired with clear text.</li>
                      <li>Star-topology Raspberry Pi 5 control hub lowers per-fixture hardware cost.</li>
                      <li>Standalone life-safety guidance layer that never interferes with fireboxes.</li>
                      <li>Modular RJ45 fixtures unplug and reconnect instantly for maintenance.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Built for Your Building */}
            <section className="content-section">
              <div className="soteria-container">
                <div className="section-header">
                  <span className="section-eyebrow">Scalable Deployment</span>
                  <h2 className="section-title">Built for Your Building</h2>
                </div>
                <div className="three-col-grid">
                  <div className="card-light black-top">
                    <h3>Schools &amp; Universities</h3>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                      Clear multi-hallway routing reduces confusion across high-occupancy classrooms and dormitories.
                    </p>
                  </div>
                  <div className="card-light teal-top">
                    <h3>Commercial Offices</h3>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                      Cost-effective PoE scale with centralized dashboard visibility for facilities and security teams.
                    </p>
                  </div>
                  <div className="card-light red-top">
                    <h3>Retrofit &amp; New Builds</h3>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                      Fewer controllers and simple Cat 6 setup fit existing ceiling grids or new construction seamlessly.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'how-it-works' && <HowItWorksPage />}
        {activePage === 'compliance' && <CompliancePage />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      {/* Dark Corporate Footer */}
      <footer className="site-footer">
        <div className="soteria-container">
          <div className="footer-grid">
            <SoteriaLogo variant="dark" size={38} onClick={() => navigate('monitor')} />
            <div style={{ maxWidth: '420px', fontSize: '0.88rem' }}>
              <strong style={{ color: '#FFFFFF' }}>
                One brand. Clear direction. Safer communication.
              </strong>
              <div>
                Illinois Institute of Technology · IPRO 497-615 Power over Ethernet Evacuation System.
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Soteria — Lighting the Way Out</span>
            <span>SOTERIA | Smart Occupancy &amp; Emergency Response</span>
          </div>
        </div>
      </footer>
    </ApolloProvider>
  );
}
