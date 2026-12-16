// Textos e algoritmos do laboratório. Edite com cuidado: cada algoritmo fica entre crases (`). Não precisa recompilar.
// c = algoritmo, in = valores de entrada, par = algoritmo usado em "Montar", te = testes do desafio [[entradas], [saídas]]
// exs = exercícios da apostila corrigidos aqui: k = número, n = nível, b = algoritmo com erro, x = correção exata
window.INF2 = [
{ n: 1, tit: "O que é um algoritmo?", sub: "Dados, informação e as Torres de Hanói", especial: "hanoi", 
  obs: "Jogue com 3 anéis e tente terminar em 7 movimentos. Depois clique em Resolver e acompanhe qual regra o computador repete.",
  alg: {
 },
  des: { t: "Hanói com 4 anéis", e: "Resolva com 4 anéis no laboratório 3D. Anote cada movimento como um passo do algoritmo. Quantos passos você usou? O mínimo é 15." },
  exs: [] },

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
Fim` },
  exs: [
    { k: 4, n: 1, e: "Leia a quantidade de ingressos e o preço de cada um. Mostre o total.", te: [[[4,12],[48]],[[3,25.5],[76.5]]] },
    { k: 10, n: 2, e: "Leia a idade de uma pessoa em anos e mostre a idade aproximada em dias, com anos de 365 dias.", te: [[[10],[3650]],[[16],[5840]]] },
    { k: 11, n: 2, e: "Leia a distância da viagem em km e o consumo do carro em km/l. Mostre quantos litros serão gastos.", te: [[[300,12],[25]],[[90,10],[9]]] },
    { k: 12, n: 2, e: "Cada pizza tem 8 fatias. Leia o número de pizzas e de pessoas e mostre quantas fatias cada um come.", te: [[[3,6],[4]],[[2,5],[3.2]]] },
    { k: 16, n: 3, e: "(Adaptado do livro 1.10) Siga as instruções para A = 10 e B = 2: comece com C = 0; enquanto A >= B, subtraia B de A e some 1 em C. Quanto valem C e A no fim? O que esse algoritmo calcula? Teste também com 15 e 4.", te: [[[10,2],[5,0]],[[15,4],[3,3]]] },
    { k: 17, n: 3, e: "Leia o salário fixo, o total vendido e o percentual de comissão. Mostre o salário do mês.", te: [[[1500,10000,5],[2000]],[[1200,0,5],[1200]]] },
    { k: 18, n: 3, e: "Regra de três: se A custa B, quanto custa C? Leia A, B e C. Exemplo: 2 kg custam 10, então 5 kg custam 25.", te: [[[2,10,5],[25]],[[4,6,10],[15]]] }] },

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
Fim` },
  exs: [
    { k: 2, n: 1, e: "Desenhe o fluxograma que lê um número e mostra o seu dobro.", te: [[[7],[14]],[[2.5],[5]]] },
    { k: 5, n: 1, e: "Desenhe o fluxograma que lê um número e mostra a metade dele.", te: [[[9],[4.5]],[[10],[5]]] },
    { k: 6, n: 1, e: "Desenhe o fluxograma da área de um quadrado a partir do lado.", te: [[[6],[36]],[[1.5],[2.25]]] },
    { k: 7, n: 1, e: "Desenhe o fluxograma que lê três números e mostra a soma.", te: [[[1,2,3],[6]],[[10,-4,5],[11]]] },
    { k: 8, n: 2, e: "(Livro 3.13) Desenhe o fluxograma da média de dois números digitados.", te: [[[7,8],[7.5]]] },
    { k: 10, n: 2, e: "A nota final tem prova com peso 3 e trabalho com peso 2. Leia o trabalho e depois a prova e mostre a média ponderada.", te: [[[7,8],[7.6]],[[10,5],[7]]] },
    { k: 11, n: 2, e: "Leia uma altura em metros e mostre em centímetros.", te: [[[1.75],[175]],[[2],[200]]] },
    { k: 12, n: 2, e: "Leia o raio e mostre a área do círculo: pi vezes o raio ao quadrado.", te: [[[2],[12.5664]],[[1],[3.1416]]] },
    { k: 14, n: 2, e: "Leia os três lados de um triângulo e mostre o perímetro.", te: [[[3,4,5],[12]],[[2,2,3],[7]]] },
    { k: 15, n: 2, e: "Leia comprimento, largura e altura de uma caixa e mostre o volume.", te: [[[2,3,4],[24]],[[5,5,5],[125]]] },
    { k: 16, n: 3, e: "Desenhe o fluxograma que calcula quantos litros de tinta são necessários para pintar uma parede. Leia largura e altura em metros; cada litro pinta 6 m².", te: [[[6,3],[3]],[[4,3],[2]]] },
    { k: 17, n: 3, e: "Juros simples: leia o capital, a taxa mensal em % e o número de meses. Mostre o montante (capital mais juros).", te: [[[1000,2,5],[1100]],[[200,10,1],[220]]] },
    { k: 18, n: 3, e: "Leia a altura de uma escada e a altura de cada degrau, em cm. Mostre quantos degraus ela tem (a divisão é exata).", te: [[[300,15],[20]],[[180,18],[10]]] },
    { k: 19, n: 3, e: "Leia a distância em km e o tempo em horas. Mostre a velocidade média em m/s (divida km/h por 3.6).", te: [[[180,2],[25]],[[36,1],[10]]] }] },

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
Fim` },
  exs: [
    { k: 1, n: 1, e: "Escreva em Portugol o algoritmo que lê um número e mostra o seu triplo.", te: [[[4],[12]]] },
    { k: 3, n: 1, e: "Transforme em Portugol: Início → Ler lado → area ← lado * lado → Exibir area → Fim.", te: [[[5],[25]]] },
    { k: 4, n: 1, e: "Leia o nome de uma pessoa e mostre 'Bem-vindo,' seguido do nome.", te: [[["Ana"],["Bem-vindo","Ana"]],[["Rui"],["Bem-vindo","Rui"]]] },
    { k: 5, n: 1, e: "Leia dois números e mostre a soma e o produto, nessa ordem.", te: [[[3,4],[7,12]],[[10,-2],[8,-20]]] },
    { k: 6, n: 1, e: "Leia um número e mostre o dobro e a metade, nessa ordem.", te: [[[10],[20,5]],[[3],[6,1.5]]] },
    { k: 8, n: 2, e: "(Livro 3.20) Leia uma temperatura em °F e mostre em °C. Fórmula: C = 5 * (F − 32) / 9.", te: [[[77],[25]],[[212],[100]]] },
    { k: 9, n: 2, e: "Leia o valor da hora e as horas trabalhadas no mês. Mostre o salário bruto.", te: [[[20,160],[3200]]] },
    { k: 10, n: 2, e: "Leia uma distância em km e mostre em milhas. Uma milha tem 1.609 km.", te: [[[16.09],[10]],[[1.609],[1]]] },
    { k: 11, n: 2, e: "Leia o total da compra e o valor pago e mostre o troco.", te: [[[37.5,50],[12.5]],[[20,20],[0]]] },
    { k: 12, n: 2, e: "Leia o valor da conta do restaurante e mostre o total com 10% de serviço.", te: [[[80],[88]],[[50],[55]]] },
    { k: 13, n: 2, e: "Leia o tamanho de um arquivo em megabytes e a velocidade da internet em megabits por segundo. Mostre o tempo em segundos. Cada byte tem 8 bits.", te: [[[100,50],[16]],[[25,100],[2]]] },
    { k: 14, n: 2, e: "Uma loja acrescenta 5% no total das compras parceladas. Leia o total e o número de parcelas e mostre o valor de cada parcela.", te: [[[200,4],[52.5]],[[1000,10],[105]]] },
    { k: 16, n: 3, e: "Leia quatro notas de prova e quatro de trabalho. Mostre a média final: 80% da média das provas mais 20% da média dos trabalhos (adaptado do livro 3.19).", te: [[[6,7,8,7,10,9,8,9],[7.4]]] },
    { k: 17, n: 3, e: "Leia um valor em reais e a cotação do dólar. Mostre quantos dólares dá para comprar.", te: [[[550,5.5],[100]],[[100,5],[20]]] },
    { k: 18, n: 3, e: "Leia a distância da viagem, o consumo do carro em km/l e o preço do litro. Mostre o gasto com combustível.", te: [[[300,10,6],[180]],[[120,12,5.5],[55]]] },
    { k: 19, n: 3, e: "Leia os votos do candidato A, do candidato B e os brancos. Mostre o percentual de cada um, nessa ordem.", te: [[[50,30,20],[50,30,20]],[[10,10,20],[25,25,50]]] },
    { k: 20, n: 3, e: "Leia o salário e o percentual de reajuste. Mostre o novo salário e o valor do aumento, nessa ordem.", te: [[[2000,10],[2200,200]],[[1500,4],[1560,60]]] }] },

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
    { k: 20, n: 3, e: "O turno da noite vai das 22 às 5 horas. Leia a hora (0 a 23) e mostre true se for turno da noite.", te: [[[23],["true"]],[[3],["true"]],[[12],["false"]]], x: 1 }] },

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
    { k: 20, n: 3, e: "Uma empresa cobra R$ 0,90 por kWh, mas o mínimo cobrado é 30 kWh. Leia o consumo e mostre o valor (preço fictício).", te: [[[20],[27]],[[100],[90]]] }] },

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
  des: { t: "Que triângulo é esse?", e: "Leia três lados (já sabemos que formam triângulo). Mostre 'Equilátero' se os três são iguais, 'Isósceles' se só dois são iguais ou 'Escaleno' se todos são diferentes.", te: [[[5,5,5],["Equilátero"]],[[5,5,3],["Isósceles"]],[[3,5,3],["Isósceles"]],[[3,4,5],["Escaleno"]]], base: `Início
  Ler(a, b, c)

