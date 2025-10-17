import React from 'react'
import useUserStore from '../../Store/store'

function Home() {
    const {name}=useUserStore();
  return (
    <div className="h-screen flex flex-1 justify-center items-center">
      <div className='flex-col gap-4'>
        {/* <h1 className="text-3xl font-bold">Welcome to the Home Page</h1> */}
        <h1 className="text-3xl font-bold">Hello '{name}'!</h1>
      </div>
    </div>
  );
}

export default Home