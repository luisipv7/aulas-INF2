# INF2 Lab 3D – Lógica de Programação

Laboratório 3D para a disciplina **INF2 – Lógica de Programação** (Técnico em Informática, ETE Mascarenhas). O aluno escreve em Portugol e vê o fluxograma e a memória funcionando. Roda no navegador, no computador ou no celular, sem instalar nada. Feito com [three.js](https://threejs.org/) (licença MIT). Os algoritmos seguem o Portugol do livro *Algoritmos e Lógica de Programação* (Souza, Gomes, Soares e Concilio, 3ª ed.).

## Atividades de cada encontro

Abra direto em um encontro com `index.html?aula=12` (de 1 a 20).

- **Explorar:** executa os algoritmos da aula passo a passo. O fluxograma 3D é desenhado a partir do texto, a bolinha segue as setas e cada variável é uma caixa na memória. Vetores viram filas com barras e matrizes viram tabelas. A aba *Teste de mesa* é preenchida sozinha. Dá para editar o código e ver o fluxograma mudar.
- **Quero prever as decisões:** a execução para em cada losango e pergunta se é true ou false.
- **Montar:** as linhas do algoritmo aparecem embaralhadas para o aluno ordenar.
- **Desafio:** o aluno escreve a solução e o laboratório corrige com casos de teste.
- **Exercícios** (encontros 2 a 20): 268 exercícios de programar da apostila, com a mesma numeração e correção automática. O rascunho e os acertos ficam salvos no navegador do aluno.
- **Torres de Hanói** (encontro 1) e **Expressão 3D** (encontros 6 e 7): resolve expressões conta por conta, respeitando a precedência.


## Editar

Textos, algoritmos, entradas, testes dos desafios e exercícios ficam em `dados.js`. Não precisa recompilar. O código-fonte está em `codigo-fonte/`; para recompilar: `npm install` e `npm run build`.

As soluções dos desafios e dos exercícios não estão aqui. Elas ficam no Gabarito do Professor, que não deve ir para o repositório.

## Portugol aceito

`Início … Fim`, `Ler(x, y)`, `Exibir('texto', x)`, `x ← expressão` (ou `<-`), `Se … Então … Senão … Fim Se`, `Caso x Seja … Senão … Fim Caso`, `Enquanto … Faça … Fim Enquanto`, `Repita … Até condição`, `Para i ← 1 Até N Faça … Fim Para`, vetores `V[i]` e matrizes `M[i, j]`. Operadores: `+ - * / div mod = <> < > <= >= and or not`. Funções: `sqr sqrt abs int frac trunc round ln exp sin cos arctan length concat copy pos` e a constante `pi`. Comentários com `//`.
