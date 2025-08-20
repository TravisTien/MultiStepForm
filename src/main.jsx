import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import MultiStepForm from "./pages/MultiStepForm.jsx";
import { ThemeProvider } from '@emotion/react';
import theme from './theme.js';
import CssBaseline from '@mui/material/CssBaseline';

createRoot(document.getElementById('root')).render(
  <>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <StrictMode>
        <MultiStepForm />
      </StrictMode>,
    </ThemeProvider>
  </>
)