
import React, { useEffect, useState } from 'react'
import PixabayContext from './Pixabay'

const PixabayState = (props) => {
  
   const[imageData,setImageData] = useState([]);
   const [query,setQuery] = useState('');

   const api_key = '51635709-0ce77d6fdf9d53eab68201e96';

   useEffect(()=>{
    const fetchData = async()=>{
        const api = await fetch(`https://pixabay.com/api/?key=${api_key}&q=${query}&image_type=photo&category=fashion&pretty=true&per_page=50`);
        const data = await api.json();
        setImageData(data.hits)
        // console.log(data.hits)
    }
    fetchData();
   },[query])

   const filterByData = async(cart)=>{
       
        const api = await fetch(`https://pixabay.com/api/?key=${api_key}&image_type=photo&category=${cart}&pretty=true&per_page=50`);
        const data = await api.json();
        setImageData(data.hits)
        console.log(data.hits)
    
   }

  
    return (
    <PixabayContext value={{imageData,filterByData,setQuery}}>
        {props.children}
    </PixabayContext>
  )
}

export default PixabayState
