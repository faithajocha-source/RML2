import React from 'react'
import Header from '../Components/Header'
import { CgEnter } from 'react-icons/cg'

const Home = () => {
  return (
    <div>
        <Header/>
        <div style={{
            background: "url('./1759498844959_084635.jpg')",
             backgroundPosition: "center", backgroundSize:"cover"
 }} 
 className='h-[100vh] text-center flex justify-center' >
    <h1 className='text-3xl font-bold
    text-shadow-2xs text-center'>WELCOME TO FAJO TECH</h1>


 </div>

    </div>
  )
}

export default Home