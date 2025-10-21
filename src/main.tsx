import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import UseContext from './assets/UseContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UseContext/>
  </StrictMode>,
)
