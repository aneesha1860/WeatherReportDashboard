import React from 'react'
import Dashboard from './components/Dashboard';

const App = () => {
  const weatherData = [
    {
      city: "New York",
      temperature: 28,
      condition: "Cloudy",
      humidity: 65,
    },
    {
      city: "Dubai",
      temperature: 38,
      condition: "Sunny",
      humidity: 40,
    },
    {
      city: "Tokyo",
      temperature: 22,
      condition: "Rainy",
      humidity: 80,
    },
    {
      city: "Sydney",
      temperature: 31,
      condition: "Sunny",
      humidity: 55,
    },
  ];

  return (
    <div className='App'>
      <h1>Weather Report Dashboard</h1>
      <Dashboard weatherData={weatherData}/>
    </div>
  );
}

export default App