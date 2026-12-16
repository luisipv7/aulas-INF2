// Textos e algoritmos do laboratório. Edite com cuidado: cada algoritmo fica entre crases (`). Não precisa recompilar.
// c = algoritmo, in = valores de entrada, par = algoritmo usado em "Montar", te = testes do desafio [[entradas], [saídas]]
// exs = exercícios da apostila corrigidos aqui: k = número, n = nível, b = algoritmo com erro, x = correção exata
// qz = quiz: q = pergunta, o = opções, r = posição da certa (começa em 0), p = explicação
window.INF2 = [
{ n: 1, tit: "O que é um algoritmo?", sub: "Entrada, processamento, saída e como resolver problemas", especial: "hanoi", par: "canetas", parIn: [[3,14,50]],
  obs: "Rode \"Canetas com conferência\" duas vezes: com 30, 67, 100 e depois com 10, 15, 10. Veja por qual caminho a bolinha passa em cada caso.", obsH: "Jogue com 3 anéis e tente terminar em 7 movimentos. Depois clique em Resolver e acompanhe qual regra o computador repete.",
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
Fim` },

  exs: [
    { k: 7, n: 1, e: "Leia a quantidade de ingressos e o preço de cada um. Mostre o total.", te: [[[4,12],[48]],[[3,25.5],[76.5]]] },
    { k: 14, n: 2, e: "Leia a idade de uma pessoa em anos e mostre a idade aproximada em dias, com anos de 365 dias.", te: [[[10],[3650]],[[16],[5840]]] },
    { k: 15, n: 2, e: "Cada pizza tem 8 fatias. Leia o número de pizzas e de pessoas e mostre quantas fatias cada um come.", te: [[[3,6],[4]],[[2,5],[3.2]]] },
    { k: 18, n: 3, e: "Leia o salário fixo, o total vendido e o percentual de comissão. Mostre o salário do mês.", te: [[[1500,10000,5],[2000]],[[1200,0,5],[1200]]] },
    { k: 19, n: 3, e: "Regra de três: se A custa B, quanto custa C? Leia A, B e C. Exemplo: 2 kg custam 10, então 5 kg custam 25.", te: [[[2,10,5],[25]],[[4,6,10],[15]]] }],
  qz: [
    { q: "Qual é o próximo número? 51, 9, 51, 12, 51, 15, 51, …", o: ["14","18","21","24"], r: 1, p: "O 51 se repete e, no meio, outra sequência sobe de 3 em 3: 9, 12, 15, 18." },
    { q: "Complete: MCD, NEF, OGH, ___, QKL", o: ["CMN","UJI","PIJ","IJT"], r: 2, p: "A primeira letra avança uma casa (M, N, O, P, Q) e o par seguinte segue o alfabeto (CD, EF, GH, IJ, KL)." },
    { q: "Maria corre mais rápido que Ana. Sílvia corre mais rápido que Maria. A frase “Ana corre mais rápido que Sílvia” é:", o: ["Verdadeira","Falsa","Não dá para saber"], r: 1, p: "A ordem é Sílvia, Maria, Ana. Ana é a mais lenta." },
    { q: "Diogo viu mais filmes que Felipe. Daniel também viu mais filmes que Felipe. A frase “Daniel viu mais filmes que Diogo” é:", o: ["Verdadeira","Falsa","Não dá para saber"], r: 2, p: "Só sabemos que os dois passaram de Felipe. Nada compara Diogo com Daniel." },
    { q: "Cinco caixas estão empilhadas. A de suco está no topo. A de iogurte é a terceira. Há duas caixas entre a de suco e a de macarrão. As outras são de leite e de detergente. Qual está no fundo?", o: ["Macarrão","Leite","Detergente","Leite ou detergente: não dá para saber"], r: 3, p: "Suco em 1º, iogurte em 3º e macarrão em 4º. Sobram o 2º e o 5º lugares para leite e detergente, sem pista que decida." },
    { q: "Meu gato mia sempre que está com fome e sempre que vê um rato. Agora ele não está miando. O que dá para concluir?", o: ["Ele não está com fome e não está vendo um rato","Ele não está com fome, mas pode estar vendo um rato","Ele está dormindo","Nada"], r: 0, p: "Se uma das duas coisas acontecesse, ele miaria. Como não mia, nenhuma acontece." }] },

{ n: 2, tit: "Fluxogramas e português estruturado", sub: "O mesmo algoritmo, desenhado e escrito", par: "temp", parIn: [[0]],
  obs: "Digite seu próprio algoritmo no editor e clique em Executar: o fluxograma 3D é redesenhado a partir do texto. Troque a ordem de duas linhas e veja o que acontece.",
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
Fim` },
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
Fim` },

  exs: [
    { k: 3, n: 1, e: "Desenhe o fluxograma que lê um número e mostra a metade dele.", te: [[[9],[4.5]],[[10],[5]]] },
    { k: 5, n: 1, e: "Transforme em Portugol: Início → Ler lado → area ← lado * lado → Exibir area → Fim.", te: [[[5],[25]]] },
    { k: 6, n: 1, e: "Leia dois números e mostre a soma e o produto, nessa ordem.", te: [[[3,4],[7,12]],[[10,-2],[8,-20]]] },
    { k: 9, n: 2, e: "A nota final tem prova com peso 3 e trabalho com peso 2. Leia o trabalho e depois a prova e mostre a média ponderada.", te: [[[7,8],[7.6]],[[10,5],[7]]] },
    { k: 11, n: 2, e: "Leia os três lados de um triângulo e mostre o perímetro.", te: [[[3,4,5],[12]],[[2,2,3],[7]]] },
    { k: 12, n: 2, e: "(Livro 3.20) Leia uma temperatura em °F e mostre em °C. Fórmula: C = 5 * (F − 32) / 9.", te: [[[77],[25]],[[212],[100]]] },
    { k: 13, n: 2, e: "Leia o valor da hora e as horas trabalhadas no mês. Mostre o salário bruto.", te: [[[20,160],[3200]]] },
    { k: 14, n: 2, e: "Leia o total da compra e o valor pago e mostre o troco.", te: [[[37.5,50],[12.5]],[[20,20],[0]]] },
    { k: 15, n: 2, e: "Leia o valor da conta do restaurante e mostre o total com 10% de serviço.", te: [[[80],[88]],[[50],[55]]] },
    { k: 17, n: 3, e: "Leia quatro notas de prova e quatro de trabalho. Mostre a média final: 80% da média das provas mais 20% da média dos trabalhos (adaptado do livro 3.19).", te: [[[6,7,8,7,10,9,8,9],[7.4]]] },
    { k: 18, n: 3, e: "Leia a distância da viagem, o consumo do carro em km/l e o preço do litro. Mostre o gasto com combustível.", te: [[[300,10,6],[180]],[[120,12,5.5],[55]]] },
    { k: 19, n: 3, e: "Leia o salário e o percentual de reajuste. Mostre o novo salário e o valor do aumento, nessa ordem.", te: [[[2000,10],[2200,200]],[[1500,4],[1560,60]]] },
    { k: 20, n: 3, e: "Leia a distância em km e o tempo em horas. Mostre a velocidade média em m/s (divida km/h por 3.6).", te: [[[180,2],[25]],[[36,1],[10]]] }] },

{ n: 3, tit: "Variáveis e tipos de dados", sub: "Caixinhas de memória, nomes e atribuição", par: "troca", parIn: [[9,1]],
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
Fim` },

  exs: [
    { k: 10, n: 2, e: "Leia o nome e a idade de uma pessoa e mostre: \"Olá, NOME, ano que vem você terá X anos\".", te: [[["Ana",15],["Ana",16]]] },
    { k: 11, n: 2, e: "Leia um número inteiro e mostre o antecessor e o sucessor.", te: [[[7],[6,8]],[[0],[-1,1]]] },
    { k: 12, n: 2, e: "Leia três números e mostre a soma usando só duas variáveis.", te: [[[1,2,3],[6]],[[10,20,30],[60]]] },
    { k: 13, n: 2, e: "Leia nome e sobrenome e junte os dois em uma só variável, com um espaço no meio. Mostre o resultado.", te: [[["Ana","Silva"],["Ana Silva"]],[["Rui","Costa"],["Rui Costa"]]], x: 1 },
    { k: 15, n: 2, e: "Leia A, B e C e gire para a esquerda: A fica com o valor de B, B com o de C e C com o de A. Mostre A, B e C.", te: [[[1,2,3],[2,3,1]],[[7,8,9],[8,9,7]]] },
    { k: 16, n: 2, e: "Um jogador tem uma pontuação. Ele ganha 50 pontos e depois a pontuação dobra. Use uma só variável.", te: [[[100],[300]],[[0],[100]]] },
    { k: 17, n: 3, e: "(Livro 3.10) Troque x e y usando só as duas variáveis, com somas e subtrações. Faça o teste de mesa com x = 3 e y = 8.", te: [[[3,8],[8,3]]] },
    { k: 18, n: 3, e: "Leia A, B, C e D e inverta a ordem dos valores dentro das variáveis. Mostre A, B, C e D.", te: [[[1,2,3,4],[4,3,2,1]],[[5,6,7,8],[8,7,6,5]]] }] },

