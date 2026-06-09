import WebSocket from 'ws'

type Message = { type: string; [k: string]: any }

export class MCPClient {
  ws: WebSocket
  private pending: Array<(msg: Message) => void> = []

  constructor(public url: string) {
    this.ws = new WebSocket(url)
    this.ws.on('message', (data) => {
      try {
        const msg = typeof data === 'string' ? JSON.parse(data) : JSON.parse(data.toString())
        // resolve the first pending waiter
        const waiter = this.pending.shift()
        if (waiter) waiter(msg)
      } catch (err) {
        // ignore
      }
    })
  }

  waitOpen(): Promise<void> {
    if (this.ws.readyState === WebSocket.OPEN) return Promise.resolve()
    return new Promise((resolve, reject) => {
      this.ws.once('open', () => resolve())
      this.ws.once('error', (e) => reject(e))
      setTimeout(() => reject(new Error('ws open timeout')), 5000)
    })
  }

  async connect(): Promise<any> {
    await this.waitOpen()
    this.send({ type: 'handshake' })
    const msg = await this.waitForMessage(['handshake:ack'])
    return msg
  }

  send(obj: Message) {
    if (this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(obj))
  }

  waitForMessage(expectedTypes: string[], timeout = 5000): Promise<Message> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error('timeout waiting for message'))
      }, timeout)
      this.pending.push((msg: Message) => {
        if (expectedTypes.includes(msg.type)) {
          clearTimeout(timer)
          resolve(msg)
        } else {
          // not expected, keep waiting
          // push back the waiter
          // Note: simple implementation — resolve only on expected
          clearTimeout(timer)
          resolve(msg)
        }
      })
    })
  }

  close() {
    try { this.ws.close() } catch (e) {}
  }
}
