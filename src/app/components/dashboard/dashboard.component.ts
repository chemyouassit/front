import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
    userName: string = 'Utilisateur';
    userRole: string = '';
    isSidebarOpen: boolean = false;

    constructor(
        private router: Router,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        this.loadUserInfo();
    }

    loadUserInfo(): void {
        // Récupérer le rôle depuis localStorage
        const role = localStorage.getItem('role');
        const userId = localStorage.getItem('userId');
        const firstName = localStorage.getItem('firstName');
        const lastName = localStorage.getItem('lastName');


        if (!role || !userId) {
            // Si pas d'info utilisateur, rediriger vers login
            this.router.navigate(['/login']);
            return;
        }

        this.userRole = role;
        this.userName = `${firstName} ${lastName}`;

        // Optionnel : récupérer les détails complets de l'utilisateur via le service
        // Si vous avez une méthode getUserById dans votre AuthService
        // this.authService.getUserById(userId).subscribe({
        //   next: (user) => {
        //     this.userName = `${user.firstName} ${user.lastName}`;
        //   },
        //   error: () => {
        //     this.userName = 'Utilisateur';
        //   }
        // });
    }

    logout(): void {
        // Supprimer les données de l'utilisateur
        localStorage.removeItem('userId');
        localStorage.removeItem('role');
        localStorage.removeItem('token'); // Si vous stockez un token

        // Rediriger vers la page de connexion
        this.router.navigate(['/login']);
    }

    toggleSidebar(): void {
        this.isSidebarOpen = !this.isSidebarOpen;
    }
}