{ n: 4, tit: "Expressões aritméticas", sub: "Operadores, div, mod e precedência", especial: "expr", exprs: ["24/6/2 - 127 div 7 mod 5","(18/3/2-1)*5-4-(2+3+5)/2","7 mod 4 - 8/(3+1)","2 + 3 * 4","(2 + 3) * 4"], par: "notas", parIn: [[263]],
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
Fim` },

  exs: [
    { k: 5, n: 1, e: "Leia um número inteiro positivo e mostre o último algarismo.", te: [[[2026],[6]],[[50],[0]]] },
    { k: 6, n: 1, e: "Leia os dois catetos de um triângulo retângulo e mostre a hipotenusa.", te: [[[3,4],[5]],[[6,8],[10]]] },
    { k: 9, n: 2, e: "Leia um número de dois algarismos e mostre a soma dos algarismos. Exemplo: 47 → 11.", te: [[[47],[11]],[[90],[9]]] },
    { k: 10, n: 2, e: "Leia um tempo em minutos e mostre em horas e minutos.", te: [[[135],[2,15]],[[59],[0,59]]] },
    { k: 11, n: 2, e: "Leia quantos ovos foram colhidos. Mostre quantas dúzias completas dá para montar e quantos ovos sobram.", te: [[[50],[4,2]],[[24],[2,0]]] },
    { k: 12, n: 2, e: "Leia duas notas e mostre a média arredondada para o inteiro mais próximo.", te: [[[7,8],[8]],[[6,6.5],[6]]] },
    { k: 13, n: 2, e: "Leia um número de três algarismos e mostre a centena, a dezena e a unidade.", te: [[[482],[4,8,2]],[[907],[9,0,7]]] },
    { k: 14, n: 2, e: "Leia x1, y1, x2 e y2 e mostre a distância entre os dois pontos.", te: [[[0,0,3,4],[5]],[[1,1,1,6],[5]]] },
    { k: 16, n: 3, e: "(Livro 3.35, adaptado) Leia um número de 4 algarismos, separe em duas metades, some as metades e eleve ao quadrado. Teste com 3025.", te: [[[3025],[3025]],[[1234],[2116]]] },
    { k: 17, n: 3, e: "Leia um número de três algarismos e mostre-o ao contrário. Exemplo: 482 vira 284.", te: [[[482],[284]],[[123],[321]]] },
    { k: 18, n: 3, e: "Leia um troco em centavos. Mostre quantas moedas de 50, 25, 10, 5 e 1 devolver, usando sempre as maiores primeiro.", te: [[[87],[1,1,1,0,2]],[[99],[1,1,2,0,4]]] },
    { k: 19, n: 3, e: "(Livro 3.42) Juros compostos: leia o valor inicial, a taxa mensal em % e o número de meses. Dica: x elevado a y é exp(y * ln(x)).", te: [[[1000,10,2],[1210]],[[500,0,12],[500]]] },
    { k: 20, n: 3, e: "Leia a hora e o minuto em que um filme começa e a duração em minutos. Mostre a hora e o minuto em que termina, mesmo depois da meia-noite.", te: [[[22,30,150],[1,0]],[[14,10,95],[15,45]]] }] },

{ n: 5, tit: "Comparar e combinar condições", sub: "Operadores relacionais e lógicos", especial: "expr", exprs: ["not ((-1 > 0) and ((7 - 3) > 2))","(16 >= 16) and (true)","(2 >= 5) and (1 <> 0) and not (6 <= 2*3) or (10 <> 10)","(5 > 3) or (2 > 9)","not (4 = 4)"], par: "intervalo", parIn: [[5],[0]],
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
Fim` },

  exs: [
    { k: 5, n: 1, e: "Leia um número e mostre true se ele for positivo.", te: [[[5],["true"]],[[-1],["false"]],[[0],["false"]]], x: 1 },
    { k: 6, n: 1, e: "Leia um inteiro e mostre true se ele for par.", te: [[[4],["true"]],[[7],["false"]]], x: 1 },
    { k: 11, n: 2, e: "A biblioteca abre das 8 às 17 horas, incluindo os dois horários. Leia a hora e mostre true se ela estiver aberta.", te: [[[8],["true"]],[[18],["false"]],[[7],["false"]]], x: 1 },
    { k: 12, n: 2, e: "Leia um inteiro e mostre true se ele for divisível por 3 e por 5 ao mesmo tempo.", te: [[[15],["true"]],[[9],["false"]],[[10],["false"]]], x: 1 },
    { k: 14, n: 2, e: "O frete é grátis para compras a partir de 200 ou para clientes VIP. Leia o total e o código VIP (1 = sim, 0 = não) e mostre true ou false.", te: [[[100,1],["true"]],[[200,0],["true"]],[[100,0],["false"]]], x: 1 },
    { k: 15, n: 2, e: "Leia o usuário e a senha. Mostre true só se o usuário for 'admin' e a senha for 1234.", te: [[["admin",1234],["true"]],[["admin",1],["false"]],[["bia",1234],["false"]]], x: 1 },
    { k: 17, n: 3, e: "Um ano é bissexto quando é divisível por 4 e não por 100, ou quando é divisível por 400. Escreva o algoritmo que lê o ano e mostra true ou false. Teste com 2024, 1900 e 2000.", te: [[[2024],["true"]],[[1900],["false"]],[[2000],["true"]]], x: 1 },
    { k: 18, n: 3, e: "Leia dois números e mostre true se exatamente um deles for positivo.", te: [[[1,-1],["true"]],[[1,1],["false"]],[[-2,-3],["false"]]], x: 1 },
    { k: 19, n: 3, e: "Leia três números e mostre true se todos forem iguais.", te: [[[2,2,2],["true"]],[[2,2,3],["false"]],[[3,2,2],["false"]]], x: 1 },
    { k: 20, n: 3, e: "O turno da noite vai das 22 às 5 horas. Leia a hora (0 a 23) e mostre true se for turno da noite.", te: [[[23],["true"]],[[3],["true"]],[[12],["false"]]], x: 1 }],
  qz: [
    { q: "Com a = 100 e b = 50, quanto vale (a / b = 2) or (b - a > 0)?", o: ["true","false","Dá erro"], r: 0, p: "100 / 50 = 2 é true. No or, basta um lado verdadeiro." },
    { q: "Com x = 7, y = 9 e z = 5, quanto vale (x > y) and not (y > z)?", o: ["true","false","Dá erro"], r: 1, p: "7 > 9 já é false. No and, um lado falso decide tudo." },
    { q: "A condição !(p || q), escrita em Java, fica assim no Portugol:", o: ["not p or q","not (p and q)","not (p or q)","(p or q)"], r: 2, p: "! é not e || é or. Os parênteses continuam no lugar." },
    { q: "Qual condição está escrita certo no VisuAlg?", o: ["idade >= 16 e nota > 6","(idade >= 16) and (nota > 6)","(idade >= 16) && (nota > 6)","(idade >= 16) e (nota > 6)"], r: 3, p: "No VisuAlg o and se chama e, e cada comparação fica entre parênteses." },
    { q: "Quando A or B é false?", o: ["Quando os dois são false","Quando um deles é false","Quando os dois são true","Nunca"], r: 0, p: "Basta um true para o or ser true. Só dá false com os dois false." }] },

{ n: 6, tit: "Decisão: Se-Então-Senão", sub: "O fluxo escolhe um caminho", par: "maior", parIn: [[9,4],[3,3]],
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
  des: { t: "Passou ou não passou?", e: "Leia duas notas. Se a média for maior ou igual a 6, mostre 'Aprovado'. Senão, mostre 'Recuperação'.", te: [[[7,8],["Aprovado"]],[[6,6],["Aprovado"]],[[3,5],["Recuperação"]]], base: `Início
  Ler(n1, n2)
  m ← (n1 + n2) / 2

Fim` },

  exs: [
    { k: 2, n: 1, e: "Leia um número e mostre \"Negativo\" só se ele for menor que zero.", te: [[[-3],["Negativo"]],[[5],[]]], x: 1 },
    { k: 3, n: 1, e: "(Livro 3.12) Leia dois números e mostre o menor.", te: [[[4,9],[4]],[[9,4],[4]]] },
    { k: 4, n: 1, e: "Leia a idade e mostre 'Maior de idade' a partir de 18 anos. Senão, mostre 'Menor de idade'.", te: [[[18],["Maior de idade"]],[[17],["Menor de idade"]]], x: 1 },
    { k: 5, n: 1, e: "Leia uma senha numérica. Se for 2026, mostre 'Acesso liberado'. Senão, mostre 'Senha incorreta'.", te: [[[2026],["Acesso liberado"]],[[1],["Senha incorreta"]]], x: 1 },
    { k: 7, n: 1, e: "Leia a temperatura. A partir de 25 mostre 'Quente'. Senão, mostre 'Agradável'.", te: [[[30],["Quente"]],[[25],["Quente"]],[[18],["Agradável"]]], x: 1 },
    { k: 8, n: 2, e: "Leia a idade e mostre 'Pode votar' ou 'Ainda não pode'. No Brasil o voto é permitido a partir dos 16 anos.", te: [[[16],["Pode votar"]],[[12],["Ainda não pode"]]], x: 1 },
    { k: 9, n: 2, e: "Leia dois números e mostre a diferença entre eles sempre positiva, sem usar abs.", te: [[[3,10],[7]],[[10,3],[7]]] },
    { k: 10, n: 2, e: "Leia um número e mostre o valor dele sem o sinal, sem usar abs.", te: [[[-4],[4]],[[3],[3]]] },
    { k: 11, n: 2, e: "Leia A e B inteiros. Mostre 'Sim' se A for múltiplo de B e 'Não' se não for.", te: [[[12,4],["Sim"]],[[12,5],["Não"]]], x: 1 },
    { k: 12, n: 2, e: "Leia as horas trabalhadas na semana e o valor da hora. O que passar de 40 horas vale 50% a mais. Mostre o pagamento.", te: [[[45,10],[475]],[[40,10],[400]],[[20,10],[200]]] },
    { k: 13, n: 2, e: "Leia dois números e mostre-os em ordem crescente.", te: [[[9,4],[4,9]],[[1,2],[1,2]]] },
    { k: 14, n: 2, e: "Leia a velocidade de um carro e o limite da via. Mostre quantos km/h ele passou do limite, ou 0 se não passou.", te: [[[90,80],[10]],[[70,80],[0]]] },
    { k: 15, n: 2, e: "Leia o saldo e o valor do saque. Se houver saldo, mostre quanto sobra. Senão, mostre 'Saldo insuficiente'.", te: [[[100,40],[60]],[[100,150],["Saldo insuficiente"]],[[100,100],[0]]], x: 1 },
    { k: 17, n: 3, e: "Um estacionamento cobra R$ 10,00 pelas 3 primeiras horas e R$ 2,00 por hora extra. Leia as horas (inteiro) e mostre o valor.", te: [[[5],[14]],[[2],[10]]] },
    { k: 18, n: 3, e: "Leia A e B e mostre A dividido por B. Se B for zero, mostre 'Erro' em vez de calcular.", te: [[[10,2],[5]],[[1,0],["Erro"]]], x: 1 },
    { k: 19, n: 3, e: "Leia três números e mostre o menor, usando só Se-Então (sem Senão).", te: [[[3,9,5],[3]],[[9,2,5],[2]],[[9,5,1],[1]]] },
    { k: 20, n: 3, e: "Uma empresa cobra R$ 0,90 por kWh, mas o mínimo cobrado é 30 kWh. Leia o consumo e mostre o valor (preço fictício).", te: [[[20],[27]],[[100],[90]]] }],
  qz: [
    { q: "O que é exibido?", o: ["Maior","Não passou","Nada","Maior e Não passou"], r: 1, p: "10 > 10 é false, porque os dois são iguais. O fluxo vai para o Senão.", c: `Início
  x ← 10
  Se x > 10 Então
    Exibir('Maior')
  Senão
    Exibir('Não passou')
  Fim Se
Fim` },
    { q: "O que é exibido?", o: ["Par","Grande","Nada","Par Grande"], r: 3, p: "São dois Se separados. Cada um testa a sua condição, e as duas são true.", c: `Início
  n ← 8
  Se n mod 2 = 0 Então
    Exibir('Par')
  Fim Se
  Se n > 5 Então
    Exibir('Grande')
  Fim Se
Fim` },
    { q: "Em um Se sem Senão, o que acontece quando a condição é false?", o: ["O bloco é pulado e o algoritmo continua","O algoritmo termina","Dá erro","O bloco executa uma vez"], r: 0, p: "O fluxo vai direto para depois do Fim Se." },
    { q: "O frete é grátis para compras a partir de R$ 200, incluindo 200. Qual é a condição certa?", o: ["total > 200","total < 200","total >= 200","total = 200"], r: 2, p: "A partir de 200 inclui o próprio 200. É um erro de fronteira comum." },
    { q: "No VisuAlg, que palavra fecha o se?", o: ["fim se","fimse","senao","fimalgoritmo"], r: 1, p: "É uma palavra só, sem espaço." }] },

