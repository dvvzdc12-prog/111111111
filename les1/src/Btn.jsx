import React from 'react'

export default function Btn({ setNum, num }) {
  return (
    <div>
    <button setNum={setNum} />
      <button onClick={() => {
        setNum(num + 1);
     }}>+</button>
     
     <button onClick={() => {
        setNum(num - 1);
     }}>-</button>

     <button onClick={() => {
       setNum(0);
     }}>Reset</button>
    </div>
  )
}