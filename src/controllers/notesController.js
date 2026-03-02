const Note = require("../models/notesModel")

const createNote = async (req, res) => {
    const { title, description } = req.body;

    const note = new Note({ title, description })
    await note.save()

    res.status(200).json({
        success: true,
        message: "Note created successfully"
    })
}

const getNotes = async (req, res) => {
    const notes = await Note.find()

    res.status(200).json({
        success: true,
        message: "Notes fetched successfully",
        data: notes
    })
}

const deleteNote = async (req, res) => {
    const id = req.params.id
    await Note.findOneAndDelete({ _id: id })


    res.status(200).json({
        success: true,
        message: "Notes deleted successfully",
    })
}

const updateNote = async (req, res) => {
    const id = req.params.id
    const { title, description } = req.body

    await Note.findOneAndUpdate(
        { _id: id },
        { title, description }
    )

    res.status(200).json({
        success: true,
        message: "Notes updated successfully",
    })
}

module.exports = { createNote, getNotes, deleteNote, updateNote };