import React from 'react'

const Search = () => {
  return (
    <div>
        <form className='searchForm'>
            <img src="/Search.svg" alt="" />
            <input type="search" placeholder='Search by name or ingredient…'/>
        </form>
    </div>
  )
}

export default Search