// import logo from './logo.svg';
import React from 'react';
// import User from './User';
import './App.css';
// import Home from './components/home';
import HomeContainer from './containers/HomeContainer';
import {headerContainer} from './containers/headerContainer';
function App() {
  return (
    <div className="App">
      <headerContainer />
      <HomeContainer />
      {/* <h1>App Component</h1> */}

      {/* <User data={{ name: "Aditya Shama", age: 24 }} /> */}
      
    </div>
  );
}

export default App;
