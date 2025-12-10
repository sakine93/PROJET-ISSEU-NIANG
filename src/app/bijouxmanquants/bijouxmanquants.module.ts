import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { BijouxmanquantsPage } from './bijouxmanquants.page';
import { PhotoBijouxPage } from '../photo-bijoux/photo-bijoux.page';
import { PhotoProduitPage } from '../photo-produit/photo-produit.page';

const routes: Routes = [
  {
    path: '',
    component: BijouxmanquantsPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],

  declarations: [BijouxmanquantsPage,PhotoBijouxPage,PhotoProduitPage],
  entryComponents:[BijouxmanquantsPage,PhotoBijouxPage,PhotoProduitPage]
})
export class BijouxmanquantsPageModule {}
