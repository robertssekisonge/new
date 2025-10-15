// Simple script to send a test message from the first PARENT to the first ADMIN
// Usage: node send-test-message.js [baseUrl]
// Default baseUrl: http://localhost:5000

(async () => {
  const base = process.argv[2] || 'http://localhost:5000';
  const api = `${base.replace(/\/$/, '')}/api`;
  try {
    const usersResp = await fetch(`${api}/users`);
    const users = await usersResp.json();
    if (!Array.isArray(users)) throw new Error('Unexpected users response');
    const admin = users.find((u) => String(u.role).toUpperCase() === 'ADMIN');
    const parent = users.find((u) => String(u.role).toUpperCase() === 'PARENT');
    if (!admin) throw new Error('No ADMIN user found');
    if (!parent) throw new Error('No PARENT user found');

    const payload = {
      from: String(parent.id),
      to: String(admin.id),
      fromRole: 'PARENT',
      toRole: 'ADMIN',
      subject: 'Bell verification',
      content: 'Automated test message to verify bell notifications.',
      type: 'GENERAL'
    };

    const resp = await fetch(`${api}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const text = await resp.text();
    let body; try { body = JSON.parse(text); } catch { body = text; }
    if (!resp.ok) {
      console.error('❌ Failed:', resp.status, body);
      process.exit(1);
    }
    console.log('✅ Message created. ID:', body.id, 'From parent', parent.name, 'to admin', admin.name);
    console.log('Now refresh the admin UI and open the bell to verify.');
  } catch (e) {
    console.error('❌ Error:', e.message);
    process.exit(1);
  }
})();


