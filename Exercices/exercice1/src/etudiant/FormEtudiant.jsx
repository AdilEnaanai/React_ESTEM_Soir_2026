import React from 'react'
import { EtudiantContext } from '../App'

function FormEtudiant() {
    const [nom,setNom]=React.useState('')
    const [note,setNote]=React.useState('')

    const nomRef=React.useRef(null)
    const noteRef=React.useRef(null)
    const idRef=React.useRef(5)
    const {etudiants,setEtudiants}=React.useContext(EtudiantContext)

    const handleSubmit=(e)=>{
        e.preventDefault()
        if (nom.trim() === ""){
            alert("Veuillez saisir le nom")
            nomRef.current.focus()
            return
        }
        if (note.trim()===""||Number(note)<0||Number(note)>20){
            alert("Note incorrecte")
            noteRef.current.focus()
            return
        }

        const etudiant={id:idRef.current,nom:nom,note:note}
        idRef.current++
        setEtudiants(prev=>[...prev,etudiant])
        setNom('')
        setNote('')
    }


  return (
    <div>
        <h2>Ajouter un étudiant</h2>
        <form onSubmit={handleSubmit}>
            <input ref={nomRef} onChange={e=>setNom(e.target.value)} type="text" value={nom} placeholder='Nom'/>
            <input ref={noteRef} onChange={e=>setNote(e.target.value)} type="number" value={note} placeholder='Note'/>
            <button type='submit'>Ajouter</button>
        </form>
    </div>
  )
}

export default FormEtudiant