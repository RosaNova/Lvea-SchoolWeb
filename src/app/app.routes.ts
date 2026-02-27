import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'home' },
	{
		path: 'home',
		loadComponent: () => import('./public/home/home').then(m => m.Home),
	},
	{
		path: 'about',
		loadComponent: () => import('./public/about/about').then(m => m.About),
	},
	// Fallback route
	{
		path: '**',
		loadComponent: () => import('./public/public').then(m => m.Public),
	},
];
