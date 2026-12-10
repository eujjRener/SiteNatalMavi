/* =====================================================================
   🎄 CONFIGURAÇÃO — É AQUI QUE VOCÊ MEXE! 🎄
   Troque os textos, as fotos e as perguntas. Não precisa mexer em mais nada.

   FOTOS: coloque as imagens dentro da pasta "fotos/" com os nomes abaixo
   (ou mude os caminhos aqui). Se a foto não existir, aparece um emoji no lugar.
   ===================================================================== */

const CONFIG = {
  // ---------- LANDING PAGE ----------
  nomeDela: "Mavis (Amor da minha Vida)",                       // ← o apelido/nome dela
  seuNome: "Jonathan",                    // ← seu nome (aparece na assinatura)
  fotoHero: "fotos/FotoMaviNatal.png",             // ← a foto dela editada de gorro

  tituloHero: "Feliz Natal, {nome}! 🎅",  // {nome} vira o nome dela automaticamente
  subtituloHero: "Eu preparei uma aventura especial só pra você…",

  // Texto de introdução (aparece logo abaixo da foto). Escreva à vontade!
  introHero:
    "Esse ano o presente é diferente. Pra desbloquear cada pedacinho dele, " +
    "você vai precisar provar que me conhece de verdade 😏. " +
    "A cada desafio vencido, eu vou te contar um pouquinho do que sinto. Bora?",

  // ---------- FINAL (aparece quando ela termina tudo) ----------
  finalTitulo: "Você chegou até o fim Amorecoo ! 💖",
  finalTexto:
    "Foi muito divertido fazer esse site para você, meu amoreco! KKKKK ❤️. " +
    "Talvez você nem imagine o quanto eu gostei de preparar cada detalhe, pensar em cada palavrinha e criar algo que pudesse arrancar um sorriso seu. Queria fazer algo diferente, algo que não fosse apenas mais um presente, mas uma forma de demonstrar um pouquinho de tudo aquilo que sinto por você. " +

    "Passar o nosso primeiro Natal juntos (e que seja o primeiro de muitos!) é algo extremamente especial e gratificante para mim. Quando penso nisso, fico imaginando quantos outros Natais ainda teremos pela frente, quantas histórias vamos construir, quantos momentos vamos compartilhar e quantas lembranças bonitas ainda vamos guardar. Quero que esse seja apenas o começo de uma vida cheia de momentos especiais ao seu lado. " +

    "Você é uma pessoa muito especial para mim, meu amor. E não digo isso apenas por dizer. Existe algo em você que me encanta todos os dias. Seu sorriso, seus olhos, seu jeitinho, sua maneira de falar, suas brincadeiras e até as pequenas coisas que talvez você nem perceba. Amo olhar nos seus olhos, ficar admirando seu sorriso e perceber como você consegue deixar meus dias mais felizes simplesmente por existir. " +

    "Sou muito feliz por ter você na minha vida. Gosto de pensar em tudo o que já vivemos até aqui, em como Deus foi conduzindo nossos caminhos e em como tivemos a oportunidade de nos encontrar. E, acima de tudo, sou grato por poder compartilhar essa caminhada com você. Quero continuar construindo nossa história com carinho, respeito, paciência, companheirismo e, principalmente, com Deus sempre em primeiro lugar. " +

    "Sei que ainda temos muita coisa para viver, muitos sonhos para realizar, lugares para conhecer, planos para tirar do papel e momentos que ainda nem conseguimos imaginar. Mas uma coisa eu sei: quero continuar vivendo tudo isso com você. Quero estar ao seu lado nos dias felizes, mas também nos dias difíceis, ser seu apoio, seu companheiro e alguém com quem você sempre possa contar. " +

    "Que neste Natal a gente consiga lembrar do verdadeiro sentido dessa data: o nascimento de Jesus. Que Ele esteja sempre presente em nosso relacionamento, iluminando nossas escolhas, fortalecendo nosso amor e nos ensinando a amar cada vez melhor. " +

    "Obrigado por ser você, por fazer parte da minha vida e por tornar tudo isso tão especial. Espero que, quando você olhar para esse pequeno presente, consiga sentir um pouquinho do carinho que coloquei em cada detalhe. " +

    "Feliz Natal, meu amor!  " +

    "Que este seja o primeiro de muitos Natais juntinhos, de muitas fotografias, abraços, sorrisos e histórias para contar. Eu te amo hoje, amanhã, no próximo Natal e em todos os outros que Deus permitir que a gente viva lado a lado. " +

    "Você é uma das partes mais bonitas da minha história. Te amo, minha vida! ❤️",
  finalFoto: "fotos/final.jpg",           // ← foto de vocês dois
  finalAssinatura: "Com todo meu amor,",  // aparece antes do seu nome

  // ---------- DESAFIOS (as "casas" do tabuleiro) ----------
  // Pode ter quantos quiser: copie e cole um bloco { ... }, separados por vírgula.
  // Cada desafio tem:
  //   titulo / emoji / foto   → como aparece no caminho da página inicial
  //   resumo                  → frase curta embaixo do título, no caminho
  //   intro                   → texto de abertura quando ela entra no desafio
  //   perguntas               → lista de perguntas (veja o modelo)
  //   cartaFinal              → sua declaração ao terminar o desafio
  desafios: [
    {
      titulo: "O Começo de Tudo",
      emoji: "🌟",
      foto: "fotos/fotoPrimeiraJuntos.jpeg",
      resumo: "Vamos voltar ao dia em que tudo começou…",
      intro:
        "Primeira parada: nossas lembranças do início. " +
        "Será que você lembra de tudo? (Eu lembro de cada detalhe 😌)",
      perguntas: [
        {
          pergunta: "Onde foi o nosso primeiro encontro?",   // ← TROQUE
          opcoes: ["Capela da UNIFRAN", "São Jocas ( São Joaquim da Barra ) ", "Guará ", "Igreja Matriz"], // ← TROQUE
          correta: 0,                                          // ← número da certa (0 = primeira, 1 = segunda...)
          dicaErro: "Hmm, pensa mais um pouquinho Amoreco, é facin… 🤔",        // ← aparece se errar
          declaracao: "Desde aquele dia eu já sabia que ia me apaixonar por você. 💕", // ← aparece se acertar
        },
        {
          pergunta: "Qual foi a primeira coisa que eu te falei?",
          opcoes: ["Que já conhecia a igreja Matriz", "Que você estava linda", "Um simples oi", " Bora casar "],
          correta: 0,
          dicaErro: "Quase! Tenta de novo 😅 - nós rimos sempre disso amoreco",
          declaracao: "Eu estava tentando impressionar, mas deu certo hahaha",
        },
        {
          pergunta: "Em que mês a gente começou a namorar?",
          opcoes: ["Agosto", "Maio", "Julho", "Junho"],
          correta: 2,
          dicaErro: "Ai ai, não pode esquecer essa data hein! 😆",
          declaracao: "Foi o melhor 'sim' que eu já ouvi na vida. ❤️",
        },
        {
          pergunta: "Aonde foi nosso primeiro encontro",
          opcoes: ["Mostarda", "Lima", "Amazone Açai", "Espetinho"],
          correta: 1,
          dicaErro: "Ai ai, como esqueceu amorecoooo ?",
          declaracao: " Lembro como se fosse ontem, sempre ótimo ir para os lugares com você! ❤️",
        },
      ],
      cartaFinal:
        "Primeira etapa concluída! Desde o dia em que nos conhecemos, lá na Capela da Unifran, senti algo diferente em você, amor. Não sei explicar exatamente o que foi, mas lembro que senti vontade de ficar ali, de continuar perto de você. Era como se, de alguma forma, meu coração já percebesse que havia algo especial começando. Apesar disso, o medo quase me impediu de viver tudo isso, e me desculpa por isso, meu amor. Às vezes, nossos próprios receios acabam falando mais alto do que aquilo que realmente sentimos. Mas ter recomeçado com você, ter escolhido tentar novamente e nos dado uma segunda chance foi uma das melhores coisas que poderiam ter acontecido. E olha só onde estamos agora... Construindo nossa história, conquistando nossas coisinhas, vivendo momentos que, por mais simples que sejam, têm um significado enorme para mim. É muito bom perceber que estamos crescendo juntos, aprendendo um com o outro e construindo algo que é nosso, no nosso tempo e do nosso jeito. Eu amo tudo isso, amor. Amo nossas conversas, nossas risadas, nossas brincadeiras e até essas histórias bobas que hoje lembramos e damos risada juntos. E, sinceramente, não trocaria por nada a oportunidade de viver tudo isso ao seu lado. Ah, e em minha defesa, eu já te conhecia da Igreja Matriz, lá da JDJ! HAHAHAHA. Então não era tão desconhecida assim, né? 😂 Eu te amo muito, meu amor! E espero que a gente continue tendo muitos recomeços, conquistas, histórias para contar e motivos para sorrir. Que Deus continue sendo o centro de tudo e conduzindo nossos passos, porque quero continuar escolhendo você, todos os dias.",
    },

    {
      titulo: "Tudo Sobre Mim",
      emoji: "🧑",
      foto: "fotos/sobreMim.jpeg",
      resumo: "Prova de fogo: você me conhece mesmo?",
      intro:
        "Agora a coisa fica séria. Perguntas sobre mim, o homem da sua vida 😎. " +
        "Cuidado, que errar aqui dá vergonha!",
      perguntas: [
        {
          pergunta: "Qual é a minha comida favorita?",
          opcoes: ["Chocolate", "Pamonha", "Churrasco", "Sushi"],
          correta: 1,
          dicaErro: "Nem pensar!",
          declaracao: "Só perde pra comida que a gente irá fazer juntos.",
        },
        {
          pergunta: "Qual é o meu maior medo?",
          opcoes: ["Palhaço", "Gato", "Escuro", "Barata"],
          correta: 3,
          dicaErro: "Errou! Eu já te contei isso ",
          declaracao: "Com você do meu lado, eu perco o medo de quase tudo. Mas é nojo e não é muitooo medo kkkkk",
        },
        {
          pergunta: "O que eu mais gosto de fazer no tempo livre?",
          opcoes: ["Jogar", "Assistir Filme", "Estudar", "Academia"],
          correta: 1,
          dicaErro: "Quase… mas não! Tenta outra 😄",
          declaracao: "E o meu momento livre favorito é sempre com você. 🥰",
        },
      ],
      cartaFinal:
        "Você me conhece mais do que eu imaginava! O que eu mais admiro em você, meu amor, é a sua força de vontade e a sua inteligência. São duas características que me impressionam muito e que fazem eu te admirar cada dia mais. Gosto de ver sua dedicação, sua maneira de pensar, sua determinação e o quanto você corre atrás daquilo que deseja. Mas sabe o que é mais bonito? Além de admirar a mulher que você é, estar ao seu lado também tem me transformado. Desde que você chegou, passei a enxergar muitas coisas de uma maneira diferente. Você me desperta a vontade de crescer, de amadurecer e de buscar ser alguém melhor, não apenas por mim, mas por nós e pelo futuro que estamos construindo. Você acrescentou leveza, carinho e muitos motivos para sorrir aos meus dias. E, a cada dia que passa, meu amor e minha admiração por você só crescem. Quero que saiba que tenho muito orgulho de quem você é e que espero poder estar ao seu lado, torcendo por suas conquistas, apoiando seus sonhos e caminhando junto com você. Afinal, uma das coisas mais bonitas que o nosso amor me proporciona é essa vontade de evoluir juntos, sempre com Deus à frente de tudo. Eu te amo, meu amor! ❤️",
    },

    {
      titulo: "Nossas Aventuras",
      emoji: "🎁",
      foto: "fotos/Maanain.jpeg",
      resumo: "Lugares, risadas e perrengues que a gente viveu.",
      intro:
        "Nossa história tem muita aventura (e alguns perrengues engraçados). " +
        "Vamos ver se a memória está em dia!",
      perguntas: [
        {
          pergunta: "Qual foi a nossa primeira viagem juntos",
          opcoes: ["Assistir Homem Aranha", "Maanain", "JDJ", "Hallel"],
          correta: 0,
          dicaErro: "Opa, essa não foi! 🧳",
          declaracao: "Qualquer lugar vira o melhor lugar do mundo com você. Temos que fazer mais viagens 🌍",
        },
        {
          pergunta: "Qual foi a nossa maior gargalhada juntos?",
          opcoes: ["Quando você descobriu que eu nunca tinha ido na Matriz", "Olha a Largatixa ai", "Sorvete é o que?  ", "Dr Jonathan pegando a veia"],
          correta: 3,
          dicaErro: "Não foi essa não, mas foi muito engraçado mesmo 😂",
          declaracao: "Eu amo o seu sorriso mais do que qualquer coisa. E essa foi demais mesmo, aiai😊",
        },
      ],
      cartaFinal:
        "Mais uma etapa vencida! Meu amor, quando penso no nosso futuro, penso em tantas coisas... Meu maior sonho é poder me casar com você, construir nossa família e ter um lar que seja nosso, cheio de amor, respeito, companheirismo e, principalmente, da presença de Deus. Quero viver tantas coisas ao seu lado: viajar juntos, conhecer lugares novos, realizar nossos sonhos, conquistar nossas coisinhas, comprar aquilo que sempre desejamos e celebrar cada pequena vitória. Quero também estar presente nos dias difíceis, segurar sua mão quando as coisas não forem tão fáceis e lembrar que, independentemente do que acontecer, teremos um ao outro. Não sonho apenas com os grandes momentos, mas também com a simplicidade da vida a dois: chegar em casa e encontrar você, dividir as responsabilidades, fazer planos, dar risada de coisas bobas e construir, pouco a pouco, a nossa história. Sei que ainda temos muito pela frente, muitos sonhos para realizar e uma caminhada inteira para percorrer. Mas não tenho pressa de viver tudo de uma vez. Quero construir cada etapa com você, no nosso tempo, com Deus conduzindo nossos passos. No fim, meu maior sonho não é apenas conquistar coisas ao seu lado, mas construir uma vida em que, todos os dias, eu possa olhar para você e ter a certeza de que escolhi a pessoa com quem quero compartilhar tudo isso. Eu te amo!",
    },

    {
      titulo: "Nosso Futuro",
      emoji: "💍",
      foto: "fotos/futuro.jpeg",
      resumo: "A última etapa… e a mais importante.",
      intro:
        "Última parada antes do presente final. " +
        "Aqui as perguntas são sobre o que ainda vamos viver juntos.",
      perguntas: [
        {
          pergunta: "Qual é o nosso maior sonho juntos?",
          opcoes: ["Casar", "Assaltar um banco ", "Fugir da Prisão", "Pular de paraquedas"],
          correta: 0,
          dicaErro: "Ta doida amor kkkk ",
          declaracao: "Eu quero casar com você, e quero viver a vida com você ",
        },
        {
          pergunta: "Quantos Natais eu quero passar com você?",
          opcoes: ["Só este", "Uns 10", "Uns 50", "Todos os que eu tiver"],
          correta: 3,
          dicaErro: "Muito pouco! Tenta de novo 😘",
          declaracao: "Todos. Sem exceção. Sempre você. 🎄❤️",
        },
      ],
      cartaFinal:
        "Você chegou ao fim do caminho! Falta só uma coisa… o presente final te espera na página inicial. 🎁",
    },
  ],
};
