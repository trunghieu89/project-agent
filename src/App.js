import { useState } from 'react';
import Login from './Login';
import HomePage from './HomePage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onSuccess={() => setIsLoggedIn(true)} />;
  }

  return <HomePage onLogout={() => setIsLoggedIn(false)} />;
}

export default App;
