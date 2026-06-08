import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AlunosService } from '../../services/alunos';
import { AlunosModel } from '../../model/alunos-model';
import { AlunosModalComponent } from './alunos-modal/alunos-modal';

@Component({
  selector: 'app-alunos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatDialogModule,
    MatSnackBarModule,
    MatCardModule,
    MatTooltipModule,
  ],
  templateUrl: './alunos.html',
  styleUrl: './alunos.css'
})
export class Alunos implements OnInit {

  alunos: AlunosModel[] = [];
  dataSource = new MatTableDataSource<AlunosModel>([]);
  busca = '';
  colunas = ['id', 'nome', 'email', 'telefone', 'acoes'];

  constructor(
    private alunosService: AlunosService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.alunosService.listar().subscribe({
      next: (dados) => {
        this.alunos = dados;
        this.filtrar();
      },
      error: () => this.snackBar.open('Erro ao carregar alunos', 'Fechar', { duration: 3000 })
    });
  }

  filtrar(): void {
    const q = this.busca.toLowerCase();
    this.dataSource.data = this.alunos.filter(a =>
      a.nome.toLowerCase().includes(q)
    );
  }

  abrirModal(aluno?: AlunosModel): void {
    const ref = this.dialog.open(AlunosModalComponent, {
      width: '420px',
      data: aluno ? { ...aluno } : null
    });

    ref.afterClosed().subscribe(result => {
      if (!result) return;
      const request = result.id
        ? this.alunosService.atualizar(result.id, result)
        : this.alunosService.salvar(result);

      request.subscribe({
        next: () => {
          this.snackBar.open(result.id ? 'Aluno atualizado!' : 'Aluno cadastrado!', 'Fechar', { duration: 3000 });
          this.listar();
        },
        error: () => this.snackBar.open('Erro ao salvar aluno', 'Fechar', { duration: 3000 })
      });
    });
  }

  excluir(id: number): void {
    const ref = this.dialog.open(AlunosModalComponent, {
      width: '360px',
      data: { confirmar: true, id }
    });

    ref.afterClosed().subscribe(confirmado => {
      if (!confirmado) return;
      this.alunosService.excluir(id).subscribe({
        next: () => {
          this.snackBar.open('Aluno excluído!', 'Fechar', { duration: 3000 });
          this.listar();
        },
        error: () => this.snackBar.open('Erro ao excluir', 'Fechar', { duration: 3000 })
      });
    });
  }
}
