import React, { useState } from 'react'

function Hero() {

  const item = [
    
  ]

  const [data, setdata] = useState({ name: "", email: "", age: "" })
  const [list, setlist] = useState(item)
  const [edit, setedit] = useState(null)

  const handleChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value })
  }

  const handleEdit = (index) => {
    setdata(list[index])
    setedit(index)
  }

  const handleDelete = (index) => {
    const confirmData = window.confirm("Are you sure you want to delete?")
    if (confirmData) {
      const newlist = list.filter((item, i) => i !== index)
      setlist(newlist)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (data.name === "" || data.email === "" || data.age === "") {
      alert("Please fill all details")
      return
    }

    if (edit !== null) {
      const updatelist = [...list]
      updatelist[edit] = data
      setlist(updatelist)
      setedit(null)
    } else {
      setlist([...list, data])
    }

    setdata({ name: "", email: "", age: "" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 p-6 flex flex-col items-center">

      {/* FORM */}
      <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md mb-6">
        <h2 className="text-2xl font-bold text-center text-purple-700 mb-4">
          {edit !== null ? "Edit User ✏️" : "Add User 💾"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Enter name"
            className="p-3 rounded-xl border focus:ring-2 focus:ring-purple-400 outline-none transition hover:shadow-md"
          />
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="p-3 rounded-xl border focus:ring-2 focus:ring-purple-400 outline-none transition hover:shadow-md"
          />
          <input
            type="number"
            name="age"
            value={data.age}
            onChange={handleChange}
            placeholder="Enter age"
            className="p-3 rounded-xl border focus:ring-2 focus:ring-purple-400 outline-none transition hover:shadow-md"
          />
          <button
            type="submit"
            className={`p-3 rounded-xl font-semibold text-white transition hover:scale-105 ${edit !== null ? "bg-yellow-500 hover:bg-yellow-600" : "bg-purple-600 hover:bg-purple-700"
              }`}
          >
            {edit !== null ? "Update" : "Add"}
          </button>
        </form>
      </div>

      {/* USER LIST */}
      <div className="w-full max-w-md flex flex-col gap-3">
        {list.length === 0 ? (
          <p className="text-white text-center">No users yet 😔</p>
        ) : (
          list.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-2xl shadow-md flex justify-between items-center hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div>
                <p className="text-gray-700 font-medium">Name: {item.name}</p>
                <p className="text-gray-500 text-sm">Email: {item.email}</p>
                <p className="text-gray-500 text-sm">Age: {item.age}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(i)}
                  className="bg-yellow-400 text-white px-3 py-1 rounded-xl hover:bg-yellow-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="bg-red-500 text-white px-3 py-1 rounded-xl hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Hero