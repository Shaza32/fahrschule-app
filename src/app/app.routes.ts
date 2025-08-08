import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { LernenComponent } from './lernen/lernen';
import { authGuard } from './auth.guard';
import { HomeComponent } from './home/home'; // <-- استيراد الصفحة الجديدة
import { ThemenComponent } from './themen/themen';

export const routes: Routes = [
    { path: '', component: HomeComponent }, // صفحة رئيسية
    { path: 'home', component: HomeComponent }, // هذا مهم
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'themen', component: ThemenComponent },

    {
        path: 'lernen',
        component: LernenComponent,
        canActivate: [authGuard]
    }
];
