import type { JournalPiece } from './types';

export const journalPieces: JournalPiece[] = [
  {
    slug: 'courage-without-all-the-answers',
    kind: 'journal',
    format: 'essay',
    title: { pt: 'A coragem de não ter todas as respostas', fr: 'Le courage de ne pas avoir toutes les réponses' },
    subtitle: {
      pt: 'Viver com perguntas pendentes não é uma falha de método',
      fr: 'Vivre avec des questions en suspens n’est pas une défaillance de méthode',
    },
    summary: {
      pt: 'Este ensaio recusa a ideia de que uma vida só começa quando está explicada. A incerteza pode ser um modo de honestidade, não um atraso.',
      fr: 'Cet essai refuse l’idée qu’une vie ne commence que lorsqu’elle est expliquée. L’incertitude peut être une forme d’honnêteté, non un retard.',
    },
    image: 'editorial',
    date: '2025-10-12',
    categories: ['existence', 'meaning'],
    featured: true,
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Há uma ideia persistente de que só começamos a viver quando sabemos para onde vamos. Ela aparece em perguntas sobre planos, em conversas sobre trabalho, até no modo como falamos de afetos: queremos uma direção antes de nos permitirmos sentir. O resultado é uma espécie de adiamento. Guardamos a vida para quando a explicação chegar, como se a explicação fosse a porta de entrada. Mas as perguntas que realmente nos acompanham não se comportam assim. Elas não pedem uma resposta para se dissolverem; pedem companhia antes de pedirem solução.',
            fr: 'Il y a une idée tenace selon laquelle nous ne commençons à vivre que lorsque nous savons où nous allons. Elle apparaît dans les questions sur les projets, dans les conversations sur le travail, jusque dans notre manière de parler des liens : nous voulons une direction avant de nous autoriser à ressentir. Il en résulte une sorte de report. Nous gardons la vie pour le moment où l’explication arrivera, comme si l’explication était la porte d’entrée. Or les questions qui nous accompagnent vraiment ne se comportent pas ainsi. Elles ne demandent pas de réponse pour se dissoudre ; elles demandent compagnie avant de demander solution.',
          },
        },
        { type: 'h2', text: { pt: 'Uma pergunta não é um problema a resolver', fr: 'Une question n’est pas un problème à résoudre' } },
        {
          type: 'p',
          text: {
            pt: 'Escolher não saber é diferente de desistir de saber. A primeira atitude mantém a pergunta aberta e aceita que ela mude de forma com o tempo. A segunda fecha o assunto por cansaço. Confundir as duas é comum, porque ambas se parecem com silêncio. A distinção está no movimento: quem desistiu evita o tema; quem escolheu a incerteza continua a encontrá-lo nos lugares mais banais. Uma conversa na cozinha, um trajeto repetido, uma frase lida por acaso passam a ter um peso que antes não tinham.',
            fr: 'Choisir de ne pas savoir n’est pas renoncer à savoir. La première attitude maintient la question ouverte et accepte qu’elle change de forme avec le temps. La seconde clôt le sujet par fatigue. Les confondre est fréquent, car l’une et l’autre ressemblent à du silence. La distinction tient au mouvement : celui qui a renoncé évite le sujet ; celui qui a choisi l’incertitude continue de le rencontrer dans les lieux les plus banals. Une conversation dans la cuisine, un trajet répété, une phrase lue par hasard prennent alors un poids qu’ils n’avaient pas auparavant.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Um mapa completo seria tranquilizador e provavelmente inútil. Ele descreveria o terreno depois de o termos percorrido. A vida acontece sobretudo no momento em que o mapa ainda tem brancos. É aí que decidimos com informações insuficientes, que dizemos uma coisa que depois não reconhecemos, que mudamos de ideia sem aviso. Nada disto é uma falha de caráter. É a condição normal de quem não pode ver o próprio futuro e ainda assim tem de escolher o almoço, uma palavra, um caminho.',
            fr: 'Une carte complète serait rassurante et probablement inutile. Elle décrirait le terrain après que nous l’avons parcouru. La vie se joue surtout dans le moment où la carte comporte encore des blancs. C’est là que nous décidons avec des informations insuffisantes, que nous disons quelque chose que nous ne reconnaîtrons plus ensuite, que nous changeons d’avis sans prévenir. Rien de tout cela n’est une défaillance de caractère. C’est la condition ordinaire de quelqu’un qui ne peut pas voir son propre avenir et qui doit pourtant choisir un repas, un mot, un chemin.',
          },
        },
        { type: 'h2', text: { pt: 'Viver sem mapa completo', fr: 'Vivre sans carte complète' } },
        {
          type: 'p',
          text: {
            pt: 'Talvez a coragem de que falo não tenha nada de grandioso. Ela parece-se mais com a disposição de continuar a nomear o que se sente sem exigir que isso vire uma explicação estável. Dizer « não sei » numa conversa importante é um gesto pequeno, mas impede que uma certeza falsa ocupe o lugar da experiência. O desconforto que daí nasce é real. Nem todas as pessoas à nossa volta estão dispostas a ficar nesse desconforto connosco, e isso também precisa de ser dito sem ressentimento.',
            fr: 'Peut-être le courage dont je parle n’a-t-il rien de grandiose. Il ressemble plutôt à la disposition de continuer à nommer ce que l’on ressent sans exiger que cela devienne une explication stable. Dire « je ne sais pas » dans une conversation importante est un geste modeste, mais il empêche une certitude fausse de prendre la place de l’expérience. Le malaise qui en naît est réel. Toutes les personnes autour de nous ne sont pas disposées à rester dans ce malaise avec nous, et cela aussi doit être dit sans ressentiment.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Não termino com uma regra. Se houvesse uma, ela contradiria o que acabei de dizer. Fico com uma imagem: a de um caderno com páginas em branco no fim, não por negligência, mas porque o último capítulo ainda está a ser escrito. Não é uma metáfora consoladora. É apenas a descrição mais honesta que encontrei para um dia comum, em que seguimos em frente sem ter terminado a frase.',
            fr: 'Je ne termine pas avec une règle. S’il y en avait une, elle contredirait ce que je viens de dire. Je m’en tiens à une image : celle d’un cahier dont les dernières pages sont blanches, non par négligence, mais parce que le dernier chapitre est encore en train de s’écrire. Ce n’est pas une métaphore consolante. C’est seulement la description la plus honnête que j’aie trouvée pour une journée ordinaire, où nous avançons sans avoir achevé la phrase.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Há uma ideia persistente de que só começamos a viver quando sabemos para onde vamos. Ela aparece em perguntas sobre planos, em conversas sobre trabalho, até no modo como falamos de afetos: queremos uma direção antes de nos permitirmos sentir. O resultado é uma espécie de adiamento. Guardamos a vida para quando a explicação chegar, como se a explicação fosse a porta de entrada. Mas as perguntas que realmente nos acompanham não se comportam assim. Elas não pedem uma resposta para se dissolverem; pedem companhia antes de pedirem solução.',
            fr: 'Il y a une idée tenace selon laquelle nous ne commençons à vivre que lorsque nous savons où nous allons. Elle apparaît dans les questions sur les projets, dans les conversations sur le travail, jusque dans notre manière de parler des liens : nous voulons une direction avant de nous autoriser à ressentir. Il en résulte une sorte de report. Nous gardons la vie pour le moment où l’explication arrivera, comme si l’explication était la porte d’entrée. Or les questions qui nous accompagnent vraiment ne se comportent pas ainsi. Elles ne demandent pas de réponse pour se dissoudre ; elles demandent compagnie avant de demander solution.',
          },
        },
        { type: 'h2', text: { pt: 'Uma pergunta não é um problema a resolver', fr: 'Une question n’est pas un problème à résoudre' } },
        {
          type: 'p',
          text: {
            pt: 'Escolher não saber é diferente de desistir de saber. A primeira atitude mantém a pergunta aberta e aceita que ela mude de forma com o tempo. A segunda fecha o assunto por cansaço. Confundir as duas é comum, porque ambas se parecem com silêncio. A distinção está no movimento: quem desistiu evita o tema; quem escolheu a incerteza continua a encontrá-lo nos lugares mais banais. Uma conversa na cozinha, um trajeto repetido, uma frase lida por acaso passam a ter um peso que antes não tinham.',
            fr: 'Choisir de ne pas savoir n’est pas renoncer à savoir. La première attitude maintient la question ouverte et accepte qu’elle change de forme avec le temps. La seconde clôt le sujet par fatigue. Les confondre est fréquent, car l’une et l’autre ressemblent à du silence. La distinction tient au mouvement : celui qui a renoncé évite le sujet ; celui qui a choisi l’incertitude continue de le rencontrer dans les lieux les plus banals. Une conversation dans la cuisine, un trajet répété, une phrase lue par hasard prennent alors un poids qu’ils n’avaient pas auparavant.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Um mapa completo seria tranquilizador e provavelmente inútil. Ele descreveria o terreno depois de o termos percorrido. A vida acontece sobretudo no momento em que o mapa ainda tem brancos. É aí que decidimos com informações insuficientes, que dizemos uma coisa que depois não reconhecemos, que mudamos de ideia sem aviso. Nada disto é uma falha de caráter. É a condição normal de quem não pode ver o próprio futuro e ainda assim tem de escolher o almoço, uma palavra, um caminho.',
            fr: 'Une carte complète serait rassurante et probablement inutile. Elle décrirait le terrain après que nous l’avons parcouru. La vie se joue surtout dans le moment où la carte comporte encore des blancs. C’est là que nous décidons avec des informations insuffisantes, que nous disons quelque chose que nous ne reconnaîtrons plus ensuite, que nous changeons d’avis sans prévenir. Rien de tout cela n’est une défaillance de caractère. C’est la condition ordinaire de quelqu’un qui ne peut pas voir son propre avenir et qui doit pourtant choisir un repas, un mot, un chemin.',
          },
        },
        { type: 'h2', text: { pt: 'Viver sem mapa completo', fr: 'Vivre sans carte complète' } },
        {
          type: 'p',
          text: {
            pt: 'Talvez a coragem de que falo não tenha nada de grandioso. Ela parece-se mais com a disposição de continuar a nomear o que se sente sem exigir que isso vire uma explicação estável. Dizer « não sei » numa conversa importante é um gesto pequeno, mas impede que uma certeza falsa ocupe o lugar da experiência. O desconforto que daí nasce é real. Nem todas as pessoas à nossa volta estão dispostas a ficar nesse desconforto connosco, e isso também precisa de ser dito sem ressentimento.',
            fr: 'Peut-être le courage dont je parle n’a-t-il rien de grandiose. Il ressemble plutôt à la disposition de continuer à nommer ce que l’on ressent sans exiger que cela devienne une explication stable. Dire « je ne sais pas » dans une conversation importante est un geste modeste, mais il empêche une certitude fausse de prendre la place de l’expérience. Le malaise qui en naît est réel. Toutes les personnes autour de nous ne sont pas disposées à rester dans ce malaise avec nous, et cela aussi doit être dit sans ressentiment.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Não termino com uma regra. Se houvesse uma, ela contradiria o que acabei de dizer. Fico com uma imagem: a de um caderno com páginas em branco no fim, não por negligência, mas porque o último capítulo ainda está a ser escrito. Não é uma metáfora consoladora. É apenas a descrição mais honesta que encontrei para um dia comum, em que seguimos em frente sem ter terminado a frase.',
            fr: 'Je ne termine pas avec une règle. S’il y en avait une, elle contredirait ce que je viens de dire. Je m’en tiens à une image : celle d’un cahier dont les dernières pages sont blanches, non par négligence, mais parce que le dernier chapitre est encore en train de s’écrire. Ce n’est pas une métaphore consolante. C’est seulement la description la plus honnête que j’aie trouvée pour une journée ordinaire, où nous avançons sans avoir achevé la phrase.',
          },
        },
      ],
    },
  },
  {
    slug: 'what-we-do-with-hard-days',
    kind: 'journal',
    format: 'article',
    title: { pt: 'O que fazemos com os dias difíceis', fr: 'Ce que nous faisons des jours difficiles' },
    subtitle: {
      pt: 'Pequenas observações sobre descanso, limites e gentileza sem receita',
      fr: 'Petites observations sur le repos, les limites et la douceur sans recette',
    },
    summary: {
      pt: 'Um artigo sobre o que um dia difícil permite e o que não permite exigir de nós. Sem conselhos gerais, apenas uma descrição cuidadosa.',
      fr: 'Un article sur ce qu’une journée difficile permet et sur ce qu’elle ne permet pas d’exiger de nous. Sans conseils généraux, seulement une description attentive.',
    },
    image: 'concrete',
    date: '2026-02-08',
    categories: ['suffering', 'body'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Um dia difícil raramente começa com um anúncio. Ele chega através de pequenas alterações: uma mensagem que se lê duas vezes, uma escada que parece mais longa, um almoço que se come sem o sentir. A primeira reação costuma ser interpretativa — procurar a causa, nomear o erro, decidir o que fazer a seguir. Esta pressa é compreensível. Acontece que ela acrescenta uma segunda camada ao que já estava presente: além do cansaço, a obrigação de o compreender. Nem todo o dia difícil é um sintoma; por vezes é apenas um dia difícil.',
            fr: 'Une journée difficile ne s’annonce presque jamais. Elle arrive par de petites modifications : un message relu deux fois, un escalier qui semble plus long, un repas pris sans le goûter. La première réaction est souvent interprétative — chercher la cause, nommer l’erreur, décider quoi faire ensuite. Cette hâte est compréhensible. Elle ajoute pourtant une seconde couche à ce qui était déjà là : outre la fatigue, l’obligation de la comprendre. Toute journée difficile n’est pas un symptôme ; c’est parfois seulement une journée difficile.',
          },
        },
        { type: 'h2', text: { pt: 'O dia não pede uma explicação', fr: 'La journée ne demande pas d’explication' } },
        {
          type: 'p',
          text: {
            pt: 'Há uma diferença entre reduzir exigências e abandonar-se a elas. Reduzir é uma decisão concreta: responder a menos mensagens, comer alguma coisa, sair de casa por dez minutos, não discutir assuntos importantes à noite. Abandonar-se é outra coisa, e não deve ser confundido com descanso. Este artigo não propõe uma lista de remédios. Propõe apenas uma descrição: em dias assim, o corpo estabelece limites antes de a cabeça aceitá-los. O conflito entre os dois é frequentemente o que mais cansa.',
            fr: 'Il y a une différence entre réduire les exigences et s’y abandonner. Réduire est une décision concrète : répondre à moins de messages, manger quelque chose, sortir de chez soi dix minutes, ne pas discuter de sujets importants le soir. S’abandonner est autre chose, et ne doit pas être confondu avec du repos. Cet article ne propose pas une liste de remèdes. Il propose seulement une description : ces jours-là, le corps fixe des limites avant que la tête ne les accepte. Le conflit entre les deux est souvent ce qui fatigue le plus.',
          },
        },
        {
          type: 'note',
          text: {
            pt: 'O espoir não é terapia, diagnóstico nem serviço de emergência. Se o sofrimento se tornar difícil de suportar ou houver risco, contacte um profissional de saúde ou os serviços de emergência do seu país.',
            fr: 'espoir n’est ni une thérapie, ni un diagnostic, ni un service d’urgence. Si la souffrance devient difficile à supporter ou s’il y a un risque, contactez un professionnel de santé ou les services d’urgence de votre pays.',
          },
        },
        { type: 'h2', text: { pt: 'O que é possível baixar', fr: 'Ce qu’on peut baisser' } },
        {
          type: 'p',
          text: {
            pt: 'O que chamamos de limite nem sempre é uma parede. Por vezes é uma questão de horário: certas conversas só são possíveis de manhã, e insisti-las à noite é pedir ao corpo que trabalhe contra si. Outras vezes é uma questão de tom: uma frase dita com menos certeza pode ser mais verdadeira do que uma afirmação categórica. Estes ajustes não resolvem o que pesa. Tornam apenas o peso suportável durante mais algum tempo, que é uma forma modesta de cuidar de si sem transformar o cuidado numa meta.',
            fr: 'Ce que nous appelons limite n’est pas toujours un mur. Parfois, c’est une question d’heure : certaines conversations ne sont possibles que le matin, et les poursuivre le soir revient à demander au corps de travailler contre lui. D’autres fois, c’est une question de ton : une phrase dite avec moins de certitude peut être plus vraie qu’une affirmation catégorique. Ces ajustements ne résolvent pas ce qui pèse. Ils rendent seulement le poids supportable un peu plus longtemps, ce qui est une manière modeste de prendre soin de soi sans transformer le soin en objectif.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Falar de dias difíceis sem receitas deixa um espaço que pode parecer insuficiente. É melhor, no entanto, do que prometer uma saída que não conhecemos. A gentileza de que se fala aqui não é um elogio nem uma atitude decorativa: é a decisão de não acrescentar uma acusação ao cansaço. Quando o dia termina, talvez reste muito pouco para dizer. Esse pouco pode ser suficiente. Não é preciso transformá-lo em lição, nem levá-lo para o dia seguinte como prova de alguma coisa.',
            fr: 'Parler des jours difficiles sans recettes laisse un espace qui peut sembler insuffisant. Il vaut mieux pourtant que promettre une issue que nous ne connaissons pas. La douceur dont il est question ici n’est ni un compliment ni une attitude décorative : c’est la décision de ne pas ajouter une accusation à la fatigue. Lorsque la journée se termine, il reste peut-être très peu à dire. Ce peu peut suffire. Il n’est pas nécessaire d’en faire une leçon, ni de l’emporter dans la journée suivante comme la preuve de quoi que ce soit.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Um dia difícil raramente começa com um anúncio. Ele chega através de pequenas alterações: uma mensagem que se lê duas vezes, uma escada que parece mais longa, um almoço que se come sem o sentir. A primeira reação costuma ser interpretativa — procurar a causa, nomear o erro, decidir o que fazer a seguir. Esta pressa é compreensível. Acontece que ela acrescenta uma segunda camada ao que já estava presente: além do cansaço, a obrigação de o compreender. Nem todo o dia difícil é um sintoma; por vezes é apenas um dia difícil.',
            fr: 'Une journée difficile ne s’annonce presque jamais. Elle arrive par de petites modifications : un message relu deux fois, un escalier qui semble plus long, un repas pris sans le goûter. La première réaction est souvent interprétative — chercher la cause, nommer l’erreur, décider quoi faire ensuite. Cette hâte est compréhensible. Elle ajoute pourtant une seconde couche à ce qui était déjà là : outre la fatigue, l’obligation de la comprendre. Toute journée difficile n’est pas un symptôme ; c’est parfois seulement une journée difficile.',
          },
        },
        { type: 'h2', text: { pt: 'O dia não pede uma explicação', fr: 'La journée ne demande pas d’explication' } },
        {
          type: 'p',
          text: {
            pt: 'Há uma diferença entre reduzir exigências e abandonar-se a elas. Reduzir é uma decisão concreta: responder a menos mensagens, comer alguma coisa, sair de casa por dez minutos, não discutir assuntos importantes à noite. Abandonar-se é outra coisa, e não deve ser confundido com descanso. Este artigo não propõe uma lista de remédios. Propõe apenas uma descrição: em dias assim, o corpo estabelece limites antes de a cabeça aceitá-los. O conflito entre os dois é frequentemente o que mais cansa.',
            fr: 'Il y a une différence entre réduire les exigences et s’y abandonner. Réduire est une décision concrète : répondre à moins de messages, manger quelque chose, sortir de chez soi dix minutes, ne pas discuter de sujets importants le soir. S’abandonner est autre chose, et ne doit pas être confondu avec du repos. Cet article ne propose pas une liste de remèdes. Il propose seulement une description : ces jours-là, le corps fixe des limites avant que la tête ne les accepte. Le conflit entre les deux est souvent ce qui fatigue le plus.',
          },
        },
        {
          type: 'note',
          text: {
            pt: 'O espoir não é terapia, diagnóstico nem serviço de emergência. Se o sofrimento se tornar difícil de suportar ou houver risco, contacte um profissional de saúde ou os serviços de emergência do seu país.',
            fr: 'espoir n’est ni une thérapie, ni un diagnostic, ni un service d’urgence. Si la souffrance devient difficile à supporter ou s’il y a un risque, contactez un professionnel de santé ou les services d’urgence de votre pays.',
          },
        },
        { type: 'h2', text: { pt: 'O que é possível baixar', fr: 'Ce qu’on peut baisser' } },
        {
          type: 'p',
          text: {
            pt: 'O que chamamos de limite nem sempre é uma parede. Por vezes é uma questão de horário: certas conversas só são possíveis de manhã, e insisti-las à noite é pedir ao corpo que trabalhe contra si. Outras vezes é uma questão de tom: uma frase dita com menos certeza pode ser mais verdadeira do que uma afirmação categórica. Estes ajustes não resolvem o que pesa. Tornam apenas o peso suportável durante mais algum tempo, que é uma forma modesta de cuidar de si sem transformar o cuidado numa meta.',
            fr: 'Ce que nous appelons limite n’est pas toujours un mur. Parfois, c’est une question d’heure : certaines conversations ne sont possibles que le matin, et les poursuivre le soir revient à demander au corps de travailler contre lui. D’autres fois, c’est une question de ton : une phrase dite avec moins de certitude peut être plus vraie qu’une affirmation catégorique. Ces ajustements ne résolvent pas ce qui pèse. Ils rendent seulement le poids supportable un peu plus longtemps, ce qui est une manière modeste de prendre soin de soi sans transformer le soin en objectif.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Falar de dias difíceis sem receitas deixa um espaço que pode parecer insuficiente. É melhor, no entanto, do que prometer uma saída que não conhecemos. A gentileza de que se fala aqui não é um elogio nem uma atitude decorativa: é a decisão de não acrescentar uma acusação ao cansaço. Quando o dia termina, talvez reste muito pouco para dizer. Esse pouco pode ser suficiente. Não é preciso transformá-lo em lição, nem levá-lo para o dia seguinte como prova de alguma coisa.',
            fr: 'Parler des jours difficiles sans recettes laisse un espace qui peut sembler insuffisant. Il vaut mieux pourtant que promettre une issue que nous ne connaissons pas. La douceur dont il est question ici n’est ni un compliment ni une attitude décorative : c’est la décision de ne pas ajouter une accusation à la fatigue. Lorsque la journée se termine, il reste peut-être très peu à dire. Ce peu peut suffire. Il n’est pas nécessaire d’en faire une leçon, ni de l’emporter dans la journée suivante comme la preuve de quoi que ce soit.',
          },
        },
      ],
    },
  },
  {
    slug: 'a-phrase-in-the-margin',
    kind: 'journal',
    format: 'note',
    title: { pt: 'Uma frase anotada à margem', fr: 'Une phrase notée en marge' },
    subtitle: {
      pt: 'O que acontece quando escrevemos para voltar, não para publicar',
      fr: 'Ce qui se passe lorsque nous écrivons pour revenir, non pour publier',
    },
    summary: {
      pt: 'Uma nota sobre escrita privada: o valor de uma frase incompleta, de uma rasura e de um caderno que ninguém precisa de ler.',
      fr: 'Une note sur l’écriture privée : la valeur d’une phrase inachevée, d’une rature et d’un cahier que personne n’a besoin de lire.',
    },
    image: 'pages',
    date: '2026-04-27',
    categories: ['language', 'memory'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Anotei uma frase à margem de um livro e depois esqueci por que razão a tinha anotado. A frase continuava lá, com a sua caligrafia desigual, e era ela que me devia dizer alguma coisa. Não disse. Ainda assim, ao encontrá-la, reconheci o estado em que a escrevera. A escrita privada funciona assim: não guarda conclusões, guarda vestígios de um modo de estar. Um caderno com rasuras é menos confiável do que um texto acabado e, por isso mesmo, mais próximo do que aconteceu.',
            fr: 'J’ai noté une phrase dans la marge d’un livre, puis j’ai oublié pourquoi je l’avais notée. La phrase était toujours là, avec son écriture inégale, et c’était à elle de me dire quelque chose. Elle n’a rien dit. Pourtant, en la retrouvant, j’ai reconnu l’état dans lequel je l’avais écrite. L’écriture privée fonctionne ainsi : elle ne garde pas des conclusions, elle garde des traces d’une manière d’être. Un carnet raturé est moins fiable qu’un texte achevé et, précisément pour cela, plus proche de ce qui s’est passé.',
          },
        },
        { type: 'h2', text: { pt: 'Escrever para voltar', fr: 'Écrire pour revenir' } },
        {
          type: 'p',
          text: {
            pt: 'Escrever sem destinatário muda a frase. Ela não precisa de ser educada, nem clara para outra pessoa, nem defensável. Pode ficar suspensa, com um verbo a menos, porque o seu leitor é aquele que a escreveu e que já sabe o que faltava. Este é um dos poucos lugares onde a inconsistência não precisa de ser corrigida. Uma nota incompleta não é um rascunho de alguma coisa maior; é uma forma de fixar o que na altura não cabia numa ideia inteira.',
            fr: 'Écrire sans destinataire change la phrase. Elle n’a pas besoin d’être polie, ni claire pour quelqu’un d’autre, ni défendable. Elle peut rester suspendue, avec un verbe en moins, parce que son lecteur est celui qui l’a écrite et qui sait déjà ce qui manquait. C’est l’un des rares endroits où l’incohérence n’a pas besoin d’être corrigée. Une note incomplète n’est pas un brouillon de quelque chose de plus grand ; c’est une manière de fixer ce qui, à ce moment-là, ne tenait pas dans une idée entière.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Há frases que ficam abertas porque a situação também ficou. Escrevê-las não é uma maneira de fechar a situação à força; é dar-lhe um lugar onde ela possa repousar sem ser resolvida. Voltar a essas notas meses depois é estranho: reconhecemos a letra mas não o humor. Por vezes há uma frase que agora nos parece excessiva, outra que diz menos do que gostaríamos. Nenhuma das duas está errada. Estão apenas separadas pelo tempo que passou entre a mão e o olhar.',
            fr: 'Il y a des phrases qui restent ouvertes parce que la situation est restée ouverte elle aussi. Les écrire n’est pas une manière de clore la situation de force ; c’est lui donner un lieu où elle peut reposer sans être résolue. Revenir à ces notes des mois plus tard est étrange : nous reconnaissons l’écriture mais pas l’humeur. Parfois une phrase nous paraît excessive aujourd’hui, une autre dit moins que nous ne le voudrions. Aucune des deux n’a tort. Elles sont seulement séparées par le temps écoulé entre la main et le regard.',
          },
        },
        { type: 'h2', text: { pt: 'A frase que não fecha', fr: 'La phrase qui ne se ferme pas' } },
        {
          type: 'p',
          text: {
            pt: 'Talvez o valor destas notas esteja justamente na sua falta de utilidade. Não servem para provar nada, não formam um argumento, não pedem ser publicadas. Servem apenas para que um dia, ao folhear o caderno, nos demos conta de que estivemos ali. Não é uma memória exata, é um encontro com uma versão de nós que não sabia o que sabemos agora. Esse encontro não precisa de comentário.',
            fr: 'Peut-être la valeur de ces notes tient-elle justement à leur inutilité. Elles ne servent pas à prouver quoi que ce soit, elles ne forment pas un argument, elles ne demandent pas à être publiées. Elles servent seulement à ce qu’un jour, en feuilletant le carnet, nous nous rendions compte que nous étions là. Ce n’est pas une mémoire exacte, c’est une rencontre avec une version de nous qui ignorait ce que nous savons maintenant. Cette rencontre n’a pas besoin de commentaire.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Deixei a frase onde estava, sem acrescentar nada. O livro segue com a margem marcada, e daqui a meses talvez eu não saiba outra vez o que quis dizer. Ainda bem, talvez. Não a corrigi para a tornar mais clara; corrigi-la seria trocar o que aconteceu pelo que agora me apetecia ter dito. Uma nota que se resiste a explicar continua a ter uma vida própria, pequena e teimosa: a de ter sido suficiente no momento em que foi escrita.',
            fr: 'J’ai laissé la phrase où elle était, sans rien ajouter. Le livre poursuit sa vie avec la marge marquée, et dans quelques mois je ne saurai peut-être plus ce que je voulais dire. Tant mieux, peut-être. Une note qui résiste à l’explication continue d’avoir une vie propre, petite et entêtée : celle d’avoir suffi au moment où elle a été écrite.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Anotei uma frase à margem de um livro e depois esqueci por que razão a tinha anotado. A frase continuava lá, com a sua caligrafia desigual, e era ela que me devia dizer alguma coisa. Não disse. Ainda assim, ao encontrá-la, reconheci o estado em que a escrevera. A escrita privada funciona assim: não guarda conclusões, guarda vestígios de um modo de estar. Um caderno com rasuras é menos confiável do que um texto acabado e, por isso mesmo, mais próximo do que aconteceu.',
            fr: 'J’ai noté une phrase dans la marge d’un livre, puis j’ai oublié pourquoi je l’avais notée. La phrase était toujours là, avec son écriture inégale, et c’était à elle de me dire quelque chose. Elle n’a rien dit. Pourtant, en la retrouvant, j’ai reconnu l’état dans lequel je l’avais écrite. L’écriture privée fonctionne ainsi : elle ne garde pas des conclusions, elle garde des traces d’une manière d’être. Un carnet raturé est moins fiable qu’un texte achevé et, précisément pour cela, plus proche de ce qui s’est passé.',
          },
        },
        { type: 'h2', text: { pt: 'Escrever para voltar', fr: 'Écrire pour revenir' } },
        {
          type: 'p',
          text: {
            pt: 'Escrever sem destinatário muda a frase. Ela não precisa de ser educada, nem clara para outra pessoa, nem defensável. Pode ficar suspensa, com um verbo a menos, porque o seu leitor é aquele que a escreveu e que já sabe o que faltava. Este é um dos poucos lugares onde a inconsistência não precisa de ser corrigida. Uma nota incompleta não é um rascunho de alguma coisa maior; é uma forma de fixar o que na altura não cabia numa ideia inteira.',
            fr: 'Écrire sans destinataire change la phrase. Elle n’a pas besoin d’être polie, ni claire pour quelqu’un d’autre, ni défendable. Elle peut rester suspendue, avec un verbe en moins, parce que son lecteur est celui qui l’a écrite et qui sait déjà ce qui manquait. C’est l’un des rares endroits où l’incohérence n’a pas besoin d’être corrigée. Une note incomplète n’est pas un brouillon de quelque chose de plus grand ; c’est une manière de fixer ce qui, à ce moment-là, ne tenait pas dans une idée entière.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Há frases que ficam abertas porque a situação também ficou. Escrevê-las não é uma maneira de fechar a situação à força; é dar-lhe um lugar onde ela possa repousar sem ser resolvida. Voltar a essas notas meses depois é estranho: reconhecemos a letra mas não o humor. Por vezes há uma frase que agora nos parece excessiva, outra que diz menos do que gostaríamos. Nenhuma das duas está errada. Estão apenas separadas pelo tempo que passou entre a mão e o olhar.',
            fr: 'Il y a des phrases qui restent ouvertes parce que la situation est restée ouverte elle aussi. Les écrire n’est pas une manière de clore la situation de force ; c’est lui donner un lieu où elle peut reposer sans être résolue. Revenir à ces notes des mois plus tard est étrange : nous reconnaissons l’écriture mais pas l’humeur. Parfois une phrase nous paraît excessive aujourd’hui, une autre dit moins que nous ne le voudrions. Aucune des deux n’a tort. Elles sont seulement séparées par le temps écoulé entre la main et le regard.',
          },
        },
        { type: 'h2', text: { pt: 'A frase que não fecha', fr: 'La phrase qui ne se ferme pas' } },
        {
          type: 'p',
          text: {
            pt: 'Talvez o valor destas notas esteja justamente na sua falta de utilidade. Não servem para provar nada, não formam um argumento, não pedem ser publicadas. Servem apenas para que um dia, ao folhear o caderno, nos demos conta de que estivemos ali. Não é uma memória exata, é um encontro com uma versão de nós que não sabia o que sabemos agora. Esse encontro não precisa de comentário.',
            fr: 'Peut-être la valeur de ces notes tient-elle justement à leur inutilité. Elles ne servent pas à prouver quoi que ce soit, elles ne forment pas un argument, elles ne demandent pas à être publiées. Elles servent seulement à ce qu’un jour, en feuilletant le carnet, nous nous rendions compte que nous étions là. Ce n’est pas une mémoire exacte, c’est une rencontre avec une version de nous qui ignorait ce que nous savons maintenant. Cette rencontre n’a pas besoin de commentaire.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Deixei a frase onde estava, sem acrescentar nada. O livro segue com a margem marcada, e daqui a meses talvez eu não saiba outra vez o que quis dizer. Ainda bem, talvez. Não a corrigi para a tornar mais clara; corrigi-la seria trocar o que aconteceu pelo que agora me apetecia ter dito. Uma nota que se resiste a explicar continua a ter uma vida própria, pequena e teimosa: a de ter sido suficiente no momento em que foi escrita.',
            fr: 'J’ai laissé la phrase où elle était, sans rien ajouter. Le livre poursuit sa vie avec la marge marquée, et dans quelques mois je ne saurai peut-être plus ce que je voulais dire. Tant mieux, peut-être. Une note qui résiste à l’explication continue d’avoir une vie propre, petite et entêtée : celle d’avoir suffi au moment où elle a été écrite.',
          },
        },
      ],
    },
  },
  {
    slug: 'slowness-as-a-category',
    kind: 'journal',
    format: 'analysis',
    title: { pt: 'A lentidão como categoria', fr: 'La lenteur comme catégorie' },
    subtitle: {
      pt: 'Nem toda pressa é pressa: algumas são apenas medo de ficar',
      fr: 'Tout empressement n’est pas empressement : certains sont seulement la peur de rester',
    },
    summary: {
      pt: 'Uma análise sobre o ritmo, a atenção e a diferença entre demorar e desperdiçar.',
      fr: 'Une analyse sur le rythme, l’attention et la différence entre prendre son temps et le perdre.',
    },
    image: 'water',
    date: '2026-06-19',
    categories: ['time', 'consciousness'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'A lentidão é frequentemente tratada como um atraso: algo que acontece quando não se consegue acompanhar o ritmo. Esta leitura é demasiado simples. Há uma lentidão que é apenas esgotamento e outra que resulta de uma decisão sobre o modo de olhar. A primeira não escolhe nada; a segunda escolhe permanecer mais tempo junto do que está à frente. A análise que se segue não pretende elogiar uma nem condenar a outra. Pretende apenas mostrar que o vocabulário disponível é pobre e que essa pobreza nos faz confundir experiências diferentes.',
            fr: 'La lenteur est souvent traitée comme un retard : quelque chose qui arrive lorsqu’on ne parvient pas à suivre le rythme. Cette lecture est trop simple. Il y a une lenteur qui n’est que de l’épuisement et une autre qui résulte d’une décision sur la manière de regarder. La première ne choisit rien ; la seconde choisit de rester plus longtemps près de ce qui est devant elle. L’analyse qui suit ne prétend louer l’une ni condamner l’autre. Elle veut seulement montrer que le vocabulaire disponible est pauvre et que cette pauvreté nous fait confondre des expériences différentes.',
          },
        },
        { type: 'h2', text: { pt: 'Pressa e duração', fr: 'Hâte et durée' } },
        {
          type: 'p',
          text: {
            pt: 'Quando dizemos que alguém é lento, podemos estar a falar de duas coisas incompatíveis. Num caso, a pessoa não acompanha o que é pedido e isso cria um problema prático. Noutro, a pessoa recusa dar uma resposta antes de ter compreendido a pergunta, e isso cria um problema de expectativa. O primeiro é um limite; o segundo é uma posição. Tratá-los como o mesmo fenómeno leva a conselhos que não servem: pedir pressa a quem precisa de tempo é tão inútil como pedir tempo a quem já não o tem.',
            fr: 'Lorsque nous disons de quelqu’un qu’il est lent, nous pouvons parler de deux choses incompatibles. Dans un cas, la personne ne suit pas ce qui est demandé et cela crée un problème pratique. Dans l’autre, elle refuse de répondre avant d’avoir compris la question et cela crée un problème d’attente. Le premier est une limite ; le second est une position. Les traiter comme le même phénomène conduit à des conseils inutiles : demander de la hâte à qui a besoin de temps est aussi vain que demander du temps à qui n’en a plus.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'A água sobre a pedra não faz nada de útil e, no entanto, não parece apressada. Esta comparação é tentadora mas enganosa: a água não escolhe nada. Serve apenas para deslocar a pergunta. O que é que chamamos de perda de tempo? Na maior parte dos casos, chamamos perda ao tempo que não produziu algo reconhecível. Um passeio sem destino, uma conversa que não mudou nada, uma tarde de chuva na janela. O critério é de contabilidade, não de experiência.',
            fr: 'L’eau sur la pierre ne fait rien d’utile et pourtant ne semble pas pressée. Cette comparaison est tentante mais trompeuse : l’eau ne choisit rien. Elle sert seulement à déplacer la question. Qu’appelons-nous perte de temps ? Dans la plupart des cas, nous appelons perte le temps qui n’a rien produit de reconnaissable. Une promenade sans destination, une conversation qui n’a rien changé, un après-midi de pluie à la fenêtre. Le critère est comptable, non expérientiel.',
          },
        },
        { type: 'h2', text: { pt: 'Demorar não é desperdiçar', fr: 'Prendre son temps n’est pas le perdre' } },
        {
          type: 'p',
          text: {
            pt: 'Há uma objeção razoável: nem todo o tempo não produtivo é escolhido, e há pessoas para quem a lentidão é imposta por circunstâncias que não deveriam ser romantizadas. A objeção é justa. Não se trata de transformar a espera forçada numa virtude. Trata-se de separar duas perguntas que costumam vir juntas: como usamos o tempo que temos e quem decide o ritmo desse uso. A primeira é pessoal; a segunda é frequentemente social. Confundi-las é uma forma de pedir às pessoas que resolvam sozinhas o que não criaram.',
            fr: 'Il y a une objection raisonnable : tout temps non productif n’est pas choisi, et pour certaines personnes la lenteur est imposée par des circonstances qu’il ne faudrait pas romantiser. L’objection est juste. Il ne s’agit pas de transformer l’attente forcée en vertu. Il s’agit de séparer deux questions qui viennent habituellement ensemble : comment nous utilisons le temps dont nous disposons et qui décide du rythme de cet usage. La première est personnelle ; la seconde est souvent sociale. Les confondre revient à demander aux gens de résoudre seuls ce qu’ils n’ont pas créé.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Não proponho uma conclusão sobre qual ritmo é melhor. A água continua a passar sobre a pedra, e nós continuamos a medir os dias por aquilo que deles conseguimos mostrar. Algumas pessoas precisam de pressa para não se perderem; outras precisam de demora para não se ausentarem. Nenhuma das duas está a resolver uma equação. Entre as duas medidas há um intervalo que nenhuma calcula. Talvez baste reparar nele quando aparece, sem lhe dar um nome definitivo.',
            fr: 'Je ne propose pas de conclusion sur le meilleur rythme. L’eau continue de passer sur la pierre, et nous continuons à mesurer les jours à ce que nous pouvons en montrer. Certaines personnes ont besoin de hâte pour ne pas se perdre ; d’autres ont besoin de lenteur pour ne pas s’absenter. Aucune des deux ne résout une équation. Entre les deux mesures subsiste un intervalle qu’aucune ne calcule. Il suffit peut-être de le remarquer lorsqu’il apparaît, sans lui donner de nom définitif.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'A lentidão é frequentemente tratada como um atraso: algo que acontece quando não se consegue acompanhar o ritmo. Esta leitura é demasiado simples. Há uma lentidão que é apenas esgotamento e outra que resulta de uma decisão sobre o modo de olhar. A primeira não escolhe nada; a segunda escolhe permanecer mais tempo junto do que está à frente. A análise que se segue não pretende elogiar uma nem condenar a outra. Pretende apenas mostrar que o vocabulário disponível é pobre e que essa pobreza nos faz confundir experiências diferentes.',
            fr: 'La lenteur est souvent traitée comme un retard : quelque chose qui arrive lorsqu’on ne parvient pas à suivre le rythme. Cette lecture est trop simple. Il y a une lenteur qui n’est que de l’épuisement et une autre qui résulte d’une décision sur la manière de regarder. La première ne choisit rien ; la seconde choisit de rester plus longtemps près de ce qui est devant elle. L’analyse qui suit ne prétend louer l’une ni condamner l’autre. Elle veut seulement montrer que le vocabulaire disponible est pauvre et que cette pauvreté nous fait confondre des expériences différentes.',
          },
        },
        { type: 'h2', text: { pt: 'Pressa e duração', fr: 'Hâte et durée' } },
        {
          type: 'p',
          text: {
            pt: 'Quando dizemos que alguém é lento, podemos estar a falar de duas coisas incompatíveis. Num caso, a pessoa não acompanha o que é pedido e isso cria um problema prático. Noutro, a pessoa recusa dar uma resposta antes de ter compreendido a pergunta, e isso cria um problema de expectativa. O primeiro é um limite; o segundo é uma posição. Tratá-los como o mesmo fenómeno leva a conselhos que não servem: pedir pressa a quem precisa de tempo é tão inútil como pedir tempo a quem já não o tem.',
            fr: 'Lorsque nous disons de quelqu’un qu’il est lent, nous pouvons parler de deux choses incompatibles. Dans un cas, la personne ne suit pas ce qui est demandé et cela crée un problème pratique. Dans l’autre, elle refuse de répondre avant d’avoir compris la question et cela crée un problème d’attente. Le premier est une limite ; le second est une position. Les traiter comme le même phénomène conduit à des conseils inutiles : demander de la hâte à qui a besoin de temps est aussi vain que demander du temps à qui n’en a plus.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'A água sobre a pedra não faz nada de útil e, no entanto, não parece apressada. Esta comparação é tentadora mas enganosa: a água não escolhe nada. Serve apenas para deslocar a pergunta. O que é que chamamos de perda de tempo? Na maior parte dos casos, chamamos perda ao tempo que não produziu algo reconhecível. Um passeio sem destino, uma conversa que não mudou nada, uma tarde de chuva na janela. O critério é de contabilidade, não de experiência.',
            fr: 'L’eau sur la pierre ne fait rien d’utile et pourtant ne semble pas pressée. Cette comparaison est tentante mais trompeuse : l’eau ne choisit rien. Elle sert seulement à déplacer la question. Qu’appelons-nous perte de temps ? Dans la plupart des cas, nous appelons perte le temps qui n’a rien produit de reconnaissable. Une promenade sans destination, une conversation qui n’a rien changé, un après-midi de pluie à la fenêtre. Le critère est comptable, non expérientiel.',
          },
        },
        { type: 'h2', text: { pt: 'Demorar não é desperdiçar', fr: 'Prendre son temps n’est pas le perdre' } },
        {
          type: 'p',
          text: {
            pt: 'Há uma objeção razoável: nem todo o tempo não produtivo é escolhido, e há pessoas para quem a lentidão é imposta por circunstâncias que não deveriam ser romantizadas. A objeção é justa. Não se trata de transformar a espera forçada numa virtude. Trata-se de separar duas perguntas que costumam vir juntas: como usamos o tempo que temos e quem decide o ritmo desse uso. A primeira é pessoal; a segunda é frequentemente social. Confundi-las é uma forma de pedir às pessoas que resolvam sozinhas o que não criaram.',
            fr: 'Il y a une objection raisonnable : tout temps non productif n’est pas choisi, et pour certaines personnes la lenteur est imposée par des circonstances qu’il ne faudrait pas romantiser. L’objection est juste. Il ne s’agit pas de transformer l’attente forcée en vertu. Il s’agit de séparer deux questions qui viennent habituellement ensemble : comment nous utilisons le temps dont nous disposons et qui décide du rythme de cet usage. La première est personnelle ; la seconde est souvent sociale. Les confondre revient à demander aux gens de résoudre seuls ce qu’ils n’ont pas créé.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Não proponho uma conclusão sobre qual ritmo é melhor. A água continua a passar sobre a pedra, e nós continuamos a medir os dias por aquilo que deles conseguimos mostrar. Algumas pessoas precisam de pressa para não se perderem; outras precisam de demora para não se ausentarem. Nenhuma das duas está a resolver uma equação. Entre as duas medidas há um intervalo que nenhuma calcula. Talvez baste reparar nele quando aparece, sem lhe dar um nome definitivo.',
            fr: 'Je ne propose pas de conclusion sur le meilleur rythme. L’eau continue de passer sur la pierre, et nous continuons à mesurer les jours à ce que nous pouvons en montrer. Certaines personnes ont besoin de hâte pour ne pas se perdre ; d’autres ont besoin de lenteur pour ne pas s’absenter. Aucune des deux ne résout une équation. Entre les deux mesures subsiste un intervalle qu’aucune ne calcule. Il suffit peut-être de le remarquer lorsqu’il apparaît, sans lui donner de nom définitif.',
          },
        },
      ],
    },
  },
  {
    slug: 'the-body-also-remembers',
    kind: 'journal',
    format: 'essay',
    title: { pt: 'O corpo também se lembra', fr: 'Le corps se souvient aussi' },
    subtitle: {
      pt: 'Sobre posturas, caminhos e uma memória que não pede palavras',
      fr: 'Des postures, des trajets et une mémoire qui ne demande pas de mots',
    },
    summary: {
      pt: 'Algumas lembranças chegam como jeito de sentar ou de segurar uma xícara. Este ensaio olha para essa memória sem a traduzir de imediato.',
      fr: 'Certains souvenirs arrivent comme une manière de s’asseoir ou de tenir une tasse. Cet essai regarde cette mémoire sans la traduire aussitôt.',
    },
    image: 'forest',
    date: '2026-10-05',
    categories: ['body', 'memory'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Há lembranças que não têm imagem. Não me refiro a uma fotografia que falta, mas a um tipo de recordação que não se apresenta como cena. Ela aparece quando me sento de certa maneira numa cadeira, quando seguro uma xícara com as duas mãos, quando desço um degrau que não é o da casa onde vivo. O corpo sabe antes de a memória decidir se aquilo é importante. Durante muito tempo tratei estas reações como detalhes sem interesse. Agora parecem-me uma das formas mais honestas de voltar.',
            fr: 'Il existe des souvenirs sans image. Je ne parle pas d’une photographie manquante, mais d’un type de rappel qui ne se présente pas comme une scène. Il apparaît lorsque je m’assois d’une certaine manière sur une chaise, lorsque je tiens une tasse à deux mains, lorsque je descends une marche qui n’est pas celle de chez moi. Le corps sait avant que la mémoire ne décide si cela compte. Longtemps, j’ai traité ces réactions comme des détails sans intérêt. Elles me semblent aujourd’hui l’une des manières les plus honnêtes de revenir.',
          },
        },
        { type: 'h2', text: { pt: 'Memória sem cena', fr: 'Mémoire sans scène' } },
        {
          type: 'p',
          text: {
            pt: 'Quando contamos uma memória, somos obrigados a escolher um começo e um fim. O corpo não faz isso. Ele responde a uma semelhança de peso, de temperatura, de distância, sem perguntar pelo enredo. É por isso que certas lembranças se deslocam: uma postura antiga pode aparecer numa situação completamente diferente, e o desconforto que sentimos não corresponde ao que está à nossa frente. Não é um erro de percepção. É uma memória que não pediu para ser traduzida em palavras e que, por isso, chega sem explicação.',
            fr: 'Lorsque nous racontons un souvenir, nous sommes tenus de choisir un début et une fin. Le corps ne fait pas cela. Il répond à une ressemblance de poids, de température, de distance, sans demander l’intrigue. C’est pourquoi certains souvenirs se déplacent : une ancienne posture peut apparaître dans une situation complètement différente, et le malaise que nous éprouvons ne correspond pas à ce qui est devant nous. Ce n’est pas une erreur de perception. C’est une mémoire qui n’a pas demandé à être traduite en mots et qui, pour cela, arrive sans explication.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Este tipo de memória não é necessariamente agradável, e não devemos tratá-lo como um tesouro. Ele guarda também o que foi repetido sem ser escolhido: um modo de baixar os olhos numa discussão, uma contração ao ouvir determinado tom de voz. Reconhecer estes padrões não é o mesmo que lhes dar uma causa, e menos ainda uma solução. É apenas aceitar que a história de alguém não cabe inteiramente no que essa pessoa consegue narrar. Há uma parte que se mantém no gesto.',
            fr: 'Ce type de mémoire n’est pas nécessairement agréable, et nous ne devons pas la traiter comme un trésor. Elle garde aussi ce qui a été répété sans être choisi : une manière de baisser les yeux pendant une dispute, une contraction à un certain ton de voix. Reconnaître ces schémas ne revient pas à leur donner une cause, et encore moins une solution. C’est seulement accepter que l’histoire de quelqu’un ne tienne pas entièrement dans ce que cette personne parvient à raconter. Une partie demeure dans le geste.',
          },
        },
        { type: 'h2', text: { pt: 'O que o corpo guarda', fr: 'Ce que le corps garde' } },
        {
          type: 'p',
          text: {
            pt: 'Escrever sobre isto tem um limite. Assim que transformo a postura numa frase, ela perde alguma coisa da sua forma. A escrita é uma tradução, e como toda a tradução favorece certos aspectos e abandona outros. Ainda assim, escrever não é inútil: ao procurar palavras, reparo no que antes atravessava sem ser notado. O objetivo não é fixar a memória, mas tornar visível o facto de que ela esteve presente. Há uma diferença entre compreender e simplesmente reconhecer, e nem tudo precisa de passar da segunda à primeira.',
            fr: 'Écrire à ce sujet a une limite. Dès que je transforme la posture en phrase, elle perd quelque chose de sa forme. L’écriture est une traduction et, comme toute traduction, elle privilégie certains aspects et en abandonne d’autres. Pourtant, écrire n’est pas inutile : en cherchant les mots, je remarque ce qui traversait sans être remarqué. Le but n’est pas de fixer le souvenir, mais de rendre visible qu’il était là. Il y a une différence entre comprendre et simplement reconnaître, et tout ne doit pas passer de la seconde à la première.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Quando caminho entre árvores, continuo a apanhar-me a reconhecer um jeito de pôr o pé que não é inteiramente meu. Não o analiso. Não lhe peço uma história. Tento segui-lo sem o transformar em prova de nada. Às vezes, ele nem chega a ser uma lembrança: é só um jeito de estar. Fica ali, com o cheiro da terra húmida e a luz baixa, como uma frase que o corpo disse antes de eu saber escutar.',
            fr: 'Lorsque je marche entre les arbres, je continue à me surprendre à reconnaître une manière de poser le pied qui n’est pas entièrement la mienne. Je ne l’analyse pas. Je ne lui demande pas d’histoire. Elle reste là, avec l’odeur de la terre humide et la lumière basse, comme une phrase que le corps a dite avant que je sache écouter.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Há lembranças que não têm imagem. Não me refiro a uma fotografia que falta, mas a um tipo de recordação que não se apresenta como cena. Ela aparece quando me sento de certa maneira numa cadeira, quando seguro uma xícara com as duas mãos, quando desço um degrau que não é o da casa onde vivo. O corpo sabe antes de a memória decidir se aquilo é importante. Durante muito tempo tratei estas reações como detalhes sem interesse. Agora parecem-me uma das formas mais honestas de voltar.',
            fr: 'Il existe des souvenirs sans image. Je ne parle pas d’une photographie manquante, mais d’un type de rappel qui ne se présente pas comme une scène. Il apparaît lorsque je m’assois d’une certaine manière sur une chaise, lorsque je tiens une tasse à deux mains, lorsque je descends une marche qui n’est pas celle de chez moi. Le corps sait avant que la mémoire ne décide si cela compte. Longtemps, j’ai traité ces réactions comme des détails sans intérêt. Elles me semblent aujourd’hui l’une des manières les plus honnêtes de revenir.',
          },
        },
        { type: 'h2', text: { pt: 'Memória sem cena', fr: 'Mémoire sans scène' } },
        {
          type: 'p',
          text: {
            pt: 'Quando contamos uma memória, somos obrigados a escolher um começo e um fim. O corpo não faz isso. Ele responde a uma semelhança de peso, de temperatura, de distância, sem perguntar pelo enredo. É por isso que certas lembranças se deslocam: uma postura antiga pode aparecer numa situação completamente diferente, e o desconforto que sentimos não corresponde ao que está à nossa frente. Não é um erro de percepção. É uma memória que não pediu para ser traduzida em palavras e que, por isso, chega sem explicação.',
            fr: 'Lorsque nous racontons un souvenir, nous sommes tenus de choisir un début et une fin. Le corps ne fait pas cela. Il répond à une ressemblance de poids, de température, de distance, sans demander l’intrigue. C’est pourquoi certains souvenirs se déplacent : une ancienne posture peut apparaître dans une situation complètement différente, et le malaise que nous éprouvons ne correspond pas à ce qui est devant nous. Ce n’est pas une erreur de perception. C’est une mémoire qui n’a pas demandé à être traduite en mots et qui, pour cela, arrive sans explication.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Este tipo de memória não é necessariamente agradável, e não devemos tratá-lo como um tesouro. Ele guarda também o que foi repetido sem ser escolhido: um modo de baixar os olhos numa discussão, uma contração ao ouvir determinado tom de voz. Reconhecer estes padrões não é o mesmo que lhes dar uma causa, e menos ainda uma solução. É apenas aceitar que a história de alguém não cabe inteiramente no que essa pessoa consegue narrar. Há uma parte que se mantém no gesto.',
            fr: 'Ce type de mémoire n’est pas nécessairement agréable, et nous ne devons pas la traiter comme un trésor. Elle garde aussi ce qui a été répété sans être choisi : une manière de baisser les yeux pendant une dispute, une contraction à un certain ton de voix. Reconnaître ces schémas ne revient pas à leur donner une cause, et encore moins une solution. C’est seulement accepter que l’histoire de quelqu’un ne tienne pas entièrement dans ce que cette personne parvient à raconter. Une partie demeure dans le geste.',
          },
        },
        { type: 'h2', text: { pt: 'O que o corpo guarda', fr: 'Ce que le corps garde' } },
        {
          type: 'p',
          text: {
            pt: 'Escrever sobre isto tem um limite. Assim que transformo a postura numa frase, ela perde alguma coisa da sua forma. A escrita é uma tradução, e como toda a tradução favorece certos aspectos e abandona outros. Ainda assim, escrever não é inútil: ao procurar palavras, reparo no que antes atravessava sem ser notado. O objetivo não é fixar a memória, mas tornar visível o facto de que ela esteve presente. Há uma diferença entre compreender e simplesmente reconhecer, e nem tudo precisa de passar da segunda à primeira.',
            fr: 'Écrire à ce sujet a une limite. Dès que je transforme la posture en phrase, elle perd quelque chose de sa forme. L’écriture est une traduction et, comme toute traduction, elle privilégie certains aspects et en abandonne d’autres. Pourtant, écrire n’est pas inutile : en cherchant les mots, je remarque ce qui traversait sans être remarqué. Le but n’est pas de fixer le souvenir, mais de rendre visible qu’il était là. Il y a une différence entre comprendre et simplement reconnaître, et tout ne doit pas passer de la seconde à la première.',
          },
        },
        {
          type: 'p',
          text: {
            pt: 'Quando caminho entre árvores, continuo a apanhar-me a reconhecer um jeito de pôr o pé que não é inteiramente meu. Não o analiso. Não lhe peço uma história. Tento segui-lo sem o transformar em prova de nada. Às vezes, ele nem chega a ser uma lembrança: é só um jeito de estar. Fica ali, com o cheiro da terra húmida e a luz baixa, como uma frase que o corpo disse antes de eu saber escutar.',
            fr: 'Lorsque je marche entre les arbres, je continue à me surprendre à reconnaître une manière de poser le pied qui n’est pas entièrement la mienne. Je ne l’analyse pas. Je ne lui demande pas d’histoire. Elle reste là, avec l’odeur de la terre humide et la lumière basse, comme une phrase que le corps a dite avant que je sache écouter.',
          },
        },
      ],
    },
  },
];