{ n: 7, tit: "Decisões encadeadas", sub: "Um Se dentro do outro", par: "sinal", parIn: [[5],[-2]],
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
  des: { t: "Que triângulo é esse?", e: "Leia três lados (já sabemos que formam triângulo). Mostre 'Equilátero' se os três são iguais, 'Isósceles' se só dois são iguais ou 'Escaleno' se todos são diferentes.", te: [[[5,5,5],["Equilátero"]],[[5,5,3],["Isósceles"]],[[3,5,3],["Isósceles"]],[[3,4,5],["Escaleno"]]], base: `Início
  Ler(a, b, c)

Fim` },

  exs: [
    { k: 3, n: 1, e: "Leia dois números e compare o primeiro com o segundo. Mostre 'Maior', 'Menor' ou 'Igual'.", te: [[[5,3],["Maior"]],[[2,3],["Menor"]],[[3,3],["Igual"]]], x: 1 },
    { k: 5, n: 1, e: "Leia a idade e classifique: menos de 12, 'Criança'; de 12 a 17, 'Adolescente'; 18 ou mais, 'Adulto'.", te: [[[5],["Criança"]],[[12],["Adolescente"]],[[18],["Adulto"]]], x: 1 },
    { k: 6, n: 1, e: "Leia a temperatura da água em °C: até 0, 'Gelo'; abaixo de 100, 'Líquida'; 100 ou mais, 'Vapor'.", te: [[[0],["Gelo"]],[[50],["Líquida"]],[[100],["Vapor"]]], x: 1 },
    { k: 7, n: 2, e: "Leia a média do aluno e mostre: 6 ou mais, 'Aprovado'; de 4 a menos de 6, 'Recuperação'; abaixo de 4, 'Reprovado'.", te: [[[6],["Aprovado"]],[[5.9],["Recuperação"]],[[2],["Reprovado"]]], x: 1 },
    { k: 8, n: 2, e: "Leia três números e mostre o maior.", te: [[[3,9,5],[9]],[[9,3,5],[9]],[[3,5,9],[9]]] },
    { k: 9, n: 2, e: "Leia três lados. Se não formarem um triângulo (encontro 5), mostre 'Não é triângulo'. Se formarem, mostre 'Equilátero', 'Isósceles' ou 'Escaleno'.", te: [[[1,2,9],["Não é triângulo"]],[[3,4,5],["Escaleno"]],[[5,5,5],["Equilátero"]],[[5,5,3],["Isósceles"]]], x: 1 },
    { k: 10, n: 2, e: "Leia a nota e mostre o conceito: 9 ou mais, A; 7 ou mais, B; 5 ou mais, C; abaixo disso, D.", te: [[[9],["A"]],[[7],["B"]],[[5],["C"]],[[4.9],["D"]]], x: 1 },
    { k: 11, n: 2, e: "O frete custa 10 até 1 kg, 20 até 5 kg e 35 acima disso. Leia o peso e mostre o valor.", te: [[[1],[10]],[[5],[20]],[[6],[35]]] },
    { k: 12, n: 2, e: "(Livro 3.43) Leia três números e mostre-os em ordem crescente. Dica: troque vizinhos fora de ordem.", te: [[[3,1,2],[1,2,3]],[[3,2,1],[1,2,3]],[[1,2,3],[1,2,3]]] },
    { k: 13, n: 2, e: "Leia x e y e mostre o quadrante (1 a 4) do ponto. Se estiver sobre um eixo, mostre 'Eixo'.", te: [[[1,1],[1]],[[-1,1],[2]],[[-1,-1],[3]],[[1,-1],[4]],[[0,5],["Eixo"]]], x: 1 },
    { k: 14, n: 2, e: "Leia A, B e C de uma equação do 2º grau (A diferente de zero) e mostre quantas raízes reais diferentes ela tem.", te: [[[1,-3,2],[2]],[[1,2,1],[1]],[[1,0,1],[0]]] },
    { k: 15, n: 2, e: "Leia os gols do seu time e os do adversário e mostre 'Vitória', 'Empate' ou 'Derrota'.", te: [[[2,1],["Vitória"]],[[0,0],["Empate"]],[[1,3],["Derrota"]]], x: 1 },
    { k: 16, n: 2, e: "Leia a hora e o minuto. Mostre 'Válida' se for um horário possível (0 a 23 e 0 a 59) ou 'Inválida'. Faça com um Se dentro do outro.", te: [[[23,59],["Válida"]],[[24,0],["Inválida"]],[[10,60],["Inválida"]]], x: 1 },
    { k: 17, n: 3, e: "(Livro 3.38) A tensão em uma barra cilíndrica é S = 4Q / (π D²) * n. Se D > 100, n = 2; se D < 50, n = 6; senão, n = 4. Leia D e Q e mostre S.", te: [[[60,9000],[12.7324]]] },
    { k: 18, n: 3, e: "Imposto por partes (valores fictícios): até 1000 não paga; de 1000 a 3000 paga 10% só do que passa de 1000; acima de 3000 paga 200 mais 20% do que passa de 3000. Leia a renda e mostre o imposto.", te: [[[800],[0]],[[2000],[100]],[[3000],[200]],[[4000],[400]]] },
    { k: 19, n: 3, e: "Considere que todo mês tem 30 dias. Leia dia e mês e mostre o dia e o mês de amanhã.", te: [[[10,4],[11,4]],[[30,4],[1,5]],[[30,12],[1,1]]] },
    { k: 20, n: 3, e: "Leia três lados quaisquer. Mostre 'Sim' se formarem um triângulo retângulo, qualquer que seja a ordem dos lados. Senão, 'Não'.", te: [[[3,4,5],["Sim"]],[[5,3,4],["Sim"]],[[4,5,6],["Não"]]], x: 1 },
    { k: 21, n: 4, e: "Para quem sabe ler e escrever, o voto é opcional aos 16 e 17 anos e a partir dos 70, e obrigatório dos 18 aos 69. Leia a idade e mostre 'Não vota', 'Opcional' ou 'Obrigatório'.", te: [[[17],["Opcional"]],[[15],["Não vota"]],[[18],["Obrigatório"]],[[69],["Obrigatório"]],[[70],["Opcional"]]], x: 1 },
    { k: 22, n: 4, e: "Leia um inteiro diferente de zero e mostre duas respostas: 'Par' ou 'Ímpar' e depois 'Positivo' ou 'Negativo'. Uma decisão não depende da outra: elas ficam dentro ou fora uma da outra?", te: [[[4],["Par","Positivo"]],[[-3],["Ímpar","Negativo"]],[[-8],["Par","Negativo"]]], x: 1 }] },

