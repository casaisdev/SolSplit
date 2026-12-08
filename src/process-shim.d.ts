// Type declaration for the browser `process` polyfill imported in polyfills.ts.
// It used to be satisfied transitively by @solana/wallet-adapter-wallets' dependency tree.
declare module 'process' {
  const process: unknown
  export default process
}
