import { useEffect, useState, type SubmitEvent } from "react"
import type { Note } from "../services/types"
import { createNote, getNotes, updateNote } from "../services/notesService"
import NoteForm from './forms/NoteForm'
import NoteObject from "./Note"
import { useAuthContext } from "../services/context"

interface FormElements extends HTMLFormControlsCollection {
    noteInput: HTMLInputElement
    notePublic: HTMLInputElement
}

export interface NoteFormElements extends HTMLFormElement {
    readonly elements: FormElements
}

const Notes = () => {
    const [notes, setNotes] = useState<Note[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const { authState } = useAuthContext()

    const user = authState.data.status == "authenticated" ? authState.data.user : null

    useEffect(() => {
        let isMounted = true

        async function loadNotes() {
            try {
                const fetchedNotes = await getNotes()
                if (isMounted) {
                    setNotes(fetchedNotes)
                }
            } catch (error) {
                if (isMounted) {
                    setError(error instanceof Error ? error.message : 'Unable to load Notes.')
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        loadNotes()
        console.log("loading notes")
        return () => {
            isMounted = false
        }
    }, [])

    const submitPressed = async (event: SubmitEvent<NoteFormElements>) => {
        event.preventDefault()
        const note = event.currentTarget.elements.noteInput.value
        if (!note) { console.log("returned no text"); return }

        const notePublic = event.currentTarget.elements.notePublic.checked

        try {
            await createNote({ text: note, public: notePublic })
            const fetchedNotes = await getNotes()
            setNotes(fetchedNotes)
        }
        catch (error) {
            console.log(error)
        }
        console.log(note, notePublic)
    }

    const editNote = async (note: Note) => {
        try {
            const newNote = await updateNote(note.id, note)
            const newNotes = notes.map((oldNote) => {
                if (oldNote.id === newNote.id)
                    return newNote
                return oldNote
            })
            setNotes(newNotes)
        }

        catch (err) {
            console.error(err)
        }
    }

    return (
        (<div className="content">
            <div className="col">
                <h1>Notes</h1>
                {isLoading ? <p>Loading notes...</p> : null}
                {error ? <p>{error}</p> : null}
                {!isLoading && !error ? (
                    notes.length > 0 ? (
                        <ul>
                            {notes.map((note) => (
                                note.user == user?.username ?
                                    <NoteObject note={note} editNote={editNote} /> :
                                    !note.public ? null :
                                    <NoteObject note={note} editNote={editNote} />
                            ))}
                        </ul>
                    ) : (
                        <p>No notes found</p>
                    )
                ) : null}
            </div>
            <div className="col">
                <h2>Actions</h2>
                <NoteForm submitPressed={submitPressed} />
            </div>
        </div>)
    )
}

export default Notes 