{ n: 8, tit: "Caso e teste de mesa", sub: "Um menu de caminhos e como conferir cada um", par: "dia", parIn: [[2],[4],[9]],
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
Fim` },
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
  des: { t: "Quantos dias tem o mês?", e: "Leia o número do mês (1 a 12) e mostre quantos dias ele tem. Considere fevereiro com 28. Dica: só 2, 4, 6, 9 e 11 fogem dos 31.", te: [[[2],[28]],[[4],[30]],[[11],[30]],[[12],[31]],[[7],[31]]], base: `Início
  Ler(mes)
  Caso mes Seja
    2:
      d ← 28

  Senão
    d ← 31
  Fim Caso
  Exibir(d)
Fim` },

  exs: [
    { k: 3, n: 1, e: "Leia um código e mostre a direção: 1 'Norte', 2 'Sul', 3 'Leste', 4 'Oeste'. Outro código: 'Inválido'.", te: [[[1],["Norte"]],[[4],["Oeste"]],[[7],["Inválido"]]], x: 1 },
    { k: 5, n: 1, e: "Leia a cor do semáforo: 1 'Pare', 2 'Atenção', 3 'Siga'. Outro valor: 'Defeito'.", te: [[[1],["Pare"]],[[3],["Siga"]],[[0],["Defeito"]]], x: 1 },
    { k: 8, n: 2, e: "Leia o código da bebida (1 água R$ 3, 2 suco R$ 7, 3 refrigerante R$ 6) e mostre o preço. Outro código: \"Inválido\".", te: [[[2],[7]],[[9],["Inválido"]]], x: 1 },
    { k: 9, n: 2, e: "Leia o preço e o código do cupom: 1 dá 10% de desconto, 2 dá 20% e 3 dá 30%. Outro código não dá desconto. Mostre o preço final.", te: [[[100,2],[80]],[[50,1],[45]],[[100,9],[100]]] },
    { k: 10, n: 2, e: "Leia a figura: 1 quadrado, 2 retângulo, 3 triângulo. Depois leia só as medidas necessárias (lado, ou base e altura) e mostre a área.", te: [[[1,5],[25]],[[2,4,3],[12]],[[3,4,3],[6]]] },
    { k: 11, n: 2, e: "Lanchonete: 1 custa 15, 2 custa 20 e 3 custa 8. Leia o código e a quantidade e mostre o total. Código errado: 0.", te: [[[2,3],[60]],[[3,2],[16]],[[9,1],[0]]] },
    { k: 12, n: 2, e: "Leia o mês (1 a 12) e mostre em que trimestre ele está, como em '2º trimestre'. Dica: a expressão do Caso pode ser (mes - 1) div 3.", te: [[[5],["2º trimestre"]],[[12],["4º trimestre"]],[[1],["1º trimestre"]]], x: 1 },
    { k: 14, n: 2, e: "Este algoritmo deveria mostrar a média de três notas. Corrija.", te: [[[3,6,9],[6]],[[10,10,10],[10]]], b: `Início
  Ler(a, b, c)
  m ← a + b + c / 3
  Exibir(m)
Fim` },
    { k: 15, n: 2, e: "O desconto de 10% vale a partir de 100, incluindo 100. Encontre a falha de fronteira e corrija.", te: [[[100],[90]],[[200],[180]],[[50],[50]]], b: `Início
  Ler(t)
  Se t > 100 Então
    t ← t * 0.9
  Fim Se
  Exibir(t)
Fim` },
    { k: 17, n: 3, e: "Pedra, papel e tesoura: leia a jogada de A e de B (1 pedra, 2 papel, 3 tesoura) e mostre 'A venceu', 'B venceu' ou 'Empate'. Dica: (a - b + 3) mod 3 dá 0 no empate, 1 se A vence e 2 se B vence.", te: [[[2,1],["A venceu"]],[[1,3],["A venceu"]],[[1,2],["B venceu"]],[[3,3],["Empate"]]], x: 1 },
    { k: 18, n: 3, e: "Calculadora segura: leia A, o operador e B. Faça +, -, * e /. Na divisão por zero, mostre 'Erro'.", te: [[[5,"/",0],["Erro"]],[[6,"/",3],[2]],[[2,"+",2],[4]]], x: 1 },
    { k: 19, n: 3, e: "Leia o mês e o ano e mostre quantos dias o mês tem, considerando anos bissextos (encontro 5).", te: [[[2,2024],[29]],[[2,2023],[28]],[[2,1900],[28]],[[4,2023],[30]],[[1,2023],[31]]] },
    { k: 20, n: 3, e: "O conceito é A para 9 ou mais, B para 7 ou mais e C para o resto. Aqui ninguém tira A. Corrija.", te: [[[9],["A"]],[[7],["B"]],[[3],["C"]]], x: 1, b: `Início
  Ler(n)
  Se n >= 7 Então
    Exibir('B')
  Senão
    Se n >= 9 Então
      Exibir('A')
    Senão
      Exibir('C')
    Fim Se
  Fim Se
Fim` },
    { k: 21, n: 4, e: "Leia o número de lados de um polígono regular e mostre o nome: 3 'Triângulo', 4 'Quadrado', 5 'Pentágono', 6 'Hexágono', 8 'Octógono'. Outro número: 'Outro'.", te: [[[5],["Pentágono"]],[[8],["Octógono"]],[[7],["Outro"]]], x: 1 },
    { k: 22, n: 4, e: "Leia a sigla de um estado do Sul e mostre a capital: RS 'Porto Alegre', SC 'Florianópolis', PR 'Curitiba'. Outra sigla: 'Fora do Sul'. No laboratório, Caso também compara textos.", te: [[["RS"],["Porto Alegre"]],[["PR"],["Curitiba"]],[["SP"],["Fora do Sul"]]], x: 1 }],
  qz: [
    { q: "Para que serve a estrutura Caso?", o: ["Repetir comandos","Escolher os comandos conforme o valor de uma expressão","Criar variáveis","Somar vários números"], r: 1, p: "Caso é uma decisão com várias saídas. Quem repete é Enquanto, Repita e Para." },
    { q: "O que é exibido?", o: ["Um","Dois","Outro","Nada"], r: 2, p: "7 não combina com nenhuma opção, então vale o Senão.", c: `Início
  opcao ← 7
  Caso opcao Seja
    1:
      Exibir('Um')
    2:
      Exibir('Dois')
  Senão
    Exibir('Outro')
  Fim Caso
Fim` },
    { q: "O que é exibido?", o: ["Sete","Aprovado","Reprovado","Aprovado e Reprovado"], r: 1, p: "Só a opção 8 é executada. Depois dela, o fluxo vai direto para o Fim Caso.", c: `Início
  nota ← 8
  Caso nota Seja
    7:
      Exibir('Sete')
    8:
      Exibir('Aprovado')
  Senão
    Exibir('Reprovado')
  Fim Caso
Fim` },
    { q: "No VisuAlg, que palavra faz o papel do Senão dentro do escolha?", o: ["senao","fimescolha","caso","outrocaso"], r: 3, p: "outrocaso trata os valores que não apareceram em nenhum caso." },
    { q: "Qual situação combina mais com Caso?", o: ["Menu com opções de 1 a 4","Nota maior ou igual a 7","Idade entre 12 e 18 anos","Temperatura abaixo de zero"], r: 0, p: "Caso compara com valores exatos. Faixas ficam melhores com Se." }] },

{ n: 9, tit: "Avaliação 1", sub: "Encontros 1 a 8. Revise antes com o quiz", 
  alg: {
 },

  exs: [],
  qz: [
    { q: "Com a = 100 e b = 50, quanto vale (a / b = 2) or (b - a > 0)?", o: ["true","false","Dá erro"], r: 0, p: "100 / 50 = 2 é true. No or, basta um lado verdadeiro." },
    { q: "Com x = 7, y = 9 e z = 5, quanto vale (x > y) and not (y > z)?", o: ["true","false","Dá erro"], r: 1, p: "7 > 9 já é false. No and, um lado falso decide tudo." },
    { q: "A condição !(p || q), escrita em Java, fica assim no Portugol:", o: ["not p or q","not (p and q)","not (p or q)","(p or q)"], r: 2, p: "! é not e || é or. Os parênteses continuam no lugar." },
    { q: "Qual condição está escrita certo no VisuAlg?", o: ["idade >= 16 e nota > 6","(idade >= 16) and (nota > 6)","(idade >= 16) && (nota > 6)","(idade >= 16) e (nota > 6)"], r: 3, p: "No VisuAlg o and se chama e, e cada comparação fica entre parênteses." },
    { q: "Quando A or B é false?", o: ["Quando os dois são false","Quando um deles é false","Quando os dois são true","Nunca"], r: 0, p: "Basta um true para o or ser true. Só dá false com os dois false." },
    { q: "O que é exibido?", o: ["Maior","Não passou","Nada","Maior e Não passou"], r: 1, p: "10 > 10 é false, porque os dois são iguais. O fluxo vai para o Senão.", c: `Início
  x ← 10
  Se x > 10 Então
    Exibir('Maior')
  Senão
    Exibir('Não passou')
  Fim Se
Fim` },
    { q: "O que é exibido?", o: ["Par","Grande","Nada","Par Grande"], r: 3, p: "São dois Se separados. Cada um testa a sua condição, e as duas são true.", c: `Início
  n ← 8
  Se n mod 2 = 0 Então
    Exibir('Par')
  Fim Se
  Se n > 5 Então
    Exibir('Grande')
  Fim Se
Fim` },
    { q: "Em um Se sem Senão, o que acontece quando a condição é false?", o: ["O bloco é pulado e o algoritmo continua","O algoritmo termina","Dá erro","O bloco executa uma vez"], r: 0, p: "O fluxo vai direto para depois do Fim Se." },
    { q: "O frete é grátis para compras a partir de R$ 200, incluindo 200. Qual é a condição certa?", o: ["total > 200","total < 200","total >= 200","total = 200"], r: 2, p: "A partir de 200 inclui o próprio 200. É um erro de fronteira comum." },
    { q: "No VisuAlg, que palavra fecha o se?", o: ["fim se","fimse","senao","fimalgoritmo"], r: 1, p: "É uma palavra só, sem espaço." },
    { q: "Para que serve a estrutura Caso?", o: ["Repetir comandos","Escolher os comandos conforme o valor de uma expressão","Criar variáveis","Somar vários números"], r: 1, p: "Caso é uma decisão com várias saídas. Quem repete é Enquanto, Repita e Para." },
    { q: "O que é exibido?", o: ["Um","Dois","Outro","Nada"], r: 2, p: "7 não combina com nenhuma opção, então vale o Senão.", c: `Início
  opcao ← 7
  Caso opcao Seja
    1:
      Exibir('Um')
    2:
      Exibir('Dois')
  Senão
    Exibir('Outro')
  Fim Caso
Fim` },
    { q: "O que é exibido?", o: ["Sete","Aprovado","Reprovado","Aprovado e Reprovado"], r: 1, p: "Só a opção 8 é executada. Depois dela, o fluxo vai direto para o Fim Caso.", c: `Início
  nota ← 8
  Caso nota Seja
    7:
      Exibir('Sete')
    8:
      Exibir('Aprovado')
  Senão
    Exibir('Reprovado')
  Fim Caso
Fim` },
    { q: "No VisuAlg, que palavra faz o papel do Senão dentro do escolha?", o: ["senao","fimescolha","caso","outrocaso"], r: 3, p: "outrocaso trata os valores que não apareceram em nenhum caso." },
    { q: "Qual situação combina mais com Caso?", o: ["Menu com opções de 1 a 4","Nota maior ou igual a 7","Idade entre 12 e 18 anos","Temperatura abaixo de zero"], r: 0, p: "Caso compara com valores exatos. Faixas ficam melhores com Se." }] },

{ n: 10, tit: "Repetição: Enquanto-Faça", sub: "O teste vem antes", par: "conta", parIn: [[2]],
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

Fim` },

  exs: [
    { k: 2, n: 1, e: "Mude o algoritmo para mostrar só os números pares de 2 até N.", te: [[[8],[2,4,6,8]]] },
    { k: 3, n: 1, e: "Leia N e mostre a contagem de 0 até N.", te: [[[3],[0,1,2,3]],[[0],[0]]] },
    { k: 4, n: 1, e: "Leia N e mostre a palavra 'Oi' N vezes.", te: [[[2],["Oi","Oi"]],[[4],["Oi","Oi","Oi","Oi"]]], x: 1 },
    { k: 8, n: 2, e: "(Livro 3.21) Leia dois inteiros e faça a contagem decrescente do maior até o menor.", te: [[[3,6],[6,5,4,3]],[[6,3],[6,5,4,3]]] },
    { k: 10, n: 2, e: "Leia N e mostre os múltiplos de 5 de 5 até N.", te: [[[20],[5,10,15,20]],[[12],[5,10]]] },
    { k: 11, n: 2, e: "Mostre todos os quadrados perfeitos (1, 4, 9, …) que não passam de N.", te: [[[20],[1,4,9,16]],[[3],[1]]] },
    { k: 12, n: 2, e: "Mostre as potências de 2 (1, 2, 4, …) menores que N.", te: [[[20],[1,2,4,8,16]],[[8],[1,2,4]]] },
    { k: 13, n: 2, e: "Leia um inteiro positivo e mostre o resultado de dividi-lo por 2 (divisão inteira) até chegar a 1, incluindo o número lido e o 1.", te: [[[40],[40,20,10,5,2,1]],[[1],[1]]] },
    { k: 14, n: 2, e: "Você guarda R$ 50,00 por mês. Leia a meta e mostre em quantos meses ela é alcançada.", te: [[[220],[5]],[[100],[2]],[[0],[0]]] },
    { k: 16, n: 2, e: "Este algoritmo deveria contar de 1 até N, mas nunca termina. Corrija.", te: [[[3],[1,2,3]],[[1],[1]]], b: `Início
  Ler(N)
  i ← 1
  Enquanto i <= N Faça
    Exibir(i)
  Fim Enquanto
Fim` },
    { k: 17, n: 3, e: "Uma planta tem 10 cm e cresce 20% por mês. Em quantos meses passa de 25 cm?", te: [[[],[6]]] },
    { k: 18, n: 3, e: "Leia início, fim e passo e faça a contagem para trás. Exemplo: 10, 1, 4 mostra 10, 6, 2.", te: [[[10,1,4],[10,6,2]],[[5,3,1],[5,4,3]]] },
    { k: 19, n: 3, e: "A cidade A tem 80 mil habitantes e cresce 3% ao ano. A cidade B tem 200 mil e cresce 1,5% ao ano. Em quantos anos A alcança ou passa B?", te: [[[],[63]]] },
    { k: 20, n: 3, e: "Sequência de Collatz: se n é par, divida por 2; se é ímpar, multiplique por 3 e some 1. Leia n e mostre a sequência até chegar a 1, incluindo n.", te: [[[6],[6,3,10,5,16,8,4,2,1]],[[1],[1]]] },
    { k: 21, n: 4, e: "Este algoritmo deveria mostrar todos os divisores de N, mas trava no primeiro. Faça o teste de mesa, descubra por quê e corrija.", te: [[[6],[1,2,3,6]],[[7],[1,7]]], b: `Início
  Ler(N)
  d ← 1
  Enquanto d <= N Faça
    Se N mod d = 0 Então
      Exibir(d)
    Senão
      d ← d + 1
    Fim Se
  Fim Enquanto
Fim` }],
  qz: [
    { q: "Quando a condição do Enquanto é testada?", o: ["Só no fim do algoritmo","Depois de cada volta","Antes de cada volta","Uma vez só"], r: 2, p: "Testa, executa, volta e testa de novo." },
    { q: "O que é exibido?", o: ["1 2","1 2 3","0 1 2","3"], r: 0, p: "Quando x chega a 3, x < 3 é false e a repetição termina.", c: `Início
  x ← 1
  Enquanto x < 3 Faça
    Exibir(x)
    x ← x + 1
  Fim Enquanto
Fim` },
    { q: "Este algoritmo deveria mostrar 10 números. Quantos ele mostra?", o: ["9","10","12","11"], r: 3, p: "De 0 até 10 são 11 números. Para mostrar 10, comece em 1 ou use n < 10.", c: `Início
  n ← 0
  Enquanto n <= 10 Faça
    Exibir(n)
    n ← n + 1
  Fim Enquanto
Fim` },
    { q: "Por que este algoritmo não termina?", o: ["n começa com o valor errado","Falta mudar n dentro do bloco","A condição devia usar =","Falta um Senão"], r: 1, p: "n vale 1 para sempre, então n <= 5 nunca vira false. Falta n ← n + 1.", c: `Início
  n ← 1
  Enquanto n <= 5 Faça
    Exibir(n)
  Fim Enquanto
Fim` },
    { q: "Se a condição já começa falsa, quantas vezes o bloco do Enquanto executa?", o: ["Nenhuma","Uma","Duas","Infinitas"], r: 0, p: "O teste vem antes do bloco." }] },

