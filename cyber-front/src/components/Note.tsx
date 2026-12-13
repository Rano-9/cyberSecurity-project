import { useState } from "react"
import type { Note } from "../services/types"

interface NoteProps {
    note: Note
    editNote: (Note: Note) => Promise<void>
}

const NoteObject = ({
    note,
    editNote
}: NoteProps) => {
    const [edit, setEdit] = useState(false)
    const [value, setValue] = useState(note.text)
    const pushButton = async () => {
        try{
            await editNote({...note,text:value})
            setEdit(false)
        }
        catch {
            setValue(note.text)
            setEdit(false)
        }
    }
    return (
        <li key={note.id}>
            {edit ?
                <p>
                    <input value={value} onChange={(element) => setValue(element.target.value)} />
                    <input type="button" onClick={() => pushButton()} value="Commit"/>
                </p>
                : <p>{note.text}<button onClick={() => setEdit(true)}>edit</button></p>
            }
        </li>
    )
}

export default NoteObject