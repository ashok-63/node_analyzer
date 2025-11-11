const net = require('net');
const crypto = require('crypto');
const { updatePolicyStatus } = require('./policy/policy.service');
const groups = new Map();

function sendMessage(corp_id, policydetails) {
  try {
  groups.get(corp_id).forEach((client) => {
    console.log(corp_id, policydetails);
    policydetails.corp_id = corp_id;
    var reply = encodeMessage_frame(JSON.stringify(policydetails));

    client.write(reply);
  });    
  } catch (error) {
    console.log('Client Not Connected:');
  }
}
const server = net.createServer((socket) => {
  socket.once('data', (buffer) => {
    socket.setKeepAlive(true, 10000);
    const request = buffer.toString();

    const msg11 = decodeMessage(buffer);
    const req = buffer.toString().trim();

    const urlPart = req.split("\r\n")[0].split(' ')[1];

    const params = new URLSearchParams(urlPart.split('?')[1]);

    const corpId = params.get('corp_id');
    if (!groups.has(corpId)) groups.set(corpId, new Set());
    groups.get(corpId).add(socket);

    if (request.includes('Upgrade: websocket')) {
      const key = request.match(/Sec-WebSocket-Key: (.+)/)[1].trim();
      const acceptKey = generateAcceptKey(key);

      const responseHeaders = [
        'HTTP/1.1 101 Switching Protocols',
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Accept: ${acceptKey}`,
        '\r\n'
      ];
      socket.write(responseHeaders.join('\r\n'));

      socket.on('data', (data) => {
        
        let msg = decodeMessage(data);
        updatePolicyStatus(msg[0], msg[1]);
        const reply = encodeMessage(`From Server: ${msg} at ${new Date()}`);
        // socket.write(reply);
      });

      socket.on('error', (err) => {
        if (corpId && groups.has(corpId)) {
          groups.get(corpId).delete(socket);
          if (groups.get(corpId).size === 0) groups.delete(corpId);
        }
      });

      socket.on('end', () => {
        if (corpId && groups.has(corpId)) {
          groups.get(corpId).delete(socket);
          if (groups.get(corpId).size === 0) groups.delete(corpId);
        }
      });


      // Also cleanup if forcibly destroyed
      socket.on('close', () => {
        console.log('Socket closed.');
        if (corpId && groups.has(corpId)) {
          groups.get(corpId).delete(socket);
          if (groups.get(corpId).size === 0) groups.delete(corpId);
        }
      });
    }
  });
});

server.listen(3005, () => {
  console.log('🚀 WebSocket server running on ws://localhost:3005');
});

// --- Helpers ---

function generateAcceptKey(key) {
  return crypto
    .createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64');
}

function decodeMessage(data) {
  const secondByte = data[1];
  const isMasked = (secondByte & 0x80) === 0x80; // MASK bit
  let length = secondByte & 0x7f;
  let offset = 2;

  if (length === 126) {
    length = data.readUInt16BE(offset);
    offset += 2;
  } else if (length === 127) {
    // only handling smaller payloads; for big ones extend logic
    length = Number(data.readBigUInt64BE(offset));
    offset += 8;
  }

  let payload;
  if (isMasked) {
    const mask = data.slice(offset, offset + 4);
    offset += 4;
    payload = data.slice(offset, offset + length);
    const decoded = Buffer.alloc(length);
    for (let i = 0; i < length; i++) {
      decoded[i] = payload[i] ^ mask[i % 4];
    }
    return decoded.toString();
  } else {
    // unmasked (server-to-server or invalid client)
    payload = data.slice(offset, offset + length);
    return payload.toString();
  }
}


function encodeMessage(message) {
  const payload = Buffer.from(message);
  const buffer = Buffer.alloc(2 + payload.length);

  buffer[0] = 0x81; // FIN + text frame
  buffer[1] = payload.length;

  payload.copy(buffer, 2);
  return buffer;
}


function encodeMessage_frame(message) {
  const payload = Buffer.from(message);
  let frame;

  if (payload.length < 126) {
    frame = Buffer.alloc(2 + payload.length);
    frame[0] = 0x81; // FIN + text frame
    frame[1] = payload.length; // no MASK bit
    payload.copy(frame, 2);
  } else if (payload.length < 65536) {
    frame = Buffer.alloc(4 + payload.length);
    frame[0] = 0x81;
    frame[1] = 126; // extended payload
    frame.writeUInt16BE(payload.length, 2);
    payload.copy(frame, 4);
  } else {
    frame = Buffer.alloc(10 + payload.length);
    frame[0] = 0x81;
    frame[1] = 127;
    frame.writeBigUInt64BE(BigInt(payload.length), 2);
    payload.copy(frame, 10);
  }

  return frame;
}

module.exports = {
  sendMessage
};