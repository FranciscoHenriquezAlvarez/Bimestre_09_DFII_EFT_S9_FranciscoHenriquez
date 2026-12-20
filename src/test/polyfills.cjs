// API web necesarias para ejecutar MSW en Jest.
const { TextDecoder, TextEncoder } = require('node:util');

const {
  ReadableStream,
  WritableStream,
  TransformStream,
} = require('node:stream/web');

const {
  BroadcastChannel,
  MessagePort,
} = require('node:worker_threads');

const { Blob, File } = require('node:buffer');

// Incorporar las API web al entorno de Jest.
Object.defineProperties(globalThis, {
  TextDecoder: {
    value: TextDecoder,
    configurable: true,
  },
  TextEncoder: {
    value: TextEncoder,
    configurable: true,
  },
  ReadableStream: {
    value: ReadableStream,
    configurable: true,
  },
  WritableStream: {
    value: WritableStream,
    configurable: true,
  },
  TransformStream: {
    value: TransformStream,
    configurable: true,
  },
  BroadcastChannel: {
    value: BroadcastChannel,
    configurable: true,
  },
  MessagePort: {
    value: MessagePort,
    configurable: true,
  },
  Blob: {
    value: Blob,
    configurable: true,
  },
  File: {
    value: File,
    configurable: true,
  },
});

// API Fetch utilizadas por las solicitudes REST y GraphQL.
const {
  fetch,
  Headers,
  FormData,
  Request,
  Response,
} = require('undici');

Object.defineProperties(globalThis, {
  fetch: {
    value: fetch,
    writable: true,
    configurable: true,
  },
  Headers: {
    value: Headers,
    configurable: true,
  },
  FormData: {
    value: FormData,
    configurable: true,
  },
  Request: {
    value: Request,
    configurable: true,
  },
  Response: {
    value: Response,
    configurable: true,
  },
});