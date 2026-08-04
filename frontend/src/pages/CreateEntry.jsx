import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { createEntry } from '../services/entriesService'

function CreateEntry() {
const [formData, setFormData] = useState({
    title: '',
    entryBody: '',
    isPublic: false
})

const navigate = useNavigate()

function handleChange(event) {
  const { name, type, value, checked } = event.target;

  setFormData((prev) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
}

async function handelSubmit(event){
    event.preventDefault()
    try {
      await createEntry(formData)
      navigate('/my-entries')
    } catch (err) {
      console.log(err)
    }
}
  return (
    <div>
        <h1>Create Entry</h1>
        <form onSubmit={handelSubmit}>
            <label htmlFor="title">Title:</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} />
            <label htmlFor="entryBody">Entry Body:</label>
            <textarea id="entryBody" name="entryBody" value={formData.entryBody} onChange={handleChange} />
            <label htmlFor="isPublic">Is Public:</label>
            <input type="checkbox" id="isPublic" name="isPublic" checked={formData.isPublic} onChange={handleChange} />
            <button type="submit">Create Entry</button>
        </form>
      
    </div>
  )
}

export default CreateEntry
