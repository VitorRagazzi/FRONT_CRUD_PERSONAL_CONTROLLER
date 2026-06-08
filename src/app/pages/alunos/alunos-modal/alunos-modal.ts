import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'app-alunos-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, NgxMaskDirective],
  providers: [provideNgxMask()],
  template: `
    <ng-container *ngIf="!data?.confirmar">
      <h2 mat-dialog-title>{{ data ? 'Editar Aluno' : 'Novo Aluno' }}</h2>
      <mat-dialog-content>
        <mat-form-field appearance="outline" class="w-100">
          <mat-label>Nome</mat-label>
          <input matInput [(ngModel)]="form.nome" />
        </mat-form-field>
        <mat-form-field appearance="outline" class="w-100">
          <mat-label>E-mail</mat-label>
          <input matInput [(ngModel)]="form.email" />
        </mat-form-field>
        <mat-form-field appearance="outline" class="w-100">
          <mat-label>Telefone</mat-label>
          <input matInput [(ngModel)]="form.telefone" mask="(00) 00000-0000" [dropSpecialCharacters]="false" />
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="dialogRef.close()">Cancelar</button>
        <button mat-raised-button color="primary" (click)="dialogRef.close(form)">Salvar</button>
      </mat-dialog-actions>
    </ng-container>

    <ng-container *ngIf="data?.confirmar">
      <h2 mat-dialog-title>Confirmar exclusão</h2>
      <mat-dialog-content>Deseja excluir este aluno?</mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="dialogRef.close(false)">Cancelar</button>
        <button mat-raised-button color="warn" (click)="dialogRef.close(true)">Excluir</button>
      </mat-dialog-actions>
    </ng-container>
  `,
  styles: [`.w-100 { width: 100%; } mat-form-field { margin-bottom: 8px; }`]
})
export class AlunosModalComponent {
  form: any;

  constructor(
    public dialogRef: MatDialogRef<AlunosModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.data && !this.data.confirmar
      ? { ...this.data }
      : { nome: '', email: '', telefone: '' };
  }
}
