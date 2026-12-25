import React from 'react'

function Etudiant({etudiant}) {
  return (
    <tr>
        <td>{etudiant.id}</td>
        <td>{etudiant.nom}</td>
        <td>{etudiant.note}</td>
        <td style={{color:etudiant.note>=10?"green":"red"}}>
            {(etudiant.note>=10)?"Admis":"Ajourné"}
        </td>
    </tr>
  )
}

export default Etudiant