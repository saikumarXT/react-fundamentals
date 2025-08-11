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















//condtional rendering//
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