import React, { useState } from 'react';

export function HowItWorksPage() {
  return (
    <>
      <section className="content-section white">
        <div className="soteria-container">
          <div className="section-header">
            <span className="section-eyebrow">System Architecture · IPRO 497-615</span>
            <h2 className="section-title">How Soteria Guides Occupants Safely</h2>
            <p className="section-desc">
              A Power over Ethernet (PoE) star-topology network pairs modular room and hallway fixtures
              with a Raspberry Pi 5 central control hub for real-time hazard routing.
            </p>
          </div>

          <div className="three-col-grid">
            <div className="card-light red-top">
              <div className="step-badge">1</div>
              <h3>Sense Hazards in Real Time</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                Each modular fixture integrates environmental sensors that continuously stream live readings over Cat 6 Ethernet:
              </p>
              <ul>
                <li><strong>IR / Temperature Sensors:</strong> Detect elevated heat from flames (&gt;100°C threshold).</li>
                <li><strong>Smoke &amp; Air Quality Sensors:</strong> Track smoke plumes and particulate spikes.</li>
                <li><strong>Humidity &amp; Occupancy:</strong> Monitor conditions indicating fire spread and room occupancy.</li>
              </ul>
            </div>

            <div className="card-light teal-top">
              <div className="step-badge" style={{ background: 'var(--ui-navy)' }}>2</div>
              <h3>Communicate &amp; Analyze</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                The <strong>Raspberry Pi 5 Main Control Unit</strong> acts as the central brain:
              </p>
              <ul>
                <li>Collects live sensor data from all PoE fixtures via stable, scalable Ethernet.</li>
                <li>Identifies blocked or unsafe corridors automatically.</li>
                <li>Publishes instant routing updates to the GraphQL model server and building dashboards.</li>
              </ul>
            </div>

            <div className="card-light green-top">
              <div className="step-badge" style={{ background: 'var(--safety-safe)' }}>3</div>
              <h3>Guide with Dynamic LEDs</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                Energy-efficient LED strips update immediately to direct occupants away from danger:
              </p>
              <ul>
                <li><strong style={{ color: 'var(--safety-safe)' }}>GREEN (Safe):</strong> Clear path toward open exits.</li>
                <li><strong style={{ color: '#B87D00' }}>AMBER (Evacuate):</strong> Directional routing (Left / Right) away from blocked zones.</li>
                <li><strong style={{ color: 'var(--safety-danger)' }}>RED (Danger):</strong> Active hazard zone — do not enter, reroute.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="soteria-container">
          <div className="section-header">
            <span className="section-eyebrow">Modular Hardware Design</span>
            <h2 className="section-title">Plug-and-Play PoE Architecture</h2>
            <p className="section-desc">
              Designed for rapid retrofits into existing buildings and seamless installation in new construction.
            </p>
          </div>
          <div className="two-col-grid">
            <div className="card-light black-top">
              <h3>1. Main Control Unit ($68)</h3>
              <ul>
                <li><strong>Raspberry Pi 5 ($50):</strong> Runs the PoE model server, GraphQL API, and real-time routing engine.</li>
                <li><strong>5V Power Supply ($15.60):</strong> Stable regulated power delivery for controller and logic rails.</li>
                <li><strong>Level Shifter ($1.50):</strong> Clean signal conditioning between Pi GPIO and LED data lines.</li>
              </ul>
            </div>
            <div className="card-light red-top">
              <h3>2. Modular Fixture Units ($50–$70 each)</h3>
              <ul>
                <li><strong>Addressable LED Strip ($14.95):</strong> High-visibility dynamic red/amber/green evacuation lighting.</li>
                <li><strong>Female RJ45 Breakout ($5.95):</strong> Instant plug-and-play connection and replacement.</li>
                <li><strong>Cat 6 Cable ($14):</strong> Delivers unified power and low-latency telemetry data.</li>
                <li><strong>Fixture Frame (~$110 optional):</strong> Drop-ceiling troffer frame for new builds.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CompliancePage() {
  const [floors, setFloors] = useState(2);
  const [fixturesPerFloor, setFixturesPerFloor] = useState(12);
  const [includeFrames, setIncludeFrames] = useState(false);

  const totalFixtures = floors * fixturesPerFloor;
  const hubCost = floors * 68;
  const perFixtureCost = includeFrames ? 170 : 60;
  const fixturesCost = totalFixtures * perFixtureCost;
  const totalEstimate = hubCost + fixturesCost;

  return (
    <>
      <section className="content-section white">
        <div className="soteria-container">
          <div className="section-header">
            <span className="section-eyebrow">Safety &amp; Regulatory Transparency</span>
            <h2 className="section-title">Compliance, Limitations &amp; Bill of Materials</h2>
            <p className="section-desc">
              Soteria is engineered to operate as a complementary life-safety guidance layer without interfering with certified fire alarm control panels.
            </p>
          </div>

          <div className="two-col-grid" style={{ marginBottom: '36px' }}>
            <div className="card-light red-top">
              <h3>Firebox &amp; Regulatory Separation</h3>
              <ul>
                <li>Standard building fireboxes are locked-down life-safety technology; Soteria uses dedicated independent hardware that never interferes with existing fire alarm circuits.</li>
                <li>Reuses existing building smoke detector layouts where applicable to reduce installation overhead.</li>
                <li>Developed in alignment with Fire Safety research as an additional visual evacuation guidance method.</li>
              </ul>
            </div>
            <div className="card-light teal-top">
              <h3>Smoke Visibility &amp; Floor Illumination</h3>
              <ul>
                <li>Dense smoke rises and can obscure ceiling-mounted fixtures during severe fire events.</li>
                <li>Soteria pairs color-coded LEDs with explicit text signage and supports alternate low-level / floor-path illumination to maintain visibility in low-clearance smoke.</li>
                <li>Best suited for schools, universities, commercial offices, light renovations, and new construction.</li>
              </ul>
            </div>
          </div>

          <table className="specs-table" style={{ marginBottom: '40px' }}>
            <thead>
              <tr>
                <th>Component</th>
                <th>Subsystem</th>
                <th>Estimated Unit Cost</th>
                <th>Role in System</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Raspberry Pi 5</strong></td>
                <td>Main Control Unit</td>
                <td>$50.00</td>
                <td>Central telemetry server, GraphQL API &amp; pathing engine</td>
              </tr>
              <tr>
                <td><strong>5V Power Supply</strong></td>
                <td>Main Control Unit</td>
                <td>$15.60</td>
                <td>Regulated power delivery for control hub</td>
              </tr>
              <tr>
                <td><strong>Logic Level Shifter</strong></td>
                <td>Main Control Unit</td>
                <td>$1.50</td>
                <td>3.3V-to-5V signal interface for LED control</td>
              </tr>
              <tr>
                <td><strong>Addressable LED Strip</strong></td>
                <td>Per Fixture</td>
                <td>$14.95</td>
                <td>Dynamic Red / Amber / Green directional lighting</td>
              </tr>
              <tr>
                <td><strong>Female RJ45 Jack</strong></td>
                <td>Per Fixture</td>
                <td>$5.95</td>
                <td>Modular plug-and-play PoE disconnect</td>
              </tr>
              <tr>
                <td><strong>Cat 6 Ethernet Cable</strong></td>
                <td>Per Fixture</td>
                <td>$14.00</td>
                <td>Unified power and sensor telemetry bus</td>
              </tr>
              <tr>
                <td><strong>Ceiling Fixture Frame</strong></td>
                <td>Optional (New Builds)</td>
                <td>~$110.00</td>
                <td>Troffer housing when not retrofitting existing frames</td>
              </tr>
            </tbody>
          </table>

          {/* Interactive Cost Estimator in official UI palette */}
          <div className="estimator-box">
            <div className="console-eyebrow">Interactive Planning Tool</div>
            <h3 style={{ margin: '0 0 18px', fontSize: '1.4rem' }}>
              Building Hardware Cost Estimator
            </h3>
            <div className="estimator-grid">
              <div>
                <div className="range-group">
                  <div className="range-header">
                    <span>Number of Floors (1 Control Hub / Floor)</span>
                    <span style={{ color: 'var(--ui-teal)' }}>{floors} {floors === 1 ? 'Floor' : 'Floors'}</span>
                  </div>
                  <input
                    className="range-input"
                    type="range"
                    min="1"
                    max="10"
                    value={floors}
                    onChange={(e) => setFloors(Number(e.target.value))}
                  />
                </div>

                <div className="range-group">
                  <div className="range-header">
                    <span>PoE Fixtures per Floor</span>
                    <span style={{ color: 'var(--ui-teal)' }}>{fixturesPerFloor} Fixtures</span>
                  </div>
                  <input
                    className="range-input"
                    type="range"
                    min="4"
                    max="40"
                    value={fixturesPerFloor}
                    onChange={(e) => setFixturesPerFloor(Number(e.target.value))}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.92rem' }}>
                  <input
                    type="checkbox"
                    checked={includeFrames}
                    onChange={(e) => setIncludeFrames(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#00A8B5' }}
                  />
                  Include new ceiling fixture frames (+$110 / fixture for new construction)
                </label>
              </div>

              <div className="estimator-summary">
                <div className="telemetry-lbl">Estimated Prototype Hardware Cost</div>
                <div className="estimator-total">${totalEstimate.toLocaleString()}</div>
                <div style={{ fontSize: '0.86rem', color: '#CBD5DC', lineHeight: 1.7 }}>
                  <div>Main Control Units ({floors} × $68): <strong>${hubCost.toLocaleString()}</strong></div>
                  <div>Total PoE Fixtures ({totalFixtures} × ${perFixtureCost}): <strong>${fixturesCost.toLocaleString()}</strong></div>
                  <div style={{ marginTop: '8px', color: 'var(--ui-teal)' }}>
                    Mode: {includeFrames ? 'New Construction Package' : 'Retrofit Package'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  const advisors = [
    { name: 'Jack Harris', role: 'Managing Partner', org: 'Blue Line Security Solutions' },
    { name: 'Handel Lindow & Robert Waters', role: 'Security Sales Consultants', org: 'SMG Security Holdings LLC' },
    { name: 'Daniel McGinnis', role: 'Business Development Manager', org: 'Kidde Commercial' },
    { name: 'Erik Hoffer', role: 'Executive Director', org: 'Northern Illinois Fire Sprinkler Advisory Board' },
    { name: 'Alicia Tracy', role: 'Technical Sales Engineer', org: 'Autocall' },
  ];

  return (
    <>
      <section className="content-section white">
        <div className="soteria-container">
          <div className="section-header">
            <span className="section-eyebrow">One Brand · Clear Direction · Safer Communication</span>
            <h2 className="section-title">About Soteria &amp; Illinois Tech IPRO 497-615</h2>
            <p className="section-desc">
              Static exit signs and printed floor maps cannot adapt when smoke blocks a hallway.
              Soteria makes emergency guidance calm, recognizable, and responsive under pressure.
            </p>
          </div>

          <div className="three-col-grid" style={{ marginBottom: '36px' }}>
            <div className="card-light red-top">
              <h3>Hardware Team</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Designing the PoE star-topology hardware architecture, integrating IR, smoke, and humidity sensors, and assembling modular ceiling fixtures.
              </p>
            </div>
            <div className="card-light teal-top">
              <h3>Software Team</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Building the Raspberry Pi 5 GraphQL model server, WebSocket telemetry subscriptions, dynamic evacuation graph logic, and live React monitoring dashboard.
              </p>
            </div>
            <div className="card-light black-top">
              <h3>Business &amp; Marketing</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Crafting the Soteria Brand Guidelines Kit, designing the IPRO showcase board, and researching commercial fire-safety regulations for future teams.
              </p>
            </div>
          </div>

          <div className="two-col-grid">
            <div className="card-light">
              <h3>Program History</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                Established in 2019, the program brings together students from diverse academic backgrounds to solve real-world engineering and safety challenges through interdisciplinary teamwork.
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                By connecting classroom theory with hands-on prototyping, the IPRO 497-615 team builds durable standards and hardware foundations that future teams can continue to expand.
              </p>
            </div>
            <div className="card-light green-top">
              <h3>Special Thanks to Our Industry Advisors</h3>
              <ul>
                {advisors.map((a) => (
                  <li key={a.name}>
                    <strong>{a.name}</strong> — {a.role}, <em>{a.org}</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', building: 'Commercial Office', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="content-section">
      <div className="soteria-container">
        <div className="section-header">
          <span className="section-eyebrow">Request a Live Prototype Demo</span>
          <h2 className="section-title">Contact the Soteria Team</h2>
          <p className="section-desc">
            Interested in retrofitting dynamic PoE evacuation lighting or partnering with Illinois Tech IPRO 497-615? Reach out below.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div className="safety-badge safe" style={{ display: 'inline-block', marginBottom: '12px' }}>
                INQUIRY RECEIVED
              </div>
              <h3 style={{ margin: '0 0 8px' }}>Thank you, {form.name || 'Partner'}.</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                Your request regarding <strong>{form.building}</strong> has been logged. Our team will follow up at <strong>{form.email}</strong>.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', building: 'Commercial Office', message: '' });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <div className="form-field">
                <label htmlFor="soteria-name">Full Name</label>
                <input
                  id="soteria-name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="soteria-email">Work Email</label>
                <input
                  id="soteria-email"
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="soteria-building">Building Type</label>
                <select
                  id="soteria-building"
                  value={form.building}
                  onChange={(e) => setForm({ ...form, building: e.target.value })}
                >
                  <option>Schools &amp; Universities</option>
                  <option>Commercial Office</option>
                  <option>Retrofit Project</option>
                  <option>New Construction</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="soteria-msg">Questions or Project Details</label>
                <textarea
                  id="soteria-msg"
                  rows="4"
                  required
                  placeholder="Tell us about your floor plan, retrofit goals, or demo timeline..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Request a Demo
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
