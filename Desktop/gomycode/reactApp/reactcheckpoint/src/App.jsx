import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Productname from './components/Name'
import Description from './components/Description'
import Productimage from './components/Image'
import Price from './components/Price'
import 'bootstrap/dist/css/bootstrap.min.css';

import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';


function App() {

  return (
    <>
    <main style={{ display:'flex', justifyContent: 'center', marginTop: '20px', }}>
      <Card style={{ width: '20rem',backgroundColor:'#000435',borderRadius:'25px solid #000435' }}>
        
        <Productimage/>
        <Card.Body>
          <Productname/>
          <Description/>
            
        </Card.Body>
        <ListGroup className="list-group-flush" style={{display: 'flex', justifyContent:'center'}}>
          <Price/>
        </ListGroup>
        <Card.Body>
          
          <Card.Link href="#">Buy now</Card.Link>
        </Card.Body>
      </Card>

    </main>
        
    </>
  )
}


export default App
