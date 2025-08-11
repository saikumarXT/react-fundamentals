import { useEffect, useState } from 'react'

import './App.css'


function App(){

return<div>
  this is prop
  <CreatePro a={10} b={20}/>
</div>
}


function CreatePro(props){

return<div>
  <p>additional value the both number{props.a} and {props.b} is this {props.a + props.b}</p>
</div>
}

export default App






//condtional rendering//..........


/*
import { useEffect, useState } from 'react'

import './App.css'
import {PostComponents} from './post'


function App() {
const[isflip,SetFlip]=useState(true);

function Good( ){
  SetFlip(isflip => !isflip);
}

  return<div>
    { isflip && <HelloWorld/>}
    <button onClick={Good}> stop </button>
  </div>
}


 function HelloWorld(){
  const[count ,setCount]=useState(0)

    useEffect(function(){
      setInterval(()=>{
        console.log('printing inside the setinterval of use effect')
        setCount(count => count + 1);
      },1000)
    },[])
    return <div>
      <p>{count}</p>
    </div>
  }

export default App




*/



/* cleanup feture for useEffect when ever it unmounts auto matically its cleart the timer

import { useEffect, useState } from 'react'

import './App.css'
import {PostComponents} from './post'


function App() {
const[isflip,SetFlip]=useState(true);

function Good( ){
  SetFlip(isflip => !isflip);
}

  return<div>
    { isflip && <HelloWorld/>}
    <button onClick={Good}> stop </button>
  </div>
}


 function HelloWorld(){
  const[count ,setCount]  =useState(0)
  const[count1,setCount1] =useState(0)

  function ReRender(){
    setCount1(count1 => count1 + 1);
  }


    useEffect(function(){
      const timer= setInterval(()=>{
        console.log('printing inside the setinterval of use effect')
        setCount(count => count + 1);
      },1000);
      return ()=>{
        clearInterval(timer);
      }
    },[count1])
    return <div>
      <p>{count}</p>
      <button onClick={ReRender}>rerender</button>
    </div>
  }

export default App

*/