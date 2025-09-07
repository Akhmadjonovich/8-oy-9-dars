import React, { useState } from 'react'

const PrepTime = () => {
    let [selected, setSelected] = useState("")
    let handlechange = (event) => {
        setSelected(event.target.value)
    }

    let handleClear = () => {
        setSelected("")
    }
  return (
    <div className='prep'>PrepTime

        <div className='prepWrap'>
            <label>
                <input 
                type="radio" 
                value={0}
                checked = {selected === "0" }
                onChange={handlechange}
                />
                0 minute
            </label>
            <label>
                <input 
                type="radio" 
                value={5}
                checked = {selected === "5"}
                onChange={handlechange}
                />
                5 minutes
            </label>
            <label>
                <input 
                type="radio" 
                value={10}
                checked = {selected === "10" }
                onChange={handlechange}
                />
                10 minutes
            </label>
        </div>
        <button onClick={handleClear} className='clearBtn'>
            Clear
        </button>
    </div>
  )
}

export default PrepTime