import type { LibraryEntry } from './types';

export const libraryEntries: LibraryEntry[] = [
  {
    slug: 'meditations',
    kind: 'library',
    libraryKind: 'book',
    title: { pt: 'Meditações', fr: 'Pensées pour moi-même' },
    subtitle: {
      pt: 'Uma ficha sobre o exame do próprio juízo',
      fr: 'Une fiche sur l’examen de son propre jugement',
    },
    summary: {
      pt: 'Introdução a um texto que pode ser lido como exercício de atenção, não como manual de conduta.',
      fr: 'Introduction à un texte qui peut être lu comme exercice d’attention, non comme manuel de conduite.',
    },
    reference: {
      pt: 'Obra de Marco Aurélio, escrita em grego.',
      fr: 'Œuvre de Marc Aurèle, rédigée en grec.',
    },
    image: 'volume',
    date: '2025-09-30',
    categories: ['existence', 'consciousness'],
    related: ['stoicism', 'attention', 'solitude'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Esta ficha apresenta Meditações, de Marco Aurélio, sem pretender substituir a leitura do texto. A obra é composta por notas escritas pelo próprio autor para si mesmo, em grego, e não por um tratado organizado para um público. Essa origem importa: o que encontramos são registos de um exame repetido, não um sistema fechado. A leitura pode, por isso, parecer fragmentária. É uma característica da obra, não um defeito da edição.',
            fr: 'Cette fiche présente les Pensées pour moi-même de Marc Aurèle sans prétendre remplacer la lecture du texte. L’œuvre est composée de notes écrites par l’auteur lui-même, en grec, et non d’un traité organisé pour un public. Cette origine compte : ce que nous trouvons sont des traces d’un examen répété, non un système fermé. La lecture peut donc paraître fragmentaire. C’est une caractéristique de l’œuvre, non un défaut de l’édition.',
          },
        },
        { type: 'h2', text: { pt: 'O que se examina', fr: 'Ce qui est examiné' } },
        {
          type: 'p',
          text: {
            pt: 'O tema mais visível é o juízo: como damos importância desproporcional a certas impressões e como poderíamos olhá-las com mais precisão. Várias passagens distinguem o que depende de nós daquilo que apenas nos acontece. Não se trata de uma recomendação de indiferença. O texto insiste antes na diferença entre o que podemos decidir e o que não podemos controlar. Essa distinção é útil sobretudo porque é simples de enunciar e difícil de aplicar.',
            fr: 'Le thème le plus visible est le jugement : comment nous accordons une importance disproportionnée à certaines impressions et comment pourrions les regarder avec plus de précision. Plusieurs passages distinguent ce qui dépend de nous de ce qui nous arrive simplement. Il ne s’agit pas d’une recommandation d’indifférence. Le texte insiste plutôt sur la différence entre ce que nous pouvons décider et ce que nous ne pouvons pas maîtriser. Cette distinction est utile surtout parce qu’elle est simple à énoncer et difficile à appliquer.',
          },
        },
        { type: 'h2', text: { pt: 'Uma leitura sem citações prontas', fr: 'Une lecture sans citations toutes prêtes' } },
        {
          type: 'p',
          text: {
            pt: 'É frequente encontrar esta obra reduzida a frases soltas, destacadas do contexto. A prática tem um custo: retira das notas a sua função de exercício e transforma-as em declarações. Quem se aproxima do texto por uma ficha como esta deve esperar menos monumentalidade e mais repetição. A repetição não é um acidente; é o modo como o autor volta ao mesmo ponto com uma atenção ligeiramente diferente. Consultar uma edição integral é sempre o passo seguinte.',
            fr: 'Il est fréquent de voir cette œuvre réduite à des phrases détachées de leur contexte. Cette pratique a un coût : elle retire aux notes leur fonction d’exercice et les transforme en déclarations. Celui qui s’approche du texte par une fiche comme celle-ci doit attendre moins de monumentalité et plus de répétition. La répétition n’est pas un accident ; c’est la manière dont l’auteur revient au même point avec une attention légèrement différente. Consulter une édition intégrale reste toujours l’étape suivante.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Esta ficha apresenta Meditações, de Marco Aurélio, sem pretender substituir a leitura do texto. A obra é composta por notas escritas pelo próprio autor para si mesmo, em grego, e não por um tratado organizado para um público. Essa origem importa: o que encontramos são registos de um exame repetido, não um sistema fechado. A leitura pode, por isso, parecer fragmentária. É uma característica da obra, não um defeito da edição.',
            fr: 'Cette fiche présente les Pensées pour moi-même de Marc Aurèle sans prétendre remplacer la lecture du texte. L’œuvre est composée de notes écrites par l’auteur lui-même, en grec, et non d’un traité organisé pour un public. Cette origine compte : ce que nous trouvons sont des traces d’un examen répété, non un système fermé. La lecture peut donc paraître fragmentaire. C’est une caractéristique de l’œuvre, non un défaut de l’édition.',
          },
        },
        { type: 'h2', text: { pt: 'O que se examina', fr: 'Ce qui est examiné' } },
        {
          type: 'p',
          text: {
            pt: 'O tema mais visível é o juízo: como damos importância desproporcional a certas impressões e como poderíamos olhá-las com mais precisão. Várias passagens distinguem o que depende de nós daquilo que apenas nos acontece. Não se trata de uma recomendação de indiferença. O texto insiste antes na diferença entre o que podemos decidir e o que não podemos controlar. Essa distinção é útil sobretudo porque é simples de enunciar e difícil de aplicar.',
            fr: 'Le thème le plus visible est le jugement : comment nous accordons une importance disproportionnée à certaines impressions et comment pourrions les regarder avec plus de précision. Plusieurs passages distinguent ce qui dépend de nous de ce qui nous arrive simplement. Il ne s’agit pas d’une recommandation d’indifférence. Le texte insiste plutôt sur la différence entre ce que nous pouvons décider et ce que nous ne pouvons pas maîtriser. Cette distinction est utile surtout parce qu’elle est simple à énoncer et difficile à appliquer.',
          },
        },
        { type: 'h2', text: { pt: 'Uma leitura sem citações prontas', fr: 'Une lecture sans citations toutes prêtes' } },
        {
          type: 'p',
          text: {
            pt: 'É frequente encontrar esta obra reduzida a frases soltas, destacadas do contexto. A prática tem um custo: retira das notas a sua função de exercício e transforma-as em declarações. Quem se aproxima do texto por uma ficha como esta deve esperar menos monumentalidade e mais repetição. A repetição não é um acidente; é o modo como o autor volta ao mesmo ponto com uma atenção ligeiramente diferente. Consultar uma edição integral é sempre o passo seguinte.',
            fr: 'Il est fréquent de voir cette œuvre réduite à des phrases détachées de leur contexte. Cette pratique a un coût : elle retire aux notes leur fonction d’exercice et les transforme en déclarations. Celui qui s’approche du texte par une fiche comme celle-ci doit attendre moins de monumentalité et plus de répétition. La répétition n’est pas un accident ; c’est la manière dont l’auteur revient au même point avec une attention légèrement différente. Consulter une édition intégrale reste toujours l’étape suivante.',
          },
        },
      ],
    },
  },
  {
    slug: 'simone-weil',
    kind: 'library',
    libraryKind: 'author',
    title: { pt: 'Simone Weil', fr: 'Simone Weil' },
    subtitle: {
      pt: 'A atenção como exigência, não como consolo',
      fr: 'L’attention comme exigence, non comme consolation',
    },
    summary: {
      pt: 'Uma introdução cautelosa a uma autora que escreveu sobre atenção, trabalho e fragilidade sem oferecer sistemas confortáveis.',
      fr: 'Une introduction prudente à une autrice qui a écrit sur l’attention, le travail et la fragilité sans proposer de systèmes confortables.',
    },
    reference: {
      pt: 'Escritora e filósofa francesa.',
      fr: 'Écrivaine et philosophe française.',
    },
    image: 'archive',
    date: '2025-12-14',
    categories: ['consciousness', 'suffering'],
    related: ['attention', 'solitude', 'meditations'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Simone Weil foi uma escritora e filósofa francesa. Deixou ensaios, cadernos e textos de ocasião que tratam da atenção, do trabalho, da religião e da condição daqueles que vivem sem poder escolher. Esta ficha não resume uma doutrina, em parte porque a sua escrita resiste a ser transformada numa doutrina. Ela escreve por aproximações, com uma severidade que pode afastar quem procura uma leitura reconfortante.',
            fr: 'Simone Weil fut une écrivaine et philosophe française. Elle a laissé des essais, des carnets et des textes de circonstance qui traitent de l’attention, du travail, de la religion et de la condition de ceux qui vivent sans pouvoir choisir. Cette fiche ne résume pas une doctrine, en partie parce que son écriture résiste à être transformée en doctrine. Elle écrit par approximations, avec une sévérité qui peut éloigner celui qui cherche une lecture réconfortante.',
          },
        },
        { type: 'h2', text: { pt: 'A noção de atenção', fr: 'La notion d’attention' } },
        {
          type: 'p',
          text: {
            pt: 'A atenção aparece nos seus textos como uma qualidade rara, quase moral, que exige reconhecer a realidade como ela se apresenta, sem a corrigir apressadamente. Não é um método de relaxamento nem uma técnica de produtividade. A autora liga-a a uma forma de justiça: dar atenção a alguém é admitir que a vida dessa pessoa tem densidade. Esta ligação pode ser lida sem aceitar todas as premissas que a sustentam.',
            fr: 'L’attention apparaît dans ses textes comme une qualité rare, presque morale, qui exige de reconnaître la réalité telle qu’elle se présente, sans la corriger à la hâte. Ce n’est ni une méthode de détente ni une technique de productivité. L’autrice la relie à une forme de justice : prêter attention à quelqu’un, c’est admettre que la vie de cette personne a de la densité. Ce lien peut être lu sans accepter toutes les prémisses qui le soutiennent.',
          },
        },
        { type: 'h2', text: { pt: 'O que esta ficha não faz', fr: 'Ce que cette fiche ne fait pas' } },
        {
          type: 'p',
          text: {
            pt: 'Não atribuímos frases a esta autora, nem damos datas que possam ser confundidas com uma biografia abreviada. O interesse aqui é mais limitado: assinalar um vocabulário e um tipo de pergunta. Quando um texto é difícil, uma introdução deve dizer isso com clareza. Os cadernos, sobretudo, não foram escritos para leitura contínua. Foram pensados como notas de trabalho, e é assim que fazem mais sentido.',
            fr: 'Nous n’attribuons aucune citation à cette autrice et ne donnons pas de dates qui pourraient passer pour une biographie abrégée. L’intérêt est plus limité : signaler un vocabulaire et un type de question. Lorsqu’un texte est difficile, une introduction doit le dire clairement. Les carnets surtout n’ont pas été écrits pour une lecture suivie. Ils ont été conçus comme des notes de travail, et c’est ainsi qu’ils prennent le plus de sens.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Simone Weil foi uma escritora e filósofa francesa. Deixou ensaios, cadernos e textos de ocasião que tratam da atenção, do trabalho, da religião e da condição daqueles que vivem sem poder escolher. Esta ficha não resume uma doutrina, em parte porque a sua escrita resiste a ser transformada numa doutrina. Ela escreve por aproximações, com uma severidade que pode afastar quem procura uma leitura reconfortante.',
            fr: 'Simone Weil fut une écrivaine et philosophe française. Elle a laissé des essais, des carnets et des textes de circonstance qui traitent de l’attention, du travail, de la religion et de la condition de ceux qui vivent sans pouvoir choisir. Cette fiche ne résume pas une doctrine, en partie parce que son écriture résiste à être transformée en doctrine. Elle écrit par approximations, avec une sévérité qui peut éloigner celui qui cherche une lecture réconfortante.',
          },
        },
        { type: 'h2', text: { pt: 'A noção de atenção', fr: 'La notion d’attention' } },
        {
          type: 'p',
          text: {
            pt: 'A atenção aparece nos seus textos como uma qualidade rara, quase moral, que exige reconhecer a realidade como ela se apresenta, sem a corrigir apressadamente. Não é um método de relaxamento nem uma técnica de produtividade. A autora liga-a a uma forma de justiça: dar atenção a alguém é admitir que a vida dessa pessoa tem densidade. Esta ligação pode ser lida sem aceitar todas as premissas que a sustentam.',
            fr: 'L’attention apparaît dans ses textes comme une qualité rare, presque morale, qui exige de reconnaître la réalité telle qu’elle se présente, sans la corriger à la hâte. Ce n’est ni une méthode de détente ni une technique de productivité. L’autrice la relie à une forme de justice : prêter attention à quelqu’un, c’est admettre que la vie de cette personne a de la densité. Ce lien peut être lu sans accepter toutes les prémisses qui le soutiennent.',
          },
        },
        { type: 'h2', text: { pt: 'O que esta ficha não faz', fr: 'Ce que cette fiche ne fait pas' } },
        {
          type: 'p',
          text: {
            pt: 'Não atribuímos frases a esta autora, nem damos datas que possam ser confundidas com uma biografia abreviada. O interesse aqui é mais limitado: assinalar um vocabulário e um tipo de pergunta. Quando um texto é difícil, uma introdução deve dizer isso com clareza. Os cadernos, sobretudo, não foram escritos para leitura contínua. Foram pensados como notas de trabalho, e é assim que fazem mais sentido.',
            fr: 'Nous n’attribuons aucune citation à cette autrice et ne donnons pas de dates qui pourraient passer pour une biographie abrégée. L’intérêt est plus limité : signaler un vocabulaire et un type de question. Lorsqu’un texte est difficile, une introduction doit le dire clairement. Les carnets surtout n’ont pas été écrits pour une lecture suivie. Ils ont été conçus comme des notes de travail, et c’est ainsi qu’ils prennent le plus de sens.',
          },
        },
      ],
    },
  },
  {
    slug: 'attention',
    kind: 'library',
    libraryKind: 'concept',
    title: { pt: 'Atenção', fr: 'L’attention' },
    subtitle: {
      pt: 'Um recurso escasso, um gesto e uma condição',
      fr: 'Une ressource rare, un geste et une condition',
    },
    summary: {
      pt: 'Como a atenção aparece em diferentes tradições e por que razão não é o mesmo que concentração.',
      fr: 'Comment l’attention apparaît dans différentes traditions et pourquoi elle n’est pas la même chose que la concentration.',
    },
    image: 'lake',
    date: '2026-02-25',
    categories: ['consciousness', 'language'],
    related: ['simone-weil', 'duration', 'solitude'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'A atenção é um termo usado em muitos contextos diferentes. Em psicologia, designa um recurso limitado que seleciona parte do que nos rodeia. Em filosofia, pode designar uma disposição para reconhecer o que está presente sem o substituir por uma ideia já pronta. As duas aceções não se excluem, mas também não se confundem. Quando falamos de atenção no espoir, estamos sobretudo a falar da segunda, com a primeira como pano de fundo.',
            fr: 'L’attention est un terme employé dans de nombreux contextes différents. En psychologie, elle désigne une ressource limitée qui sélectionne une partie de ce qui nous entoure. En philosophie, elle peut désigner une disposition à reconnaître ce qui est présent sans le remplacer par une idée déjà prête. Les deux sens ne s’excluent pas, mais ne se confondent pas davantage. Lorsque nous parlons d’attention dans espoir, nous parlons surtout du second, avec le premier pour arrière-plan.',
          },
        },
        { type: 'h2', text: { pt: 'Selecionar não é reconhecer', fr: 'Sélectionner n’est pas reconnaître' } },
        {
          type: 'p',
          text: {
            pt: 'Podemos estar muito concentrados num objetivo e, no entanto, não ter reparado no que estava diante de nós. A concentração estreita o campo; o reconhecimento alarga-o. Esta diferença explica por que razão a atenção é por vezes descrita como uma forma de generosidade: ela dá tempo ao que não se impõe por si. Dar atenção não é aprovar o que se vê, nem aceitar tudo o que aparece. É apenas não decidir de antemão que certas coisas não merecem ser olhadas.',
            fr: 'On peut être très concentré sur un objectif et pourtant n’avoir rien remarqué de ce qui était devant nous. La concentration rétrécit le champ ; la reconnaissance l’élargit. Cette différence explique pourquoi l’attention est parfois décrite comme une forme de générosité : elle donne du temps à ce qui ne s’impose pas de lui-même. Prêter attention n’est pas approuver ce que l’on voit, ni accepter tout ce qui apparaît. C’est simplement ne pas décider à l’avance que certaines choses ne méritent pas d’être regardées.',
          },
        },
        { type: 'h2', text: { pt: 'Limites da noção', fr: 'Limites de la notion' } },
        {
          type: 'p',
          text: {
            pt: 'Convém não fazer da atenção uma virtude universal. Há situações em que desviar o olhar é uma forma de cuidado, e outras em que a atenção sustentada é impossível. Uma ficha introdutória deve também assinalar o que o termo não resolve: ele não é um diagnóstico, uma técnica terapêutica, e não substitui uma conversa com alguém. O que esta noção oferece é mais modesto: uma palavra para notar a diferença entre olhar e registar.',
            fr: 'Il convient de ne pas faire de l’attention une vertu universelle. Il y a des situations où détourner le regard est une forme de soin, et d’autres où l’attention soutenue est impossible. Une fiche introductive doit aussi signaler ce que le terme ne résout pas : il n’est ni un diagnostic ni une technique thérapeutique et ne remplace pas une conversation avec quelqu’un. Ce que cette notion offre est plus modeste : un mot pour remarquer la différence entre regarder et enregistrer.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'A atenção é um termo usado em muitos contextos diferentes. Em psicologia, designa um recurso limitado que seleciona parte do que nos rodeia. Em filosofia, pode designar uma disposição para reconhecer o que está presente sem o substituir por uma ideia já pronta. As duas aceções não se excluem, mas também não se confundem. Quando falamos de atenção no espoir, estamos sobretudo a falar da segunda, com a primeira como pano de fundo.',
            fr: 'L’attention est un terme employé dans de nombreux contextes différents. En psychologie, elle désigne une ressource limitée qui sélectionne une partie de ce qui nous entoure. En philosophie, elle peut désigner une disposition à reconnaître ce qui est présent sans le remplacer par une idée déjà prête. Les deux sens ne s’excluent pas, mais ne se confondent pas davantage. Lorsque nous parlons d’attention dans espoir, nous parlons surtout du second, avec le premier pour arrière-plan.',
          },
        },
        { type: 'h2', text: { pt: 'Selecionar não é reconhecer', fr: 'Sélectionner n’est pas reconnaître' } },
        {
          type: 'p',
          text: {
            pt: 'Podemos estar muito concentrados num objetivo e, no entanto, não ter reparado no que estava diante de nós. A concentração estreita o campo; o reconhecimento alarga-o. Esta diferença explica por que razão a atenção é por vezes descrita como uma forma de generosidade: ela dá tempo ao que não se impõe por si. Dar atenção não é aprovar o que se vê, nem aceitar tudo o que aparece. É apenas não decidir de antemão que certas coisas não merecem ser olhadas.',
            fr: 'On peut être très concentré sur un objectif et pourtant n’avoir rien remarqué de ce qui était devant nous. La concentration rétrécit le champ ; la reconnaissance l’élargit. Cette différence explique pourquoi l’attention est parfois décrite comme une forme de générosité : elle donne du temps à ce qui ne s’impose pas de lui-même. Prêter attention n’est pas approuver ce que l’on voit, ni accepter tout ce qui apparaît. C’est simplement ne pas décider à l’avance que certaines choses ne méritent pas d’être regardées.',
          },
        },
        { type: 'h2', text: { pt: 'Limites da noção', fr: 'Limites de la notion' } },
        {
          type: 'p',
          text: {
            pt: 'Convém não fazer da atenção uma virtude universal. Há situações em que desviar o olhar é uma forma de cuidado, e outras em que a atenção sustentada é impossível. Uma ficha introdutória deve também assinalar o que o termo não resolve: ele não é um diagnóstico, uma técnica terapêutica, e não substitui uma conversa com alguém. O que esta noção oferece é mais modesto: uma palavra para notar a diferença entre olhar e registar.',
            fr: 'Il convient de ne pas faire de l’attention une vertu universelle. Il y a des situations où détourner le regard est une forme de soin, et d’autres où l’attention soutenue est impossible. Une fiche introductive doit aussi signaler ce que le terme ne résout pas : il n’est ni un diagnostic ni une technique thérapeutique et ne remplace pas une conversation avec quelqu’un. Ce que cette notion offre est plus modeste : un mot pour remarquer la différence entre regarder et enregistrer.',
          },
        },
      ],
    },
  },
  {
    slug: 'stoicism',
    kind: 'library',
    libraryKind: 'school',
    title: { pt: 'Estoicismo', fr: 'Le stoïcisme' },
    subtitle: {
      pt: 'Uma escola do juízo, não da insensibilidade',
      fr: 'Une école du jugement, non de l’insensibilité',
    },
    summary: {
      pt: 'Apresentação breve de uma tradição frequentemente resumida de forma apressada.',
      fr: 'Présentation brève d’une tradition souvent résumée trop vite.',
    },
    reference: {
      pt: 'Corrente filosófica greco-romana.',
      fr: 'Courant philosophique gréco-romain.',
    },
    image: 'monolith',
    date: '2026-04-06',
    categories: ['freedom', 'existence'],
    related: ['meditations', 'albert-camus', 'duration'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'O estoicismo é uma corrente filosófica que atravessou o mundo grego e o mundo romano. Surpreende, por vezes, a facilidade com que é reduzido a uma atitude de rigidez emocional. Essa redução é compreensível mas enganosa. O centro do interesse está menos em suprimir sentimentos do que em examinar os juízos que fazemos sobre eles. A escola ensinou, em registos diferentes, a distinguir o que nos é dado daquilo que acrescentamos.',
            fr: 'Le stoïcisme est un courant philosophique qui a traversé le monde grec et le monde romain. Il surprend parfois par la facilité avec laquelle il est réduit à une attitude de rigidité émotionnelle. Cette réduction est compréhensible mais trompeuse. Le centre de l’intérêt tient moins à supprimer les sentiments qu’à examiner les jugements que nous portons sur eux. L’école a enseigné, dans des registres variés, à distinguer ce qui nous est donné de ce que nous y ajoutons.',
          },
        },
        { type: 'h2', text: { pt: 'O que depende de nós', fr: 'Ce qui dépend de nous' } },
        {
          type: 'p',
          text: {
            pt: 'A distinção entre o que depende de nós e o que não depende é provavelmente a ideia mais conhecida. Ela pode ser lida de forma grosseira, como se recomendasse passividade diante da injustiça. Os textos da tradição não dizem isso. O que propõem é uma separação mais estreita entre o nosso assentimento e os acontecimentos. Não controlamos o que chega, mas temos alguma margem sobre o modo como o acolhemos e sobre aquilo que fazemos a seguir.',
            fr: 'La distinction entre ce qui dépend de nous et ce qui n’en dépend pas est sans doute l’idée la plus connue. On peut la lire de manière grossière, comme si elle recommandait la passivité devant l’injustice. Les textes de la tradition ne disent pas cela. Ils proposent une séparation plus fine entre notre assentiment et les événements. Nous ne maîtrisons pas ce qui arrive, mais nous avons une certaine marge sur la manière de l’accueillir et sur ce que nous faisons ensuite.',
          },
        },
        { type: 'h2', text: { pt: 'Uma leitura desconfiada', fr: 'Une lecture méfiante' } },
        {
          type: 'p',
          text: {
            pt: 'Esta ficha não apresenta o estoicismo como uma solução para a vida contemporânea. Essa operação é frequente e tende a retirar das ideias a sua dificuldade original. O que se pode tirar aqui é uma pergunta: onde está o limite entre o que acontece e o que eu faço com o que acontece? A pergunta não tem uma resposta única, e é precisamente por isso que continua a ser útil. As referências próximas permitem aprofundar sem transformar a leitura num programa.',
            fr: 'Cette fiche ne présente pas le stoïcisme comme une solution pour la vie contemporaine. Cette opération est fréquente et tend à retirer aux idées leur difficulté d’origine. Ce que l’on peut en tirer est une question : où se situe la limite entre ce qui arrive et ce que je fais de ce qui arrive ? La question n’a pas de réponse unique, et c’est précisément pourquoi elle reste utile. Les références proches permettent d’approfondir sans transformer la lecture en programme.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'O estoicismo é uma corrente filosófica que atravessou o mundo grego e o mundo romano. Surpreende, por vezes, a facilidade com que é reduzido a uma atitude de rigidez emocional. Essa redução é compreensível mas enganosa. O centro do interesse está menos em suprimir sentimentos do que em examinar os juízos que fazemos sobre eles. A escola ensinou, em registos diferentes, a distinguir o que nos é dado daquilo que acrescentamos.',
            fr: 'Le stoïcisme est un courant philosophique qui a traversé le monde grec et le monde romain. Il surprend parfois par la facilité avec laquelle il est réduit à une attitude de rigidité émotionnelle. Cette réduction est compréhensible mais trompeuse. Le centre de l’intérêt tient moins à supprimer les sentiments qu’à examiner les jugements que nous portons sur eux. L’école a enseigné, dans des registres variés, à distinguer ce qui nous est donné de ce que nous y ajoutons.',
          },
        },
        { type: 'h2', text: { pt: 'O que depende de nós', fr: 'Ce qui dépend de nous' } },
        {
          type: 'p',
          text: {
            pt: 'A distinção entre o que depende de nós e o que não depende é provavelmente a ideia mais conhecida. Ela pode ser lida de forma grosseira, como se recomendasse passividade diante da injustiça. Os textos da tradição não dizem isso. O que propõem é uma separação mais estreita entre o nosso assentimento e os acontecimentos. Não controlamos o que chega, mas temos alguma margem sobre o modo como o acolhemos e sobre aquilo que fazemos a seguir.',
            fr: 'La distinction entre ce qui dépend de nous et ce qui n’en dépend pas est sans doute l’idée la plus connue. On peut la lire de manière grossière, comme si elle recommandait la passivité devant l’injustice. Les textes de la tradition ne disent pas cela. Ils proposent une séparation plus fine entre notre assentiment et les événements. Nous ne maîtrisons pas ce qui arrive, mais nous avons une certaine marge sur la manière de l’accueillir et sur ce que nous faisons ensuite.',
          },
        },
        { type: 'h2', text: { pt: 'Uma leitura desconfiada', fr: 'Une lecture méfiante' } },
        {
          type: 'p',
          text: {
            pt: 'Esta ficha não apresenta o estoicismo como uma solução para a vida contemporânea. Essa operação é frequente e tende a retirar das ideias a sua dificuldade original. O que se pode tirar aqui é uma pergunta: onde está o limite entre o que acontece e o que eu faço com o que acontece? A pergunta não tem uma resposta única, e é precisamente por isso que continua a ser útil. As referências próximas permitem aprofundar sem transformar a leitura num programa.',
            fr: 'Cette fiche ne présente pas le stoïcisme comme une solution pour la vie contemporaine. Cette opération est fréquente et tend à retirer aux idées leur difficulté d’origine. Ce que l’on peut en tirer est une question : où se situe la limite entre ce qui arrive et ce que je fais de ce qui arrive ? La question n’a pas de réponse unique, et c’est précisément pourquoi elle reste utile. Les références proches permettent d’approfondir sans transformer la lecture en programme.',
          },
        },
      ],
    },
  },
  {
    slug: 'solitude',
    kind: 'library',
    libraryKind: 'theme',
    title: { pt: 'Solidão', fr: 'La solitude' },
    subtitle: {
      pt: 'Um tema que muda de sentido conforme a pergunta',
      fr: 'Un thème qui change de sens selon la question posée',
    },
    summary: {
      pt: 'Ficha sobre a solidão como experiência ambígua: isolamento, escolha, condição de escrita e espaço de escuta.',
      fr: 'Fiche sur la solitude comme expérience ambiguë : isolement, choix, condition d’écriture et espace d’écoute.',
    },
    image: 'landscape',
    date: '2026-05-21',
    categories: ['solitude', 'relationships'],
    related: ['attention', 'simone-weil', 'albert-camus'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'A solidão é um tema difícil de circunscrever porque o nome serve para experiências muito diferentes. Pode designar isolamento imposto, uma escolha temporária, ou simplesmente o facto de se estar sem companhia. Antes de qualquer avaliação, convém separar estas situações. Uma ficha como esta não decide qual delas é a verdadeira; ela apenas mostra que a palavra cobre um campo mais vasto do que costume admitir.',
            fr: 'La solitude est un thème difficile à circonscrire parce que le mot désigne des expériences très différentes. Il peut nommer un isolement subi, un choix provisoire, ou simplement le fait d’être sans compagnie. Avant toute évaluation, il convient de séparer ces situations. Une fiche comme celle-ci ne décide pas laquelle est la véritable ; elle montre seulement que le mot couvre un champ plus vaste que nous ne l’admettons d’ordinaire.',
          },
        },
        { type: 'h2', text: { pt: 'Entre ausência e recolhimento', fr: 'Entre absence et recueillement' } },
        {
          type: 'p',
          text: {
            pt: 'Na forma mais dolorosa, a solidão aparece como falta: falta de resposta, de presença, de alguém a quem dirigir uma frase. Não há nada de romanticável nisso. Noutras ocasiões, porém, a mesma ausência é procurada, porque permitiria ouvir o que o convívio cobre. A distinção não depende apenas das circunstâncias externas; depende também da relação que se tem com o próprio silêncio. A ambivalência é parte do tema, não um obstáculo para o descrever.',
            fr: 'Sous sa forme la plus douloureuse, la solitude apparaît comme un manque : manque de réponse, de présence, de quelqu’un à qui adresser une phrase. Il n’y a rien à romantiser là-dedans. En d’autres occasions, pourtant, la même absence est recherchée, parce qu’elle permettrait d’entendre ce que la compagnie recouvre. La distinction ne dépend pas seulement des circonstances extérieures ; elle dépend aussi de la relation que nous entretenons avec notre propre silence. L’ambivalence fait partie du thème, non un obstacle à sa description.',
          },
        },
        { type: 'h2', text: { pt: 'Uma condição de escrita', fr: 'Une condition d’écriture' } },
        {
          type: 'p',
          text: {
            pt: 'Muitos textos foram escritos a partir de alguma forma de afastamento. Isso não significa que a solidão seja uma fonte, nem que a devamos procurar para escrever. Significa apenas que ela altera o ritmo da percepção: o que era dado como certo pode voltar a tornar-se estranho. O espoir lê a solidão por esse lado discreto, sem a transformar em virtude. Há registos na biblioteca que permitem continuar a pergunta por outras vias.',
            fr: 'De nombreux textes ont été écrits depuis une forme ou une autre d’éloignement. Cela ne signifie pas que la solitude soit une source, ni qu’il faille la chercher pour écrire. Cela veut dire seulement qu’elle modifie le rythme de la perception : ce qui allait de soi peut redevenir étranger. espoir lit la solitude par ce côté discret, sans en faire une vertu. Les références proches de la bibliothèque permettent de poursuivre la question par d’autres voies.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'A solidão é um tema difícil de circunscrever porque o nome serve para experiências muito diferentes. Pode designar isolamento imposto, uma escolha temporária, ou simplesmente o facto de se estar sem companhia. Antes de qualquer avaliação, convém separar estas situações. Uma ficha como esta não decide qual delas é a verdadeira; ela apenas mostra que a palavra cobre um campo mais vasto do que costume admitir.',
            fr: 'La solitude est un thème difficile à circonscrire parce que le mot désigne des expériences très différentes. Il peut nommer un isolement subi, un choix provisoire, ou simplement le fait d’être sans compagnie. Avant toute évaluation, il convient de séparer ces situations. Une fiche comme celle-ci ne décide pas laquelle est la véritable ; elle montre seulement que le mot couvre un champ plus vaste que nous ne l’admettons d’ordinaire.',
          },
        },
        { type: 'h2', text: { pt: 'Entre ausência e recolhimento', fr: 'Entre absence et recueillement' } },
        {
          type: 'p',
          text: {
            pt: 'Na forma mais dolorosa, a solidão aparece como falta: falta de resposta, de presença, de alguém a quem dirigir uma frase. Não há nada de romanticável nisso. Noutras ocasiões, porém, a mesma ausência é procurada, porque permitiria ouvir o que o convívio cobre. A distinção não depende apenas das circunstâncias externas; depende também da relação que se tem com o próprio silêncio. A ambivalência é parte do tema, não um obstáculo para o descrever.',
            fr: 'Sous sa forme la plus douloureuse, la solitude apparaît comme un manque : manque de réponse, de présence, de quelqu’un à qui adresser une phrase. Il n’y a rien à romantiser là-dedans. En d’autres occasions, pourtant, la même absence est recherchée, parce qu’elle permettrait d’entendre ce que la compagnie recouvre. La distinction ne dépend pas seulement des circonstances extérieures ; elle dépend aussi de la relation que nous entretenons avec notre propre silence. L’ambivalence fait partie du thème, non un obstacle à sa description.',
          },
        },
        { type: 'h2', text: { pt: 'Uma condição de escrita', fr: 'Une condition d’écriture' } },
        {
          type: 'p',
          text: {
            pt: 'Muitos textos foram escritos a partir de alguma forma de afastamento. Isso não significa que a solidão seja uma fonte, nem que a devamos procurar para escrever. Significa apenas que ela altera o ritmo da percepção: o que era dado como certo pode voltar a tornar-se estranho. O espoir lê a solidão por esse lado discreto, sem a transformar em virtude. Há registos na biblioteca que permitem continuar a pergunta por outras vias.',
            fr: 'De nombreux textes ont été écrits depuis une forme ou une autre d’éloignement. Cela ne signifie pas que la solitude soit une source, ni qu’il faille la chercher pour écrire. Cela veut dire seulement qu’elle modifie le rythme de la perception : ce qui allait de soi peut redevenir étranger. espoir lit la solitude par ce côté discret, sans en faire une vertu. Les références proches de la bibliothèque permettent de poursuivre la question par d’autres voies.',
          },
        },
      ],
    },
  },
  {
    slug: 'duration',
    kind: 'library',
    libraryKind: 'concept',
    title: { pt: 'Duração', fr: 'La durée' },
    subtitle: {
      pt: 'O tempo medido e o tempo vivido não coincidem',
      fr: 'Le temps mesuré et le temps vécu ne coïncident pas',
    },
    summary: {
      pt: 'Uma noção para pensar a diferença entre a hora do relógio e o tempo de uma experiência.',
      fr: 'Une notion pour penser la différence entre l’heure de la montre et le temps d’une expérience.',
    },
    reference: {
      pt: 'Noção associada à filosofia de Henri Bergson.',
      fr: 'Notion associée à la philosophie d’Henri Bergson.',
    },
    image: 'undergrowth',
    date: '2026-07-24',
    categories: ['time', 'consciousness'],
    related: ['being-and-time', 'attention', 'stoicism'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'A noção de duração é associada à filosofia de Henri Bergson. Ela serve para distinguir dois modos de pensar o tempo. O primeiro é o tempo dos relógios, dividido em unidades iguais e destinado a medir, comparar e prever. O segundo é o tempo tal como é atravessado: desigual, qualitativo, marcado pelo que acontece. A ficha não entra nos detalhes técnicos da argumentação; limita-se a assinalar a distinção.',
            fr: 'La notion de durée est associée à la philosophie d’Henri Bergson. Elle sert à distinguer deux manières de penser le temps. Le premier est celui des montres, découpé en unités égales et destiné à mesurer, comparer et prévoir. Le second est le temps tel qu’il est traversé : inégal, qualitatif, marqué par ce qui arrive. Cette fiche n’entre pas dans les détails techniques de l’argument ; elle se contente de signaler la distinction.',
          },
        },
        { type: 'h2', text: { pt: 'O tempo que se mede', fr: 'Le temps que l’on mesure' } },
        {
          type: 'p',
          text: {
            pt: 'A medição não é um erro. Ela permite combinar encontros, medir percursos e organizar uma vida em comum. O que a noção de duração questiona é a pretensão de que esse tempo medido esgota a experiência. Uma hora de espera e uma hora de conversa não ocupam o mesmo lugar na memória, embora o relógio as trate de forma idêntica. A diferença não é apenas subjetiva; ela mostra que o critério de medida depende daquilo que se quer conhecer.',
            fr: 'La mesure n’est pas une erreur. Elle permet de fixer des rendez-vous, de mesurer des trajets et d’organiser une vie commune. Ce que la notion de durée conteste est la prétention selon laquelle ce temps mesuré épuiserait l’expérience. Une heure d’attente et une heure de conversation n’occupent pas la même place dans la mémoire, bien que la montre les traite de façon identique. La différence n’est pas seulement subjective : elle montre que le critère de mesure dépend de ce que l’on veut connaître.',
          },
        },
        { type: 'h2', text: { pt: 'Uma noção útil e limitada', fr: 'Une notion utile et limitée' } },
        {
          type: 'p',
          text: {
            pt: 'Ler esta noção não exige aceitar uma doutrina completa. Ela pode funcionar como uma ferramenta simples: perguntar se aquilo que chamamos de tempo perdido foi realmente perdido, ou apenas medido por um critério que não se aplicava. Como toda a noção filosófica, tem um custo. Ao valorizar a experiência vivida, pode deixar de lado o que a medida técnica tornou possível. Vale a pena manter as duas em vista ao mesmo tempo.',
            fr: 'Lire cette notion n’exige pas d’accepter une doctrine complète. Elle peut fonctionner comme un outil simple : demander si ce que nous appelons temps perdu l’a réellement été, ou s’il a seulement été mesuré selon un critère qui ne s’appliquait pas. Comme toute notion philosophique, elle a un coût. En valorisant l’expérience vécue, elle peut laisser de côté ce que la mesure technique a rendu possible. Il vaut mieux garder les deux en vue en même temps.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'A noção de duração é associada à filosofia de Henri Bergson. Ela serve para distinguir dois modos de pensar o tempo. O primeiro é o tempo dos relógios, dividido em unidades iguais e destinado a medir, comparar e prever. O segundo é o tempo tal como é atravessado: desigual, qualitativo, marcado pelo que acontece. A ficha não entra nos detalhes técnicos da argumentação; limita-se a assinalar a distinção.',
            fr: 'La notion de durée est associée à la philosophie d’Henri Bergson. Elle sert à distinguer deux manières de penser le temps. Le premier est celui des montres, découpé en unités égales et destiné à mesurer, comparer et prévoir. Le second est le temps tel qu’il est traversé : inégal, qualitatif, marqué par ce qui arrive. Cette fiche n’entre pas dans les détails techniques de l’argument ; elle se contente de signaler la distinction.',
          },
        },
        { type: 'h2', text: { pt: 'O tempo que se mede', fr: 'Le temps que l’on mesure' } },
        {
          type: 'p',
          text: {
            pt: 'A medição não é um erro. Ela permite combinar encontros, medir percursos e organizar uma vida em comum. O que a noção de duração questiona é a pretensão de que esse tempo medido esgota a experiência. Uma hora de espera e uma hora de conversa não ocupam o mesmo lugar na memória, embora o relógio as trate de forma idêntica. A diferença não é apenas subjetiva; ela mostra que o critério de medida depende daquilo que se quer conhecer.',
            fr: 'La mesure n’est pas une erreur. Elle permet de fixer des rendez-vous, de mesurer des trajets et d’organiser une vie commune. Ce que la notion de durée conteste est la prétention selon laquelle ce temps mesuré épuiserait l’expérience. Une heure d’attente et une heure de conversation n’occupent pas la même place dans la mémoire, bien que la montre les traite de façon identique. La différence n’est pas seulement subjective : elle montre que le critère de mesure dépend de ce que l’on veut connaître.',
          },
        },
        { type: 'h2', text: { pt: 'Uma noção útil e limitada', fr: 'Une notion utile et limitée' } },
        {
          type: 'p',
          text: {
            pt: 'Ler esta noção não exige aceitar uma doutrina completa. Ela pode funcionar como uma ferramenta simples: perguntar se aquilo que chamamos de tempo perdido foi realmente perdido, ou apenas medido por um critério que não se aplicava. Como toda a noção filosófica, tem um custo. Ao valorizar a experiência vivida, pode deixar de lado o que a medida técnica tornou possível. Vale a pena manter as duas em vista ao mesmo tempo.',
            fr: 'Lire cette notion n’exige pas d’accepter une doctrine complète. Elle peut fonctionner comme un outil simple : demander si ce que nous appelons temps perdu l’a réellement été, ou s’il a seulement été mesuré selon un critère qui ne s’appliquait pas. Comme toute notion philosophique, elle a un coût. En valorisant l’expérience vécue, elle peut laisser de côté ce que la mesure technique a rendu possible. Il vaut mieux garder les deux en vue en même temps.',
          },
        },
      ],
    },
  },
  {
    slug: 'being-and-time',
    kind: 'library',
    libraryKind: 'book',
    title: { pt: 'Ser e Tempo', fr: 'Être et Temps' },
    subtitle: {
      pt: 'Uma ficha sobre uma pergunta que atravessa a obra',
      fr: 'Une fiche sur une question qui traverse l’œuvre',
    },
    summary: {
      pt: 'Apresentação deliberadamente limitada: esta obra é difícil, e uma ficha introdutória não a substitui.',
      fr: 'Présentation délibérément limitée : cette œuvre est exigeante, et une fiche introductive ne la remplace pas.',
    },
    reference: {
      pt: 'Obra de Martin Heidegger.',
      fr: 'Œuvre de Martin Heidegger.',
    },
    image: 'shelf',
    date: '2026-09-11',
    categories: ['existence', 'time'],
    related: ['duration', 'attention', 'albert-camus'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Ser e Tempo é uma obra de Martin Heidegger. Uma ficha introdutória corre o risco de simplificar aquilo que o texto tornou deliberadamente difícil. Por isso, este registo não oferece um resumo do argumento. Apenas assinala uma pergunta que percorre a obra: o que queremos dizer quando falamos de ser, e de que modo essa pergunta se liga à experiência de existir. A leitura da obra continua por conta de cada pessoa.',
            fr: 'Être et Temps est une œuvre de Martin Heidegger. Une fiche introductive risque de simplifier ce que le texte a rendu délibérément difficile. C’est pourquoi cette notice n’offre pas de résumé de l’argument. Elle signale seulement une question qui traverse l’œuvre : que voulons-nous dire lorsque nous parlons de l’être, et comment cette question se relie à l’expérience d’exister. La lecture de l’œuvre reste l’affaire de chacun.',
          },
        },
        { type: 'h2', text: { pt: 'A pergunta e o quotidiano', fr: 'La question et le quotidien' } },
        {
          type: 'p',
          text: {
            pt: 'O livro aproxima-se dessa pergunta a partir de características da vida corrente: o uso de objectos, o trabalho, a convivência, o modo como nos orientamos no dia-a-dia. O que parece familiar torna-se, então, matéria de análise. Não se trata de procurar uma definição imediata, mas de mostrar que a pergunta foi esquecida precisamente porque as respostas práticas pareciam suficientes. É um percurso longo, e esta ficha não o representa.',
            fr: 'Le livre s’approche de cette question à partir de traits de la vie courante : l’usage des objets, le travail, la cohabitation, la manière dont nous nous orientons au quotidien. Ce qui paraît familier devient alors matière d’analyse. Il ne s’agit pas de chercher une définition immédiate, mais de montrer que la question a été oubliée précisément parce que les réponses pratiques semblaient suffire. C’est un long parcours, et cette fiche ne le représente pas.',
          },
        },
        { type: 'h2', text: { pt: 'O tempo e o limite', fr: 'Le temps et la limite' } },
        {
          type: 'p',
          text: {
            pt: 'A segunda parte do título não é um acrescento: o tempo aparece ligado à forma finita da existência humana. Esta ligação não precisa de ser aqui explicada em detalhe. Basta notar que ela impede uma leitura puramente abstracta. A obra não fala de um tempo neutro, medido em intervalos, mas do modo como a própria vida se reconhece como limitada. Quem procura uma introdução mais ampla pode começar pelas fichas sobre duração e atenção.',
            fr: 'La seconde partie du titre n’est pas un ajout : le temps apparaît lié à la forme finie de l’existence humaine. Ce lien n’a pas besoin d’être expliqué ici en détail. Il suffit de remarquer qu’il empêche une lecture purement abstraite. L’œuvre ne parle pas d’un temps neutre, mesuré en intervalles, mais de la manière dont la vie se reconnaît elle-même comme limitée. Pour une introduction plus large, on peut commencer par les fiches sur la durée et l’attention.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Ser e Tempo é uma obra de Martin Heidegger. Uma ficha introdutória corre o risco de simplificar aquilo que o texto tornou deliberadamente difícil. Por isso, este registo não oferece um resumo do argumento. Apenas assinala uma pergunta que percorre a obra: o que queremos dizer quando falamos de ser, e de que modo essa pergunta se liga à experiência de existir. A leitura da obra continua por conta de cada pessoa.',
            fr: 'Être et Temps est une œuvre de Martin Heidegger. Une fiche introductive risque de simplifier ce que le texte a rendu délibérément difficile. C’est pourquoi cette notice n’offre pas de résumé de l’argument. Elle signale seulement une question qui traverse l’œuvre : que voulons-nous dire lorsque nous parlons de l’être, et comment cette question se relie à l’expérience d’exister. La lecture de l’œuvre reste l’affaire de chacun.',
          },
        },
        { type: 'h2', text: { pt: 'A pergunta e o quotidiano', fr: 'La question et le quotidien' } },
        {
          type: 'p',
          text: {
            pt: 'O livro aproxima-se dessa pergunta a partir de características da vida corrente: o uso de objectos, o trabalho, a convivência, o modo como nos orientamos no dia-a-dia. O que parece familiar torna-se, então, matéria de análise. Não se trata de procurar uma definição imediata, mas de mostrar que a pergunta foi esquecida precisamente porque as respostas práticas pareciam suficientes. É um percurso longo, e esta ficha não o representa.',
            fr: 'Le livre s’approche de cette question à partir de traits de la vie courante : l’usage des objets, le travail, la cohabitation, la manière dont nous nous orientons au quotidien. Ce qui paraît familier devient alors matière d’analyse. Il ne s’agit pas de chercher une définition immédiate, mais de montrer que la question a été oubliée précisément parce que les réponses pratiques semblaient suffire. C’est un long parcours, et cette fiche ne le représente pas.',
          },
        },
        { type: 'h2', text: { pt: 'O tempo e o limite', fr: 'Le temps et la limite' } },
        {
          type: 'p',
          text: {
            pt: 'A segunda parte do título não é um acrescento: o tempo aparece ligado à forma finita da existência humana. Esta ligação não precisa de ser aqui explicada em detalhe. Basta notar que ela impede uma leitura puramente abstracta. A obra não fala de um tempo neutro, medido em intervalos, mas do modo como a própria vida se reconhece como limitada. Quem procura uma introdução mais ampla pode começar pelas fichas sobre duração e atenção.',
            fr: 'La seconde partie du titre n’est pas un ajout : le temps apparaît lié à la forme finie de l’existence humaine. Ce lien n’a pas besoin d’être expliqué ici en détail. Il suffit de remarquer qu’il empêche une lecture purement abstraite. L’œuvre ne parle pas d’un temps neutre, mesuré en intervalles, mais de la manière dont la vie se reconnaît elle-même comme limitée. Pour une introduction plus large, on peut commencer par les fiches sur la durée et l’attention.',
          },
        },
      ],
    },
  },
  {
    slug: 'albert-camus',
    kind: 'library',
    libraryKind: 'author',
    title: { pt: 'Albert Camus', fr: 'Albert Camus' },
    subtitle: {
      pt: 'A recusa da explicação fácil e a atenção ao presente',
      fr: 'Le refus de l’explication facile et l’attention au présent',
    },
    summary: {
      pt: 'Uma nota introdutória sobre um autor que escreveu sobre o absurdo, a revolta e a vida sensível, sem oferecer sistemas fechados.',
      fr: 'Une note introductive sur un auteur qui a écrit sur l’absurde, la révolte et la vie sensible, sans proposer de systèmes fermés.',
    },
    reference: {
      pt: 'Escritor e filósofo francês.',
      fr: 'Écrivain et philosophe français.',
    },
    image: 'reading',
    date: '2026-11-20',
    categories: ['meaning', 'freedom'],
    related: ['stoicism', 'solitude', 'meditations'],
    body: {
      pt: [
        {
          type: 'p',
          text: {
            pt: 'Albert Camus foi escritor e filósofo francês. A sua obra inclui romances, contos, ensaios e peças de teatro. Esta ficha não pretende enumerá-los nem propor uma leitura obrigatória. O que aqui importa é assinalar alguns temas que tornam a sua escrita reconhecível: a dificuldade de dar um sentido completo à experiência, a recusa de explicações consoladoras e a atenção ao que é sensível no presente.',
            fr: 'Albert Camus fut écrivain et philosophe français. Son œuvre comprend des romans, des nouvelles, des essais et des pièces de théâtre. Cette fiche ne prétend pas les énumérer ni proposer une lecture obligatoire. Ce qui compte ici est de signaler quelques thèmes qui rendent son écriture reconnaissable : la difficulté de donner un sens complet à l’expérience, le refus des explications consolantes et l’attention à ce qui est sensible dans le présent.',
          },
        },
        { type: 'h2', text: { pt: 'Absurdo e revolta', fr: 'Absurde et révolte' } },
        {
          type: 'p',
          text: {
            pt: 'Os temas do absurdo e da revolta aparecem nos seus ensaios e na ficção. Não são fórmulas para resolver uma questão, mas maneiras de a manter aberta. No primeiro caso, o problema está na distância entre o que esperamos do mundo e o que ele oferece. No segundo, está na decisão de não responder a essa distância com a indiferença. A ficção e o ensaio tratam estas perguntas em registos distintos, sem que uma forma substitua a outra.',
            fr: 'Les thèmes de l’absurde et de la révolte apparaissent dans ses essais comme dans sa fiction. Ce ne sont pas des formules pour résoudre une question, mais des manières de la maintenir ouverte. Dans le premier cas, le problème tient à la distance entre ce que nous attendons du monde et ce qu’il offre. Dans le second, il tient à la décision de ne pas répondre à cette distance par l’indifférence. Le roman et l’essai traitent ces questions dans des registres distincts, sans qu’une forme remplace l’autre.',
          },
        },
        { type: 'h2', text: { pt: 'Uma escrita que se lê devagar', fr: 'Une écriture qui se lit lentement' } },
        {
          type: 'p',
          text: {
            pt: 'A prosa de Camus é frequentemente citada por frases curtas, o que pode dar a impressão de uma filosofia de máximas. Vale a pena ler os textos completos antes de tirar conclusões. A clareza da superfície não impede uma construção cuidadosa. Para quem se aproxima pela primeira vez, a ficha sobre estoicismo oferece um contraste útil: há uma proximidade na recusa de certas consolações, mas não uma identidade de métodos.',
            fr: 'La prose de Camus est souvent citée par phrases courtes, ce qui peut donner l’impression d’une philosophie de maximes. Il vaut mieux lire les textes complets avant de tirer des conclusions. La clarté de la surface n’exclut pas une construction soignée. Pour qui s’en approche pour la première fois, la fiche sur le stoïcisme offre un contraste utile : il y a une proximité dans le refus de certaines consolations, mais pas une identité de méthodes.',
          },
        },
      ],
      fr: [
        {
          type: 'p',
          text: {
            pt: 'Albert Camus foi escritor e filósofo francês. A sua obra inclui romances, contos, ensaios e peças de teatro. Esta ficha não pretende enumerá-los nem propor uma leitura obrigatória. O que aqui importa é assinalar alguns temas que tornam a sua escrita reconhecível: a dificuldade de dar um sentido completo à experiência, a recusa de explicações consoladoras e a atenção ao que é sensível no presente.',
            fr: 'Albert Camus fut écrivain et philosophe français. Son œuvre comprend des romans, des nouvelles, des essais et des pièces de théâtre. Cette fiche ne prétend pas les énumérer ni proposer une lecture obligatoire. Ce qui compte ici est de signaler quelques thèmes qui rendent son écriture reconnaissable : la difficulté de donner un sens complet à l’expérience, le refus des explications consolantes et l’attention à ce qui est sensible dans le présent.',
          },
        },
        { type: 'h2', text: { pt: 'Absurdo e revolta', fr: 'Absurde et révolte' } },
        {
          type: 'p',
          text: {
            pt: 'Os temas do absurdo e da revolta aparecem nos seus ensaios e na ficção. Não são fórmulas para resolver uma questão, mas maneiras de a manter aberta. No primeiro caso, o problema está na distância entre o que esperamos do mundo e o que ele oferece. No segundo, está na decisão de não responder a essa distância com a indiferença. A ficção e o ensaio tratam estas perguntas em registos distintos, sem que uma forma substitua a outra.',
            fr: 'Les thèmes de l’absurde et de la révolte apparaissent dans ses essais comme dans sa fiction. Ce ne sont pas des formules pour résoudre une question, mais des manières de la maintenir ouverte. Dans le premier cas, le problème tient à la distance entre ce que nous attendons du monde et ce qu’il offre. Dans le second, il tient à la décision de ne pas répondre à cette distance par l’indifférence. Le roman et l’essai traitent ces questions dans des registres distincts, sans qu’une forme remplace l’autre.',
          },
        },
        { type: 'h2', text: { pt: 'Uma escrita que se lê devagar', fr: 'Une écriture qui se lit lentement' } },
        {
          type: 'p',
          text: {
            pt: 'A prosa de Camus é frequentemente citada por frases curtas, o que pode dar a impressão de uma filosofia de máximas. Vale a pena ler os textos completos antes de tirar conclusões. A clareza da superfície não impede uma construção cuidadosa. Para quem se aproxima pela primeira vez, a ficha sobre estoicismo oferece um contraste útil: há uma proximidade na recusa de certas consolações, mas não uma identidade de métodos.',
            fr: 'La prose de Camus est souvent citée par phrases courtes, ce qui peut donner l’impression d’une philosophie de maximes. Il vaut mieux lire les textes complets avant de tirer des conclusions. La clarté de la surface n’exclut pas une construction soignée. Pour qui s’en approche pour la première fois, la fiche sur le stoïcisme offre un contraste utile : il y a une proximité dans le refus de certaines consolations, mais pas une identité de méthodes.',
          },
        },
      ],
    },
  },
];
