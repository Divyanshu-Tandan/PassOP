import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-slate-800 text-white py-4 mt-auto'>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center items-center gap-2">
          <div className='font-bold text-xl'>
            <span className='text-green-300'>&lt;</span>
            Pass
            <span className='text-green-300'>OP</span>
            <span className='text-green-300'>/&gt;</span>
          </div>
          <div className='text-center'>
            <p>Made with <span className="text-red-500">❤</span> by Divyanshu Tandan</p>
          </div>
        </div>
        <div className="text-center text-sm mt-2 text-gray-400">
          © {new Date().getFullYear()} PassOP. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