{ n: 11, tit: "Contadores e acumuladores", sub: "Somar, contar e tirar média em uma repetição", par: "mdc", parIn: [[12,9]],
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
Fim` },

  exs: [
    { k: 3, n: 1, e: "Leia N e mostre a soma 1 + 2 + … + N.", te: [[[4],[10]],[[10],[55]]] },
    { k: 4, n: 1, e: "Leia N e depois N números. Mostre a soma.", te: [[[3,1,2,3],[6]],[[2,10,-4],[6]]] },
    { k: 5, n: 1, e: "(Adaptado do livro 3.29) Leia N e depois N números. Mostre o produto deles.", te: [[[3,2,3,4],[24]],[[2,5,0],[0]]] },
    { k: 8, n: 2, e: "(Livro 3.28) Leia N valores e mostre a soma dos seus quadrados.", te: [[[3,1,2,3],[14]]] },
    { k: 9, n: 2, e: "(Livro 3.11) Leia N valores e mostre o maior deles.", te: [[[4,3,9,2,5],[9]],[[3,-5,-2,-9],[-2]]] },
    { k: 10, n: 2, e: "Leia N e depois N inteiros. Mostre quantos são pares.", te: [[[4,2,3,4,6],[3]],[[2,1,3],[0]]] },
    { k: 11, n: 2, e: "Leia N e depois N números. Mostre a soma só dos positivos.", te: [[[4,-1,5,3,-2],[8]],[[2,-1,-1],[0]]] },
    { k: 12, n: 2, e: "Leia N e depois N números. Mostre o menor deles.", te: [[[3,5,2,8],[2]],[[2,-1,-7],[-7]]] },
    { k: 13, n: 2, e: "Leia N e depois N notas. Mostre o percentual de alunos com nota 6 ou mais.", te: [[[4,6,5,8,3],[50]],[[2,7,9],[100]]] },
    { k: 14, n: 2, e: "(Livro 3.16) Leia um número ímpar N e mostre a soma dos ímpares de 1 até N.", te: [[[5],[9]],[[9],[25]]] },
    { k: 15, n: 2, e: "Leia dois inteiros positivos e mostre o mínimo múltiplo comum. Dica: mmc = a * b / mdc.", te: [[[4,6],[12]],[[5,7],[35]]] },
    { k: 16, n: 2, e: "Leia N e mostre quantos divisores ele tem.", te: [[[12],[6]],[[7],[2]],[[1],[1]]] },
    { k: 17, n: 3, e: "(Livro 4.18) Leia o número de nadadores e o tempo de cada um. Mostre o tempo médio, o melhor e o pior.", te: [[[3,30,28,35],[31,28,35]]] },
    { k: 18, n: 3, e: "Leia N e some N termos de 4/1 − 4/3 + 4/5 − 4/7 + … O resultado se aproxima de pi (série do exercício 3.33 do livro).", te: [[[3],[3.4667]],[[1],[4]]] },
    { k: 19, n: 3, e: "(Adaptado do livro 4.6) Leia N e depois N votos: 1 e 2 são candidatos e 0 é branco. Mostre os votos do 1, do 2 e os brancos, nessa ordem.", te: [[[5,1,2,1,0,1],[3,1,1]],[[2,0,0],[0,0,2]]] },
    { k: 20, n: 3, e: "(Adaptado do livro 3.27) Leia N e depois N números diferentes de zero. Mostre a soma dos inversos. O inverso de x é 1/x.", te: [[[3,1,2,4],[1.75]],[[2,2,2],[1]]] }] },

{ n: 12, tit: "Repetição: Repita-Até", sub: "Primeiro faz, depois testa", par: "inverte", parIn: [[730]],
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
Fim` },

  exs: [
    { k: 2, n: 1, e: "Escreva com Repita-Até a contagem de 1 a 5.", te: [[[],[1,2,3,4,5]]] },
    { k: 3, n: 1, e: "Leia números até digitarem 0. Mostre quantos foram lidos, sem contar o 0.", te: [[[5,8,0],[2]],[[0],[0]]] },
    { k: 5, n: 1, e: "Leia N (maior que zero) e mostre a contagem regressiva de N até 1 com Repita-Até.", te: [[[3],[3,2,1]],[[1],[1]]] },
    { k: 8, n: 2, e: "Peça uma senha numérica até o usuário acertar 2026. Mostre quantas tentativas foram feitas.", te: [[[1111,1234,2026],[3]]] },
    { k: 9, n: 2, e: "Conte quantos algarismos tem um número inteiro positivo.", te: [[[2026],[4]],[[7],[1]],[[0],[1]]] },
    { k: 10, n: 2, e: "Leia números até digitarem um número par. Mostre esse número par.", te: [[[3,5,8],[8]],[[2],[2]]] },
    { k: 11, n: 2, e: "Um menu tem as opções 1, 2 e 3. Leia a opção até ela ser válida e mostre a opção escolhida.", te: [[[9,0,2],[2]],[[1],[1]]] },
    { k: 12, n: 2, e: "Leia números positivos até digitarem 0 e mostre o maior deles.", te: [[[3,9,4,0],[9]],[[5,0],[5]]] },
    { k: 13, n: 2, e: "Leia um inteiro positivo e mostre a soma dos algarismos.", te: [[[2026],[10]],[[7],[7]]] },
    { k: 14, n: 2, e: "Leia notas até digitarem −1 e mostre a média. Haverá pelo menos uma nota.", te: [[[6,8,-1],[7]],[[10,-1],[10]]] },
    { k: 15, n: 2, e: "Leia N e encontre a raiz quadrada inteira sem usar sqrt: o maior i em que i * i não passa de N.", te: [[[20],[4]],[[25],[5]]] },
    { k: 16, n: 2, e: "Leia N par (2 ou mais) e mostre 2, 4, 6, … até N com Repita-Até.", te: [[[6],[2,4,6]],[[2],[2]]] },
    { k: 17, n: 3, e: "(Livro 3.25) Um palíndromo é igual lido ao contrário, como 34543. Leia um número e mostre 'Palíndromo' ou 'Comum'.", te: [[[34543],["Palíndromo"]],[[123],["Comum"]]], x: 1 },
    { k: 18, n: 3, e: "Jogo: o número secreto é 37. Leia palpites. Se o palpite for menor que 37, mostre 'Maior'; se for maior, mostre 'Menor'; ao acertar, mostre 'Acertou' e termine.", te: [[[50,20,37],["Menor","Maior","Acertou"]],[[37],["Acertou"]]], x: 1 },
    { k: 19, n: 3, e: "Leia um inteiro positivo e mostre quantos algarismos zero ele tem.", te: [[[10203],[2]],[[55],[0]]] },
    { k: 20, n: 3, e: "A senha é 2026 e há no máximo 3 tentativas. Mostre 'Liberado' ao acertar ou 'Bloqueado' depois de 3 erros.", te: [[[1,2,3],["Bloqueado"]],[[1,2026],["Liberado"]],[[1,2,2026],["Liberado"]]], x: 1 },
    { k: 21, n: 4, e: "Leia números e vá somando até o total passar de 100. Mostre quantos números foram lidos.", te: [[[50,30,25],[3]],[[101],[1]],[[60,40,1],[3]]] }],
  qz: [
    { q: "No mínimo, quantas vezes o bloco do Repita-Até executa?", o: ["Nenhuma","Duas","Uma","Depende da condição"], r: 2, p: "O teste só vem depois do bloco, então a primeira volta sempre acontece." },
    { q: "O que é exibido?", o: ["1 2 3","1 2","1 2 3 4","3"], r: 0, p: "Depois de mostrar 3, n vira 4 e n > 3 é true: termina.", c: `Início
  n ← 1
  Repita
    Exibir(n)
    n ← n + 1
  Até n > 3
Fim` },
    { q: "O que é exibido?", o: ["2 3","2 3 4 5","3 4 5","2 3 4"], r: 3, p: "Quando x vira 5, o Até encerra antes de mostrar o 5.", c: `Início
  x ← 2
  Repita
    Exibir(x)
    x ← x + 1
  Até x = 5
Fim` },
    { q: "O Repita-Até termina quando a condição é:", o: ["false","true","Testada duas vezes","Igual a zero"], r: 1, p: "O Até diz quando parar. É o contrário do Enquanto." },
    { q: "A senha certa é 1234. O que vai depois do Até para insistir até a pessoa acertar?", o: ["senha <> 1234","senha > 1234","senha = 1234","senha ← 1234"], r: 2, p: "Queremos parar quando a senha estiver certa." }] },

