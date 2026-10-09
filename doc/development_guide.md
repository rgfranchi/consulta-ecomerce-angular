DEVELOPMENT_GUIDE.md
Objetivo do Projeto
Criar uma aplicação Angular para consumir um webservice de promoções, exibir as informações na tela por relevância de qualidade e preço.

Configuração Inicial
Limpar Código de Demonstração

terminal

copy

new file
# Remover arquivos e pastas desnecessárias
rm -rf src/app/* src/assets/* src/environments/* src/styles.css src/index.html src/main.ts src/app.component.ts

# Criar arquivos básicos necessários
touch src/app/app.module.ts src/app/app.component.ts
Estrutura Inicial

apply

insert

copy

new file
src/
├── app/
│   ├── app.module.ts
│   └── app.component.ts
├── main.ts
├── index.html
├── styles.css
└── environment/
    └── environment.ts
Passos para Desenvolvimento Inicial
1. Limpar Código de Demonstração
Exclua Todos os Arquivos e Pastas Desnecessários e Crie Estrutura Básica.

2. Incluir uma Primeira Tela com "Hello World"
app/app.component.ts

apply

insert

copy

new file
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Hello World</h1>`
})
export class AppComponent {}
main.ts

apply

insert

copy

new file
import './environment.ts';
import { AppComponent } from './app/app.component';

import { bootstrapApplication } from '@angular/platform-browser';

bootstrapApplication(AppComponent);
3. Criar um Template Bem Simples Usando Apenas HTML
app/app.component.ts

apply

insert

copy

new file
import { Component, inject } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, CommonModule],
  template: `
    <div>
      <h1>Lista de Promoções</h1>
      <ul>
        <li *ngFor="let promo of promotions">
          {{ promo.name }} - {{ promo.price | currency:'BRL':symbol }}
        </li>
      </ul>
    </div>
  `
})
export class AppComponent {
  private http = inject(HttpClient);
  promotions: any[] = [];

  ngOnInit() {
    this.fetchPromotions();
  }

  private fetchPromotions() {
    this.http.get('http://localhost:3000/promotions').subscribe(data => {
      this.promotions = data;
    });
  }
}
4. Buscar as Informações no WebService (Local - Docker)
Crie um serviço web local usando Docker com uma api de mock para retornar as informações de promoções.
5. Exibir as Informações na Tela
Agora, a aplicação irá exibir as promoções na tela.

Considerações Finais
A partir dessa etapa, vamos evoluir gradualmente para abordar funcionalidades mais complexas e novas características do Angular.

Next Steps
Configurar Ambiente de Desenvolvimento: Incluir dependências necessárias e instalar pacotes.
Estilização: Adicionar estilos CSS para melhorar a experiência do usuário.
Funcionalidades Avançadas: Implementar ordenação por qualidade e preço, filtros, etc.
Testes: Adicionar testes unitários e de integração utilizando Jasmine e Karma.