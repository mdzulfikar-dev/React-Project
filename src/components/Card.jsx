import React from 'react'

const Card = ({elem, deleteHandler}) => {

  return (
   <div  className='
          lg:w-[23vw] md:w-[30vw] sm:w-[45vw] rounded-xl py-8 px-8 flex  items-center flex-col bg-mist-800'>
            <img className='h-24 w-24 object-center object-cover rounded-full' src={elem.url} />
            <h1 className='text-2xl mt-2 font-bold'>{elem.name}</h1>
            <h5 className='text-blue-500 text-lg font-semibold'>{elem.role}</h5>
            <p className='text-sm font-medium leading-tight text-center'>{elem.desc}</p>
            <button 
            onClick={(e)=>{
              deleteHandler(e)
            }}
            className='px-4 py-2 rounded text-xs cursor-pointer active:scale-95 bg-red-600 '>Remove</button>

          </div>
  )
}

export default Card
