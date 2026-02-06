import {ThemeProvider} from './ThemeContext';
import Home from './Home';

import './App.css'

function App() { 

  return (
    <ThemeProvider>
      <Home/>
    </ThemeProvider>
  )
}

export default App
