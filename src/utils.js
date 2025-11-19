function buildHealthPayload() {
  const now = Date.now();
  const uptimeMs = process.uptime() * 1000;

  return {
    status: 'ok',
    uptimeMs,
    uptimeSeconds: Math.round(uptimeMs / 1000),
    timestamp: new Date(now).toISOString(),
  };
}

module.exports = { buildHealthPayload };


