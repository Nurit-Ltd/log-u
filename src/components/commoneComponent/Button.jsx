import React from 'react'

const Button = ({children}) => {
  return (
    <>
        <button className="flex justify-center items-center bg-[#071630] px-6 py-2   rounded-full border border-[#111627] ">
          <p className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text text-base font-semibold shadow-md">
            {children}
          </p>
        </button>
    </>
  )
}

export default Button