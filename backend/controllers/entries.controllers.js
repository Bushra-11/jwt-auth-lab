const router = require('express').Router()

const Entry = require('../models/Entry')

async function createEntry(req, res){
    try{
        const { title, entryBody, isPublic } = req.body
        const owner = req.user._id

        const createEntry =  await Entry.create({
            title,
            entryBody,
            isPublic,
            owner
        })

        res.status(201).json(createEntry)
    }catch(err){
        console.log(err)
        res.status(500).json({ message: 'Error creating entry' })
    }
}

async function getAllPublicEntries(req, res){
    try{
        const publicEntries = await Entry.find({ isPublic: true }).populate('owner', 'username')
        res.status(200).json(publicEntries)

    }catch(err){
        console.log(err)
        res.status(500).json({ message: 'Error getting entries' })
    }
}

async function myEntries(req, res){
    try{
        const entries = await Entry.find({ owner: req.user._id })
        res.status(200).json(entries)

    }catch(err){
        console.log(err)
        res.status(500).json({ message: 'Error getting entries' })
    }
}

async function getEntryById(req, res){
    try{
        const foundEntry = await Entry.findById(req.params.id)
        if(!foundEntry){
            return res.status(404).json({ message: 'Entry not found' })
        }
        if(!foundEntry.isPublic && req.user._id.toString() !== foundEntry.owner.toString()){
            return res.status(403).json({ message: "you cant view this entry" })
        }
        res.status(200).json(foundEntry)

    }catch(err){
        console.log(err)
        res.status(500).json({ message: 'Error getting entry' })
    }
}

async function deleteEntry(req, res){
    try{
        const foundEntry = await Entry.findById(req.params.id)
        if(!foundEntry){
            return res.status(404).json({ message: 'Entry not found' })
        }
        if(req.user._id.toString() !== foundEntry.owner.toString()){
            return res.status(403).json({message: "you cant delete this entry"})
        }
        const deletedEntry = await Entry.findByIdAndDelete(req.params.id)
        res.status(200).json(deletedEntry)

    }catch(err){
        console.log(err)
        res.status(500).json({ message: 'Error deleting entry' })
    }
}

async function updateEntry(req,res){
    try{
        const foundEntry = await Entry.findById(req.params.id)
        if(!foundEntry){
            return res.status(404).json({ message: 'Entry not found' })
        }
        if( req.user._id.toString() !== foundEntry.owner.toString()){
            return res.status(403).json({ message: 'You cant edit this entry' })
        }

        const editedEntry = await Entry.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json(editedEntry)


    }catch(err){
        console.log(err)
        res.status(500).json({ message: 'Error editing entry' })
    }
}

module.exports = {
    createEntry,
    getAllPublicEntries,
    myEntries,
    getEntryById,
    deleteEntry,
    updateEntry
}