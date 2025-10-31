import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecapitulatifContratComponent } from './features/page/recapitulatif-contrat/recapitulatif-contrat.component';

const routes: Routes = [
  {
    path: '',
    component: RecapitulatifContratComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
