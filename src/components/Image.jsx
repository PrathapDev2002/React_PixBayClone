
import React, { useContext } from 'react'
import PixabayContext from '../context/Pixabay'

const Image = () => {
  
  const {imageData} = useContext(PixabayContext)
  console.log(imageData)
    return (
    <>
        <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'center',gap:'2rem',marginTop:'8px',padding:'3px'}}>
            {imageData.map((data)=>(
                <div key={data.id}>
                    <div>
                        <img src={data.largeImageURL} alt="" style={{width:'250px',height:'300px',border:'1px solid white',objectFit:'cover',borderRadius:'5px'}} />
                    </div>
                </div>
            ))}
        </div>
    </>
  )
}

export default Image
