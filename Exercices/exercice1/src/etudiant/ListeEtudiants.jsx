import React, { useEffect } from 'react'
import liste_etudiants from '../data/etudiants'
import Etudiant from './Etudiant'
import { EtudiantContext } from '../App'
function ListeEtudiants() {
   const {etudiants,setEtudiants}=React.useContext(EtudiantContext)
    useEffect(()=>{
       setEtudiants(liste_etudiants) 
    },[])
  return (
    <div>
        <h2>Liste des étudiants</h2>
        <table border="1">
            <thead>
                <tr><th>Id</th><th>Nom</th><th>Note</th><th>Résultat</th></tr>
            </thead>
            <tbody>
                {
                    etudiants.map((etud)=><Etudiant key={etud.id} etudiant={etud}/>)
                }
            </tbody>
        </table>
    </div>
  )
}

export default ListeEtudiants