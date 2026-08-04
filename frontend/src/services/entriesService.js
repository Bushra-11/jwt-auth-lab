import api from './api'

async function getMyEntries(){
    const response = await api.get('/entries/my-entries')
    return response
}

async function getAllEntries(){
    const response = await api.get('/entries')
    return response
}

async function getEntryById(id){
    const response = await api.get(`/entries/${id}`)
    return response
}

async function createEntry(body){
    const response = await api.post('/entries', body)
    return response
}

async function updateEntry(id, body){
    const response = await api.put(`/entries/${id}`, body)
    return response
}

async function deleteEntry(id){
    const response = await api.delete(`/entries/${id}`)
    return response
}

export {
    getMyEntries,
    getAllEntries,
    getEntryById,
    createEntry,
    updateEntry,
    deleteEntry
}