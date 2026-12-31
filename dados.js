/* Tudo o que muda na loja fica aqui: títulos, preços, cosméticos, vantagens e textos.
   A compra acontece no jogo, em /vip, ou aqui, pelo checkout. Preço mudou: mudar aqui, em checkout/worker.js e em loja.precos,
   no config.yml do plugin (node checkout/testar.mjs confere os três).
   Quando a venda abrir: vendaAberta: true. checkout: endereço do worker, terminado em /checkout. Vazio, só vende no jogo.
   As figuras animadas de cada peça ficam em pecas.js, pelo mesmo id. */
const LOJA = {
  vendaAberta: true,
  checkout: "https://muvuca-checkout.muvucamc.workers.dev/checkout",
  vips: [
    { id: "nobre", nome: "Nobre", arte: "vip-nobre.webp", frase: "O primeiro título. Seu nome já entra na corte.",
      preco: { 30: 14.90, 90: 37.90 }, cores: "lisa", guarda: 1,
      pecas: [
        ["abate", "brasao", "Brasão", "Um escudo azul se desenha no ar, com o M da Muvuca, e estoura em faíscas."],
        ["rastro", "fitas", "Fitas", "Duas fitas azuis ondulam no chão atrás de você."],
        ["entrada", "estandartes", "Estandartes", "Dois estandartes azuis sobem, um de cada lado."],
        ["aura", "vagalumes", "Vaga-lumes", "Pontinhos azuis e dourados flutuam em volta de você na cidade."],
        ["viagem", "selo", "Selo", "Quando você chega à cidade, um selo azul gira no chão em volta de você."],
        ["som", "taca", "Taça", "Um brinde: duas taças batendo."],
        ["frase", "audiencia", "Audiência", "{a} recebeu {v} em audiência. Durou pouco"]
      ],
      regalias: [
        ["cena", "placa", "Placa na sua casa", "A moradia que você aluga na cidade ganha uma placa com seu título e seu nick."],
        ["cena", "sentar", "Sentar na cidade", "Clique em um degrau da cidade, ou use /sentar, para conversar com a galera."],
        ["item", "itens", "Itens com nome colorido", "Na bigorna, o nome do item sai na mesma cor que você escolheu para o nick. Só o nome muda: a força e o custo são os de sempre.", "lisas"],
        ["tempo", "corte", "Tempo de corte", "Um número ao lado do título conta seus meses de VIP. Se você parar, ele não zera."]
      ],
      extras: [
        ["Fila do servidor", "Na frente", "Sem VIP: por ordem de chegada", "Servidor cheio? A cada 2 VIPs que entram, entra 1 pessoa sem VIP."],
        ["Anúncios no mercado", "10", "Sem VIP: 7", "Mais itens à venda ao mesmo tempo. A taxa é a mesma."],
        ["Bancada", "/bancada", "Sem VIP: precisa da bancada", "Abre a mesa de trabalho em qualquer lugar. Não abre em combate."],
        ["Voltar onde morreu", "5 por dia", "Sem VIP: a pé", "Use /back. Leva ao lugar da sua última morte, uma vez por morte. Não vale se quem matou foi um jogador, em combate nem em eventos."]
      ],
      tem: ["Nick colorido, com 6 cores", "1 peça sua para sempre a cada 30 dias"] },
    { id: "alteza", nome: "Alteza", arte: "vip-alteza.webp", frase: "Para quem chega e a sala inteira olha.",
      preco: { 30: 29.90, 90: 74.90 }, cores: "degrade", guarda: 2, antes: "Tudo do Nobre, e mais:",
      pecas: [
        ["abate", "lustre", "Lustre", "Um lustre de cristal desce do alto e se espatifa em pedacinhos."],
        ["rastro", "ametistas", "Ametistas", "Cristais roxos brotam onde você pisou."],
        ["entrada", "baile", "Baile", "Luzes roxas dançam em volta de você, em roda."],
        ["aura", "orbita", "Órbita", "Três cristais giram devagar em volta de você na cidade."],
        ["viagem", "espelho", "Espelho", "Quando você chega à cidade, um espelho de luz se abre atrás de você."],
        ["som", "valsa", "Valsa", "Três notas de salão de festa."],
        ["frase", "etiqueta", "Etiqueta", "{v} esqueceu as boas maneiras. {a} ensinou com Espada de Netherita"]
      ],
      regalias: [
        ["cena", "bandeira", "Estandarte próprio", "Você monta o seu, com duas cores e um símbolo. Ele fica acima da placa da sua moradia e no seu perfil."],
        ["item", "itensg", "Itens com nome em degradê", "Na bigorna, o nome do item sai no mesmo degradê do seu nick. Só o nome muda: a força e o custo são os de sempre.", "degrades"]
      ],
      extras: [
        ["Anúncios no mercado", "12", "Sem VIP: 7", "Mais itens à venda ao mesmo tempo. A taxa é a mesma."],
        ["Trocar missão", "1 por dia", "Sem VIP: não troca", "Não gostou de uma missão do dia? Se ainda não começou, troque por outra. O prêmio nunca aumenta e pode ser menor."],
        ["Baús na moradia", "3", "Sem VIP: 2", "Um baú a mais na casa que você aluga na cidade. O aluguel é o mesmo."],
        ["Voltar onde morreu", "10 por dia", "Sem VIP: a pé", "Use /back. Leva ao lugar da sua última morte, uma vez por morte. Não vale se quem matou foi um jogador, em combate nem em eventos."]
      ],
      tem: ["Nick em degradê na lista de jogadores, com 8 combinações. No chat, aparece a primeira cor", "2 peças suas para sempre a cada 30 dias"] },
    { id: "majestade", nome: "Majestade", arte: "vip-majestade.webp", frase: "O topo da corte. Todo mundo sabe quem chegou.",
      preco: { 30: 49.90, 90: 124.90 }, cores: "duas", guarda: 3, antes: "Tudo do Nobre e da Alteza, e mais:",
      pecas: [
        ["abate", "trono", "Trono", "Um trono dourado se ergue no lugar da queda, sob chuva de ouro."],
        ["rastro", "tapete", "Tapete Real", "Um tapete rosa com borda dourada se estende atrás de você."],
        ["entrada", "cortejo", "Cortejo", "Um arco dourado se abre por cima, com pétalas caindo."],
        ["aura", "resplendor", "Resplendor", "Raios dourados giram atrás de você na cidade."],
        ["viagem", "carruagem", "Carruagem", "Quando você chega à cidade, uma carruagem dourada aparece ao seu lado."],
        ["som", "salva", "Salva Real", "Três tiros de canhão, ao longe."],
        ["frase", "decreto", "Decreto", "Por decreto de {a}, {v} está fora da corte"]
      ],
      regalias: [
        ["cena", "festa", "Festa Real", "Uma vez por dia, você solta 30 segundos de fogos sobre a praça, nas suas cores. Todo mundo que está na cidade vê."],
        ["cena", "mural", "Mural da Corte", "Seu nome entra no mural da praça enquanto você for Majestade. Ele mostra 10 nomes e quantos mais são."],
        ["fala", "arauto", "Arauto", "Quando você entra no servidor já dentro da cidade, quem está nela recebe o aviso. Dá para desligar.", "O arauto anuncia: Majestade {a} chegou à cidade!"],
        ["fala", "sua", "Frase só sua", "A cada 30 dias, você escreve uma frase de abate, de 3 a 48 letras, que fica entre os dois nicks. A equipe lê antes de liberar.", "{a} mandou lembranças para {v}"]
      ],
      extras: [
        ["Voar na cidade", "/voar", "Sem VIP: a pé", "Só dentro da cidade, onde ninguém luta. Saiu dela, o voo acaba. Não liga em combate."],
        ["Anúncios no mercado", "15", "Sem VIP: 7", "Mais itens à venda ao mesmo tempo. A taxa é a mesma."],
        ["Baús na moradia", "4", "Sem VIP: 2", "Dois baús a mais na casa que você aluga na cidade. O aluguel é o mesmo."],
        ["Voltar onde morreu", "15 por dia", "Sem VIP: a pé", "Use /back. Leva ao lugar da sua última morte, uma vez por morte. Não vale se quem matou foi um jogador, em combate nem em eventos."]
      ],
      tem: ["Degradê com as duas cores que você quiser, entre 10. No chat, aparece a primeira", "3 peças suas para sempre a cada 30 dias"] }
  ],
  /* ids de regalia que ainda não aparecem no jogo. Ficou pronto: tirar daqui. O mural espera a equipe marcar o lugar na praça. */
  breve: ["mural"],
  tipos: { abate: "Efeito de abate", rastro: "Rastro", entrada: "Entrada", aura: "Aura", viagem: "Chegada de viagem", som: "Som de abate", frase: "Frase de abate" },
  curtos: { abate: "Abate", rastro: "Rastro", entrada: "Entrada", aura: "Aura", viagem: "Viagem", som: "Som", frase: "Frase" },
  lisas: { Rosa: "#FF8FC2", Azul: "#7FB0FF", "Lilás": "#C9A6FF", "Pêssego": "#FFB38A", Areia: "#EAD3BA", Prata: "#CFC8DA" },
  degrades: { "Pôr do sol": ["#FF9A1F", "#FF5FA8"], "Mar aberto": ["#5FE3DC", "#4F90FF"], "Algodão-doce": ["#FFA3CE", "#8FC2FF"], Uva: ["#A96BFF", "#FF5FA8"], Sorvete: ["#FFF3E6", "#FF9CCB"], Madrugada: ["#6BA6FF", "#B07BFF"], "Verão": ["#FF5FA8", "#FFE07A"], Gelo: ["#FFFFFF", "#7FDDF0"] },
  livres: { Rosa: "#FF5FA8", "Rosa-claro": "#FFA3CE", Azul: "#5C9BFF", "Azul-claro": "#8FC2FF", Roxo: "#A96BFF", "Lilás": "#C9A6FF", Laranja: "#FF9A1F", "Pêssego": "#FFB38A", Mar: "#5FE3DC", Creme: "#FFF3E6" },
  comparar: [
    ["Cosméticos"],
    ["Título antes do nick", "Os que você conquistar", "NOBRE", "ALTEZA", "MAJESTADE"],
    ["Cor do nick", "Padrão", "6 cores", "8 degradês", "Suas 2 cores"],
    ["Efeito de abate", "Os do jogo", "Brasão", "+ Lustre", "+ Trono"],
    ["Rastro", "Os do jogo", "Fitas", "+ Ametistas", "+ Tapete Real"],
    ["Entrada", "Os do jogo", "Estandartes", "+ Baile", "+ Cortejo"],
    ["Som de abate", "Os do jogo", "Taça", "+ Valsa", "+ Salva Real"],
    ["Frase de abate", "Os do jogo", "Audiência", "+ Etiqueta", "+ Decreto"],
    ["Aura, na cidade", "Não", "Vaga-lumes", "+ Órbita", "+ Resplendor"],
    ["Chegada de viagem, na cidade", "Não", "Selo", "+ Espelho", "+ Carruagem"],
    ["Total de peças de VIP", "0", "7", "14", "21"],
    ["Peças suas para sempre, a cada 30 dias", "0", "1", "2", "3"],
    ["Vantagens leves"],
    ["Fila com o servidor cheio", "Ordem de chegada", "Na frente", "Na frente", "Na frente"],
    ["Anúncios no mercado", "7", "10", "12", "15"],
    ["Bancada em qualquer lugar", "Não", "Sim", "Sim", "Sim"],
    ["Trocar missão do dia", "Não", "Não", "1 por dia", "1 por dia"],
    ["Baús na moradia", "2", "2", "3", "4"],
    ["Voar na cidade", "Não", "Não", "Não", "Sim"],
    ["Voltar onde morreu (/back)", "Não", "5 por dia", "10 por dia", "15 por dia"],
    ["Regalias"],
    ["Sentar na cidade (/sentar)", "Não", "Sim", "Sim", "Sim"],
    ["Placa com título na moradia", "Não", "Sim", "Sim", "Sim"],
    ["Nome dos itens na cor do nick", "Não", "6 cores", "8 degradês", "Suas 2 cores"],
    ["Tempo de corte ao lado do título", "Não", "Sim", "Sim", "Sim"],
    ["Estandarte próprio (/estandarte)", "Não", "Não", "Sim", "Sim"],
    ["Festa Real (/festa)", "Não", "Não", "Não", "1 por dia"],
    ["Arauto na entrada", "Não", "Não", "Não", "Sim"],
    ["Frase de abate só sua", "Não", "Não", "Não", "1 a cada 30 dias"],
    ["O que é igual para todos"],
    ["Corações e regras de luta", "Igual", "Igual", "Igual", "Igual"],
    ["Homes (/home)", "2", "2", "2", "2"],
    ["Preço e regras da moradia", "Igual", "Igual", "Igual", "Igual"],
    ["Vagas no clã", "4 a 8", "4 a 8", "4 a 8", "4 a 8"],
    ["XP, níveis e prêmios da Jornada", "Igual", "Igual", "Igual", "Igual"],
    ["Moedas em missões e eventos", "Igual", "Igual", "Igual", "Igual"],
    ["Em breve, ainda não existe no jogo"],
    ["Mural da Corte na praça", "Não", "Não", "Não", "Sim"],
    ["Discord: cargo, canal e voto", "Não", "Sim", "Sim", "Sim"]
  ],
  jornada: [[5, "Frase Cafezinho"], [10, "Título Viajante"], [15, "Som Vidro"], [20, "Entrada Confete"], [25, "Título Incansável"], [30, "Rastro Estrelas"], [35, "Frase Novela"], [40, "Título Desbravador"], [45, "Rastro Almas"], [50, "Efeito Eclipse"]],
  duvidas: [
    ["VIP luta melhor?", "Não. VIP não dá coração, item, moeda, XP, casa extra nem teleporte mais rápido. As vantagens são de conforto, como mais anúncios no mercado e voar na cidade. Nenhuma funciona em combate."],
    ["Como funciona o /back?", "Ele leva ao lugar da sua última morte, uma vez por morte. São 5 por dia no Nobre, 10 na Alteza e 15 na Majestade, e a conta zera à meia-noite. Não vale se quem matou foi um jogador, em combate nem em eventos. Se o lugar não for seguro, ele não gasta."],
    ["Onde eu uso o que veio no VIP?", "Em /vip você troca a cor do nick e guarda peças. Em /cosmeticos, escolhe efeitos, rastros, aura e o resto. Em /regalias ficam estandarte, Festa Real, Arauto e frase própria. Os comandos diretos são /back, /bancada, /sentar e /voar."],
    ["O VIP ajuda na Jornada?", "Não. A Jornada é o passe de batalha da Muvuca, com 50 níveis grátis para todo mundo. VIP não dá XP, não pula nível e não libera prêmio a mais."],
    ["As peças de VIP podem ser compradas com moedas do jogo?", "Não. As 21 peças só saem com VIP. O jogo tem outra coleção, que você consegue jogando ou com moedas."],
    ["Como funciona a peça que fica para sempre?", "A cada 30 dias de VIP, você escolhe peças para guardar: 1 no Nobre, 2 na Alteza e 3 na Majestade. Cada uma continua sua quando o VIP acaba e quando a temporada vira, enquanto o servidor existir. Você escolhe: não tem sorteio."],
    ["Os baús a mais vêm com uma casa?", "Não. Eles valem para a moradia que você alugar. A moradia é uma casa alugada na cidade com moedas do jogo, pelo mesmo preço para todo mundo. O VIP não dá casa nem desconto."],
    ["Os efeitos entregam onde eu estou?", "Não. O rastro some em combate, agachado ou invisível."],
    ["Dá para esconder os efeitos dos outros?", "Sim, de graça, em /ajustes."],
    ["O VIP vale em toda a Muvuca?", "O título vale na rede inteira. Os cosméticos funcionam no Muvuca Lifesteal, que é o modo de hoje, e ainda não aparecem no lobby."],
    ["Virou a temporada. Perco meu VIP?", "Não. Os dias que faltam e as peças guardadas continuam com você."],
    ["A cobrança se repete todo mês?", "Não. Você paga uma vez e o VIP vale 30 ou 90 dias. Se quiser continuar, compra de novo, e os dias se somam."],
    ["E se eu comprar um VIP maior no meio?", "O maior passa a valer na hora. Os dias do menor ficam pausados e voltam a contar quando o maior acabar."],
    ["Como eu compro?", "Aqui no site: escolha o título, escreva seu nick e pague com Pix ou cartão na página do Mercado Pago. Também dá para comprar dentro do jogo, em /vip: o QR do Pix aparece na sua mão."],
    ["Jogo no celular ou console. Como escrevo o nick?", "Com um ponto na frente, igual aparece no servidor: .SeuNick. Se o nome da sua conta tem espaço, troque por _. Sem o ponto, o VIP vai para a conta do Java com aquele nome."],
    ["Errei o nick no site. E agora?", "Abra um ticket no Discord com o número do pagamento. Se ninguém entrou com aquele nick ainda, o VIP fica esperando e a equipe consegue corrigir."],
    ["Me arrependi. E agora?", "Você tem 7 dias para desistir e receber o dinheiro de volta. O VIP sai da conta, e ninguém é banido por pedir reembolso."],
    ["Tenho menos de 18 anos. Posso comprar?", "Quem compra é o seu responsável. Mostre esta página para ele e peça para fazer o pagamento."]
  ]
};