Fim` },
  exs: [
    { k: 3, n: 1, e: "Leia dois números e compare o primeiro com o segundo. Mostre 'Maior', 'Menor' ou 'Igual'.", te: [[[5,3],["Maior"]],[[2,3],["Menor"]],[[3,3],["Igual"]]], x: 1 },
    { k: 5, n: 1, e: "Leia a idade e classifique: menos de 12, 'Criança'; de 12 a 17, 'Adolescente'; 18 ou mais, 'Adulto'.", te: [[[5],["Criança"]],[[12],["Adolescente"]],[[18],["Adulto"]]], x: 1 },
    { k: 6, n: 1, e: "Leia a temperatura da água em °C: até 0, 'Gelo'; abaixo de 100, 'Líquida'; 100 ou mais, 'Vapor'.", te: [[[0],["Gelo"]],[[50],["Líquida"]],[[100],["Vapor"]]], x: 1 },
    { k: 7, n: 2, e: "Leia a média do aluno e mostre: 6 ou mais, 'Aprovado'; de 4 a menos de 6, 'Recuperação'; abaixo de 4, 'Reprovado'.", te: [[[6],["Aprovado"]],[[5.9],["Recuperação"]],[[2],["Reprovado"]]], x: 1 },
    { k: 8, n: 2, e: "Leia três números e mostre o maior.", te: [[[3,9,5],[9]],[[9,3,5],[9]],[[3,5,9],[9]]] },
    { k: 9, n: 2, e: "Leia três lados. Se não formarem um triângulo (encontro 7), mostre 'Não é triângulo'. Se formarem, mostre 'Equilátero', 'Isósceles' ou 'Escaleno'.", te: [[[1,2,9],["Não é triângulo"]],[[3,4,5],["Escaleno"]],[[5,5,5],["Equilátero"]],[[5,5,3],["Isósceles"]]], x: 1 },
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
    { k: 20, n: 3, e: "Leia três lados quaisquer. Mostre 'Sim' se formarem um triângulo retângulo, qualquer que seja a ordem dos lados. Senão, 'Não'.", te: [[[3,4,5],["Sim"]],[[5,3,4],["Sim"]],[[4,5,6],["Não"]]], x: 1 }] },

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
Fim` },
  exs: [
    { k: 3, n: 1, e: "Leia um código e mostre a direção: 1 'Norte', 2 'Sul', 3 'Leste', 4 'Oeste'. Outro código: 'Inválido'.", te: [[[1],["Norte"]],[[4],["Oeste"]],[[7],["Inválido"]]], x: 1 },
    { k: 4, n: 1, e: "Leia uma letra minúscula e mostre 'Vogal' ou 'Consoante'.", te: [[["a"],["Vogal"]],[["u"],["Vogal"]],[["b"],["Consoante"]]], x: 1 },
    { k: 6, n: 1, e: "Leia a cor do semáforo: 1 'Pare', 2 'Atenção', 3 'Siga'. Outro valor: 'Defeito'.", te: [[[1],["Pare"]],[[3],["Siga"]],[[0],["Defeito"]]], x: 1 },
    { k: 7, n: 2, e: "Leia o código da bebida (1 água R$ 3, 2 suco R$ 7, 3 refrigerante R$ 6) e mostre o preço. Outro código: \"Inválido\".", te: [[[2],[7]],[[9],["Inválido"]]], x: 1 },
    { k: 9, n: 2, e: "Reescreva o turno do laboratório usando Se encadeado.", te: [[[3],["Terça"]],[[6],["livre"]]] },
    { k: 10, n: 2, e: "Leia o preço e o código do cupom: 1 dá 10% de desconto, 2 dá 20% e 3 dá 30%. Outro código não dá desconto. Mostre o preço final.", te: [[[100,2],[80]],[[50,1],[45]],[[100,9],[100]]] },
    { k: 11, n: 2, e: "Conversor: leia a opção e o valor. 1 converte km em metros, 2 converte metros em cm e 3 converte kg em gramas. Mostre o resultado.", te: [[[1,2],[2000]],[[2,3],[300]],[[3,1.5],[1500]]] },
    { k: 12, n: 2, e: "Leia a figura: 1 quadrado, 2 retângulo, 3 triângulo. Depois leia só as medidas necessárias (lado, ou base e altura) e mostre a área.", te: [[[1,5],[25]],[[2,4,3],[12]],[[3,4,3],[6]]] },
    { k: 13, n: 2, e: "Leia um algarismo de 0 a 5 e mostre por extenso. Outro valor: 'Fora'.", te: [[[3],["três"]],[[0],["zero"]],[[8],["Fora"]]], x: 1 },
    { k: 14, n: 2, e: "Lanchonete: 1 custa 15, 2 custa 20 e 3 custa 8. Leia o código e a quantidade e mostre o total. Código errado: 0.", te: [[[2,3],[60]],[[3,2],[16]],[[9,1],[0]]] },
    { k: 15, n: 2, e: "Leia o mês (1 a 12) e mostre em que trimestre ele está, como em '2º trimestre'. Dica: a expressão do Caso pode ser (mes - 1) div 3.", te: [[[5],["2º trimestre"]],[[12],["4º trimestre"]],[[1],["1º trimestre"]]], x: 1 },
    { k: 17, n: 3, e: "Pedra, papel e tesoura: leia a jogada de A e de B (1 pedra, 2 papel, 3 tesoura) e mostre 'A venceu', 'B venceu' ou 'Empate'. Dica: (a - b + 3) mod 3 dá 0 no empate, 1 se A vence e 2 se B vence.", te: [[[2,1],["A venceu"]],[[1,3],["A venceu"]],[[1,2],["B venceu"]],[[3,3],["Empate"]]], x: 1 },
    { k: 18, n: 3, e: "Rodízio: finais de placa 1 e 2 param na 'Segunda', 3 e 4 na 'Terça', 5 e 6 na 'Quarta', 7 e 8 na 'Quinta', 9 e 0 na 'Sexta'. Leia o final e mostre o dia usando só cinco opções no Caso.", te: [[[1],["Segunda"]],[[4],["Terça"]],[[0],["Sexta"]]], x: 1 },
    { k: 19, n: 3, e: "Calculadora segura: leia A, o operador e B. Faça +, -, * e /. Na divisão por zero, mostre 'Erro'.", te: [[[5,"/",0],["Erro"]],[[6,"/",3],[2]],[[2,"+",2],[4]]], x: 1 },
    { k: 20, n: 3, e: "Leia o mês e o ano e mostre quantos dias o mês tem, considerando anos bissextos (encontro 7).", te: [[[2,2024],[29]],[[2,2023],[28]],[[2,1900],[28]],[[4,2023],[30]],[[1,2023],[31]]] }] },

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
Fim` },
  exs: [
    { k: 6, n: 1, e: "Este algoritmo deveria calcular a área do triângulo. Corrija.", te: [[[6,4],[12]],[[5,2],[5]]], b: `Início
  Ler(b, h)
  area ← b * h
  Exibir(area)
