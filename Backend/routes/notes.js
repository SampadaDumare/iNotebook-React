const express = require('express');
const router = express.Router();
const Notes = require('../models/Notes');
const fetchuser = require('../middleware/fetchuser');
const { body, validationResult } = require('express-validator');

//Route1 : Get all notes using: GET "/api/notes/fetchallnotes". login required
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    try {
        const notes = await Notes.find({ user: req.user.id });
        res.json(notes);

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})


//Route2 : Add notes using: GET "/api/notes/addnotes". login required
router.post('/addnotes', fetchuser, [
    body('title', 'Enter a valid title').isLength({ min: 2 }),
    body('description', 'Enter a valid description').isLength({ min: 5 })
], async (req, res) => {

    try {
        // If there are errors in entering title and descrip then throw these errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).json({ errors: errors.array() });
        }

        // Create new note
        const { title, description, tag } = req.body;
        const note = new Notes({
            title, description, tag, user: req.user.id
        })
        const savednotes = await note.save();

        res.json(savednotes);

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})

//Route3 : Update notes using: PUT "/api/notes/updatenotes". login required
router.put('/updatenotes/:id', fetchuser, async (req, res) => {
    try {
        const { title, description, tag } = req.body;
        // create a newNote object
        const newNote = {};
        if (title) { newNote.title = title; }
        if (description) { newNote.description = description; }
        if (tag) { newNote.tag = tag; }

        // Find note to be updated and update it
        let note = await Notes.findById(req.params.id); // find the note using note id we passed as paramerter
        if (!note) { return res.status(404).send("Not Found") } // if note not found

        // Allow updation only if user owns this note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).send("Not Allowed");
        }

        note = await Notes.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true }); // this updates the note
        res.json(note);

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})


//Route4 : Delete notes using: DELETE "/api/notes/deletenotes". login required
router.delete('/deletenotes/:id', fetchuser, async (req, res) => {
    try {
        // Find note to be updated and update it
        let note = await Notes.findById(req.params.id); // find the note using note id we passed as paramerter
        if (!note) { return res.status(404).send("Not Found") } // if note not found

        // Allow deletion only if user owns this note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).send("Not Allowed");
        }

        note = await Notes.findByIdAndDelete(req.params.id); // this deletes the note
        res.json({ "success": "Note deleted successfuly", note: note });

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})

module.exports = router;