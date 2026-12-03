import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { OutroPokemonPage } from './outro-pokemon.page';
import { OutroPokemonPageRoutingModule } from './outro-pokemon-routing.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, OutroPokemonPageRoutingModule],
  declarations: [OutroPokemonPage]
})
export class OutroPokemonPageModule {}