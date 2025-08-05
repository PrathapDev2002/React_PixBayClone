
import React, { useContext } from 'react'
import PixabayContext from '../context/Pixabay'

const NameBar = () => {
  
  const {filterByData,setQuery} = useContext(PixabayContext)
  
    return (
    <div style={{display:'flex',justifyContent:'center'}}>
                  <div className='my-3 text-center' style={{width:'1000px',margin:'auto'}}>
      
                      <button onClick={()=>filterByData("food")} type="button" className="btn btn-outline-secondary mx-3">food</button>
                      <button onClick={()=>filterByData("nature")} type="button" className="btn btn-outline-secondary mx-3">nature</button>
                      <button onClick={()=>filterByData('science')} type="button" className="btn btn-outline-success mx-3">science</button>
                      <button onClick={()=>filterByData('education')} type="button" className="btn btn-outline-danger mx-3">education</button>
                      <button onClick={()=>filterByData('feelings')} type="button" className="btn btn-outline-warning mx-3">feelings</button>
                      <button onClick={()=>filterByData('health')} type="button" className="btn btn-outline-info mx-3">health</button>
                      <button onClick={()=>filterByData('travel')} type="button" className="btn btn-outline-light mx-3">travel</button>
      
                  </div>

                    <form action="" className='my-3 text-center' style={{width:'1000px',margin:'auto'}}>
                        <input onChange={(e)=>setQuery(e.target.value)} type="text" style={{width:'300px'}} />
                    </form>
                  
    </div>
  )
}

export default NameBar
