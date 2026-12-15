// Textos e algoritmos do laboratório. Edite com cuidado: cada algoritmo fica entre crases (`). Não precisa recompilar.
// c = algoritmo, in = valores de entrada, par = algoritmo usado em "Montar", te = testes do desafio [[entradas], [saídas]]
window.INF2 = [
{ n: 1, tit: "O que é um algoritmo?", sub: "Dados, informação e as Torres de Hanói", especial: "hanoi", 
  obs: "Jogue com 3 anéis e tente terminar em 7 movimentos. Depois clique em Resolver e acompanhe qual regra o computador repete.",
  alg: {
 },
  des: { t: "Hanói com 4 anéis", e: "Resolva com 4 anéis no laboratório 3D. Anote cada movimento como um passo do algoritmo. Quantos passos você usou? O mínimo é 15." } },

{ n: 2, tit: "Como resolver problemas", sub: "Análise, síntese e modelagem", par: "canetas", parIn: [[3,14,50]],
  obs: "Rode \"Canetas com conferência\" duas vezes: com 30, 67, 100 e depois com 10, 15, 10. Veja por qual caminho a bolinha passa em cada caso.",
  alg: {
    canetas: { t: "Preço de cada caneta", in: [30,67,100], c: `Início
  Ler(N, Y, Z)
  preco ← (Z - Y) / N
  Exibir(preco)
Fim` },
    canetasok: { t: "Canetas com conferência dos dados", in: [10,15,10], c: `Início
  Ler(N, Y, Z)
  Se (Z > Y) and (N > 0) and
     (Y >= 0) and (Z > 0) Então
    preco ← (Z - Y) / N
    Exibir(preco)
  Senão
    Exibir('Erro: os valores são inconsistentes!')
  Fim Se
Fim` } },
  des: { t: "Rachar a conta", e: "Leia o total da conta e o número de pessoas e mostre quanto cada uma paga.", te: [[[90,4],[22.5]],[[60,3],[20]],[[100,8],[12.5]]], base: `Início
  Ler(total, pessoas)

  Exibir()
Fim` } },

{ n: 3, tit: "Fluxogramas", sub: "Propriedades de um algoritmo e os símbolos da ISO 5807", par: "area", parIn: [[3,10]],
  obs: "Siga a bolinha. Antes de cada passo, diga em voz alta qual símbolo vem a seguir e o que ele vai fazer com a memória.",
  alg: {
    area: { t: "Área do triângulo", in: [6,4], c: `Início
  Ler(b, h)
  s ← (b * h) / 2
  Exibir(s)
Fim` },
    forca: { t: "Força da coluna de líquido", in: [4,0.5,50], c: `Início
  Ler(h, d, gama)
  F ← pi * gama * sqr(d) * h / 4
  Exibir(F)
Fim` },
    media: { t: "Média de dois números", in: [7,8], c: `Início
  Ler(a, b)
  m ← (a + b) / 2
  Exibir(m)
Fim` } },
  des: { t: "Cerca do terreno", e: "Leia o comprimento e a largura de um terreno retangular e mostre quantos metros de cerca são necessários para dar uma volta completa.", te: [[[10,5],[30]],[[7,7],[28]],[[12.5,4],[33]]], base: `Início
  Ler(c, l)

  Exibir()
Fim` } },

{ n: 4, tit: "Português estruturado", sub: "Ler, processar e Exibir em Portugol", par: "temp", parIn: [[0]],
  obs: "Digite seu próprio algoritmo no editor e clique em Executar: o fluxograma 3D é redesenhado a partir do texto. Troque a ordem de duas linhas e veja o que acontece.",
  alg: {
    minimo: { t: "O menor algoritmo", in: [], c: `Início
Fim` },
    temp: { t: "De Celsius para Fahrenheit", in: [25], c: `Início
  Ler(C)
  F ← C * 9 / 5 + 32
  Exibir('Temperatura em F:', F)
Fim` },
    consumo: { t: "Consumo do carro", in: [420,35], c: `Início
  Ler(km, litros)
  consumo ← km / litros
  Exibir('Consumo:', consumo, 'km/l')
Fim` } },
  des: { t: "Preço com desconto", e: "Leia o preço de um produto e o percentual de desconto. Mostre o preço final.", te: [[[200,10],[180]],[[80,25],[60]],[[50,0],[50]]], base: `Início
  Ler(preco, desconto)

  Exibir()
Fim` } },

{ n: 5, tit: "Variáveis e tipos de dados", sub: "Caixinhas de memória, nomes e atribuição", par: "troca", parIn: [[9,1]],
  obs: "Compare \"Troca com erro\" e \"Troca com variável auxiliar\" passo a passo. Em que passo o valor 3 some da memória?",
  alg: {
    incremento: { t: "A recebe A + 1", in: [5], c: `Início
  Ler(A)
  A ← A + 1
  Exibir(A)
Fim` },
    trocaerrada: { t: "Troca com erro", in: [3,8], c: `Início
  Ler(x, y)
  x ← y
  y ← x
  Exibir(x, y)
Fim` },
    troca: { t: "Troca com variável auxiliar", in: [3,8], c: `Início
  Ler(x, y)
  aux ← x
  x ← y
  y ← aux
  Exibir(x, y)
Fim` },
    trocasem: { t: "Troca sem auxiliar (livro 3.10)", in: [3,8], c: `Início
  Ler(x, y)
  x ← x + y
  y ← x - y
  x ← x - y
  Exibir(x, y)
Fim` } },
  des: { t: "Dança das cadeiras", e: "Leia A, B e C. Faça os valores girarem: A vai para B, B vai para C e C vai para A. Mostre A, B e C nessa ordem.", te: [[[1,2,3],[3,1,2]],[[10,20,30],[30,10,20]]], base: `Início
  Ler(A, B, C)

  Exibir(A, B, C)
Fim` } },

{ n: 6, tit: "Expressões aritméticas", sub: "Operadores, div, mod e precedência", especial: "expr", exprs: ["24/6/2 - 127 div 7 mod 5","(18/3/2-1)*5-4-(2+3+5)/2","7 mod 4 - 8/(3+1)","2 + 3 * 4","(2 + 3) * 4"], par: "notas", parIn: [[263]],
  obs: "Na aba Expressão 3D, adivinhe qual conta será feita primeiro antes de clicar em Próxima conta. Digite também as suas próprias expressões.",
  alg: {
    divmod: { t: "Quociente e resto", in: [17,5], c: `Início
  Ler(A, B)
  Q ← A div B
  R ← A mod B
  Exibir(Q, R)
Fim` },
    notas: { t: "Notas de 50, 10 e 1", in: [187], c: `Início
  Ler(valor)
  n50 ← valor div 50
  resto ← valor mod 50
  n10 ← resto div 10
  n1 ← resto mod 10
  Exibir(n50, n10, n1)
Fim` },
    hierao: { t: "Área do triângulo pelos lados", in: [3,4,5], c: `Início
  Ler(a, b, c)
  s ← (a + b + c) / 2
  K ← sqrt(s * (s - a) * (s - b) * (s - c))
  Exibir(K)
Fim` } },
  des: { t: "Relógio do jogo", e: "Uma partida durou um total de segundos. Leia esse total e mostre horas, minutos e segundos. Exemplo: 3661 vira 1 1 1.", te: [[[3661],[1,1,1]],[[7325],[2,2,5]],[[59],[0,0,59]]], base: `Início
  Ler(total)

  Exibir(h, m, s)
Fim` } },

{ n: 7, tit: "Comparar e combinar condições", sub: "Operadores relacionais e lógicos", especial: "expr", exprs: ["not ((-1 > 0) and ((7 - 3) > 2))","(16 >= 16) and (true)","(2 >= 5) and (1 <> 0) and not (6 <= 2*3) or (10 <> 10)","(5 > 3) or (2 > 9)","not (4 = 4)"], par: "intervalo", parIn: [[5],[0]],
  obs: "Na aba Expressão 3D, veja as comparações virarem true (verde) e false (vermelho) e depois se combinarem.",
  alg: {
    catraca: { t: "Catraca do cinema", in: [17,1], c: `Início
  Ler(idade, ingresso)
  libera ← (idade >= 16) and (ingresso = 1)
  Exibir(libera)
Fim` },
    intervalo: { t: "Está entre 1 e 10?", in: [12], c: `Início
  Ler(x)
  dentro ← (x >= 1) and (x <= 10)
  fora ← (x < 1) or (x > 10)
  Exibir(dentro, fora)
Fim` } },
  des: { t: "Dá para montar o triângulo?", e: "(Livro 3.26) Leia A, B e C. Mostre true se eles podem ser lados de um triângulo: cada lado precisa ser menor que a soma dos outros dois.", te: [[[3,4,5],["true"]],[[1,2,8],["false"]],[[9,2,3],["false"]]], base: `Início
  Ler(A, B, C)

  Exibir()
Fim` } },

{ n: 8, tit: "Decisão: Se-Então-Senão", sub: "O fluxo escolhe um caminho", par: "maior", parIn: [[9,4],[3,3]],
  obs: "Rode \"Desconto acima de 100\" com 150 e depois com 80. Observe a bolinha virar à direita no verdadeiro e seguir reto no falso.",
  alg: {
    desconto: { t: "Desconto acima de 100", in: [150], c: `Início
  Ler(total)
  Se total > 100 Então
    total ← total * 0.9
  Fim Se
  Exibir('Pagar:', total)
Fim` },
    par: { t: "Par ou ímpar", in: [7], c: `Início
  Ler(n)
  Se n mod 2 = 0 Então
    Exibir(n, 'é par')
  Senão
    Exibir(n, 'é ímpar')
  Fim Se
Fim` },
    maior: { t: "Maior de dois números", in: [4,9], c: `Início
  Ler(x, y)
  Se x > y Então
    Exibir(x)
  Senão
    Exibir(y)
  Fim Se
Fim` } },
  des: { t: "Passou ou não passou?", e: "Leia duas notas. Se a média for maior ou igual a 6, mostre 'Aprovado'. Senão, mostre 'Recuperação'.", te: [[[7,8],["aprovado"]],[[6,6],["aprovado"]],[[3,5],["recuperação"]]], base: `Início
  Ler(n1, n2)
  m ← (n1 + n2) / 2

Fim` } },

{ n: 9, tit: "Decisões encadeadas", sub: "Um Se dentro do outro", par: "sinal", parIn: [[5],[-2]],
  obs: "Rode a equação do 2º grau com (1, −5, 6), (0, 2, 1) e (1, 2, 5). São três caminhos diferentes no mesmo fluxograma.",
  alg: {
    sinal: { t: "Positivo, negativo ou zero", in: [0], c: `Início
  Ler(n)
  Se n > 0 Então
    Exibir('Positivo')
  Senão
    Se n < 0 Então
      Exibir('Negativo')
    Senão
      Exibir('Zero')
    Fim Se
  Fim Se
Fim` },
    faixas: { t: "Desconto por faixa", in: [250], c: `Início
  Ler(total)
  Se total <= 100 Então
    d ← 0
  Senão
    Se total <= 300 Então
      d ← 5
    Senão
      d ← 10
    Fim Se
  Fim Se
  Exibir('Desconto (%):', d)
Fim` },
    bhaskara: { t: "Equação do 2º grau", in: [1,-5,6], c: `Início
  Ler(A, B, C)
  Se A = 0 Então
    Exibir('Não é uma equação do 2º grau')
  Senão
    D ← sqr(B) - 4 * A * C
    Se D < 0 Então
      Exibir('Não existem raízes reais')
    Senão
      r1 ← (-B + sqrt(D)) / (2 * A)
      r2 ← (-B - sqrt(D)) / (2 * A)
      Exibir(r1, r2)
    Fim Se
  Fim Se
Fim` } },
  des: { t: "Que triângulo é esse?", e: "Leia três lados (já sabemos que formam triângulo). Mostre 'Equilátero' se os três são iguais, 'Isósceles' se só dois são iguais ou 'Escaleno' se todos são diferentes.", te: [[[5,5,5],["equilátero"]],[[5,5,3],["isósceles"]],[[3,5,3],["isósceles"]],[[3,4,5],["escaleno"]]], base: `Início
  Ler(a, b, c)

Fim` } },

{ n: 10, tit: "Múltipla escolha: Caso", sub: "Um valor, vários caminhos", par: "dia", parIn: [[2],[4],[9]],
  obs: "Na calculadora, mude o operador e veja a bolinha escolher outra coluna. Depois digite um operador que não existe, como %.",
  alg: {
    dia: { t: "Turno do laboratório", in: [3], c: `Início
  Ler(dia)
  Caso dia Seja
    2:
      Exibir('Segunda: INF1')
    3:
      Exibir('Terça: INF2')
    4:
      Exibir('Quarta: INF3')
  Senão
    Exibir('Laboratório livre')
  Fim Caso
Fim` },
    calc: { t: "Calculadora de uma operação", in: [12,"*",3], c: `Início
  Ler(a, op, b)
  Caso op Seja
    '+':
      r ← a + b
    '-':
      r ← a - b
    '*':
      r ← a * b
    '/':
      r ← a / b
  Senão
    r ← 0
  Fim Caso
  Exibir(r)
Fim` } },
  des: { t: "Quantos dias tem o mês?", e: "Leia o número do mês (1 a 12) e mostre quantos dias ele tem. Considere fevereiro com 28. Dica: só 2, 4, 6, 9 e 11 fogem dos 31.", te: [[[2],[28]],[[4],[30]],[[11],[30]],[[12],[31]],[[7],[31]]], base: `Início
  Ler(mes)
  Caso mes Seja
    2:
      d ← 28

  Senão
    d ← 31
  Fim Caso
  Exibir(d)
Fim` } },

{ n: 11, tit: "Teste de mesa e avaliação 1", sub: "Simular, achar o erro e corrigir", par: "media", parIn: [[2,3]],
  obs: "Abra a aba Teste de mesa no laboratório: ela é preenchida sozinha. Faça primeiro no caderno e depois compare linha por linha.",
  alg: {
    media: { t: "Média e situação", in: [5,7], c: `Início
  Ler(n1, n2)
  m ← (n1 + n2) / 2
  Se m >= 6 Então
    Exibir('Aprovado')
  Senão
    Exibir('Recuperação')
  Fim Se
Fim` },
    bugmedia: { t: "Média com erro de lógica", in: [6,8], c: `Início
  Ler(n1, n2)
  m ← n1 + n2 / 2
  Exibir(m)
Fim` },
    bugfrete: { t: "Frete com erro na fronteira", in: [200], c: `Início
  Ler(total)
  Se total > 200 Então
    frete ← 0
  Senão
    frete ← 15
  Fim Se
  Exibir(frete)
Fim` } },
  des: { t: "Conserte o caixa", e: "O algoritmo deveria mostrar o MENOR de dois preços, mas erra. Corrija para passar em todos os testes.", te: [[[10,20],[10]],[[20,10],[10]],[[5,5],[5]]], base: `Início
  Ler(p1, p2)
  Se p1 > p2 Então
    menor ← p1
  Senão
    menor ← p1
  Fim Se
  Exibir(menor)
Fim` } },

{ n: 12, tit: "Repetição: Enquanto-Faça", sub: "O teste vem antes", par: "conta", parIn: [[2]],
  obs: "Conte quantas voltas a bolinha dá e quantas vezes ela passa pelo losango. Por que o losango é visitado uma vez a mais?",
  alg: {
    conta: { t: "Contar de 1 a N", in: [5], c: `Início
  Ler(N)
  i ← 1
  Enquanto i <= N Faça
    Exibir(i)
    i ← i + 1
  Fim Enquanto
Fim` },
    infinita: { t: "Repetição infinita (cuidado!)", in: [], c: `Início
  i ← 1
  Enquanto i <= 5 Faça
    Exibir(i)
  Fim Enquanto
Fim` },
    regressiva: { t: "Contagem regressiva", in: [3], c: `Início
  Ler(n)
  Enquanto n > 0 Faça
    Exibir(n)
    n ← n - 1
  Fim Enquanto
  Exibir('Fogo!')
Fim` },
    calc: { t: "Calculadora contínua", in: [8,"+",4,"*",2,"="], c: `Início
  Ler(ACUM)
  Ler(OP)
  Enquanto OP <> '=' Faça
    Ler(VAL)
    Caso OP Seja
      '+':
        ACUM ← ACUM + VAL
      '-':
        ACUM ← ACUM - VAL
      '*':
        ACUM ← ACUM * VAL
      '/':
        ACUM ← ACUM / VAL
    Fim Caso
    Ler(OP)
  Fim Enquanto
  Exibir(ACUM)
Fim` } },
  des: { t: "Contagem com passo", e: "(Livro 3.22) Leia início, fim e passo (positivo) e mostre a contagem. Exemplo: 2, 10, 3 mostra 2, 5, 8.", te: [[[2,10,3],[2,5,8]],[[1,4,1],[1,2,3,4]],[[5,3,1],[]]], base: `Início
  Ler(inicial, final, passo)

Fim` } },

{ n: 13, tit: "Contadores e acumuladores", sub: "Somar, contar e tirar média em uma repetição", par: "mdc", parIn: [[12,9]],
  obs: "Na média das temperaturas, olhe só para a caixa S e diga o próximo valor antes de ele aparecer.",
  alg: {
    temps: { t: "Média de N temperaturas", in: [3,10,11,12], c: `Início
  Ler(N)
  Se N > 0 Então
    S ← 0
    i ← 1
    Enquanto i <= N Faça
      Ler(T)
      S ← S + T
      i ← i + 1
    Fim Enquanto
    M ← S / N
    Exibir(M)
  Senão
    Exibir('N deve ser maior que zero!')
  Fim Se
Fim` },
    mdc: { t: "MDC pelo algoritmo de Euclides", in: [18,15], c: `Início
  Ler(x, y)
  Enquanto y <> 0 Faça
    r ← x mod y
    x ← y
    y ← r
  Fim Enquanto
  Exibir(x)
Fim` },
    pares: { t: "Soma dos pares de 0 a N", in: [10], c: `Início
  Ler(N)
  S ← 0
  i ← 0
  Enquanto i <= N Faça
    S ← S + i
    i ← i + 2
  Fim Enquanto
  Exibir(S)
Fim` } },
  des: { t: "Quantos negativos?", e: "(Livro 4.4) Leia N e depois N números. Mostre quantos são negativos.", te: [[[4,-1,5,-3,0],[2]],[[2,1,2],[0]],[[3,-1,-1,-1],[3]]], base: `Início
  Ler(N)
  neg ← 0
  i ← 1

  Exibir(neg)
Fim` } },

{ n: 14, tit: "Repetição: Repita-Até", sub: "Primeiro faz, depois testa", par: "inverte", parIn: [[730]],
  obs: "Rode \"Só aceita nota de 0 a 10\" com 15, −2 e 8. Compare o desenho com o do Enquanto: onde está o losango agora?",
  alg: {
    valida: { t: "Só aceita nota de 0 a 10", in: [15,-2,8], c: `Início
  Repita
    Ler(nota)
  Até (nota >= 0) and (nota <= 10)
  Exibir('Nota registrada:', nota)
Fim` },
    inverte: { t: "Inverter um número", in: [1234], c: `Início
  Ler(ni)
  no ← 0
  Repita
    alg ← ni mod 10
    no ← no * 10 + alg
    ni ← ni div 10
  Até ni = 0
  Exibir(no)
Fim` },
    dobra: { t: "Dobrar até passar de 100", in: [7], c: `Início
  Ler(x)
  voltas ← 0
  Repita
    x ← x * 2
    voltas ← voltas + 1
  Até x > 100
  Exibir(x, voltas)
Fim` } },
  des: { t: "Caixa registradora", e: "Leia preços até que seja digitado 0. No fim, mostre o total da compra.", te: [[[5,10,3,0],[18]],[[0],[0]],[[2.5,2.5,0],[5]]], base: `Início
  total ← 0
  Repita

  Até
  Exibir(total)
Fim` } },

{ n: 15, tit: "Repetição: Para-Até-Faça", sub: "Quando já se sabe quantas vezes", par: "fatorial", parIn: [[3]],
  obs: "Em \"Repetição dentro de repetição\", observe a caixa j voltar para 1 toda vez que i avança.",
  alg: {
    soma: { t: "Somar N valores digitados", in: [4,5,10,3,2], c: `Início
  Ler(N)
  S ← 0
  Para i ← 1 Até N Faça
    Ler(V)
    S ← S + V
  Fim Para
  Exibir(S)
Fim` },
    tabuada: { t: "Tabuada", in: [7], c: `Início
  Ler(n)
  Para i ← 1 Até 10 Faça
    Exibir(n, 'x', i, '=', n * i)
  Fim Para
Fim` },
    fatorial: { t: "Fatorial", in: [5], c: `Início
  Ler(n)
  f ← 1
  Para i ← 1 Até n Faça
    f ← f * i
  Fim Para
  Exibir(f)
Fim` },
    grade: { t: "Repetição dentro de repetição", in: [], c: `Início
  Para i ← 1 Até 3 Faça
    Para j ← 1 Até 4 Faça
      Exibir('linha', i, 'coluna', j)
    Fim Para
  Fim Para
Fim` } },
  des: { t: "Potência sem função pronta", e: "(Livro 4.22) Leia X e Y inteiros (Y >= 0) e calcule X elevado a Y usando só multiplicações.", te: [[[2,10],[1024]],[[3,4],[81]],[[5,0],[1]]], base: `Início
  Ler(X, Y)

  Exibir(p)
Fim` } },

{ n: 16, tit: "Vetores", sub: "Uma variável com várias posições", par: "lermostrar", parIn: [[2,5,6]],
  obs: "Em \"Ler e mostrar\", siga a luz sobre a fila de caixas: amarelo é leitura, verde é gravação. Depois digite sala 9 em \"Alunos na sala\".",
  alg: {
    oper: { t: "Operações com posições", in: [], c: `Início
  A[1] ← -3
  A[2] ← 5
  A[3] ← 4
  A[4] ← 0
  A[1] ← 6
  x ← A[4]
  A[3] ← 2 * A[3]
  A[4] ← x + A[1]
  Exibir(A[1], A[2], A[3], A[4])
Fim` },
    salas: { t: "Alunos na sala", in: [4], c: `Início
  Q[1] ← 35
  Q[2] ← 24
  Q[3] ← 22
  Q[4] ← 20
  Q[5] ← 36
  Q[6] ← 30
  Ler(Sala)
  Se (Sala >= 1) and (Sala <= 6) Então
    Exibir(Q[Sala])
  Senão
    Exibir('Essa sala não existe')
  Fim Se
Fim` },
    lermostrar: { t: "Ler e mostrar de trás para frente", in: [4,10,20,30,40], c: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para
  Para i ← 1 Até N Faça
    Exibir(V[N + 1 - i])
  Fim Para
Fim` } },
  des: { t: "Só as posições pares", e: "(Livro 5.8) Leia N e um vetor de N números. Mostre a soma dos valores que estão em posições de índice par.", te: [[[5,1,20,3,40,5],[60]],[[2,7,8],[8]],[[1,9],[0]]], base: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para

  Exibir(S)
Fim` } },

{ n: 17, tit: "Percorrendo vetores", sub: "Média, acima da média, maior e menor", par: "media", parIn: [[1,2,3,4,5,12]],
  obs: "Em \"Maior e menor sala\", as barras mostram o tamanho de cada valor. Antes de cada losango, diga se a campeã vai mudar.",
  alg: {
    media: { t: "Média de alunos por sala", in: [31,30,25,30,10,24], c: `Início
  Soma ← 0
  Para C ← 1 Até 6 Faça
    Ler(Q[C])
    Soma ← Soma + Q[C]
  Fim Para
  Media ← Soma / 6
  Exibir('A média é', Media)
Fim` },
    acima: { t: "Quantos acima da média", in: [5,6,9,4,10,6], c: `Início
  Ler(N)
  Soma ← 0
  Para i ← 1 Até N Faça
    Ler(V[i])
    Soma ← Soma + V[i]
  Fim Para
  Media ← Soma / N
  q ← 0
  Para i ← 1 Até N Faça
    Se V[i] > Media Então
      q ← q + 1
    Fim Se
  Fim Para
  Exibir(Media, q)
Fim` },
    maiormenor: { t: "Maior e menor sala", in: [33,35,32,40,25,20], c: `Início
  Para C ← 1 Até 6 Faça
    Ler(Q[C])
  Fim Para
  MaiorSala ← 1
  MenorSala ← 1
  Para C ← 2 Até 6 Faça
    Se Q[C] > Q[MaiorSala] Então
      MaiorSala ← C
    Fim Se
    Se Q[C] < Q[MenorSala] Então
      MenorSala ← C
    Fim Se
  Fim Para
  Exibir('Maior:', MaiorSala, 'com', Q[MaiorSala])
  Exibir('Menor:', MenorSala, 'com', Q[MenorSala])
Fim` } },
  des: { t: "Dentro do intervalo", e: "(Livro 5.4) Leia a, b, N e um vetor de N números. Mostre quantos estão no intervalo fechado de a até b.", te: [[[5,10,4,5,7,10,11],[3]],[[0,1,2,5,6],[0]],[[1,3,3,1,2,3],[3]]], base: `Início
  Ler(a, b, N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para

  Exibir(q)
Fim` } },

{ n: 18, tit: "Buscar, trocar e ordenar", sub: "O vetor em ação", par: "passada", parIn: [[3,3,2,1]],
  obs: "Rode \"Ordenação por trocas\" e acompanhe as barras. Depois de cada passada, qual barra já está no lugar certo?",
  alg: {
    busca: { t: "Procurar um valor", in: [5,8,3,9,1,7,9], c: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para
  Ler(x)
  pos ← 0
  i ← 1
  Enquanto (i <= N) and (pos = 0) Faça
    Se V[i] = x Então
      pos ← i
    Fim Se
    i ← i + 1
  Fim Enquanto
  Exibir(pos)
Fim` },
    passada: { t: "Uma passada de trocas", in: [5,7,2,9,4,1], c: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para
  Para i ← 1 Até N - 1 Faça
    Se V[i] > V[i + 1] Então
      aux ← V[i]
      V[i] ← V[i + 1]
      V[i + 1] ← aux
    Fim Se
  Fim Para
  Para i ← 1 Até N Faça
    Exibir(V[i])
  Fim Para
Fim` },
    ordena: { t: "Ordenação por trocas", in: [5,7,2,9,4,1], c: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para
  Para p ← 1 Até N - 1 Faça
    Para i ← 1 Até N - p Faça
      Se V[i] > V[i + 1] Então
        aux ← V[i]
        V[i] ← V[i + 1]
        V[i + 1] ← aux
      Fim Se
    Fim Para
  Fim Para
  Para i ← 1 Até N Faça
    Exibir(V[i])
  Fim Para
Fim` } },
  des: { t: "Espelho", e: "Leia N e um vetor. Inverta o vetor trocando os elementos de lugar (o primeiro com o último, o segundo com o penúltimo…) e mostre o resultado.", te: [[[5,1,2,3,4,5],[5,4,3,2,1]],[[4,7,8,9,10],[10,9,8,7]],[[1,3],[3]]], base: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Ler(V[i])
  Fim Para

  Para i ← 1 Até N Faça
    Exibir(V[i])
  Fim Para
Fim` } },

{ n: 19, tit: "Matrizes", sub: "Linhas e colunas", par: "leitura", parIn: [[1,2,5,6]],
  obs: "Compare \"Ler uma matriz\" com \"Percorrer por colunas\": em que direção a luz anda em cada um?",
  alg: {
    leitura: { t: "Ler uma matriz N × M", in: [2,4,95,58,52,120,80,65,0,13], c: `Início
  Ler(N, M)
  Para i ← 1 Até N Faça
    Para j ← 1 Até M Faça
      Ler(A[i, j])
    Fim Para
  Fim Para
  Exibir('Última posição:', A[N, M])
Fim` },
    tabmult: { t: "Tabela de multiplicação", in: [], c: `Início
  Para i ← 1 Até 4 Faça
    Para j ← 1 Até 5 Faça
      T[i, j] ← i * j
    Fim Para
  Fim Para
  Exibir(T[3, 4])
Fim` },
    porcoluna: { t: "Percorrer por colunas", in: [], c: `Início
  n ← 0
  Para j ← 1 Até 4 Faça
    Para i ← 1 Até 3 Faça
      n ← n + 1
      M[i, j] ← n
    Fim Para
  Fim Para
  Exibir(M[1, 4], M[3, 1])
Fim` } },
  des: { t: "Soma de tudo", e: "(Livro 5.22) Leia N, M e uma matriz N × M. Mostre a soma de todos os elementos.", te: [[[2,2,1,2,3,4],[10]],[[1,3,5,5,5],[15]],[[3,2,1,1,1,1,1,1],[6]]], base: `Início
  Ler(N, M)
  S ← 0

  Exibir(S)
Fim` } },

{ n: 20, tit: "Matrizes em projeto", sub: "Linhas, colunas, diagonal e o projeto final", par: "diagonal", parIn: [[2,1,2,3,4]],
  obs: "Em \"Desenho com pixels\", mude a condição e crie outro desenho: uma borda, um tabuleiro de xadrez, uma letra.",
  alg: {
    linhas: { t: "Soma de cada linha", in: [2,3,1,2,3,10,20,30], c: `Início
  Ler(N, M)
  Para i ← 1 Até N Faça
    S ← 0
    Para j ← 1 Até M Faça
      Ler(A[i, j])
      S ← S + A[i, j]
    Fim Para
    Exibir('Linha', i, 'soma', S)
  Fim Para
Fim` },
    diagonal: { t: "Soma da diagonal principal", in: [3,1,2,3,4,5,6,7,8,9], c: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Para j ← 1 Até N Faça
      Ler(A[i, j])
    Fim Para
  Fim Para
  S ← 0
  Para i ← 1 Até N Faça
    S ← S + A[i, i]
  Fim Para
  Exibir(S)
Fim` },
    pixel: { t: "Desenho com pixels", in: [], pixel: 1, c: `Início
  N ← 7
  Para i ← 1 Até N Faça
    Para j ← 1 Até N Faça
      Se (i = j) or (i + j = N + 1) Então
        P[i, j] ← 1
      Senão
        P[i, j] ← 0
      Fim Se
    Fim Para
  Fim Para
  Exibir('Pronto!')
Fim` },
    vetmat: { t: "Vetor vezes matriz", in: [2,3,10,5,1,2,3,4,5,6], c: `Início
  Ler(N, M)
  Para i ← 1 Até N Faça
    Ler(VET[i])
  Fim Para
  Para i ← 1 Até N Faça
    Para j ← 1 Até M Faça
      Ler(MAT[i, j])
    Fim Para
  Fim Para
  Para j ← 1 Até M Faça
    S ← 0
    Para i ← 1 Até N Faça
      S ← S + VET[i] * MAT[i, j]
    Fim Para
    RES[j] ← S
    Exibir(RES[j])
  Fim Para
Fim` } },
  des: { t: "Soma de uma coluna", e: "(Livro 5.21) Leia N, uma matriz N × N e o número de uma coluna. Mostre a soma dessa coluna.", te: [[[2,1,2,3,4,2],[6]],[[3,1,2,3,4,5,6,7,8,9,1],[12]]], base: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    Para j ← 1 Até N Faça
      Ler(A[i, j])
    Fim Para
  Fim Para
  Ler(col)

  Exibir(S)
Fim` } },

];
