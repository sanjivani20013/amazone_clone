import React from 'react';

 import Event from './Componets/event/Event';
  import Form from './Componets/form/Form';
// import Api from './Componets/api/Api';
import Api from './Componets/event/Api';






const App = () => {
  return (
    <>
     <Event/>
     <Form/> 
    <Api/>
    
    </>
  );
};

export default App;