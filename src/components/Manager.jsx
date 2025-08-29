import React, { useEffect, useState } from 'react'
import lottie from 'lottie-web';
import { defineElement } from 'lord-icon-element';

// Define the custom element
defineElement(lottie.loadAnimation);

const Manager = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [form, setFrom] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([])
  const handleChange = (e) => {
    setFrom({ ...form, [e.target.name]: e.target.value });
  }
  const handleButtonHover = (event, isHovering) => {
    const icon = event.currentTarget.querySelector('lord-icon');
    if (icon) {
      if (isHovering) {
        icon.trigger = 'loop';
      } else {
        icon.trigger = 'none';
        icon.state = 'in-ended';
      }
    }
  };

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, [])

  const savePassword = () => {
    setPasswordArray([...passwordArray, form]);
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]));
    window.location.reload();
  }


    const handleDownload = () => {
      const data = localStorage.getItem("passwords");
      if (!data) {
        alert("No data found in localStorage!");
        return;
      }
      const blob = new Blob([data], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "Passwords.json";
      link.click();
    };

  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#0f06_100%)]">
      </div>
      <div className="mycontainer mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl">
        <h1 className='font-bold text-4xl md:text-5xl text-center mb-4'>
          <span className='text-green-300'>&lt;</span>
          Pass
          <span className='text-green-300'>OP</span>
          <span className='text-green-300'>/&gt;</span>
        </h1>
        <p className='text-green-900 text-center text-lg md:text-xl mb-8'>Your own Password Manager</p>
        <div className="text-white flex flex-col gap-6 md:gap-8 p-4 max-w-2xl mx-auto">
          <input className='rounded-full border-2 border-green-400 text-black px-4 py-2 text-base md:text-lg w-full transition-all duration-200 hover:border-green-500 focus:border-green-500 focus:outline-none' placeholder='Enter website URL' type="text" name="site" id="Site" value={form.site} onChange={handleChange} />
          <div className='flex gap-4 flex-col md:flex-row md:space-x-4'>
            <div className="md:w-1/2">
              <input className='rounded-full border-2 border-green-400 text-black px-4 py-2 text-base md:text-lg w-full transition-all duration-200 hover:border-green-500 focus:border-green-500 focus:outline-none' placeholder='Enter Username' type="text" name="username" id="Username" value={form.username} onChange={handleChange} />
            </div>
            <div className="relative md:w-1/2">
              <input className='rounded-full w-full border-2 border-green-400 text-black px-4 py-2 text-base md:text-lg transition-all duration-200 hover:border-green-500 focus:border-green-500 focus:outline-none' placeholder='Enter Password' type={isClicked? "text" : "password"} name="password" id="Password" value={form.password} onChange={handleChange} />
              <span className='absolute right-3 top-1.5 md:top-2 text-black cursor-pointer'
                onClick={() => setIsClicked(!isClicked)}>
                {isClicked ?
                <lord-icon
                  src="https://cdn.lordicon.com/dicvhxpz.json"
                  trigger="hover"
                  state="hover-cross">
                </lord-icon>
                :
                <lord-icon
                  src="https://cdn.lordicon.com/dicvhxpz.json"
                  trigger="hover">
                </lord-icon>
                }
              </span>
            </div>
          </div>
          <button
            className='text-black flex items-center justify-center gap-3 border-2 border-green-300 rounded-full px-6 py-3 w-fit mx-auto text-base md:text-lg font-medium transition-all duration-200 hover:bg-green-300 hover:text-white'
            onMouseEnter={(e) => handleButtonHover(e, true)}
            onMouseLeave={(e) => handleButtonHover(e, false)}
            onClick={savePassword}>
            <lord-icon
              src="https://cdn.lordicon.com/vjgknpfx.json"
              trigger="hover"
              colors="primary:#121331"
              size="25">
            </lord-icon>
            Add Password
          </button>
          {passwordArray.length > 0 && (
            <button
              onClick={handleDownload}
              className='text-black flex items-center justify-center gap-3 border-2 border-green-300 rounded-full px-6 py-3 w-fit mx-auto text-base md:text-lg font-medium transition-all duration-200 hover:bg-green-300 hover:text-white'
              onMouseEnter={(e) => handleButtonHover(e, true)}
              onMouseLeave={(e) => handleButtonHover(e, false)}
            >
              <lord-icon
                src="https://cdn.lordicon.com/xhdhjyqy.json"
                trigger="hover"
                colors="primary:#121331"
                size="25">
              </lord-icon>
              Download Passwords
            </button>
          )}
        </div>

        <div className="mt-12 max-w-full overflow-hidden">
          {passwordArray.length === 0 && 
            <div className="text-center text-gray-600 text-lg md:text-xl">No passwords saved yet.</div>
          }
          {passwordArray.length !== 0 && 
          <>
            <h1 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">Your Passwords</h1>
            <div className="overflow-x-auto">
              <table className="w-full text-sm md:text-base text-left text-green-800 rounded-lg overflow-hidden">
                <thead className="text-xs md:text-sm text-white uppercase bg-green-800">
                  <tr>
                    <th scope="col" className="px-4 md:px-6 py-3">
                      Sites
                    </th>
                    <th scope="col" className="px-4 md:px-6 py-3">
                      Username
                    </th>
                    <th scope="col" className="px-4 md:px-6 py-3">
                      Passwords
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {passwordArray.map((item, index) => (
                    <tr key={index} className="border-b bg-green-200 border-gray-200 hover:bg-green-300 transition-colors duration-200">
                      <th scope="row" className="px-4 md:px-6 py-4 font-medium break-all md:break-normal text-green-800">
                        <a target='_blank' href={item.site} className="hover:text-green-600 transition-colors duration-200">{item.site}</a>
                      </th>
                      <td className="px-4 md:px-6 py-4 break-all md:break-normal">
                        {item.username}
                      </td>
                      <td className="px-4 md:px-6 py-4 break-all md:break-normal">
                        {item.password}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
          }
        </div>
      </div>
    </>
  )
}

export default Manager