import React, { useEffect } from 'react';
import { gql, useQuery, useSubscription, useMutation } from '@apollo/client';

const GET_DEVICE = gql`
  query GetDevice($id: Int!) {
    model {
      getDevice(id: $id) {
        danger
        occupied
        temperature
        humidity
        airQuality
        ledState
        evacState
        smokeDetected
        forcedDanger
        forcedOccupancy
      }
    }
  }
`;

const DEVICE_CHANGED_SUBSCRIPTION = gql`
  subscription OnDeviceChanged($id: Int!) {
    deviceChanged(id: $id) {
      danger
      occupied
      temperature
      humidity
      airQuality
      ledState
      evacState
      smokeDetected
      forcedDanger
      forcedOccupancy
    }
  }
`;

const FORCE_DANGER = gql`
  mutation ForceDanger($id: Int!, $value: Boolean) {
    forceDanger(id: $id, value: $value) {
      success
    }
  }
`;

const FORCE_OCCUPANCY = gql`
  mutation ForceOccupancy($id: Int!, $value: Boolean) {
    forceOccupancy(id: $id, value: $value) {
      success
    }
  }
`;

const ZONE_LABELS = [
  'Room Fixture 0',
  'Hallway Fixture 1',
  'Hallway Fixture 2',
  'Hallway Fixture 3',
];

function formatLedDirective(ledState) {
  switch (ledState) {
    case 'EVAC_LEFT':
      return { text: 'EVACUATE ← EXIT A', tone: 'evac', code: 'AMBER / LEFT' };
    case 'EVAC_RIGHT':
      return { text: 'EVACUATE → EXIT B', tone: 'evac', code: 'AMBER / RIGHT' };
    case 'DANGER':
      return { text: 'HAZARD ZONE — REROUTE', tone: 'danger', code: 'RED / BLOCKED' };
    case 'OFF':
      return { text: 'LED STANDBY / OFF', tone: 'off', code: 'OFF' };
    case 'SAFE':
    default:
      return { text: 'SAFE ROUTE → CLEAR', tone: 'safe', code: 'GREEN / SAFE' };
  }
}

