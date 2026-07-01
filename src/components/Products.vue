<script setup>
import {ref} from 'vue'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'


const router = useRouter()
const productsStore = useProductsStore()
const products= productsStore.products

//cart
const cartStore= useCartStore()
const cart= cartStore.cart
const dialog=ref(false)
const quantity=ref(1)

function view(products){
   productsStore.updateSelectedProducts(products) // keep track of the selected item
    router.push('/product_detail')
}


function buy(products){
    // Create a new object with all book properties
    const cartItem = Object.assign({},products,{ quantity: quantity.value } ) //the quantity.value shows the total .
    console.log('Adding to cart:', cartItem)
    cartStore.updateCart(cartItem)
    router.push('/cart')
}



</script>

<template>
    <v-container max-width="100%">
        
        
        <v-row class="mb-12 mt-12">
            <v-col>
                <div class="text-h4 text-display-small font-weight-bold text-center text-primary mb-6 text-white">
  <v-icon color="primary" class="mr-2">mdi-search-variant</v-icon>
  Browse Products
</div>
<v-col align="right">
    <v-btn variant="elevated" @click="dialog=true">Checkout</v-btn>
    
</v-col>
 </v-col>
        </v-row>
        <v-divider class="my-4"></v-divider>


           
        <v-row>
            <v-col v-for="products in products" :key="products.id">
                <v-card class="h-100 d-flex flex-column" width=380 color="#FFEBEE" rounded="lg">
                    <v-img :src="products.image" class="mt-3" height="200px" ></v-img>
                    <v-card-title class="text-wrap text-h5 font-weight-bold text-center text-uppercase">{{ products.name }}</v-card-title>
                    <v-card-subtitle class="text-subtitle1 text-success text-center" >
                        <v-icon color="success" class="mr-1" >mdi-cash </v-icon>
                        {{ products.price }}
                    </v-card-subtitle>
                    <v-divider class="my-2"></v-divider>
                    <v-card-actions class="justify-space-between">

                        <v-btn class="bg-primary" variant="elevated" @click="buy(products)" color="success" size="large" rounded="pill" elevation="4" 
    prepend-icon="mdi-cart">Add to Cart</v-btn>

                        <v-btn class="bg-secondary"  variant="elevated" @click="view(products)" color="info" size="large" rounded="pill" elevation="4" 
    >View Product</v-btn>

                        
  
    
                    
                    </v-card-actions>
                </v-card>

            </v-col>
        </v-row>

        
    </v-container>
    
    <!-- Checkout -->
     <v-dialog v-model="dialog" max-width="600">
        <div v-if="cart.length == 0" class="mt-12">
            <v-card>
                <v-row class="mb-12 mt-12">
                    <v-col cols="12" md="10" sm="12" align="center">
                        <div class="text-display-small">
                            Your cart is empty!
                        </div>
                    </v-col>
                    <v-col cols="12" md="2" sm="12" align="right">
                        <v-btn class="ma-2" color="primary" icon="mdi-close" @click="dialog = false"></v-btn>
                    </v-col>
                </v-row>
            </v-card>
        </div>
        <div v-else>
        <v-row>
            <v-col md="12">
                <v-card>
                    <v-row class="ma-4">
                        <v-col cols="12" md="10" sm="12">
                            <div class="text-display-small">
                                Cart
                            </div>
                        </v-col>
                        <v-col cols="12" md="2" sm="12" align="right">
                            <v-btn color="primary" icon="mdi-close" @click="dialog = false"></v-btn>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-divider/>
                        <v-col md="6">
                            <v-list lines="two" >
                                <v-list-item
                                    v-for="item in cart"
                                    :key="item"
                                    :title="item.name"
                                    :subtitle="'Total: ' + item.price * item.quantity"
                                    color="primary"
                                ></v-list-item>
                                
                            </v-list>
                        </v-col>
                        <v-divider/>
                    </v-row>
                    <v-card-actions>
                        <v-spacer/>
                        <v-btn variant="elevated">Pay via MPesa</v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
        </div>
    </v-dialog>
</template>
