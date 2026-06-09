import {useState} from 'react';
import Logo from './Logo';
import Home from './Home';
import Aboutus from './Aboutus';
import Contact from './Contact';

function App(){
  const [page,setPage] = useState('home')
  return(
    <div>
      <Logo/>
      <button onClick={()=> setPage('home')}>Home</button>
      <button onClick={()=> setPage('contact')}>Contact</button>
      <button onClick={()=> setPage('aboutus')}>Aboutus</button>

      {page === 'home' && <Home/>}
      {page === 'contact' && <Contact/>}
      {page === 'aboutus' && <Aboutus/>}
    </div>
  );
}
export default App;