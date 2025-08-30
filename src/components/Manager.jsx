import React, { useEffect, useState } from 'react'
import lottie from 'lottie-web';
import { v4 as uuidv4 } from 'uuid';
import { defineElement } from 'lord-icon-element';

// Define the custom element
defineElement(lottie.loadAnimation);

const Manager = () => {
  const [isClicked, setIsClicked] = useState(false);

  const [form, setFrom] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);

  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [confirmDelete, setConfirmDelete] = useState("");
  
  const [editModal, setEditModal] = useState({ show: false, password: null });
  const [editForm, setEditForm] = useState({ site: "", username: "", password: "" });
  
  const handleChange = (e) => {
    setFrom({ ...form, [e.target.name]: e.target.value });
  }
  
  const handleDeleteChange = (e) => {
    setConfirmDelete(e.target.value);
    // If user types "delete this password" and presses Enter, delete the password
    if (e.key === "Enter" && e.target.value === "delete this password") {
      deletePassword();
    }
  }

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  }

  const handleEditClick = (password) => {
    setEditForm({
      site: password.site,
      username: password.username,
      password: password.password
    });
    setEditModal({ show: true, password });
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

  const copyFunction = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, [])

  const savePassword = () => {
    setPasswordArray([...passwordArray, {...form, id: uuidv4()}]);
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]));
    console.log([...passwordArray, form])
    window.location.reload();
  }

  const editPassword = () => {
    const updatedPasswords = passwordArray.map(item => 
      item.id === editModal.password.id 
        ? { ...editForm, id: item.id }
        : item
    );
    setPasswordArray(updatedPasswords);
    localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
    setEditModal({ show: false, password: null });
    setEditForm({ site: "", username: "", password: "" });
  }
  
  const handleDeleteClick = (id) => {
    setDeleteModal({ show: true, id });
    setConfirmDelete("");
  }

  const deletePassword = () => {
    if (confirmDelete !== "delete this password") {
      return;
    }
    
    const id = deleteModal.id;
    setPasswordArray(passwordArray.filter(item => item.id !== id));
    localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)));
    setDeleteModal({ show: false, id: null });
    setConfirmDelete("");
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
          <form action="submit" className='flex flex-col gap-6' onSubmit={(e) => { e.preventDefault(); savePassword(); }}>
          <input className='rounded-full border-2 border-green-400 text-black px-4 py-2 text-base md:text-lg w-full transition-all duration-200 hover:border-green-500 focus:border-green-500 focus:outline-none' placeholder='Enter website URL' type="text" name="site" id="Site" value={form.site} onChange={handleChange} required />
          <div className='flex gap-4 flex-col md:flex-row md:space-x-4'>
            <div className="md:w-1/2">
              <input className='rounded-full border-2 border-green-400 text-black px-4 py-2 text-base md:text-lg w-full transition-all duration-200 hover:border-green-500 focus:border-green-500 focus:outline-none' placeholder='Enter Username' type="text" name="username" id="Username" value={form.username} onChange={handleChange} required />
            </div>
            <div className="relative md:w-1/2">
              <input className='rounded-full w-full border-2 border-green-400 text-black px-4 py-2 text-base md:text-lg transition-all duration-200 hover:border-green-500 focus:border-green-500 focus:outline-none' placeholder='Enter Password' type={isClicked ? "text" : "password"} name="password" id="Password" value={form.password} onChange={handleChange} required />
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
            type='submit'
            onMouseEnter={(e) => handleButtonHover(e, true)}
            onMouseLeave={(e) => handleButtonHover(e, false)}>
            <lord-icon
              src="https://cdn.lordicon.com/vjgknpfx.json"
              trigger="hover"
              colors="primary:#121331"
              size="25">
            </lord-icon>
            Add Password
          </button>
          </form>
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
              {/* Mobile view (card layout) */}
              <div className="block md:hidden">
                <div className="space-y-4">
                  {passwordArray.map((item, index) => (
                    <div key={index} className="bg-green-200 rounded-lg p-4 shadow-sm hover:bg-green-300 transition-colors duration-200">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <a 
                            href={item.site} 
                            target="_blank" 
                            className="text-green-800 font-medium hover:text-green-600 transition-colors duration-200 break-all"
                          >
                            {item.site}
                          </a>
                        </div>
                        <div className="flex space-x-2 ml-2">
                          <span className='cursor-pointer' onClick={() => handleEditClick(item)}>
                            <lord-icon
                              src="https://cdn.lordicon.com/exymduqj.json"
                              trigger="hover"
                              size="20">
                            </lord-icon>
                          </span>
                          <span className='cursor-pointer' onClick={() => handleDeleteClick(item.id)}>
                            <lord-icon
                              src="https://cdn.lordicon.com/jzinekkv.json"
                              trigger="hover"
                              size="20">
                            </lord-icon>
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-green-700 w-20">Username:</span>
                          <span className="text-sm text-green-800 break-all">{item.username}</span>
                          <span className="cursor-pointer ml-2" onClick={() => copyFunction(item.username)}>
                            <lord-icon
                                src="https://cdn.lordicon.com/hmpomorl.json"
                                trigger="hover"
                                style={{width:"20px",height:"20px"}}>
                            </lord-icon>
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-green-700 w-20">Password:</span>
                          <span className="text-sm text-green-800 break-all">{item.password}</span>
                          <span className="cursor-pointer ml-2" onClick={() => copyFunction(item.password)}>
                            <lord-icon
                                src="https://cdn.lordicon.com/hmpomorl.json"
                                trigger="hover"
                                style={{width:"20px",height:"20px"}}>
                            </lord-icon>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop view (table layout) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm md:text-base text-left text-green-800 rounded-lg overflow-hidden">
                  <thead className="text-xs md:text-sm text-white uppercase bg-green-800">
                    <tr>
                      <th scope="col" className="px-6 py-3 w-1/3">Sites</th>
                      <th scope="col" className="px-6 py-3 w-1/4">Username</th>
                      <th scope="col" className="px-6 py-3 w-1/4">Password</th>
                      <th scope="col" className="px-6 py-3 w-24">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {passwordArray.map((item, index) => (
                      <tr key={index} className="border-b bg-green-200 border-gray-200 hover:bg-green-300 transition-colors duration-200">
                        <th scope="row" className="px-6 py-4 font-medium text-green-800">
                          <a 
                            href={item.site} 
                            target="_blank" 
                            className="hover:text-green-600 transition-colors duration-200 break-all"
                          >
                            {item.site}
                          </a>
                        </th>
                        <td className="px-6 py-4 flex-col items-center">
                          <span>{item.username}</span>
                          <span className="cursor-pointer ml-2" onClick={() => copyFunction(item.username)}>
                            <lord-icon
                                src="https://cdn.lordicon.com/hmpomorl.json"
                                trigger="hover"
                                style={{width:"20px",height:"20px"}}>
                            </lord-icon>
                          </span>
                        </td>
                        <td className="px-6 py-4 flex-col items-center">
                          <span>{item.password}</span>
                          <span className="cursor-pointer ml-2" onClick={() => copyFunction(item.password)}>
                            <lord-icon
                                src="https://cdn.lordicon.com/hmpomorl.json"
                                trigger="hover"
                                style={{width:"20px",height:"20px"}}>
                            </lord-icon>
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex space-x-3">
                            <span className='cursor-pointer' onClick={() => handleEditClick(item)}>
                              <lord-icon
                                src="https://cdn.lordicon.com/exymduqj.json"
                                trigger="hover">
                              </lord-icon>
                            </span>
                            <span className='cursor-pointer' onClick={() => handleDeleteClick(item.id)}>
                              <lord-icon
                                src="https://cdn.lordicon.com/jzinekkv.json"
                                trigger="hover">
                              </lord-icon>
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          }
        </div>

        {/* Edit Password Modal */}
        {editModal.show && (
          <div className="fixed inset-0 bg-black/90 bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Password</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="edit-site" className="block text-sm font-medium text-gray-700 mb-1">Website URL</label>
                  <input
                    id="edit-site"
                    type="text"
                    name="site"
                    value={editForm.site}
                    onChange={handleEditChange}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="edit-username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <input
                    id="edit-username"
                    type="text"
                    name="username"
                    value={editForm.username}
                    onChange={handleEditChange}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                  />
                  <span className="cursor-pointer mt-2 flex justify-end" onClick={() => copyFunction(editForm.username)}>
                    <lord-icon
                        src="https://cdn.lordicon.com/hmpomorl.json"
                        trigger="hover"
                        style={{width:"20px",height:"20px"}}>
                    </lord-icon>
                  </span>
                </div>
                <div>
                  <label htmlFor="edit-password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input
                    id="edit-password"
                    type="text"
                    name="password"
                    value={editForm.password}
                    onChange={handleEditChange}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                  />
                  <span className="cursor-pointer mt-2 flex justify-end" onClick={() => copyFunction(editForm.password)}>
                    <lord-icon
                        src="https://cdn.lordicon.com/hmpomorl.json"
                        trigger="hover"
                        style={{width:"20px",height:"20px"}}>
                    </lord-icon>
                  </span>
                </div>
              </div>
              <div className="flex justify-end gap-4 mt-6">
                <button
                  onClick={() => {
                    setEditModal({ show: false, password: null });
                    setEditForm({ site: "", username: "", password: "" });
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={editPassword}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteModal.show && (
          <div className="fixed inset-0 bg-black/90 bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm Delete</h2>
              <p className="text-gray-600 mb-4">
                To delete this password, please type "delete this password" in the field below:
              </p>
              <input
                type="text"
                value={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.value)}
                onKeyUp={handleDeleteChange}
                placeholder="Type 'delete this password'"
                className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-green-500"
                autoFocus
              />
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setDeleteModal({ show: false, id: null })}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={deletePassword}
                  className={`px-4 py-2 rounded ${
                    confirmDelete === "delete this password"
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  } transition-colors`}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Manager