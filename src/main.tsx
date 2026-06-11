import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PetGameWrapper from './components/PetGameWrapper'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PetGameWrapper />
  </StrictMode>
)


