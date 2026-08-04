import { getMyEntries, deleteEntry } from '../services/entriesService'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'

function MyEntries() {
    const [entries, setEntries] = useState([])
    const navigate = useNavigate()


     async function loadEntries() {
            try{
                const response = await getMyEntries()
            setEntries(response.data)
            }catch(err){
                console.log(err)
            }
        }
    
    async function handleDelete(id) {
        try{
            await deleteEntry(id)
            loadEntries()
            
        }catch(err){
            console.log(err)
        }
    }

        useEffect(() => {
       
        loadEntries()
    }, [])

    return (
        <div>
            <h1>My Entries</h1>
            {entries.map((oneEntry) => (
                <div key={oneEntry._id}>
                    <h2>{oneEntry.title}</h2>
                    <p>{oneEntry.entryBody}</p>
                    <button onClick={() => navigate(`/entries/${oneEntry._id}/edit`)}>Edit</button>
                    <button onClick={() => handleDelete(oneEntry._id)}>Delete</button>
                </div>
            ))}
        </div>
    )
}

export default MyEntries
