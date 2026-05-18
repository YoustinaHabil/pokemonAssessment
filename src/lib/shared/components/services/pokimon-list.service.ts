import { inject, Injectable, signal } from '@angular/core';
import {
  NamedAPIResource,
  PaginatedResponse,
  PokimonListItem,
  PokemonDetails,
} from '../models/pokimon-list-item';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, throwError, switchMap, forkJoin, firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PokimonListService {
  private baseUrl = environment.apiUrl;
  private http = inject(HttpClient);



  getPokemonDetails(url: string): Observable<PokemonDetails> {
    return this.http.get<PokemonDetails>(url);
  }

  getListItem(item: NamedAPIResource, details: PokemonDetails): PokimonListItem {
    return {
      name: item.name,
      url: item.url,
      id: details.id,
      spriteUrl: details.sprites.other?.['official-artwork']?.front_default ?? '',
      types: details.types,
    };
  }

  getPokemonList(
    limit: number,
    offset: number,
  ): Observable<{ total: number; pokemon: PokimonListItem[] }> {
    return this.http
      .get<
        PaginatedResponse<NamedAPIResource>
      >(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`)
      .pipe(
        switchMap((res) => {
          const requests = res.results.map((item) =>
            this.getPokemonDetails(item.url).pipe(map((details) => this.getListItem(item, details))),
          );
          return forkJoin(requests).pipe(map((pokemon) => ({ total: res.count, pokemon })));
        }),
      );
  }
  loadDetails(id: number): Observable<PokemonDetails> {
    return this.http.get<PokemonDetails>(`${this.baseUrl}/pokemon/${id}`);
  }
}
