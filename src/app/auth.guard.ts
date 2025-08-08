import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
    const loggedIn = localStorage.getItem('user');
    if (loggedIn) {
        return true;
    }

    const router = inject(Router);
    return router.createUrlTree(['/login']);  // ← ✅ التوجيه الصحيح
};

