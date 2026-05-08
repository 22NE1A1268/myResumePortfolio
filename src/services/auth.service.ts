import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

interface adminAuth {
    id: string,
    password: string,
}

@Injectable({
    providedIn: 'root'
})

export class AuthService {

    isAdminLoggedIn: boolean = false;

    private router = inject(Router)

    login(data: adminAuth): boolean {

        if (data.id === 'Rakesh1240' && data.password === '22NE1A1240') {

            this.isAdminLoggedIn = true;

            sessionStorage.setItem('adminLogin', 'true');

            // Navigate to hrdata component with absolute path
            this.router.navigate(['/hrdata']);

            return true;
        }

        return false;
    }

    logout() {

        this.isAdminLoggedIn = false;

        sessionStorage.removeItem('adminLogin');
    }

    isAuthenticated(): boolean {

        return sessionStorage.getItem('adminLogin') === 'true';
    }
}