Fim` },
    { k: 9, n: 2, e: "Questão modelo: escreva o algoritmo que lê o consumo de luz em kWh e mostra o valor: até 100 kWh, R$ 0,80 por kWh; acima disso, R$ 1,00 por kWh sobre todo o consumo.", te: [[[100],[80]],[[150],[150]]] },
    { k: 10, n: 2, e: "Este algoritmo deveria mostrar a média de três notas. Corrija.", te: [[[3,6,9],[6]],[[10,10,10],[10]]], b: `Início
  Ler(a, b, c)
  m ← a + b + c / 3
  Exibir(m)
Fim` },
    { k: 11, n: 2, e: "Este algoritmo deveria dizer se o número é 'Par' ou 'Ímpar'. Corrija.", te: [[[4],["Par"]],[[5],["Ímpar"]]], x: 1, b: `Início
  Ler(n)
  Se n mod 2 = 1 Então
    Exibir('Par')
  Senão
    Exibir('Ímpar')
  Fim Se
Fim` },
    { k: 12, n: 2, e: "O desconto de 10% vale a partir de 100, incluindo 100. Encontre a falha de fronteira e corrija.", te: [[[100],[90]],[[200],[180]],[[50],[50]]], b: `Início
  Ler(t)
  Se t > 100 Então
    t ← t * 0.9
  Fim Se
  Exibir(t)
