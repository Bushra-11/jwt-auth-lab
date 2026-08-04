import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { createEntry } from '../services/entriesService'
import { useParams } from 'react-router'
import { getEntryById } from '../services/entriesService'
import { updateEntry } from '../services/entriesService'

function EditEntry() {
    const [formData, setFormData] = useState({
        title: '',
        entryBody: '',
        isPublic: false
    })
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        async function loadEntry() {
            const response = await getEntryById(id)
            const { title, entryBody, isPublic } = response.data
            setFormData({ title, entryBody, isPublic })
        }
        loadEntry()
    }, [])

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
      await updateEntry(id, formData)
      navigate('/my-entries')
    } catch (err) {
      console.log(err)
    }
}
  return (
    <div>
      <h1>Edit Entry</h1>
        <form onSubmit={handelSubmit}>
            <label htmlFor="title">Title:</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} />
            <label htmlFor="entryBody">Entry Body:</label>  
            <textarea id="entryBody" name="entryBody" value={formData.entryBody} onChange={handleChange} />
            <button type="submit">Update Entry</button>
        </form>
    </div>
  )
}

export default EditEntry
