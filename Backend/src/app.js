const express = require('express');
const noteModel = require("./models/note.model");
const cors = require("cors");


const app = express();
app.use(express.json())
app.use(cors())
app.use(express.static("./public"))

// Post /api/notes

app.post('/api/notes', async (req, res) => {
    const {title, description} = req.body;

    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message:"Note Created Successfully",
        note
    })
})

// GET /api/notes

app.get('/api/notes', async (req, res) => {
    const notes = await noteModel.find()

    res.status(201).json({
        notes
    })
})

// Delete /api/notes/:id

app.delete('/api/notes/:id', async (req, res) => {
    const id = req.params.id

    await noteModel.findByIdAndDelete(id);

    res.status(200).json({
        message:"Note Deleted sucessfully"
    })
})

// Patch /api/notes/:id

app.patch('/api/notes/:id', async (req, res) => {
    const id = req.params.id
    const {description} = req.body

    await noteModel.findByIdAndUpdate(id, { description })

    res.status(200).json({
        message:"Note Updated Successfully"
    })
})

app.use('*name', (req, res) => {
    res.sendFile('C:/Users/meets/OneDrive/Desktop/Cohort 2.0/Day_95__2_2_26_Backend_Fullstack_deployment/Backend/public/index.html')
})

module.exports = app;