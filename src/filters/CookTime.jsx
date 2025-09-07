import React, { useState } from 'react'

const CookTime = () => {
    let [selected, setSelected] = useState("")
    let handlechange = (event) => {
        setSelected(event.target.value)
    }

    let handleClear = () => {
        setSelected("")
    }
  return (
    <div className='prep'>CookTime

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
            <label>
                <input 
                type="radio" 
                value={15}
                checked = {selected === "15" }
                onChange={handlechange}
                />
                15 minutes
            </label>
            <label>
                <input 
                type="radio" 
                value={20}
                checked = {selected === "20" }
                onChange={handlechange}
                />
                20 minutes
            </label>
        </div>
        <button onClick={handleClear} className='clearBtn'>
            Clear
        </button>
    </div>
  )
}

export default CookTime