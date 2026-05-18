import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { PokimonListService } from '../services/pokimon-list.service';
import { NgFor, NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { PokemonDetails } from '../models/pokimon-list-item';
import { FormatStatNamePipe } from '../pipes/format-stat-name-pipe';

@Component({
  selector: 'app-pokimon-details',
  imports: [
    MatProgressBarModule,
    MatButtonModule,
    MatChipsModule,
    MatDividerModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinner,
    NgFor, NgIf,
    FormatStatNamePipe
  ],
  templateUrl: './pokimon-details.html',
  standalone: true,
})
export class PokimonDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  service = inject(PokimonListService);
  pokemon = signal<PokemonDetails| null>(null);
  loading = signal(false);
  error = signal<string | null>(null);
  private subscription?: Subscription;
  readonly maxStat = 255;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/']);
      return;
    }
    this.fetchDetails(id);
  }

  fetchDetails(id: number): void {
    this.loading.set(true);
    this.error.set(null);
    this.pokemon.set(null);
    this.subscription = this.service.loadDetails(id).subscribe({
      next: (data) => this.pokemon.set(data),
      error: () => {
        this.error.set('Failed to load Pokémon details.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
  goBack(): void {
    this.router.navigate(['/']);
  }

  statPercent(base: number): number {
    return Math.round((base / this.maxStat) * 100);
  }
ngOnDestroy(): void {
  this.subscription?.unsubscribe(); 
}
}
