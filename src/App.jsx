import React, { useState } from 'react'
import "./App.css"
import Card from './components/Card'
const App = () => {
  const [name,setName] = useState("")
  const [url,setUrl] = useState("")
  const [role,setRole] = useState("")
  const [desc,setDesc] = useState("")
  localStorage.clear()
  const localData = JSON.parse(localStorage.getItem("all-users")) || []
  // const [data,setData] = useState([]);
  const [data,setData] = useState(localData);

  const formHandler = (e)=>{
    e.preventDefault()
    // const user = [...data]
    // user.push({name,url,role,desc})
    // console.log(user)
    
    const oldData = [...data];
    oldData.push({name,url,role,desc}) 

    setData(oldData)
     localStorage.setItem("all-users", JSON.stringify(oldData))
    setName("")
    setRole("")
    setUrl("")
    setDesc("")
  }

  const deleteHandler = (e)=>{
    const copyUser = [...data]
    const conf = confirm("Are you really wants to delete this element?")

    if(conf){
      copyUser.splice(e,1)
      
    }else{
      alert("Element not deleted.")
    }
    
    setData(copyUser)
    localStorage.setItem("all-users", JSON.stringify(copyUser))
  }
  return (
    <div className='flex flex-col  bg-gray-950 h-screen text-white'>
      <form onSubmit={(e)=>{
        formHandler(e)
      }}
      className='bg-gray-800 p-5 flex flex-wrap' >
        <input 
        value={name}
        onChange={(e)=>{
          setName(e.target.value)
        }}
        className=' w-[48%] border-2 rounded-sm px-2 py-3 outline-0 m-3'  type="text " placeholder='Enter your name' />

        <input 
        value={url}
         onChange={(e)=>{
          setUrl(e.target.value)
        }}
        className='w-[48%]  border-2 rounded-sm px-2 py-3  outline-0 m-3' type="text " placeholder='Image url' />

        <input
        value={role}
        onChange={(e)=>{
          setRole(e.target.value)
        }}
         className='w-[48%]  border-2 rounded-sm px-2 py-3 outline-0 m-3' type="text" placeholder='Enter role' />

        <input 
        value={desc}
        onChange={(e)=>{
          setDesc(e.target.value)
        }}
        className='w-[48%]  border-2 rounded-sm px-2 py-3 outline-0 m-3' type="text" placeholder='Enter description' />
{/*         
        <div className='flex justify-center w-full '><button className=' border-2 rounded-sm px-2 py-3 '>Create User</button></div> */}
        <button className='w-full bg-emerald-400 px-2 py-3 rounded-xl active:scale-75'>Create User</button>
      </form>
      


      <div className='px-4 py-10 flex gap-5 flex-wrap'>
        {data.map((elem,idx)=>{
          return <Card key={idx}   elem={elem}  deleteHandler={deleteHandler}/>
        })}
      </div>
      

    </div>

   
  )
}

export default App
