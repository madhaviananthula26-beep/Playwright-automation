import express from 'express'
import http from 'http'
import { WebSocketServer } from 'ws'

const app = express()

app.use(express.json())

app.get('/status', (_req, res) => {
  res.json({ status: 'ok', time: Date.now() })
})

const server = http.createServer(app)

const wss = new WebSocketServer({ server, path: '/mcp' })

wss.on('connection', (socket, req) => {
  const addr = req.socket.remoteAddress || 'unknown'
  console.log('MCP client connected from', addr)

  socket.send(JSON.stringify({ type: 'welcome', message: 'MCP server ready' }))

  socket.on('message', (data) => {
    try {
      const msg = typeof data === 'string' ? JSON.parse(data) : JSON.parse(data.toString())
      console.log('recv:', msg)

      // simple protocol: if type=handshake reply with session id
      if (msg && msg.type === 'handshake') {
        socket.send(JSON.stringify({ type: 'handshake:ack', sessionId: `s_${Date.now()}` }))
        return
      }

      // echo other messages with server timestamp
      socket.send(JSON.stringify({ type: 'echo', received: msg, serverTime: Date.now() }))
    } catch (err) {
      socket.send(JSON.stringify({ type: 'error', message: 'invalid json' }))
    }
  })

  socket.on('close', () => console.log('MCP client disconnected', addr))
})

const port = process.env.MCP_PORT ? Number(process.env.MCP_PORT) : 4000
server.listen(port, () => console.log(`MCP server listening on http://localhost:${port}`))

// graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down MCP server')
  wss.close()
  server.close(() => process.exit(0))
})
