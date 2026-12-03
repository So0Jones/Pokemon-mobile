import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'pokemon',
        loadChildren: () => import('../home/home.module').then((m) => m.HomePageModule)
      },
      {
        path: 'outro-pokemon',
        loadChildren: () => import('../outro-pokemon/outro-pokemon.module').then((m) => m.OutroPokemonPageModule)
      },
      { path: '', redirectTo: '/tabs/pokemon', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: '/tabs/pokemon', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}