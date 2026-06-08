import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AlunosModel } from '../model/alunos-model';

@Injectable({
  providedIn: 'root'
})
export class AlunosService {

  private apiUrl = 'http://localhost:8082/v1/alunos';

  constructor(private http: HttpClient) { }

  listar(): Observable<AlunosModel[]> {
    return this.http.get<AlunosModel[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<AlunosModel> {
    return this.http.get<AlunosModel>(`${this.apiUrl}/${id}`);
  }

  salvar(aluno: AlunosModel): Observable<AlunosModel> {
    return this.http.post<AlunosModel>(this.apiUrl, aluno);
  }

  atualizar(id: number, aluno: AlunosModel): Observable<AlunosModel> {
    return this.http.put<AlunosModel>(`${this.apiUrl}/${id}`, aluno);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