{ n: 13, tit: "Repetição: Para-Até-Faça", sub: "Quando já se sabe quantas vezes", par: "fatorial", parIn: [[3]],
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
Fim` },

  exs: [
    { k: 2, n: 1, e: "(Livro 3.32) Leia N e calcule 1 + 2 + 3 + … + N.", te: [[[100],[5050]],[[5],[15]]] },
    { k: 3, n: 1, e: "Leia N e mostre de 1 a N com Para-Até-Faça.", te: [[[4],[1,2,3,4]],[[1],[1]]] },
    { k: 4, n: 1, e: "Leia N e mostre os pares de 1 a N, testando cada número com mod.", te: [[[6],[2,4,6]],[[1],[]]], x: 1 },
    { k: 6, n: 1, e: "Leia A e B (A menor que B) e mostre a soma de todos os inteiros de A até B.", te: [[[3,6],[18]],[[1,2],[3]]] },
    { k: 7, n: 2, e: "(Livro 4.20) Leia n, o primeiro termo a e a razão r. Mostre os n termos da progressão aritmética e a soma.", te: [[[4,2,3],[2,5,8,11,26]]] },
    { k: 8, n: 2, e: "Reescreva a tabuada usando Enquanto-Faça. O que ficou mais longo?", te: [[[7],[7,14,21,28,35,42,49,56,63,70]]] },
    { k: 9, n: 2, e: "(Livro 3.24) Leia um inteiro maior que 1, conte quantos divisores ele tem e mostre 'Primo' ou 'Composto'.", te: [[[13],["Primo"]],[[12],["Composto"]]], x: 1 },
    { k: 10, n: 2, e: "Leia N e mostre a contagem de N até 1. O Para só anda para a frente: use uma conta com i.", te: [[[3],[3,2,1]],[[1],[1]]] },
    { k: 11, n: 2, e: "Leia N e mostre quantos múltiplos de 7 existem de 1 a N.", te: [[[50],[7]],[[6],[0]]] },
    { k: 12, n: 2, e: "(Livro 4.21) Leia n, o primeiro termo a e a razão r. Mostre os n termos da progressão geométrica e a soma deles.", te: [[[4,2,3],[2,6,18,54,80]],[[2,5,1],[5,5,10]]] },
    { k: 13, n: 2, e: "Leia N e depois N números. Mostre o maior usando Para.", te: [[[4,3,9,2,5],[9]],[[1,-3],[-3]]] },
    { k: 14, n: 2, e: "Leia N e depois N notas. Mostre a média usando Para.", te: [[[4,6,7,8,9],[7.5]],[[1,10],[10]]] },
    { k: 15, n: 2, e: "Leia N e calcule 1 + 1/2 + 1/3 + … + 1/N.", te: [[[2],[1.5]],[[4],[2.0833]]] },
    { k: 16, n: 2, e: "Mostre uma tabela de °C para °F com 0, 10, 20, 30 e 40 °C. Em cada linha, mostre C e F.", te: [[[],[0,32,10,50,20,68,30,86,40,104]]] },
    { k: 17, n: 3, e: "(Livro 3.44) Leia n e mostre o termo n da sequência de Fibonacci: f0 = 0, f1 = 1, e cada termo é a soma dos dois anteriores.", te: [[[10],[55]],[[0],[0]],[[1],[1]]] },
    { k: 18, n: 3, e: "Leia N e mostre todos os números primos de 2 até N.", te: [[[10],[2,3,5,7]],[[2],[2]]] },
    { k: 19, n: 3, e: "(Adaptado do livro 4.10) Um número é perfeito quando é igual à soma dos seus divisores menores que ele. Leia um inteiro maior que 1 e mostre 'Sim' ou 'Não'.", te: [[[6],["Sim"]],[[8],["Não"]],[[28],["Sim"]]], x: 1 },
    { k: 20, n: 3, e: "Leia N e mostre um triângulo de números: 1; depois 1 2; depois 1 2 3; até a linha N. Cada número pode ficar em uma linha da saída.", te: [[[3],[1,1,2,1,2,3]],[[1],[1]]] },
    { k: 21, n: 4, e: "Leia N e mostre, nesta ordem, a soma dos pares e a soma dos ímpares de 1 até N. Use dois acumuladores na mesma repetição.", te: [[[5],[6,9]],[[10],[30,25]],[[1],[0,1]]] }],
  qz: [
    { q: "Quantas vezes a palavra Olá aparece?", o: ["4","6","2","5"], r: 3, p: "i passa por 2, 3, 4, 5 e 6. A conta é 6 - 2 + 1.", c: `Início
  Para i ← 2 Até 6 Faça
    Exibir('Olá')
  Fim Para
Fim` },
    { q: "O que é exibido?", o: ["4","10","15","6"], r: 1, p: "1 + 2 + 3 + 4 = 10.", c: `Início
  soma ← 0
  Para i ← 1 Até 4 Faça
    soma ← soma + i
  Fim Para
  Exibir(soma)
Fim` },
    { q: "O que é exibido?", o: ["Ímpar Par Ímpar","Par Ímpar Par","Ímpar Ímpar Par","Par"], r: 0, p: "1 é ímpar, 2 é par e 3 é ímpar.", c: `Início
  Para i ← 1 Até 3 Faça
    Se i mod 2 = 0 Então
      Exibir('Par')
    Senão
      Exibir('Ímpar')
    Fim Se
  Fim Para
Fim` },
    { q: "No VisuAlg, quantas vezes executa o bloco de: para i de 1 ate 10 passo -1 faca?", o: ["10","Infinitas","Nenhuma","Uma"], r: 2, p: "Com passo negativo, o início precisa ser maior que o fim. Como 1 é menor que 10, o bloco é pulado. Para contar para trás: de 10 ate 1 passo -1." },
    { q: "Você vai ler exatamente 8 notas. Qual estrutura combina mais?", o: ["Para-Até-Faça","Enquanto-Faça","Repita-Até","Caso"], r: 0, p: "O número de voltas já é conhecido." }] },

{ n: 14, tit: "Avaliação 2", sub: "Encontros 10 a 13. Revise antes com o quiz", 
  alg: {
 },

  exs: [],
  qz: [
    { q: "Quando a condição do Enquanto é testada?", o: ["Só no fim do algoritmo","Depois de cada volta","Antes de cada volta","Uma vez só"], r: 2, p: "Testa, executa, volta e testa de novo." },
    { q: "O que é exibido?", o: ["1 2","1 2 3","0 1 2","3"], r: 0, p: "Quando x chega a 3, x < 3 é false e a repetição termina.", c: `Início
  x ← 1
  Enquanto x < 3 Faça
    Exibir(x)
    x ← x + 1
  Fim Enquanto
Fim` },
    { q: "Este algoritmo deveria mostrar 10 números. Quantos ele mostra?", o: ["9","10","12","11"], r: 3, p: "De 0 até 10 são 11 números. Para mostrar 10, comece em 1 ou use n < 10.", c: `Início
  n ← 0
  Enquanto n <= 10 Faça
    Exibir(n)
    n ← n + 1
  Fim Enquanto
Fim` },
    { q: "Por que este algoritmo não termina?", o: ["n começa com o valor errado","Falta mudar n dentro do bloco","A condição devia usar =","Falta um Senão"], r: 1, p: "n vale 1 para sempre, então n <= 5 nunca vira false. Falta n ← n + 1.", c: `Início
  n ← 1
  Enquanto n <= 5 Faça
    Exibir(n)
  Fim Enquanto
Fim` },
    { q: "Se a condição já começa falsa, quantas vezes o bloco do Enquanto executa?", o: ["Nenhuma","Uma","Duas","Infinitas"], r: 0, p: "O teste vem antes do bloco." },
    { q: "No mínimo, quantas vezes o bloco do Repita-Até executa?", o: ["Nenhuma","Duas","Uma","Depende da condição"], r: 2, p: "O teste só vem depois do bloco, então a primeira volta sempre acontece." },
    { q: "O que é exibido?", o: ["1 2 3","1 2","1 2 3 4","3"], r: 0, p: "Depois de mostrar 3, n vira 4 e n > 3 é true: termina.", c: `Início
  n ← 1
  Repita
    Exibir(n)
    n ← n + 1
  Até n > 3
Fim` },
    { q: "O que é exibido?", o: ["2 3","2 3 4 5","3 4 5","2 3 4"], r: 3, p: "Quando x vira 5, o Até encerra antes de mostrar o 5.", c: `Início
  x ← 2
  Repita
    Exibir(x)
    x ← x + 1
  Até x = 5
Fim` },
    { q: "O Repita-Até termina quando a condição é:", o: ["false","true","Testada duas vezes","Igual a zero"], r: 1, p: "O Até diz quando parar. É o contrário do Enquanto." },
    { q: "A senha certa é 1234. O que vai depois do Até para insistir até a pessoa acertar?", o: ["senha <> 1234","senha > 1234","senha = 1234","senha ← 1234"], r: 2, p: "Queremos parar quando a senha estiver certa." },
    { q: "Quantas vezes a palavra Olá aparece?", o: ["4","6","2","5"], r: 3, p: "i passa por 2, 3, 4, 5 e 6. A conta é 6 - 2 + 1.", c: `Início
  Para i ← 2 Até 6 Faça
    Exibir('Olá')
  Fim Para
Fim` },
    { q: "O que é exibido?", o: ["4","10","15","6"], r: 1, p: "1 + 2 + 3 + 4 = 10.", c: `Início
  soma ← 0
  Para i ← 1 Até 4 Faça
    soma ← soma + i
  Fim Para
  Exibir(soma)
Fim` },
    { q: "O que é exibido?", o: ["Ímpar Par Ímpar","Par Ímpar Par","Ímpar Ímpar Par","Par"], r: 0, p: "1 é ímpar, 2 é par e 3 é ímpar.", c: `Início
  Para i ← 1 Até 3 Faça
    Se i mod 2 = 0 Então
      Exibir('Par')
    Senão
      Exibir('Ímpar')
    Fim Se
  Fim Para
Fim` },
    { q: "No VisuAlg, quantas vezes executa o bloco de: para i de 1 ate 10 passo -1 faca?", o: ["10","Infinitas","Nenhuma","Uma"], r: 2, p: "Com passo negativo, o início precisa ser maior que o fim. Como 1 é menor que 10, o bloco é pulado. Para contar para trás: de 10 ate 1 passo -1." },
    { q: "Você vai ler exatamente 8 notas. Qual estrutura combina mais?", o: ["Para-Até-Faça","Enquanto-Faça","Repita-Até","Caso"], r: 0, p: "O número de voltas já é conhecido." }] },

{ n: 15, tit: "Vetores", sub: "Muitos valores com um nome só", par: "lermostrar", parIn: [[2,5,6]],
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
Fim` },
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
Fim` },

  exs: [
    { k: 3, n: 1, e: "Leia 3 números em um vetor e mostre-os na mesma ordem.", te: [[[5,6,7],[5,6,7]],[[0,0,1],[0,0,1]]] },
    { k: 4, n: 1, e: "Leia N e um vetor de N números. Mostre a soma do primeiro com o último.", te: [[[4,1,2,3,9],[10]],[[2,5,5],[10]]] },
    { k: 6, n: 1, e: "Leia N e um vetor. Mostre o maior valor.", te: [[[4,3,9,2,5],[9]],[[2,-5,-1],[-1]]] },
    { k: 8, n: 2, e: "Preencha um vetor de 10 posições com os quadrados de 1 a 10, sem ler nada do teclado.", te: [[[],[1,4,9,16,25,36,49,64,81,100]]] },
    { k: 9, n: 2, e: "Leia N e um vetor de N números. Mostre a soma de todos.", te: [[[3,4,5,6],[15]],[[1,8],[8]]] },
    { k: 10, n: 2, e: "Leia N e um vetor de N números. Mostre só os positivos.", te: [[[4,-1,2,-3,4],[2,4]],[[2,-1,0],[]]], x: 1 },
    { k: 11, n: 2, e: "Leia N, um vetor de N números e uma posição p. Se p for válida, mostre V[p]. Senão, mostre 'Inválida'.", te: [[[3,5,6,7,2],[6]],[[3,5,6,7,4],["Inválida"]],[[2,5,6,0],["Inválida"]]], x: 1 },
    { k: 12, n: 2, e: "(Livro 5.3) Leia N e um vetor de N números. Mostre a diferença entre o maior e o menor.", te: [[[4,3,10,-2,5],[12]]] },
    { k: 13, n: 2, e: "Leia as notas de N alunos e mostre a posição de todos os que tiraram menos de 6.", te: [[[4,8,5,3,6],[2,3]]] },
    { k: 14, n: 2, e: "Leia N e um vetor. Mostre quantos valores estão abaixo da média.", te: [[[4,1,2,3,10],[3]],[[2,5,5],[0]]] },
    { k: 15, n: 2, e: "Leia N e um vetor. Mostre a posição do menor valor. Em caso de empate, a primeira.", te: [[[4,5,2,8,2],[2]],[[3,1,2,3],[1]]] },
    { k: 16, n: 2, e: "Leia N e um vetor. Mostre 'Sim' se ele estiver em ordem crescente e 'Não' se não estiver.", te: [[[3,1,2,3],["Sim"]],[[3,1,3,2],["Não"]],[[3,3,1,2],["Não"]]], x: 1 },
    { k: 17, n: 3, e: "Leia N (2 ou mais). Preencha um vetor com a sequência de Fibonacci começando em 1, 1 e mostre o vetor.", te: [[[6],[1,1,2,3,5,8]],[[2],[1,1]]] },
    { k: 18, n: 3, e: "Leia N, um vetor A e um vetor B. Crie C intercalando os dois: A[1], B[1], A[2], B[2]… Mostre C.", te: [[[2,1,2,8,9],[1,8,2,9]],[[1,5,6],[5,6]]] },
    { k: 19, n: 3, e: "(Livro 5.16, adaptado) Leia as 5 letras do gabarito e depois as 5 respostas de um aluno. Cada acerto vale 2 pontos. Mostre a nota.", te: [[["a","b","c","d","a","a","b","d","d","a"],[8]]] },
    { k: 20, n: 3, e: "Leia N (2 ou mais) e um vetor sem valores repetidos. Mostre o segundo maior valor, percorrendo o vetor uma vez só.", te: [[[4,9,3,7,1],[7]],[[4,1,2,3,4],[3]],[[2,5,8],[5]]] },
    { k: 22, n: 4, e: "Leia N e um vetor. Mostre quantas vezes o maior valor aparece.", te: [[[5,7,2,7,7,1],[3]],[[3,1,2,3],[1]]] },
    { k: 23, n: 4, e: "Leia N e um vetor de inteiros. Separe em dois vetores, um com os pares e outro com os ímpares, e mostre primeiro os pares e depois os ímpares. Cada vetor precisa do seu próprio contador.", te: [[[5,1,2,3,4,6],[2,4,6,1,3]],[[3,5,8,7],[8,5,7]]] }],
  qz: [
    { q: "O que é exibido?", o: ["7 4","4 7","4 4","7 7"], r: 1, p: "A variável troca guardou o 7 antes de V[1] receber o 4.", c: `Início
  V[1] ← 7
  V[2] ← 4
  troca ← V[1]
  V[1] ← V[2]
  V[2] ← troca
  Exibir(V[1], V[2])
