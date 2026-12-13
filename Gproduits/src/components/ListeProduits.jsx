import React from 'react'
import FormProduit from './FormProduit'
import { ProduitContext } from '../App'
function ListeProduits() {
const { produits } = React.useContext(ProduitContext)
  return (
    <div>
        <h2>Liste des Produits</h2>
        <table border='1'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prix</th>
                    <th>Quantité</th>
                </tr>
            </thead>
            <tbody>
                {produits.map((produit) => (
                    <tr key={produit.id}>
                        <td>{produit.id}</td>
                        <td>{produit.nom}</td>
                        <td>{produit.prix}</td>
                        <td>{produit.quantite}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default ListeProduits