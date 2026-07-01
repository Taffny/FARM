<script setup>

</script>

<template>
    <v-container max-width="100%">
        <v-row>
            <v-col>
                <v-carousel cycle>
                    <v-carousel-item src="/farm1.jpg" cover></v-carousel-item>
                    <v-carousel-item src="/farm2.jpg" cover></v-carousel-item>
                    <v-carousel-item src="/farm3.jpg" cover></v-carousel-item>
                    <v-carousel-item src="/farm4.jpg" cover></v-carousel-item>
                </v-carousel>
            </v-col>
        </v-row>
    </v-container>
<!-- About Us -->
 <v-container class="bg-secondary" max-width="100%">
    <v-card elevation="4" rounded="lg" class="pa-6 bg-gradient" color="primary">
    <h2 class="text-h3 text-center mb-6">Welcome to Farm It!</h2>
    <p class="text-body-1 mb-4">
      Our online bookstore is more than just a place to buy books—it’s a vibrant hub for readers of all ages and interests.
    </p>
    <p class="text-body-1 mb-4">
      With a <span class="font-weight-bold">curated selection</span> spanning timeless classics, contemporary bestsellers, niche genres, and educational resources, we make discovering your next great read effortless.
    </p>
    <p class="text-body-1 mb-4">
      Beyond offering books, we’re building a <span class="font-weight-bold">community</span> where stories connect people, with themed collections and <span class="font-weight-bold">exclusive promotions</span>.
    </p>
  </v-card>
 </v-container>

<!-- Offers -->
 <v-container max-width="100%">
    <v-row>
        <v-col md="3" sm="6" xs="12">
            <v-card height="100%" elevation="2" rounded="lg" class="d-flex flex-column h-100"> 
                <v-img src="/carrot.jpg" cover></v-img>
                <v-card-title>Carrots</v-card-title>
                <v-card-subtitle>Ksh 100 per kg</v-card-subtitle>
                <v-spacer></v-spacer>
                <v-btn to="/product_detail" color="primary"  class="px-3"  rounded="pill" >View</v-btn>
            </v-card>
        </v-col>
        <v-col md="3" sm="6" xs="12">
            <v-card  height="100%" elevation="2" rounded="lg" class="d-flex flex-column h-100">
                <v-img src="/tomato.jpg" cover></v-img>
                <v-card-title>Tomatoes</v-card-title>
                <v-card-subtitle>Ksh 200 per kg</v-card-subtitle>
                 <v-spacer></v-spacer>
                <v-btn to="/product_detail" color="primary" rounded="pill"  class="px-3">View</v-btn>
            </v-card>
        </v-col>
        <v-col md="3">
            <v-card  height="100%" elevation="2" rounded="lg" class="d-flex flex-column h-100">
                <v-img src="/strawberry.jpg" cover></v-img>
                <v-card-title>Strawberries</v-card-title>
                <v-card-subtitle>Ksh 150 per kg</v-card-subtitle>
                <v-spacer></v-spacer>
                
                <v-btn to="/product_detail" color="primary"  class="px-3"  rounded="pill">View</v-btn>
            </v-card>
        </v-col>
        <v-col md="3">
            <v-card  height="100%" elevation="2" rounded="lg" class="d-flex flex-column h-100">
                <v-img src="/mint.jpg" cover></v-img>
                <v-card-title>Mint leaves</v-card-title>
                <v-card-subtitle>Ksh 150 per kg</v-card-subtitle>
                 <v-spacer></v-spacer>
                <v-btn to="/product_detail" color="primary"  class="px-3"  rounded="pill">View</v-btn>
            </v-card>
        </v-col>
    </v-row>
 </v-container>

 <!-- Footer -->
  <v-container class="bg-primary" max-width="100%">
    <v-row>
        <v-col>
            <div align="center">
                <router-link to="/">
                    <v-img src="/logo.jpg" width="50%" height="50%" ></v-img>
                </router-link>

                <p> Copyright Farm it Online &copy; 2026</p>
            </div>
        </v-col>
        <v-col md="4" >
            <div class="text-center">
                <p>Follow us on:</p>
                <v-icon icon="mdi-instagram"></v-icon>
                <v-icon icon="mdi-twitter"></v-icon>
                <v-icon icon="mdi-facebook"></v-icon>
            </div>
        </v-col>
        <v-col md="4">
            <div class="text-center">
                <p> Contact Us:</p>
                <p>Email: info@farmitonline.com</p>
                <p>Phone: 254712345789</p>
            </div>
        </v-col>
    </v-row>
  </v-container>
</template>