
import './App.css';
import LoStorage from './Components/LoStorage';
import Mrngtest from './Components/Mrngtest';
import Signup from './Components/Signup';
import StorageExample from './Components/StorageExample'
import TimeDifferExample from './Components/TimeDifferExample';
import TmerPro from './Components/TmerPro'
import { Routes ,BrowserRouter,Route } from "react-router"
import UseCoonPare from './Components/UseCoonPare';
import EveTsk04 from './Components/EveTsk04';
import Evetsk0402 from './Components/Evetsk0402';
import Child2 from './Components/Child2';
import Apiexample from './Components/Apiexample';
import Apitask from './Components/Apitask';





function App() {
  return (
    <div className="App">
      {/* <StorageExample /> */}
       {/* <BrowserRouter>
    
      <Routes>  */}
         {/* <Route path='' element={  <Signup />}/>
        <Route path='/LoStorage' element={<LoStorage />}/> */}
 {/* <Route path='/TimeDifferExample' element={<TimeDifferExample />}/> */}
        {/* <Route path='' element={<TmerPro />}/>  */}
        {/* <Route path='' element={ <UseCoonPare />} />
        <Route path='/Child2' element={<Child2 />} />
        </Routes>
      </BrowserRouter>   */}
      
       {/* <Mrngtest /> */}
      {/* <EveTsk04 />
     <Evetsk0402 /> */}
     {/* <Apiexample /> */}
     <Apitask />
    </div>
  );
}

export default App;