Fim` },
    { k: 15, n: 2, e: "Este algoritmo deveria trocar x e y. Corrija.", te: [[[1,2],[2,1]],[[8,3],[3,8]]], b: `Início
  Ler(x, y)
  x ← y
  y ← x
  Exibir(x, y)
Fim` },
    { k: 17, n: 3, e: "O conceito é A para 9 ou mais, B para 7 ou mais e C para o resto. Aqui ninguém tira A. Corrija.", te: [[[9],["A"]],[[7],["B"]],[[3],["C"]]], x: 1, b: `Início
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
    { k: 18, n: 3, e: "Deveria mostrar 'Fora' se x não está entre 0 e 10, mas sempre diz 'Dentro'. Corrija.", te: [[[-1],["Fora"]],[[11],["Fora"]],[[5],["Dentro"]]], x: 1, b: `Início
  Ler(x)
  Se (x < 0) and (x > 10) Então
    Exibir('Fora')
  Senão
    Exibir('Dentro')
  Fim Se
Fim` }] },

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
    { k: 20, n: 3, e: "Sequência de Collatz: se n é par, divida por 2; se é ímpar, multiplique por 3 e some 1. Leia n e mostre a sequência até chegar a 1, incluindo n.", te: [[[6],[6,3,10,5,16,8,4,2,1]],[[1],[1]]] }] },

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
    { k: 20, n: 3, e: "A senha é 2026 e há no máximo 3 tentativas. Mostre 'Liberado' ao acertar ou 'Bloqueado' depois de 3 erros.", te: [[[1,2,3],["Bloqueado"]],[[1,2026],["Liberado"]],[[1,2,2026],["Liberado"]]], x: 1 }] },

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
    { k: 20, n: 3, e: "Leia N e mostre um triângulo de números: 1; depois 1 2; depois 1 2 3; até a linha N. Cada número pode ficar em uma linha da saída.", te: [[[3],[1,1,2,1,2,3]],[[1],[1]]] }] },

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
Fim` },
  exs: [
    { k: 3, n: 1, e: "Leia 3 números em um vetor e mostre-os na mesma ordem.", te: [[[5,6,7],[5,6,7]],[[0,0,1],[0,0,1]]] },
    { k: 6, n: 1, e: "Leia N e um vetor de N números. Mostre a soma do primeiro com o último.", te: [[[4,1,2,3,9],[10]],[[2,5,5],[10]]] },
    { k: 7, n: 2, e: "Leia 5 valores em um vetor e mostre o dobro de cada um.", te: [[[1,2,3,4,5],[2,4,6,8,10]]] },
    { k: 8, n: 2, e: "Preencha um vetor de 10 posições com os quadrados de 1 a 10, sem ler nada do teclado.", te: [[[],[1,4,9,16,25,36,49,64,81,100]]] },
    { k: 9, n: 2, e: "(Livro 5.9) Leia dois vetores A e B de tamanho N e troque seus conteúdos.", te: [[[2,1,2,8,9],[8,1,9,2]]] },
    { k: 10, n: 2, e: "Leia N e um vetor de N números. Mostre a soma de todos.", te: [[[3,4,5,6],[15]],[[1,8],[8]]] },
    { k: 11, n: 2, e: "Leia N. Preencha um vetor com os N primeiros números pares (2, 4, 6, …) e mostre o vetor.", te: [[[4],[2,4,6,8]],[[1],[2]]] },
    { k: 12, n: 2, e: "Leia N e um vetor A. Crie um vetor B em que cada posição tem o valor de A mais 10. Mostre B.", te: [[[2,1,2],[11,12]],[[1,-10],[0]]] },
    { k: 13, n: 2, e: "Leia N, um vetor A e um vetor B. Crie C com a soma posição por posição e mostre C.", te: [[[2,1,2,3,4],[4,6]],[[1,7,8],[15]]] },
    { k: 14, n: 2, e: "Leia N e um vetor de N números. Mostre só os positivos.", te: [[[4,-1,2,-3,4],[2,4]],[[2,-1,0],[]]], x: 1 },
    { k: 16, n: 2, e: "Leia N, um vetor de N números e uma posição p. Se p for válida, mostre V[p]. Senão, mostre 'Inválida'.", te: [[[3,5,6,7,2],[6]],[[3,5,6,7,4],["Inválida"]],[[2,5,6,0],["Inválida"]]], x: 1 },
    { k: 17, n: 3, e: "(Livro 5.2) Com A = (4, 6, 7, 1, 0) e B = (7, 1, 3, 1, 2), quanto é a soma dos produtos A[i] * B[i]? Escreva o algoritmo.", te: [[[4,6,7,1,0,7,1,3,1,2],[56]]] },
    { k: 18, n: 3, e: "Leia N (2 ou mais). Preencha um vetor com a sequência de Fibonacci começando em 1, 1 e mostre o vetor.", te: [[[6],[1,1,2,3,5,8]],[[2],[1,1]]] },
    { k: 19, n: 3, e: "(Livro 5.19) Leia um inteiro positivo e converta para binário, guardando os restos da divisão por 2 em um vetor. Mostre os algarismos na ordem certa.", te: [[[10],[1,0,1,0]],[[7],[1,1,1]]] },
    { k: 20, n: 3, e: "Leia N, um vetor A e um vetor B. Crie C intercalando os dois: A[1], B[1], A[2], B[2]… Mostre C.", te: [[[2,1,2,8,9],[1,8,2,9]],[[1,5,6],[5,6]]] }] },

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
Fim` },
  exs: [
    { k: 3, n: 1, e: "Leia N e um vetor. Mostre o maior valor.", te: [[[4,3,9,2,5],[9]],[[2,-5,-1],[-1]]] },
    { k: 4, n: 1, e: "Leia N e um vetor. Mostre quantas posições têm valor zero.", te: [[[4,0,1,0,2],[2]],[[2,1,1],[0]]] },
    { k: 6, n: 1, e: "Leia N e um vetor de N notas. Mostre a média.", te: [[[4,1,2,3,4],[2.5]],[[2,10,5],[7.5]]] },
    { k: 7, n: 2, e: "(Livro 5.3) Leia N e um vetor de N números. Mostre a diferença entre o maior e o menor.", te: [[[4,3,10,-2,5],[12]]] },
    { k: 8, n: 2, e: "Leia as notas de N alunos e mostre a posição de todos os que tiraram menos de 6.", te: [[[4,8,5,3,6],[2,3]]] },
    { k: 9, n: 2, e: "(Livro 5.7) Leia N e um vetor. Mostre a maior diferença entre dois elementos vizinhos.", te: [[[4,2,9,4,5],[7]]] },
    { k: 10, n: 2, e: "Leia N e um vetor. Mostre quantos valores estão abaixo da média.", te: [[[4,1,2,3,10],[3]],[[2,5,5],[0]]] },
    { k: 11, n: 2, e: "Leia N e um vetor. Mostre a posição do menor valor. Em caso de empate, a primeira.", te: [[[4,5,2,8,2],[2]],[[3,1,2,3],[1]]] },
    { k: 12, n: 2, e: "Leia N e um vetor. Troque todos os negativos por zero e mostre o vetor.", te: [[[3,-1,5,-2],[0,5,0]],[[2,1,2],[1,2]]] },
    { k: 13, n: 2, e: "Leia N e um vetor. Mostre 'Sim' se todos os valores forem iguais e 'Não' se houver algum diferente.", te: [[[3,2,2,2],["Sim"]],[[3,2,2,1],["Não"]],[[3,1,2,2],["Não"]]], x: 1 },
    { k: 14, n: 2, e: "(Adaptado do livro 5.5) Desvio médio: calcule a média do vetor e depois a média das distâncias de cada valor até ela. Use abs.", te: [[[4,2,4,6,8],[2]],[[2,5,5],[0]]] },
    { k: 15, n: 2, e: "Leia N e um vetor. Mostre 'Sim' se ele estiver em ordem crescente e 'Não' se não estiver.", te: [[[3,1,2,3],["Sim"]],[[3,1,3,2],["Não"]],[[3,3,1,2],["Não"]]], x: 1 },
    { k: 16, n: 2, e: "Leia um número x, depois N e um vetor. Mostre a soma dos valores maiores que x.", te: [[[6,3,5,7,10],[17]],[[6,2,1,6],[0]]] },
    { k: 17, n: 3, e: "(Livro 5.16, adaptado) Leia as 5 letras do gabarito e depois as 5 respostas de um aluno. Cada acerto vale 2 pontos. Mostre a nota.", te: [[["a","b","c","d","a","a","b","d","d","a"],[8]]] },
    { k: 18, n: 3, e: "Leia N (2 ou mais) e um vetor sem valores repetidos. Mostre o segundo maior valor, percorrendo o vetor uma vez só.", te: [[[4,9,3,7,1],[7]],[[4,1,2,3,4],[3]],[[2,5,8],[5]]] },
    { k: 19, n: 3, e: "(Adaptado do livro 5.17) Leia os 6 números sorteados e depois os 6 da aposta, sem repetição. Mostre quantos acertos houve.", te: [[[1,2,3,4,5,6,1,2,3,7,8,9],[3]],[[1,2,3,4,5,6,6,5,4,3,2,1],[6]]] },
    { k: 20, n: 3, e: "(Adaptado do livro 5.6) Desvio padrão: some os quadrados das diferenças entre cada valor e a média, divida por N e tire a raiz.", te: [[[2,2,4],[1]],[[8,2,4,4,4,5,5,7,9],[2]]] }] },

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
Fim` },
  exs: [
    { k: 4, n: 1, e: "Preencha uma matriz 2 × 3 com o número 1 em todas as posições e mostre cada elemento.", te: [[[],[1,1,1,1,1,1]]] },
    { k: 6, n: 1, e: "Leia uma matriz 2 × 2 e mostre só os elementos da linha 2.", te: [[[1,2,3,4],[3,4]],[[5,6,7,8],[7,8]]] },
    { k: 8, n: 2, e: "Leia uma matriz 2 × 3 e mostre o maior valor.", te: [[[3,8,2,9,1,4],[9]]] },
    { k: 9, n: 2, e: "Conte quantas salas vazias (valor 0) existem em uma matriz N × M.", te: [[[2,4,95,58,52,120,80,65,0,13],[1]]] },
    { k: 10, n: 2, e: "Leia N, M e uma matriz N × M. Mostre o menor valor.", te: [[[2,2,4,2,8,6],[2]],[[1,3,5,6,-1],[-1]]] },
    { k: 11, n: 2, e: "Leia N, M e uma matriz N × M. Mostre a média dos elementos.", te: [[[2,2,1,2,3,6],[3]],[[1,2,5,10],[7.5]]] },
    { k: 12, n: 2, e: "Leia N, M e uma matriz N × M de inteiros. Mostre quantos são pares.", te: [[[2,2,1,2,4,6],[3]],[[1,2,1,3],[0]]] },
    { k: 13, n: 2, e: "Leia N, M e uma matriz N × M. Dobre cada elemento dentro da matriz e mostre todos, linha por linha.", te: [[[1,2,3,4],[6,8]],[[2,1,5,0],[10,0]]] },
    { k: 14, n: 2, e: "Leia duas matrizes 2 × 2, A e depois B. Crie C com a soma posição por posição e mostre C linha por linha.", te: [[[1,2,3,4,10,20,30,40],[11,22,33,44]],[[0,0,0,0,1,1,1,1],[1,1,1,1]]] },
    { k: 15, n: 2, e: "Leia N, M e uma matriz sem repetições. Mostre a linha e a coluna do maior valor.", te: [[[2,2,1,9,3,4],[1,2]],[[2,1,3,8],[2,1]]] },
    { k: 16, n: 2, e: "Leia x, N, M e uma matriz N × M. Mostre 'Sim' se x estiver na matriz e 'Não' se não estiver.", te: [[[7,2,2,1,7,3,4],["Sim"]],[[9,2,2,1,7,3,4],["Não"]]], x: 1 },
    { k: 17, n: 3, e: "(Livro 5.27) Some os elementos de uma matriz cuja soma dos índices (linha + coluna) seja par.", te: [[[2,2,1,2,3,4],[5]],[[3,3,1,2,3,4,5,6,7,8,9],[25]]] },
    { k: 18, n: 3, e: "Leia N, M e uma matriz N × M. Crie a transposta T, em que linhas viram colunas, e mostre T linha por linha.", te: [[[2,3,1,2,3,4,5,6],[1,4,2,5,3,6]],[[1,2,8,9],[8,9]]] },
    { k: 19, n: 3, e: "Leia N e M. Preencha a matriz com 1, 2, 3, … linha por linha, calculando o valor só com i, j e M. Mostre a última linha.", te: [[[3,4],[9,10,11,12]],[[2,2],[3,4]]] },
    { k: 20, n: 3, e: "Leia N e monte um tabuleiro N × N com 1 nas casas em que i + j é par e 0 nas outras. Mostre quantas casas têm 1.", te: [[[3],[5]],[[8],[32]]] }] },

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
Fim` },
  exs: [
    { k: 3, n: 1, e: "Leia N, uma matriz N × N e o número de uma linha k. Mostre a soma da linha k.", te: [[[2,1,2,3,4,1],[3]],[[2,1,2,3,4,2],[7]]] },
    { k: 6, n: 1, e: "Leia N e uma matriz N × N. Mostre a soma da diagonal secundária.", te: [[[3,1,2,3,4,5,6,7,8,9],[15]],[[2,1,2,3,4],[5]]] },
    { k: 7, n: 2, e: "(Livro 5.23) Leia N, um número k e uma matriz N × N. Multiplique por k só os elementos da diagonal principal e mostre a diagonal.", te: [[[2,10,1,2,3,4],[10,40]]] },
    { k: 8, n: 2, e: "(Livro 5.26) Some os elementos abaixo da diagonal principal de uma matriz N × N.", te: [[[3,1,2,3,4,5,6,7,8,9],[19]]] },
    { k: 9, n: 2, e: "Leia N e desenhe só a borda de uma imagem N × N, com 1 na borda e 0 dentro. Mostre quantos pixels ficaram acesos.", te: [[[4],[12]]] },
    { k: 10, n: 2, e: "Leia N, M e uma matriz N × M. Mostre o maior valor de cada linha.", te: [[[2,3,1,5,2,9,3,4],[5,9]],[[2,2,-1,-2,0,7],[-1,7]]] },
    { k: 11, n: 2, e: "Leia N, M e uma matriz N × M. Mostre a média de cada coluna.", te: [[[2,2,1,2,3,4],[2,3]],[[2,1,5,10],[7.5]]] },
    { k: 12, n: 2, e: "Leia N e uma matriz N × N. Mostre a soma dos elementos acima da diagonal principal.", te: [[[3,1,2,3,4,5,6,7,8,9],[11]],[[2,1,2,3,4],[2]]] },
    { k: 13, n: 2, e: "Leia N, M, um número k e uma matriz N × M. Multiplique todos os elementos por k e mostre a matriz linha por linha.", te: [[[2,2,3,1,2,3,4],[3,6,9,12]],[[1,2,0,5,6],[0,0]]] },
    { k: 14, n: 2, e: "Leia N e uma matriz N × N. Mostre 'Sim' se ela for a identidade (1 na diagonal principal e 0 no resto) e 'Não' se não for.", te: [[[2,1,0,0,1],["Sim"]],[[2,1,0,1,1],["Não"]]], x: 1 },
    { k: 15, n: 2, e: "Leia N (2 ou mais), M e uma matriz N × M. Troque a linha 1 com a linha 2 e mostre a matriz linha por linha.", te: [[[2,2,1,2,3,4],[3,4,1,2]],[[2,1,8,9],[9,8]]] },
    { k: 16, n: 2, e: "Leia N, M e uma matriz N × M. Mostre o número da linha com a maior soma (no projeto, a fileira mais cheia). Em caso de empate, a primeira.", te: [[[2,2,1,2,3,4],[2]],[[2,2,1,1,1,1],[1]]] },
    { k: 17, n: 3, e: "Comece o projeto: crie a matriz 6 × 8 com zeros e leia fileira e poltrona até serem um lugar que existe. Reserve, mostre 'Reservado' e quantas poltronas continuam livres.", te: [[[9,9,3,5],["Reservado",47]]], x: 1 },
    { k: 18, n: 3, e: "(Adaptado do livro 5.24) Leia duas matrizes 2 × 2, A e depois B. Calcule o produto: cada C[i, j] é a soma de A[i, k] * B[k, j]. Mostre C linha por linha.", te: [[[1,2,3,4,5,6,7,8],[19,22,43,50]],[[1,0,0,1,5,6,7,8],[5,6,7,8]]] },
    { k: 19, n: 3, e: "Leia N e uma matriz N × N. Mostre 'Sim' se ela for simétrica, ou seja, A[i, j] = A[j, i] em todas as posições. Senão, 'Não'.", te: [[[2,1,5,5,2],["Sim"]],[[2,1,5,4,2],["Não"]]], x: 1 },
    { k: 20, n: 3, e: "(Adaptado do livro 5.29) Compacte uma linha de pixels: leia N e N valores 0 ou 1 e mostre, para cada sequência de iguais, a quantidade e o valor. Exemplo: 0 0 1 1 1 vira 2 0 3 1.", te: [[[8,0,0,1,1,1,0,1,1],[2,0,3,1,1,0,2,1]],[[3,1,1,1],[3,1]]] }] },

];
