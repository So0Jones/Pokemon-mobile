import { Component } from '@angular/core';
import { Pokemon, PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  pokemon: Pokemon | null = null;
  carregando = false;
  erro = '';

  constructor(private pokemonService: PokemonService) {}

  buscarPokemon(): void {
    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    const id = this.pokemonService.gerarIdAleatorio();

    this.pokemonService.buscarPokemon(id).subscribe({
      next: (dados) => {
        this.pokemon = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível buscar o Pokémon. Verifique sua conexão e tente novamente.';
        this.carregando = false;
      }
    });
  }

  get pesoKg(): string {
    return this.pokemon ? (this.pokemon.weight / 10).toFixed(1) : '';
  }

  get nomeFormatado(): string {
    return this.pokemon
      ? this.pokemon.name.charAt(0).toUpperCase() + this.pokemon.name.slice(1)
      : '';
  }
}