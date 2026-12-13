import React from 'react'
import { ProduitContext } from '../App'
function FormProduit() {
    const {setProduits} = React.useContext(ProduitContext)

    const [produit, setProduit] = React.useState({id:'',nom:'',prix:'',quantite:''})
    
    const handleChange = (e) => {
        const { name, value } = e.target
        setProduit(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Add the new product to the list
        setProduits(prev => [...prev, produit])
        // Reset the form after submission
        setProduit({id:'',nom:'',prix:'',quantite:''})
    }

  return (
    <div>
        <h2>Formulaire de Produit</h2>
        <form onSubmit={handleSubmit}>
            <input name="id" onChange={handleChange} value={produit.id} type='text' placeholder='Id du produit' />
            <input name="nom" onChange={handleChange} value={produit.nom} type="text" placeholder="Nom du produit" />
            <input name="prix" onChange={handleChange} value={produit.prix} type="number" placeholder="Prix du produit" />
            <input name="quantite" onChange={handleChange} value={produit.quantite} type="number" placeholder="Quantité du produit" />
            <button type="submit">Ajouter le produit</button>
        </form>
    </div>
  )
}

export default FormProduit