Fim` },
    { q: "O que é exibido?", o: ["1 2 3 4","2 4 6","4 8","2 4 6 8"], r: 3, p: "Cada posição i guarda o dobro de i.", c: `Início
  Para i ← 1 Até 4 Faça
    V[i] ← i * 2
  Fim Para
  Para i ← 1 Até 4 Faça
    Exibir(V[i])
  Fim Para
Fim` },
    { q: "V tem 5 posições, de 1 a 5. Qual comando dá erro?", o: ["V[6] ← 10","V[5] ← 10","V[2 + 1] ← 10","V[1] ← V[5]"], r: 0, p: "A posição 6 não existe. Já V[2 + 1] é a posição 3." },
    { q: "Como declarar, no VisuAlg, um vetor com 10 notas?", o: ["vetor notas[10]","notas[10]: real","notas: vetor [1..10] de real","notas: real[10]"], r: 2, p: "Nome, dois-pontos, a palavra vetor, o intervalo e o tipo." },
    { q: "Qual é a principal vantagem do vetor?", o: ["Deixar a tela menor","Guardar muitos valores do mesmo tipo com um nome só","Acabar com as repetições","Misturar números e textos"], r: 1, p: "Com um nome e um índice, um Para percorre todos os valores." }] },

{ n: 16, tit: "Buscar, trocar e ordenar", sub: "O vetor em ação", par: "passada", parIn: [[3,3,2,1]],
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
Fim` },

  exs: [
    { k: 3, n: 1, e: "Leia x, depois N e um vetor. Mostre 'Sim' se x estiver no vetor e 'Não' se não estiver.", te: [[[5,3,1,5,7],["Sim"]],[[4,3,1,5,7],["Não"]]], x: 1 },
    { k: 5, n: 1, e: "Leia N e um vetor. Troque o primeiro com o último e mostre o vetor.", te: [[[4,1,2,3,4],[4,2,3,1]],[[2,8,9],[9,8]]] },
    { k: 8, n: 2, e: "Leia N, um número x e um vetor de N números. Conte quantas vezes x aparece no vetor.", te: [[[5,3,1,3,3,2,3],[3]]] },
    { k: 9, n: 2, e: "(Livro 5.15) Desloque um vetor uma posição para a esquerda: o primeiro vai para o fim. Exemplo: (1, 2, 3, 4) vira (2, 3, 4, 1).", te: [[[4,1,2,3,4],[2,3,4,1]]] },
    { k: 10, n: 2, e: "Leia N e um vetor. Ordene do maior para o menor e mostre.", te: [[[4,3,9,1,5],[9,5,3,1]],[[3,1,2,3],[3,2,1]]] },
    { k: 11, n: 2, e: "Leia x, depois N e um vetor. Mostre a última posição em que x aparece, ou 0 se não aparecer.", te: [[[2,4,2,5,2,7],[3]],[[8,2,1,2],[0]]] },
    { k: 12, n: 2, e: "Leia N e um vetor. Ordene em ordem crescente e mostre só quantas trocas foram feitas.", te: [[[3,3,2,1],[3]],[[3,1,2,3],[0]]] },
    { k: 13, n: 2, e: "Leia N e um vetor. Desloque tudo uma posição para a direita: o último vai para o começo. Mostre o vetor.", te: [[[4,1,2,3,4],[4,1,2,3]],[[2,5,6],[6,5]]] },
    { k: 14, n: 2, e: "Leia N ímpar e um vetor. Ordene e mostre a mediana, que é o valor do meio.", te: [[[5,9,1,7,3,5],[5]],[[3,10,2,8],[8]]] },
    { k: 15, n: 2, e: "Leia N (3 ou mais) e um vetor de pontuações. Mostre o pódio: as três maiores, da maior para a menor.", te: [[[5,4,9,1,7,3],[9,7,4]],[[3,1,2,3],[3,2,1]]] },
    { k: 16, n: 2, e: "Leia a, b, N e um vetor. Troque todos os valores iguais a a pelo valor b e mostre o vetor.", te: [[[2,9,4,2,3,2,5],[9,3,9,5]],[[1,0,2,5,6],[5,6]]] },
    { k: 17, n: 3, e: "Melhore a ordenação: leia N e um vetor. Se uma passada não fizer nenhuma troca, o vetor já está em ordem e o algoritmo pode parar. Mostre quantas passadas foram feitas.", te: [[[3,1,2,3],[1]],[[3,3,2,1],[3]]] },
    { k: 18, n: 3, e: "Ordenação por seleção: para cada posição i, ache o menor valor de i até N e troque com V[i]. Leia N e um vetor e mostre em ordem crescente.", te: [[[4,3,9,1,5],[1,3,5,9]],[[3,3,2,1],[1,2,3]]] },
    { k: 19, n: 3, e: "Leia N e um vetor. Crie outro vetor sem os valores repetidos, mantendo a ordem, e mostre-o.", te: [[[5,1,2,1,3,2],[1,2,3]],[[3,4,4,4],[4]]] },
    { k: 20, n: 3, e: "Busca binária: leia x, depois N e um vetor já ordenado. Olhe o meio e descarte a metade em que x não pode estar. Mostre a posição de x ou 0.", te: [[[7,6,1,3,5,7,9,11],[4]],[[2,6,1,3,5,7,9,11],[0]],[[1,3,1,2,3],[1]]] }] },

{ n: 17, tit: "Matrizes", sub: "Linhas, colunas e dois Para", par: "leitura", parIn: [[1,2,5,6]],
  obs: "Em \"Ler uma matriz\", siga a luz linha por linha. Depois abra \"Desenho com pixels\", mude a condição e crie outra figura.",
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
Fim` },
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
Fim` },

  exs: [
    { k: 3, n: 1, e: "Preencha uma matriz 2 × 3 com o número 1 em todas as posições e mostre cada elemento.", te: [[[],[1,1,1,1,1,1]]] },
    { k: 5, n: 1, e: "Leia uma matriz 2 × 2 e mostre só os elementos da linha 2.", te: [[[1,2,3,4],[3,4]],[[5,6,7,8],[7,8]]] },
    { k: 7, n: 1, e: "Leia N, uma matriz N × N e o número de uma linha k. Mostre a soma da linha k.", te: [[[2,1,2,3,4,1],[3]],[[2,1,2,3,4,2],[7]]] },
    { k: 8, n: 2, e: "Leia uma matriz 2 × 3 e mostre o maior valor.", te: [[[3,8,2,9,1,4],[9]]] },
    { k: 9, n: 2, e: "Conte quantas salas vazias (valor 0) existem em uma matriz N × M.", te: [[[2,4,95,58,52,120,80,65,0,13],[1]]] },
    { k: 10, n: 2, e: "Leia N, M e uma matriz N × M. Mostre a média dos elementos.", te: [[[2,2,1,2,3,6],[3]],[[1,2,5,10],[7.5]]] },
    { k: 11, n: 2, e: "Leia duas matrizes 2 × 2, A e depois B. Crie C com a soma posição por posição e mostre C linha por linha.", te: [[[1,2,3,4,10,20,30,40],[11,22,33,44]],[[0,0,0,0,1,1,1,1],[1,1,1,1]]] },
    { k: 12, n: 2, e: "Leia x, N, M e uma matriz N × M. Mostre 'Sim' se x estiver na matriz e 'Não' se não estiver.", te: [[[7,2,2,1,7,3,4],["Sim"]],[[9,2,2,1,7,3,4],["Não"]]], x: 1 },
    { k: 13, n: 2, e: "(Livro 5.26) Some os elementos abaixo da diagonal principal de uma matriz N × N.", te: [[[3,1,2,3,4,5,6,7,8,9],[19]]] },
    { k: 14, n: 2, e: "Leia N, M e uma matriz N × M. Mostre o maior valor de cada linha.", te: [[[2,3,1,5,2,9,3,4],[5,9]],[[2,2,-1,-2,0,7],[-1,7]]] },
    { k: 15, n: 2, e: "Leia N, M e uma matriz N × M. Mostre a média de cada coluna.", te: [[[2,2,1,2,3,4],[2,3]],[[2,1,5,10],[7.5]]] },
    { k: 16, n: 2, e: "Leia N, M e uma matriz N × M. Mostre o número da linha com a maior soma (no cinema, a fileira mais cheia). Em caso de empate, a primeira.", te: [[[2,2,1,2,3,4],[2]],[[2,2,1,1,1,1],[1]]] },
    { k: 17, n: 3, e: "Leia N, M e uma matriz N × M. Crie a transposta T, em que linhas viram colunas, e mostre T linha por linha.", te: [[[2,3,1,2,3,4,5,6],[1,4,2,5,3,6]],[[1,2,8,9],[8,9]]] },
    { k: 18, n: 3, e: "Leia N e monte um tabuleiro N × N com 1 nas casas em que i + j é par e 0 nas outras. Mostre quantas casas têm 1.", te: [[[3],[5]],[[8],[32]]] },
    { k: 19, n: 3, e: "Comece o mapa do cinema: crie a matriz 6 × 8 com zeros e leia fileira e poltrona até serem um lugar que existe. Reserve, mostre 'Reservado' e quantas poltronas continuam livres.", te: [[[9,9,3,5],["Reservado",47]]], x: 1 },
    { k: 20, n: 3, e: "(Adaptado do livro 5.24) Leia duas matrizes 2 × 2, A e depois B. Calcule o produto: cada C[i, j] é a soma de A[i, k] * B[k, j]. Mostre C linha por linha.", te: [[[1,2,3,4,5,6,7,8],[19,22,43,50]],[[1,0,0,1,5,6,7,8],[5,6,7,8]]] }],
  qz: [
    { q: "Quantos elementos tem uma matriz 3 × 2?", o: ["5","3","6","2"], r: 2, p: "3 linhas vezes 2 colunas." },
    { q: "Em A[3, 1], o que significam o 3 e o 1?", o: ["Linha 3, coluna 1","Coluna 3, linha 1","3 linhas e 1 coluna","O valor 3.1"], r: 0, p: "Primeiro a linha, depois a coluna." },
    { q: "O que é exibido?", o: ["1 2 3 4","2 3 3 4","1 1 2 2","1 2 2 4"], r: 3, p: "1×1, 1×2, 2×1 e 2×2.", c: `Início
  Para i ← 1 Até 2 Faça
    Para j ← 1 Até 2 Faça
      M[i, j] ← i * j
      Exibir(M[i, j])
    Fim Para
  Fim Para
Fim` },
    { q: "Como declarar, no VisuAlg, uma matriz de inteiros com 3 linhas e 2 colunas?", o: ["m: matriz [3, 2] de inteiro","m: vetor [1..3, 1..2] de inteiro","m: vetor [1..2, 1..3] de inteiro","m: vetor [3][2] de inteiro"], r: 1, p: "É a palavra vetor com dois intervalos: linhas e depois colunas." },
    { q: "O que é preciso para ler todos os elementos de uma matriz N × M?", o: ["Um Para","Um Caso","Dois Para, um dentro do outro","Dois Para, um depois do outro"], r: 2, p: "O de fora percorre as linhas e o de dentro percorre as colunas." }] },

