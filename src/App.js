
import { BrowserRouter,Switch ,Route} from 'react-router-dom';
import './App.css';
import Header from './Header/header';
import Home from './pages/Home/home'
import Slider from './components/Slider/slider';



function App() {
  return (
    <div className="App">
      <BrowserRouter>
          <Header />
          <Slider />
          <Switch>
            <Route exact path="/" component = {Home} />
          </Switch>
      </BrowserRouter>
    </div>
  );
}

export default App;