export function DeviceMonitor({ deviceId, onDeviceUpdate }) {
  const { data: initialData, loading, error } = useQuery(GET_DEVICE, {
    variables: { id: deviceId },
    fetchPolicy: 'network-only',
  });

  const { data: subData } = useSubscription(DEVICE_CHANGED_SUBSCRIPTION, {
    variables: { id: deviceId },
  });

  const [forceDanger] = useMutation(FORCE_DANGER);
  const [forceOccupancy] = useMutation(FORCE_OCCUPANCY);

  const device = subData?.deviceChanged ?? initialData?.model?.getDevice ?? null;

  useEffect(() => {
    if (onDeviceUpdate) {
      onDeviceUpdate(deviceId, {
        device,
        loading,
        error: Boolean(error),
      });
    }
  }, [deviceId, device, loading, error, onDeviceUpdate]);

  const zoneName = ZONE_LABELS[deviceId] || `PoE Fixture ${deviceId}`;

  if (loading) {
    return (
      <article className="device-card">
        <div className="device-card-head">
          <div>
            <div className="device-zone-label">Node #{deviceId} · PoE</div>
            <h3 className="device-title">{zoneName}</h3>
          </div>
          <span className="safety-badge alert">CONNECTING</span>
        </div>
        <p style={{ color: '#B4C5CE', margin: 0, fontSize: '0.9rem' }}>
          Subscribing to live GraphQL telemetry...
        </p>
      </article>
    );
  }

  if (error || !device) {
    return (
      <article className="device-card is-danger">
        <div className="device-card-head">
          <div>
            <div className="device-zone-label">Node #{deviceId} · PoE</div>
            <h3 className="device-title">{zoneName}</h3>
          </div>
          <span className="safety-badge danger">OFFLINE</span>
        </div>
        <div className="led-directive-bar off">
          <span>NO TELEMETRY LINK</span>
          <span>CHECK SERVER</span>
        </div>
        <p style={{ color: '#CBD5DC', margin: 0, fontSize: '0.85rem' }}>
          {error
            ? 'Unable to reach poe-model-server GraphQL endpoint on port 5000.'
            : `Device ${deviceId} not registered on model server.`}
        </p>
      </article>
    );
  }

  const directive = formatLedDirective(device.ledState);
  const isEvac = device.evacState === 'EVAC' && !device.danger;
  const badgeClass = device.danger ? 'danger' : isEvac ? 'alert' : 'safe';
  const badgeText = device.danger ? 'DANGER' : isEvac ? 'EVACUATE' : 'CLEAR';
  const cardClass = `device-card ${device.danger ? 'is-danger' : isEvac ? 'is-evac' : ''}`;

  const handleToggleDanger = () => {
    const nextVal = device.forcedDanger ? null : true;
    forceDanger({ variables: { id: deviceId, value: nextVal } });
  };

  const handleToggleOccupancy = () => {
    const nextVal = device.forcedOccupancy === true ? false : device.forcedOccupancy === false ? null : true;
    forceOccupancy({ variables: { id: deviceId, value: nextVal } });
  };

  return (
    <article className={cardClass}>
      <div className="device-card-head">
        <div>
          <div className="device-zone-label">Node #{deviceId} · PoE Cat 6</div>
          <h3 className="device-title">{zoneName}</h3>
        </div>
        <span className={`safety-badge ${badgeClass}`}>{badgeText}</span>
      </div>

      {/* Signage-compliant paired color + text LED directive */}
      <div className={`led-directive-bar ${directive.tone}`}>
        <span>{directive.text}</span>
        <span style={{ fontSize: '0.72rem', opacity: 0.9 }}>{directive.code}</span>
      </div>

      <div className="telemetry-grid">
        <div className="telemetry-cell">
          <div className="telemetry-lbl">Evacuation Mode</div>
          <div className={`telemetry-val ${device.evacState === 'EVAC' ? 'warn' : 'ok'}`}>
            {device.evacState === 'EVAC' ? 'EVAC ACTIVE' : 'NORMAL'}
          </div>
        </div>
        <div className="telemetry-cell">
          <div className="telemetry-lbl">Smoke Sensor</div>
          <div className={`telemetry-val ${device.smokeDetected ? 'warn' : 'ok'}`}>
            {device.smokeDetected ? 'DETECTED' : 'NONE'}
          </div>
        </div>
        <div className="telemetry-cell">
          <div className="telemetry-lbl">Temperature</div>
          <div className="telemetry-val">
            {device.temperature !== null ? `${device.temperature}°C` : 'N/A'}
          </div>
        </div>
        <div className="telemetry-cell">
          <div className="telemetry-lbl">Humidity</div>
          <div className="telemetry-val">
            {device.humidity !== null ? `${device.humidity}%` : 'N/A'}
          </div>
        </div>
        <div className="telemetry-cell">
          <div className="telemetry-lbl">Air Quality</div>
          <div className="telemetry-val">
            {device.airQuality !== null ? `${device.airQuality} AQI` : 'N/A'}
          </div>
        </div>
        <div className="telemetry-cell">
          <div className="telemetry-lbl">Occupancy</div>
          <div className={`telemetry-val ${device.occupied ? 'teal' : ''}`}>
            {device.occupied === null ? 'UNKNOWN' : device.occupied ? 'OCCUPIED' : 'VACANT'}
          </div>
        </div>
      </div>

      {/* Live Demo / Override Controls wired to schema.js mutations */}
      <div className="device-controls">
        <button
          type="button"
          className={`ctrl-btn ${device.forcedDanger ? 'danger-active' : ''}`}
          onClick={handleToggleDanger}
          title="Trigger or clear forced hazard via GraphQL forceDanger mutation"
        >
          {device.forcedDanger ? 'Clear Hazard' : 'Test Hazard'}
        </button>
        <button
          type="button"
          className={`ctrl-btn ${device.forcedOccupancy ? 'occ-active' : ''}`}
          onClick={handleToggleOccupancy}
          title="Cycle forced occupancy state via GraphQL forceOccupancy mutation"
        >
          {device.forcedOccupancy === true
            ? 'Set Vacant'
            : device.forcedOccupancy === false
            ? 'Auto Occ.'
            : 'Set Occupied'}
        </button>
      </div>
    </article>
  );
}