{ n: 18, tit: "Avaliação 3", sub: "Encontros 15 a 17. Revise antes com o quiz", 
  alg: {
 },

  exs: [],
  qz: [
    { q: "O que é exibido?", o: ["7 4","4 7","4 4","7 7"], r: 1, p: "A variável troca guardou o 7 antes de V[1] receber o 4.", c: `Início
  V[1] ← 7
  V[2] ← 4
  troca ← V[1]
  V[1] ← V[2]
  V[2] ← troca
  Exibir(V[1], V[2])
Fim` },
    { q: "O que é exibido?", o: ["1 2 3 4","2 4 6","4 8","2 4 6 8"], r: 3, p: "Cada posição i guarda o dobro de i.", c: `Início
  Para i ← 1 Até 4 Faça
    V[i] ← i * 2
  Fim Para
  Para i ← 1 Até 4 Faça
    Exibir(V[i])
  Fim Para
Fim` },
    { q: "V tem 5 posições, de 1 a 5. Qual comando dá erro?", o: ["V[6] ← 10","V[5] ← 10","V[2 + 1] ← 10","V[1] ← V[5]"], r: 0, p: "A posição 6 não existe. Já V[2 + 1] é a posição 3." },
    { q: "Como declarar, no VisuAlg, um vetor com 10 notas?", o: ["vetor notas[10]","notas[10]: real","notas: vetor [1..10] de real","notas: real[10]"], r: 2, p: "Nome, dois-pontos, a palavra vetor, o intervalo e o tipo." },
    { q: "Qual é a principal vantagem do vetor?", o: ["Deixar a tela menor","Guardar muitos valores do mesmo tipo com um nome só","Acabar com as repetições","Misturar números e textos"], r: 1, p: "Com um nome e um índice, um Para percorre todos os valores." },
    { q: "Quantos elementos tem uma matriz 3 × 2?", o: ["5","3","6","2"], r: 2, p: "3 linhas vezes 2 colunas." },
    { q: "Em A[3, 1], o que significam o 3 e o 1?", o: ["Linha 3, coluna 1","Coluna 3, linha 1","3 linhas e 1 coluna","O valor 3.1"], r: 0, p: "Primeiro a linha, depois a coluna." },
    { q: "O que é exibido?", o: ["1 2 3 4","2 3 3 4","1 1 2 2","1 2 2 4"], r: 3, p: "1×1, 1×2, 2×1 e 2×2.", c: `Início
  Para i ← 1 Até 2 Faça
    Para j ← 1 Até 2 Faça
      M[i, j] ← i * j
      Exibir(M[i, j])
    Fim Para
  Fim Para
Fim` },
    { q: "Como declarar, no VisuAlg, uma matriz de inteiros com 3 linhas e 2 colunas?", o: ["m: matriz [3, 2] de inteiro","m: vetor [1..3, 1..2] de inteiro","m: vetor [1..2, 1..3] de inteiro","m: vetor [3][2] de inteiro"], r: 1, p: "É a palavra vetor com dois intervalos: linhas e depois colunas." },
    { q: "O que é preciso para ler todos os elementos de uma matriz N × M?", o: ["Um Para","Um Caso","Dois Para, um dentro do outro","Dois Para, um depois do outro"], r: 2, p: "O de fora percorre as linhas e o de dentro percorre as colunas." }] },

{ n: 19, tit: "Recuperação", sub: "30 exercícios para rever as três partes", rec: 1, 
  alg: {
 },

  exs: [
    { k: 1, n: 1, e: "Leia um valor em reais e a cotação do dólar. Mostre quantos dólares dá para comprar.", te: [[[550,5.5],[100]],[[100,5],[20]]] },
    { k: 2, n: 1, e: "Juros simples: leia o capital, a taxa mensal em % e o número de meses. Mostre o montante (capital mais juros).", te: [[[1000,2,5],[1100]],[[200,10,1],[220]]] },
    { k: 3, n: 1, e: "Uma loja acrescenta 5% no total das compras parceladas. Leia o total e o número de parcelas e mostre o valor de cada parcela.", te: [[[200,4],[52.5]],[[1000,10],[105]]] },
    { k: 4, n: 1, e: "Leia uma letra minúscula e mostre 'Vogal' ou 'Consoante'.", te: [[["a"],["Vogal"]],[["u"],["Vogal"]],[["b"],["Consoante"]]], x: 1 },
    { k: 5, n: 1, e: "Conversor: leia a opção e o valor. 1 converte km em metros, 2 converte metros em cm e 3 converte kg em gramas. Mostre o resultado.", te: [[[1,2],[2000]],[[2,3],[300]],[[3,1.5],[1500]]] },
    { k: 6, n: 1, e: "Leia um algarismo de 0 a 5 e mostre por extenso. Outro valor: 'Fora'.", te: [[[3],["três"]],[[0],["zero"]],[[8],["Fora"]]], x: 1 },
    { k: 7, n: 1, e: "Escreva o algoritmo que lê o consumo de luz em kWh e mostra o valor: até 100 kWh, R$ 0,80 por kWh; acima disso, R$ 1,00 por kWh sobre todo o consumo.", te: [[[100],[80]],[[150],[150]]] },
    { k: 8, n: 1, e: "Este algoritmo deveria dizer se o número é 'Par' ou 'Ímpar'. Corrija.", te: [[[4],["Par"]],[[5],["Ímpar"]]], x: 1, b: `Início
  Ler(n)
  Se n mod 2 = 1 Então
    Exibir('Par')
  Senão
    Exibir('Ímpar')
  Fim Se
Fim` },
    { k: 9, n: 1, e: "Este algoritmo deveria trocar x e y. Corrija.", te: [[[1,2],[2,1]],[[8,3],[3,8]]], b: `Início
  Ler(x, y)
  x ← y
  y ← x
  Exibir(x, y)
Fim` },
    { k: 10, n: 1, e: "Deveria mostrar 'Fora' se x não está entre 0 e 10, mas sempre diz 'Dentro'. Corrija.", te: [[[-1],["Fora"]],[[11],["Fora"]],[[5],["Dentro"]]], x: 1, b: `Início
  Ler(x)
  Se (x < 0) and (x > 10) Então
    Exibir('Fora')
  Senão
    Exibir('Dentro')
  Fim Se
Fim` },
    { k: 11, n: 2, e: "Leia A e B, com A menor que B, e mostre todos os números de A até B, incluindo os dois.", te: [[[3,6],[3,4,5,6]],[[1,2],[1,2]]] },
    { k: 12, n: 2, e: "Leia N e mostre os múltiplos de 3 de 3 até N.", te: [[[10],[3,6,9]],[[2],[]]] },
    { k: 13, n: 2, e: "Leia N e mostre quantos números de 1 até N são divisíveis por 5.", te: [[[100],[20]],[[4],[0]]] },
    { k: 14, n: 2, e: "Leia a idade de 5 pessoas e mostre quantas são maiores de idade (18 anos ou mais).", te: [[[15,18,20,17,30],[3]],[[1,2,3,4,5],[0]]] },
    { k: 16, n: 2, e: "Leia números e conte quantos são positivos. Pare quando digitarem um número negativo.", te: [[[3,5,8,-1],[3]],[[-4],[0]]] },
    { k: 17, n: 2, e: "Leia números positivos até digitarem -1 e mostre o maior deles.", te: [[[4,9,2,-1],[9]],[[7,-1],[7]]] },
    { k: 18, n: 2, e: "Este algoritmo deveria mostrar a soma de 1 até N, mas mostra só o último número. Corrija.", te: [[[4],[10]],[[10],[55]]], b: `Início
  Ler(N)
  Para i ← 1 Até N Faça
    S ← 0
    S ← S + i
  Fim Para
  Exibir(S)
Fim` },
    { k: 19, n: 2, e: "Leia N e mostre a soma acumulada a cada passo: 1, depois 1 + 2, depois 1 + 2 + 3, até N.", te: [[[4],[1,3,6,10]],[[2],[1,3]]] },
    { k: 20, n: 2, e: "Leia letras até digitarem a letra 'x' e mostre quantas foram lidas, sem contar o x.", te: [[["a","b","c","x"],[3]],[["x"],[0]]] },
    { k: 21, n: 3, e: "Leia 5 valores em um vetor e mostre o dobro de cada um.", te: [[[1,2,3,4,5],[2,4,6,8,10]]] },
    { k: 22, n: 3, e: "Leia N, um vetor A e um vetor B. Crie C com a soma posição por posição e mostre C.", te: [[[2,1,2,3,4],[4,6]],[[1,7,8],[15]]] },
    { k: 23, n: 3, e: "Leia N e um vetor. Mostre quantas posições têm valor zero.", te: [[[4,0,1,0,2],[2]],[[2,1,1],[0]]] },
    { k: 24, n: 3, e: "Leia N e um vetor de N notas. Mostre a média.", te: [[[4,1,2,3,4],[2.5]],[[2,10,5],[7.5]]] },
    { k: 25, n: 3, e: "Leia N e um vetor. Troque todos os negativos por zero e mostre o vetor.", te: [[[3,-1,5,-2],[0,5,0]],[[2,1,2],[1,2]]] },
    { k: 26, n: 3, e: "Leia um número x, depois N e um vetor. Mostre a soma dos valores maiores que x.", te: [[[6,3,5,7,10],[17]],[[6,2,1,6],[0]]] },
    { k: 27, n: 3, e: "Leia N, M e uma matriz N × M. Mostre o menor valor.", te: [[[2,2,4,2,8,6],[2]],[[1,3,5,6,-1],[-1]]] },
    { k: 28, n: 3, e: "Leia N, M e uma matriz N × M de inteiros. Mostre quantos são pares.", te: [[[2,2,1,2,4,6],[3]],[[1,2,1,3],[0]]] },
    { k: 29, n: 3, e: "(Livro 5.23) Leia N, um número k e uma matriz N × N. Multiplique por k só os elementos da diagonal principal e mostre a diagonal.", te: [[[2,10,1,2,3,4],[10,40]]] },
    { k: 30, n: 3, e: "Leia N e uma matriz N × N. Mostre a soma dos elementos acima da diagonal principal.", te: [[[3,1,2,3,4,5,6,7,8,9],[11]],[[2,1,2,3,4],[2]]] }] },

];
