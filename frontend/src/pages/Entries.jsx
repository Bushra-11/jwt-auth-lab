import React, { useEffect, useState } from 'react'
import { getAllEntries } from '../services/entriesService'
import { useNavigate } from 'react-router'


function Entries() {
    const [entries, setEntries] = useState([])
    const navigate = useNavigate()
    useEffect(()=>{
        async function loadEntries(){
            const response = await getAllEntries()
            setEntries(response.data)
        }
        loadEntries()
    },[])

  return (
    <div>
      <h1>All Entries</h1>
      {entries.map((oneEntry)=>
      <div key={oneEntry.id}>
        <h2>{oneEntry.title}</h2>
        <p>{oneEntry.entryBody}</p>
        </div>
    )}
    </div>
  )
}

export default Entries
