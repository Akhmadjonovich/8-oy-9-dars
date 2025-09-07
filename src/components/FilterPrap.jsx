import React, { useState } from 'react'
import PrepTime from '../filters/prep'

const FilterPrep = () => {
    let [openPrep, setOpenPrep] = useState(false)
  return (
    <div>
        <button className='p-o-Btn' onClick={() => setOpenPrep(!openPrep)}>Max Prep Time 
            <img src="/Vector.svg" alt="" />
        </button>

        {
            openPrep && <PrepTime/>
        }
    </div>
  )
}

export default FilterPrep