import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

/** O que o ViaCEP (base de CEPs dos Correios) devolve. */
interface ViaCepDTO {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: string;          // "true" quando o CEP não existe
}

export interface Endereco {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
}

@Injectable({ providedIn: 'root' })
export class CepService {
  private readonly http = inject(HttpClient);

  /** Chamada 3: o endereço do CEP, ou null se ele não existir. */
  buscar(cep: string): Observable<Endereco | null> {
    const digitos = cep.replace(/\D/g, '');

    return this.http.get<ViaCepDTO>(`https://viacep.com.br/ws/${digitos}/json/`).pipe(
      map(dto => dto.erro
        ? null
        : { rua: dto.logradouro, bairro: dto.bairro, cidade: dto.localidade, uf: dto.uf })
    );
  }
}
