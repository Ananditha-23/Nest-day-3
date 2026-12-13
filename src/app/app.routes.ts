import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Conatact } from './conatact/conatact';
import { Products } from './products/products';

export const routes: Routes = [
    {
        path:'',component:Home 
    },
    {
        path:'about',component:About
    },
    {
        path:'conatact',component:Conatact
    },
    {
        path:'products',component:Products
    }
];
