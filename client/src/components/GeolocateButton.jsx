import React, { useState } from 'react';

export default function GeolocateButton({ onLocate }) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const handleClick = () => {
    setErr('');
    if (!navigator.geolocation) {
      setErr('Geolocation not supported');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLoading(false);
        const { latitude, longitude } = pos.coords;
        if (onLocate) onLocate({ lat: latitude, lon: longitude });
      },
      error => {
        setLoading(false);
        if (error.code === 1) setErr('Permission denied');
        else if (error.code === 2) setErr('Position unavailable');
        else setErr('Could not get location');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  return (
    <div style={{display:'inline-block', marginLeft:8}}>
      <button onClick={handleClick} disabled={loading} title="Use my location" className="geopin">
        {loading ? 'Locating…' : '📍'}
      </button>
      {err && <div style={{color:'#b91c1c', marginTop:6}}>{err}</div>}
    </div>
  );
}
