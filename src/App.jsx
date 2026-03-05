import React, { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {

  const [password, setPassword] = useState('')
  const [length, setLength] = useState(8)
  const [numAllowed, setNumAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)

  const passwordGenerator = useCallback( () =>{

    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" 

    if(numAllowed) str+="0123456789"
    if(charAllowed) str+="~`!@#$%^&*()_+=-'?/><"

    for (let i = 0; i <length; i++) {
      let char = Math.floor(Math.random() * str.length+1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length , numAllowed , charAllowed , setPassword] )

  useEffect( ()=>{
      passwordGenerator()
  },[length , numAllowed , charAllowed, passwordGenerator] )

  const passwordRef = useRef(null)

  const copyPassToClip = useCallback( ()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password] )

  return (
    
      <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-slate-800 rounded-xl p-8 w-180 shadow-lg">
        <h1 className="text-white text-2xl font-semibold text-center mb-6">
          Password generator
        </h1>

        <div className='flex justify-center'>
          <input
          type="text"
          value={password}
          readOnly
          ref={passwordRef}
          placeholder="Password"
          className="w-full px-4 py-3 rounded-lg text-black bg-white outline-none"
        />
          <button
            onClick={copyPassToClip}
            className='bg-blue-600 text-white rounded w-20 outline-none shrink-0 active:scale-95' 
          >copy</button>
        </div>


        <div className='flex text-sm gap-5 mt-2'>
          <div className='flex items-center gap-x-1'>
              <input
                type='range'
                min={8}
                max={100}
                value={length}
                className='cursor-pointer'
                onChange={(e)=>{setLength(e.target.value)}}
              />
              <label className='text-white text-lg'>Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
              <input 
                type='checkbox'
                defaultChecked={numAllowed}
                id='numInput'
                onChange={()=>{ setNumAllowed((prev)=>!prev ) }}
              />
              <label className='text-white text-lg'>Number</label>
            </div> 
            <div className='flex items-center gap-x-1'>
              <input 
                type='checkbox'
                defaultChecked={charAllowed}
                id='charInput'
                onChange={()=>{ setCharAllowed((prev)=>!prev ) }}
              />
              <label className='text-white text-lg'>Charater</label>
            </div> 
        </div>

      </div>

    </div>
    
  )
}

export default App