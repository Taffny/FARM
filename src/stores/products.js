import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
        const products= {
            0:{
                id: 1,
                name: "Tomato",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'tomato.jpg'
            },
            1:{
                id: 2,
                name: "Carrot",
                category: "Vegetable",
                price: 150,
                availability: true,
                image: 'carrot.jpg'
            },
            2:{
                id: 3,
                name: "Strawberry",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'strawberry.jpg'
            },
            3:{
                id: 4,
                name: "Mint",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'mint.jpg'
            },
            4:{
                id: 5,
                name: "Pineapple",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'pineapple.jpg'
            },
            5:{
                id: 6,
                name: "Mango",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'mango.jpg'
            },
            6:{
                id: 7,
                name: "Orange",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'orange.jpg'
            },
            7:{
                id: 8,
                name: "Watermelon",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'melon.jpg'
            },
            8:{
                id: 9,
                name: "Lemon",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'lemon.jpg'
            },

        }
        const selectedProducts=ref(null)
       
        return{
            products, selectedProducts
        }
   },
   actions:{
    updateSelectedProducts(payload){
        this.selectedProducts= payload
    }
       
   },
   persist: true,
})