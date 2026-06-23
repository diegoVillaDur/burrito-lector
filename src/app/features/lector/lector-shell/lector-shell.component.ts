import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lector-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="layout-wrapper layout-content-navbar">
      <div class="layout-container">

        <!-- Sidebar -->
        <aside id="layout-menu" class="layout-menu menu-vertical menu bg-menu-theme">
          <div class="app-brand demo">
            <a routerLink="/burritolector/galeria" class="app-brand-link">
              <span class="app-brand-text demo fw-bolder ms-2">🫏 Burrito Lector</span>
            </a>
            <a href="javascript:void(0);" class="layout-menu-toggle menu-link text-large ms-auto d-block d-xl-none">
              <i class="bx bx-chevron-left bx-sm align-middle"></i>
            </a>
          </div>

          <div class="menu-inner-shadow"></div>

          <ul class="menu-inner py-1">
            <!-- Galería -->
            <li class="menu-item" routerLinkActive="active">
              <a routerLink="/burritolector/galeria" class="menu-link">
                <i class="menu-icon tf-icons bx bx-book-open"></i>
                <div>Galería</div>
              </a>
            </li>

            <!-- Afinidad -->
            <li class="menu-item" routerLinkActive="active">
              <a routerLink="/burritolector/afinidad" class="menu-link">
                <i class="menu-icon tf-icons bx bx-user-check"></i>
                <div>Afinidad</div>
              </a>
            </li>

            <li class="menu-header small text-uppercase">
              <span class="menu-header-text">Cuenta</span>
            </li>

            <!-- Salir -->
            <li class="menu-item">
              <a href="javascript:void(0);" class="menu-link" (click)="logout()">
                <i class="menu-icon tf-icons bx bx-power-off"></i>
                <div>Salir</div>
              </a>
            </li>
          </ul>
        </aside>

        <!-- Layout page -->
        <div class="layout-page">
          <!-- Navbar -->
          <nav class="layout-navbar container-xxl navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme" id="layout-navbar">
            <div class="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none">
              <a class="nav-item nav-link px-0 me-xl-4" href="javascript:void(0)">
                <i class="bx bx-menu bx-sm"></i>
              </a>
            </div>

            <div class="navbar-nav-right d-flex align-items-center" id="navbar-collapse">
              <div class="navbar-nav align-items-center ms-auto">
                <div class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle hide-arrow" href="javascript:void(0);" data-bs-toggle="dropdown">
                    <div class="avatar avatar-online">
                      <div class="avatar-initial rounded-circle bg-label-primary">
                        {{ userInitial() }}
                      </div>
                    </div>
                  </a>
                  <ul class="dropdown-menu dropdown-menu-end">
                    <li>
                      <div class="dropdown-item-text">
                        <div class="d-flex align-items-center">
                          <div class="avatar avatar-online me-2">
                            <div class="avatar-initial rounded-circle bg-label-primary">{{ userInitial() }}</div>
                          </div>
                          <div>
                            <small class="text-muted">{{ auth.currentUser()?.correo }}</small>
                            <p class="mb-0 fw-semibold">{{ auth.currentUser()?.nombre }}</p>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li><div class="dropdown-divider"></div></li>
                    <li>
                      <a class="dropdown-item" href="javascript:void(0);" (click)="logout()">
                        <i class="bx bx-power-off me-2"></i>Cerrar sesión
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </nav>

          <!-- Content -->
          <div class="content-wrapper">
            <div class="container-xxl flex-grow-1 container-p-y">
              <router-outlet />
            </div>
            <div class="content-backdrop fade"></div>
          </div>
        </div>
      </div>
      <div class="layout-overlay layout-menu-toggle"></div>
    </div>
  `
})
export class LectorShellComponent {
  constructor(public auth: AuthService) {}

  userInitial(): string {
    return this.auth.currentUser()?.nombre?.charAt(0)?.toUpperCase() ?? 'U';
  }

  logout() {
    this.auth.logout();
  }
}
