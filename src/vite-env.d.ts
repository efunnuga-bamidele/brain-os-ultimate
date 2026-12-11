/// <reference types="vite/client" />

declare module '*.jsx' {
  const component: React.ComponentType
  export default component
}
