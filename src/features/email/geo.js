export async function resolveIpLocation(ip) {
  if (!ip || ['unknown', '::1', '127.0.0.1'].includes(ip)) {
    return 'Localhost / Unknown';
  }
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?fields=status,city,regionName,country`, {
      signal: AbortSignal.timeout(4000),
    });
    const d = await res.json();
    return d.status === 'success' ? `${d.city}, ${d.regionName}, ${d.country}` : 'Unknown Location';
  } catch {
    return 'Location Untracked';
  }
}
