import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Productos } from './pages/productos/productos';
import { Novedades } from './pages/novedades/novedades';
import { Principal } from './layouts/principal/principal';
import { LayoutLogin } from './layouts/auth/layoutLogin';

export const routes: Routes = [
    {
        path: "layout",
        component: Principal,
        children: [
            {
                path: "",
                component: Novedades
            },
            {
                path: "productos",
                component: Productos,
                title: "Ofertas"
            }
        ]
    },
    {
        path: "auth",
        component: LayoutLogin,
        children: [
            {
                path: "login",
                component: Login,
                title:"Iniciar sesion"
            }
        ]
    },
    {
        path: "",
        component: Novedades,
        // redirectTo: "layout"
    },
    {
        path: "productos",
        component: Productos,
        title: "Ofertas"
    }
];
