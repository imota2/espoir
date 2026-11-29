import type { Locale } from './types';

/**
 * The legal documents are structured (sections, paragraphs, lists and links),
 * so they live here instead of the flat string dictionaries in translations.ts.
 * Both languages must keep exactly the same structure; legalDocs.test.ts checks it.
 */
export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalLink {
  label: string;
  url: string;
}

export interface LegalRelatedLink {
  label: string;
  to: string;
}

export interface LegalDocument {
  label: string;
  title: string;
  intro: string;
  updated: string;
  summaryTitle: string;
  summary: string[];
  tocTitle: string;
  sections: LegalSection[];
  referencesTitle: string;
  references: LegalLink[];
  relatedTitle: string;
  related: LegalRelatedLink[];
  closing: string;
}

export type LegalPage = 'privacy' | 'terms';

export const legalDocs: Record<Locale, Record<LegalPage, LegalDocument>> = {
  pt: {
    privacy: {
      label: 'PRIVACIDADE',
      title: 'Privacidade e proteção de dados',
      intro: 'Este documento explica, de forma concreta, quais dados existem neste site, onde ficam, para que são usados e o que você pode fazer com eles. Quando um recurso depende de configuração externa, dizemos isso expressamente.',
      updated: 'Atualizado em 29 de novembro de 2026.',
      summaryTitle: 'Em resumo',
      summary: [
        'Sem conta, o diário, os favoritos, as notas e as preferências ficam apenas neste navegador.',
        'A conta é opcional: quando existe, a sincronização usa o projeto Supabase configurado e regras de acesso por usuário.',
        'Não há analytics, pixels publicitários nem rastreamento próprio.',
        'Você pode exportar, corrigir e excluir os seus registos nas páginas Conta e Preferências.',
      ],
      tocTitle: 'Neste documento',
      sections: [
        {
          id: 'responsavel',
          title: 'Quem é responsável pelos dados',
          paragraphs: [
            'O espoir é uma publicação independente e sem fins comerciais. Não há pessoa jurídica, equipe editorial formal ou serviço de atendimento ao público por trás do site. Para efeitos da LGPD e do RGPD, o controlador é quem mantém esta publicação; como ainda não há canal de contacto público divulgado, este documento é a forma disponível de descrever o tratamento de dados.',
            'O site pode funcionar em dois regimes: sem conta, com tudo guardado no navegador, ou com conta, se um projeto Supabase estiver configurado. As regras abaixo cobrem os dois casos.',
          ],
        },
        {
          id: 'dados',
          title: 'Quais dados são tratados e para quê',
          paragraphs: [
            'Tratamos apenas o necessário para a leitura e para o uso das ferramentas pessoais. Não pedimos nome completo, telefone, endereço, documento de identificação nem dados de pagamento.',
            'Os dados usados são:',
          ],
          items: [
            'Idioma e modo de leitura: escolhas suas, guardadas no navegador, para manter a interface como você a deixou.',
            'Diário (título, texto, categoria, data e marcação de favorito), rascunho e notas rápidas: escritos por você, usados apenas para mostrar as suas entradas e permitir pesquisa, filtros e exportação.',
            'Favoritos: identificadores dos conteúdos que você marca, para recuperá-los e alimentar a lista de leitura.',
            'Dados de conta (endereço de e-mail, identificador do usuário e estado da sessão): fornecidos por você ou pelo provedor de login, usados para autenticar e sincronizar os seus registos.',
            'Dados técnicos de conexão, como endereço IP e tipo de navegador: gerados automaticamente ao carregar a página e os serviços externos, necessários para entregar o conteúdo e manter a segurança.',
          ],
        },
        {
          id: 'local',
          title: 'Dados guardados neste dispositivo',
          paragraphs: [
            'Sem sessão iniciada, as entradas do diário, o rascunho, os favoritos, as notas e as preferências são gravados no armazenamento local (localStorage) deste navegador, sob chaves prefixadas por “espoir:”. O espoir não envia esses dados a um servidor.',
            'Eles permanecem até você excluí-los na página Preferências ou limpar os dados do site no navegador. Não aparecem noutros dispositivos e podem desaparecer se usar o modo privado, se o navegador apagar dados ao fechar ou se o armazenamento estiver cheio.',
            'Quem tiver acesso ao dispositivo, ou extensões do navegador com permissão para ler páginas, pode aceder a esses dados. Use o diário com essa limitação em mente.',
          ],
        },
        {
          id: 'conta',
          title: 'Conta e sincronização na nuvem',
          paragraphs: [
            'A conta é opcional e só existe se o projeto tiver sido configurado com Supabase. Nesse caso, as entradas do diário e os favoritos são enviados ao projeto Supabase indicado. As tabelas diary_entries e favorites são protegidas por Row Level Security (RLS): cada registo pertence a um usuário e só esse usuário pode lê-lo, alterá-lo ou excluí-lo.',
            'O navegador usa apenas a chave pública (anon/publishable) do Supabase. Nunca há uma chave de administrador (service_role) no código entregue ao navegador. A senha é processada pelo serviço de autenticação: o espoir nunca a recebe nem a guarda em texto simples.',
            'A sessão é mantida pelo cliente de autenticação para evitar um novo login a cada visita. Sair da conta encerra a sessão no dispositivo usado; em computadores partilhados, use sempre essa opção ao terminar.',
            'Ao entrar numa conta, as entradas locais antigas não são enviadas automaticamente: a importação é uma ação explícita. As notas rápidas e o modo de leitura continuam locais, mesmo com conta ativa.',
          ],
        },
        {
          id: 'google',
          title: 'Login com Google',
          paragraphs: [
            'Quando o provedor Google estiver ativado no projeto Supabase e um Client ID público estiver configurado, o botão de login usa o Google Identity Services. Nesse caso, o Google processa a autenticação e recebe o pedido de acesso; o espoir recebe um token de identidade e o endereço de e-mail associado.',
            'O botão não seleciona contas automaticamente. Se não quiser usar este serviço, utilize o login com e-mail e senha ou continue sem conta. As regras do Google aplicam-se ao próprio serviço de login; consulte as referências no fim deste documento.',
          ],
        },
        {
          id: 'terceiros',
          title: 'Serviços de terceiros',
          paragraphs: [
            'Alguns recursos vêm de serviços externos: as fontes tipográficas são carregadas do Google Fonts e as fotografias do Unsplash. Ao abrir a página, o navegador liga-se diretamente a esses serviços, que podem registar endereço IP, tipo de navegador e outras informações técnicas conforme as suas próprias políticas.',
            'O site é publicado como arquivos estáticos; o serviço de alojamento também pode registar pedidos de acesso para entrega de conteúdo e segurança. Quando há conta ativa, o Supabase processa os dados sincronizados.',
            'Não há scripts de terceiros para medir audiência, pixels de publicidade nem ferramentas de remarketing.',
            'Cada fornecedor tem a sua política de privacidade; as ligações úteis estão no fim deste documento.',
          ],
        },
        {
          id: 'bases',
          title: 'Bases legais e consentimento (LGPD / RGPD)',
          paragraphs: [
            'Sem conta, o uso do armazenamento local para preferências e registos pessoais depende da sua escolha de usar as ferramentas. Você pode retirar esse consentimento a qualquer momento, excluindo os dados locais.',
            'Com conta, o tratamento dos dados de autenticação e sincronização é necessário para executar o serviço que você pediu. Medidas de segurança e registos técnicos de acesso baseiam-se no interesse legítimo de manter o site disponível e protegido.',
            'Não pedimos consentimento para publicidade porque não fazemos publicidade. Não há decisões automatizadas que produzam efeitos jurídicos ou significativos.',
            'A LGPD pode aplicar-se no Brasil e o RGPD na Europa; a lei do seu país pode oferecer direitos adicionais. Nada neste documento retira direitos garantidos por lei.',
          ],
        },
        {
          id: 'cookies',
          title: 'Cookies e tecnologias semelhantes',
          paragraphs: [
            'O espoir não define cookies próprios para publicidade, análise ou rastreio. Não usamos pixels, impressão digital do navegador nem scripts de terceiros para seguir a sua navegação.',
            'O armazenamento local guarda idioma, modo de leitura, diário, rascunho, favoritos e notas. Com conta ativa, o cliente de autenticação pode guardar tokens de sessão nesse armazenamento ou em cookies definidos pelo provedor, necessários para manter a sessão.',
            'Serviços externos como Google Fonts, Unsplash e Supabase podem definir os seus próprios cookies ao receber pedidos do seu navegador. Bloquear cookies de terceiros nas definições não impede a leitura do site, mas pode afetar o login.',
          ],
        },
        {
          id: 'retencao',
          title: 'Segurança, partilha e retenção',
          paragraphs: [
            'Não vendemos, alugamos nem partilhamos os seus dados com anunciantes. Os dados sincronizados ficam no projeto Supabase configurado e os restantes ficam no seu dispositivo. A publicação é estática e não tem base de dados própria.',
            'O acesso à nuvem é limitado pelas políticas RLS e pelo uso da chave pública no navegador; o site publicado é servido por HTTPS. Ainda assim, nenhum sistema é absolutamente seguro: evite escrever no diário dados de outras pessoas sem consentimento e não partilhe as suas credenciais.',
            'Os registos locais são conservados até você excluí-los ou limpar os dados do site. Os registos na nuvem são conservados até você excluí-los pela interface. Cópias de segurança dos fornecedores podem manter dados por mais algum tempo, conforme as políticas desses serviços.',
            'Não existe ainda uma função de exclusão da conta na interface. A exclusão das entradas do diário e dos favoritos está disponível na página Preferências. Não prometemos uma capacidade que ainda não existe.',
          ],
        },
        {
          id: 'direitos',
          title: 'Direitos do titular dos dados',
          paragraphs: [
            'Você pode confirmar a existência de dados, aceder ao seu conteúdo, corrigir entradas, exportar o diário em JSON, excluir entradas individualmente ou todas, e remover favoritos, notas e preferências. Essas ações estão nas páginas Diário, Recursos, Preferências e Conta.',
            'Com base na LGPD e no RGPD, você também pode pedir anonimização, portabilidade, informação sobre compartilhamentos e revisão de decisões automatizadas. Este projeto não toma decisões automatizadas.',
            'O espoir não tem ainda um canal de contacto público. Enquanto ele não existe, os controlos da interface são a via disponível para exercer os seus direitos; pedidos que exijam ação do mantenedor não podem ser enviados por este site. Sugestões e correções podem ser encaminhadas pelo repositório do projeto, quando disponível.',
            'Retirar o consentimento não afeta a legalidade do tratamento realizado antes disso.',
          ],
        },
        {
          id: 'transferencias',
          title: 'Transferências internacionais',
          paragraphs: [
            'O espoir não transfere dados deliberadamente para fora do país. Os fornecedores de alojamento, autenticação, fontes e imagens podem processar informações em centros de dados de outros países, segundo as suas próprias políticas e garantias.',
            'Se estiver fora do Brasil, a lei do seu país pode aplicar-se ao tratamento dos seus dados; consulte as políticas dos fornecedores listadas abaixo.',
          ],
        },
        {
          id: 'menores',
          title: 'Menores de idade',
          paragraphs: [
            'O site é uma publicação de leitura e reflexão dirigida a adultos. Não solicitamos dados de crianças e não temos conhecimento de registos feitos por menores de 13 anos, ou da idade mínima aplicável no seu país quando essa idade for superior.',
            'Se você é responsável por um menor e encontrar dados dele no site, use as ferramentas de exclusão disponíveis ou recorra ao repositório do projeto, quando estiver disponível.',
          ],
        },
        {
          id: 'alteracoes',
          title: 'Alterações nesta política',
          paragraphs: [
            'Esta política pode ser atualizada quando o projeto ou a configuração mudar. A data no início indica a versão vigente. Não há notificação automática de alterações: consulte esta página periodicamente.',
            'Quando uma alteração depender de um serviço externo, a redação das políticas desse serviço é da responsabilidade do respetivo fornecedor.',
          ],
        },
      ],
      referencesTitle: 'Políticas dos serviços envolvidos',
      references: [
        { label: 'Google — Privacidade e termos', url: 'https://policies.google.com/privacy' },
        { label: 'Supabase — Privacidade', url: 'https://supabase.com/privacy' },
        { label: 'Unsplash — Privacidade', url: 'https://unsplash.com/privacy' },
        { label: 'LGPD — texto oficial (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
        { label: 'RGPD — texto oficial (União Europeia)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      ],
      relatedTitle: 'Onde gerir os seus dados',
      related: [
        { label: 'Conta e sessão', to: '/conta' },
        { label: 'Preferências e exclusão local', to: '/preferencias' },
        { label: 'Diário', to: '/diario' },
        { label: 'Termos de uso', to: '/termos' },
      ],
      closing: 'Mais do que promessas gerais, este documento descreve o que o site faz hoje. Se uma funcionalidade ainda não existe, ela não é apresentada como existente.',
    },
    terms: {
      label: 'TERMOS',
      title: 'Termos de uso',
      intro: 'Estes termos definem o que o espoir oferece, como pode ser usado e quais são os limites da publicação. Ao navegar no site, você aceita as condições abaixo.',
      updated: 'Atualizado em 29 de novembro de 2026.',
      summaryTitle: 'Em resumo',
      summary: [
        'Publicação independente, sem fins comerciais e sem serviços de saúde.',
        'Os textos são para leitura e reflexão, não diagnóstico nem aconselhamento profissional.',
        'A conta e a sincronização são opcionais; o diário é pessoal e de sua responsabilidade.',
        'Conteúdos de terceiros continuam sob as regras dos respetivos proprietários.',
      ],
      tocTitle: 'Neste documento',
      sections: [
        {
          id: 'aceitacao',
          title: 'Aceitação e alcance',
          paragraphs: [
            'Ao aceder ou usar qualquer página do espoir, você declara que leu e aceita estes termos e a política de privacidade. Se não concordar, não use o site.',
            'Estes termos aplicam-se a todas as páginas, conteúdos e ferramentas desta publicação. A versão vigente é a indicada pela data no início.',
          ],
        },
        {
          id: 'projeto',
          title: 'O que é o espoir',
          paragraphs: [
            'O espoir é um espaço independente de leitura, reflexão e autoconhecimento, em português e francês. É uma publicação editorial simples, sem equipe institucional, fins comerciais ou cadastro obrigatório.',
            'O projeto não é clínica, consultório, serviço de emergência nem serviço de saúde. Não oferece psicoterapia, diagnóstico, tratamento, aconselhamento médico, jurídico ou financeiro.',
            'Em situação de risco ou crise, contacte os serviços de emergência ou um profissional qualificado do seu país. Nenhum texto deste site substitui esse atendimento.',
          ],
        },
        {
          id: 'conteudo',
          title: 'Conteúdo, fontes e opiniões',
          paragraphs: [
            'Os textos são oferecidos para leitura e reflexão. Reflexões, ensaios e notas exprimem um ponto de vista e não devem ser lidos como dados clínicos, evidência científica ou instruções de conduta.',
            'As fichas da biblioteca evitam atribuir citações não verificadas. Quando uma informação não pode ser confirmada, ela não é apresentada como facto. Ainda assim, nenhuma publicação é infalível: verifique as fontes antes de reutilizar qualquer informação.',
            'Fotografias e fontes tipográficas são recursos de terceiros; a sua utilização segue as licenças e as políticas dos respetivos proprietários.',
          ],
        },
        {
          id: 'uso',
          title: 'Uso permitido',
          paragraphs: [
            'Você pode ler, pesquisar, marcar favoritos, partilhar ligações e usar as ferramentas pessoais para fins privados e não comerciais.',
            'Não use o site para atividades ilegais, para tentar aceder a dados de outras pessoas, para sobrecarregar o serviço com pedidos automáticos ou para apresentar o conteúdo como seu.',
            'A partilha deve preservar o contexto e o crédito da publicação. A reprodução integral ou o uso comercial de textos, imagens e marcas depende de autorização dos titulares dos direitos.',
          ],
        },
        {
          id: 'conta',
          title: 'Conta opcional',
          paragraphs: [
            'A criação de conta e a sincronização na nuvem dependem da configuração do projeto. Quando disponíveis, são opcionais: sem conta, o diário e os favoritos funcionam apenas no navegador.',
            'Você é responsável pela confidencialidade da sua senha e pela segurança do dispositivo. Use a opção Sair ao terminar num computador partilhado.',
            'Se o projeto não estiver configurado com Supabase, as funções de conta não existem e o site continua a funcionar no modo local.',
          ],
        },
        {
          id: 'diario',
          title: 'Diário e ferramentas pessoais',
          paragraphs: [
            'O diário, os rascunhos, as notas e a lista de leitura são espaços privados. O conteúdo que você escreve é da sua responsabilidade: não insira dados de outras pessoas sem o consentimento delas.',
            'O espoir não revê, não aprova e não se responsabiliza pelo que você escreve. As ferramentas de pesquisa, exportação e exclusão existem para você gerir os seus registos.',
            'Guarde uma cópia de segurança se os registos forem importantes: sem conta, limpar os dados do navegador apaga-os; com conta, a exclusão na interface não pode ser anulada.',
          ],
        },
        {
          id: 'externos',
          title: 'Serviços externos e ligações',
          paragraphs: [
            'O site carrega fontes e imagens de serviços externos e pode incluir ligações para outros endereços. Esses serviços têm regras próprias, sobre as quais o espoir não tem controlo.',
            'A disponibilidade e o conteúdo de serviços de terceiros não são garantidos por esta publicação.',
          ],
        },
        {
          id: 'disponibilidade',
          title: 'Disponibilidade e alterações',
          paragraphs: [
            'O conteúdo é fornecido “como está”. Podemos alterar, corrigir ou retirar textos e funcionalidades sem aviso prévio; a disponibilidade depende da configuração e do alojamento.',
            'Não garantimos funcionamento ininterrupto nem ausência de erros. Se uma ferramenta deixar de estar disponível, os dados locais continuam no navegador até serem excluídos.',
            'A data no início identifica a versão destes termos. Continuar a usar o site após uma atualização significa aceitar a versão então publicada.',
          ],
        },
        {
          id: 'responsabilidade',
          title: 'Responsabilidade e limitações',
          paragraphs: [
            'O espoir não se responsabiliza por danos indiretos decorrentes do uso dos textos ou das ferramentas, na medida permitida por lei.',
            'Nada nestes termos retira direitos que a legislação aplicável garanta ao leitor, incluindo direitos do consumidor e de proteção de dados.',
          ],
        },
        {
          id: 'contacto',
          title: 'Contacto, correções e privacidade',
          paragraphs: [
            'Não há canal de contacto público configurado. Sugestões e correções de conteúdo podem ser enviadas pelo repositório do projeto, quando disponível.',
            'Para questões sobre dados pessoais, consulte a política de privacidade e as páginas Conta e Preferências.',
          ],
        },
      ],
      referencesTitle: 'Leituras oficiais',
      references: [
        { label: 'LGPD — texto oficial (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
        { label: 'RGPD — texto oficial (União Europeia)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      ],
      relatedTitle: 'Documentos e páginas relacionadas',
      related: [
        { label: 'Política de privacidade', to: '/privacidade' },
        { label: 'Preferências e dados', to: '/preferencias' },
        { label: 'Conta', to: '/conta' },
        { label: 'Sobre o projeto', to: '/sobre' },
      ],
      closing: 'Estes termos descrevem a realidade do projeto, não intenções futuras.',
    },
  },
  fr: {
    privacy: {
      label: 'CONFIDENTIALITÉ',
      title: 'Confidentialité et protection des données',
      intro: 'Ce document explique concrètement quelles données existent sur ce site, où elles se trouvent, à quoi elles servent et ce que vous pouvez en faire. Lorsqu’une fonctionnalité dépend d’une configuration externe, nous le précisons expressément.',
      updated: 'Mis à jour le 29 novembre 2026.',
      summaryTitle: 'En résumé',
      summary: [
        'Sans compte, le journal, les favoris, les notes et les préférences restent uniquement dans ce navigateur.',
        'Le compte est facultatif : lorsqu’il existe, la synchronisation utilise le projet Supabase configuré et des règles d’accès par utilisateur.',
        'Il n’y a ni analytics, ni pixels publicitaires, ni suivi propre.',
        'Vous pouvez exporter, corriger et supprimer vos données sur les pages Compte et Préférences.',
      ],
      tocTitle: 'Dans ce document',
      sections: [
        {
          id: 'responsavel',
          title: 'Qui est responsable des données',
          paragraphs: [
            'espoir est une publication indépendante et sans but commercial. Il n’y a ni personne morale, ni équipe éditoriale formelle, ni service d’assistance derrière ce site. Au sens de la LGPD brésilienne et du RGPD, le responsable de traitement est celui qui maintient cette publication ; comme aucun canal de contact public n’est encore annoncé, le présent document est le moyen disponible de décrire le traitement des données.',
            'Le site peut fonctionner de deux manières : sans compte, avec toutes les données dans le navigateur, ou avec un compte si un projet Supabase est configuré. Les règles ci-dessous couvrent les deux cas.',
          ],
        },
        {
          id: 'dados',
          title: 'Quelles données sont traitées et pourquoi',
          paragraphs: [
            'Nous ne traitons que le nécessaire à la lecture et à l’utilisation des outils personnels. Nous ne demandons ni nom complet, ni téléphone, ni adresse, ni pièce d’identité, ni donnée de paiement.',
            'Les données utilisées sont les suivantes :',
          ],
          items: [
            'Langue et mode de lecture : vos choix, enregistrés dans le navigateur, pour conserver l’interface telle que vous l’avez laissée.',
            'Journal (titre, texte, catégorie, date et marqueur de favori), brouillon et notes rapides : écrits par vous, utilisés uniquement pour afficher vos entrées et permettre la recherche, les filtres et l’exportation.',
            'Favoris : identifiants des contenus que vous marquez, pour les retrouver et alimenter la liste de lecture.',
            'Données de compte (adresse e-mail, identifiant utilisateur et état de la session) : fournies par vous ou par le fournisseur de connexion, utilisées pour vous authentifier et synchroniser vos données.',
            'Données techniques de connexion, comme l’adresse IP et le type de navigateur : générées automatiquement lors du chargement de la page et des services externes, nécessaires à la diffusion du contenu et à la sécurité.',
          ],
        },
        {
          id: 'local',
          title: 'Données enregistrées sur cet appareil',
          paragraphs: [
            'Sans session ouverte, les entrées du journal, le brouillon, les favoris, les notes et les préférences sont enregistrés dans le stockage local (localStorage) de ce navigateur, sous des clés préfixées par « espoir : ». espoir n’envoie pas ces données à un serveur.',
            'Elles restent jusqu’à ce que vous les supprimiez sur la page Préférences ou effaciez les données du site dans le navigateur. Elles n’apparaissent pas sur d’autres appareils et peuvent disparaître en mode privé, si le navigateur efface les données à la fermeture ou si le stockage est plein.',
            'Toute personne ayant accès à l’appareil, ou toute extension de navigateur autorisée à lire les pages, peut accéder à ces données. Tenez compte de cette limite en utilisant le journal.',
          ],
        },
        {
          id: 'conta',
          title: 'Compte et synchronisation dans le cloud',
          paragraphs: [
            'Le compte est facultatif et n’existe que si le projet a été configuré avec Supabase. Dans ce cas, les entrées du journal et les favoris sont envoyés au projet Supabase indiqué. Les tables diary_entries et favorites sont protégées par Row Level Security (RLS) : chaque enregistrement appartient à un utilisateur et seul cet utilisateur peut le lire, le modifier ou le supprimer.',
            'Le navigateur n’utilise que la clé publique (anon/publishable) de Supabase. Aucune clé d’administration (service_role) n’est jamais fournie au navigateur. Le mot de passe est traité par le service d’authentification : espoir ne le reçoit ni ne le conserve en clair.',
            'La session est conservée par le client d’authentification pour éviter une nouvelle connexion à chaque visite. Se déconnecter termine la session sur l’appareil utilisé ; sur un ordinateur partagé, utilisez toujours cette option en terminant.',
            'En vous connectant, vos anciennes entrées locales ne sont pas envoyées automatiquement : l’importation est une action explicite. Les notes rapides et le mode lecture restent locaux, même avec un compte actif.',
          ],
        },
        {
          id: 'google',
          title: 'Connexion avec Google',
          paragraphs: [
            'Lorsque le fournisseur Google est activé dans le projet Supabase et qu’un Client ID public est configuré, le bouton de connexion utilise Google Identity Services. Google traite alors l’authentification et reçoit la demande d’accès ; espoir reçoit un jeton d’identité et l’adresse e-mail associée.',
            'Le bouton ne sélectionne pas automatiquement de compte. Si vous ne souhaitez pas utiliser ce service, connectez-vous avec une adresse e-mail et un mot de passe ou continuez sans compte. Les règles de Google s’appliquent à son propre service de connexion ; consultez les références à la fin de ce document.',
          ],
        },
        {
          id: 'terceiros',
          title: 'Services tiers',
          paragraphs: [
            'Certaines ressources proviennent de services externes : les polices de caractères sont chargées depuis Google Fonts et les photographies depuis Unsplash. À l’ouverture de la page, votre navigateur se connecte directement à ces services, qui peuvent enregistrer l’adresse IP, le type de navigateur et d’autres informations techniques selon leurs propres politiques.',
            'Le site est publié sous forme de fichiers statiques ; le service d’hébergement peut également enregistrer les demandes d’accès pour la diffusion du contenu et la sécurité. Lorsqu’un compte est actif, Supabase traite les données synchronisées.',
            'Il n’existe aucun script tiers pour mesurer l’audience, aucun pixel publicitaire et aucun outil de reciblage.',
            'Chaque fournisseur a sa propre politique de confidentialité ; les liens utiles figurent à la fin de ce document.',
          ],
        },
        {
          id: 'bases',
          title: 'Bases légales et consentement (LGPD / RGPD)',
          paragraphs: [
            'Sans compte, l’utilisation du stockage local pour les préférences et les données personnelles dépend de votre choix d’utiliser les outils. Vous pouvez retirer ce consentement à tout moment en supprimant les données locales.',
            'Avec un compte, le traitement des données d’authentification et de synchronisation est nécessaire à l’exécution du service que vous demandez. Les mesures de sécurité et les journaux techniques d’accès reposent sur l’intérêt légitime de maintenir le site disponible et protégé.',
            'Nous ne demandons pas de consentement à des fins publicitaires, car nous ne faisons pas de publicité. Il n’existe aucune décision automatisée produisant des effets juridiques ou significatifs.',
            'La LGPD peut s’appliquer au Brésil et le RGPD en Europe ; la loi de votre pays peut offrir des droits supplémentaires. Rien dans ce document ne retire un droit garanti par la loi.',
          ],
        },
        {
          id: 'cookies',
          title: 'Cookies et technologies similaires',
          paragraphs: [
            'espoir ne définit aucun cookie propre à des fins publicitaires, d’analyse ou de suivi. Nous n’utilisons ni pixels, ni empreinte du navigateur, ni script tiers pour suivre votre navigation.',
            'Le stockage local conserve la langue, le mode lecture, le journal, le brouillon, les favoris et les notes. Avec un compte actif, le client d’authentification peut conserver des jetons de session dans ce stockage ou dans des cookies définis par le fournisseur, nécessaires au maintien de la session.',
            'Des services externes comme Google Fonts, Unsplash et Supabase peuvent définir leurs propres cookies lorsqu’ils reçoivent des demandes de votre navigateur. Bloquer les cookies tiers dans les réglages n’empêche pas la lecture du site, mais peut affecter la connexion.',
          ],
        },
        {
          id: 'retencao',
          title: 'Sécurité, partage et conservation',
          paragraphs: [
            'Nous ne vendons, ne louons ni ne partageons vos données avec des annonceurs. Les données synchronisées restent dans le projet Supabase configuré et les autres restent sur votre appareil. La publication est statique et n’a pas de base de données propre.',
            'L’accès au cloud est limité par les politiques RLS et par l’utilisation de la clé publique dans le navigateur ; le site publié est servi en HTTPS. Néanmoins, aucun système n’est absolument sûr : évitez d’insérer dans le journal des données concernant d’autres personnes sans leur consentement et ne partagez pas vos identifiants.',
            'Les données locales sont conservées jusqu’à ce que vous les supprimiez ou effaciez les données du site. Les données dans le cloud sont conservées jusqu’à ce que vous les supprimiez via l’interface. Les sauvegardes des fournisseurs peuvent conserver des données un peu plus longtemps, selon leurs politiques.',
            'Il n’existe pas encore de fonction de suppression de compte dans l’interface. La suppression des entrées du journal et des favoris est disponible sur la page Préférences. Nous ne promettons pas une fonctionnalité qui n’existe pas encore.',
          ],
        },
        {
          id: 'direitos',
          title: 'Droits de la personne concernée',
          paragraphs: [
            'Vous pouvez confirmer l’existence de données, accéder à leur contenu, corriger des entrées, exporter le journal au format JSON, supprimer une entrée ou toutes les entrées, et retirer des favoris, des notes et des préférences. Ces actions se trouvent sur les pages Journal, Ressources, Préférences et Compte.',
            'En vertu de la LGPD et du RGPD, vous pouvez également demander l’anonymisation, la portabilité, des informations sur les partages et la révision de décisions automatisées. Ce projet ne prend aucune décision automatisée.',
            'espoir n’a pas encore de canal de contact public. Tant qu’il n’existe pas, les commandes de l’interface sont le moyen disponible d’exercer vos droits ; les demandes nécessitant une intervention du mainteneur ne peuvent pas être envoyées via ce site. Suggestions et corrections peuvent être adressées au dépôt du projet, lorsqu’il sera disponible.',
            'Le retrait du consentement n’affecte pas la légalité du traitement effectué auparavant.',
          ],
        },
        {
          id: 'transferencias',
          title: 'Transferts internationaux',
          paragraphs: [
            'espoir ne transfère pas de données volontairement hors du pays. Les fournisseurs d’hébergement, d’authentification, de polices et d’images peuvent traiter des informations dans des centres de données d’autres pays, selon leurs propres politiques et garanties.',
            'Si vous êtes hors du Brésil, la loi de votre pays peut s’appliquer au traitement de vos données ; consultez les politiques des fournisseurs listées ci-dessous.',
          ],
        },
        {
          id: 'menores',
          title: 'Mineurs',
          paragraphs: [
            'Le site est une publication de lecture et de réflexion destinée aux adultes. Nous ne demandons pas de données concernant des enfants et nous n’avons pas connaissance d’enregistrements faits par des mineurs de moins de 13 ans, ou de l’âge minimum applicable dans votre pays si celui-ci est supérieur.',
            'Si vous êtes responsable d’un mineur et trouvez ses données sur le site, utilisez les outils de suppression disponibles ou adressez-vous au dépôt du projet, lorsqu’il sera disponible.',
          ],
        },
        {
          id: 'alteracoes',
          title: 'Modifications de cette politique',
          paragraphs: [
            'Cette politique peut être mise à jour lorsque le projet ou sa configuration change. La date indiquée au début précise la version en vigueur. Il n’existe pas de notification automatique des modifications : consultez cette page régulièrement.',
            'Lorsqu’une modification dépend d’un service externe, la rédaction de la politique de ce service relève de la responsabilité du fournisseur concerné.',
          ],
        },
      ],
      referencesTitle: 'Politiques des services concernés',
      references: [
        { label: 'Google — Confidentialité et conditions', url: 'https://policies.google.com/privacy' },
        { label: 'Supabase — Confidentialité', url: 'https://supabase.com/privacy' },
        { label: 'Unsplash — Confidentialité', url: 'https://unsplash.com/privacy' },
        { label: 'LGPD — texte officiel (Brésil)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
        { label: 'RGPD — texte officiel (Union européenne)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      ],
      relatedTitle: 'Où gérer vos données',
      related: [
        { label: 'Compte et session', to: '/conta' },
        { label: 'Préférences et suppression locale', to: '/preferencias' },
        { label: 'Journal', to: '/diario' },
        { label: 'Conditions d’utilisation', to: '/termos' },
      ],
      closing: 'Plus que des promesses générales, ce document décrit ce que le site fait aujourd’hui. Si une fonctionnalité n’existe pas encore, elle n’est pas présentée comme existante.',
    },
    terms: {
      label: 'TERMES',
      title: 'Conditions d’utilisation',
      intro: 'Ces conditions définissent ce qu’espoir propose, comment il peut être utilisé et quelles sont les limites de cette publication. En naviguant sur le site, vous acceptez les conditions ci-dessous.',
      updated: 'Mis à jour le 29 novembre 2026.',
      summaryTitle: 'En résumé',
      summary: [
        'Publication indépendante, sans but commercial et sans service de santé.',
        'Les textes sont faits pour la lecture et la réflexion, pas pour un diagnostic ou un conseil professionnel.',
        'Le compte et la synchronisation sont facultatifs ; le journal est personnel et sous votre responsabilité.',
        'Les contenus de tiers restent soumis aux règles de leurs propriétaires.',
      ],
      tocTitle: 'Dans ce document',
      sections: [
        {
          id: 'aceitacao',
          title: 'Acceptation et portée',
          paragraphs: [
            'En accédant à une page d’espoir ou en l’utilisant, vous déclarez avoir lu et accepté ces conditions ainsi que la politique de confidentialité. Si vous n’êtes pas d’accord, n’utilisez pas le site.',
            'Ces conditions s’appliquent à toutes les pages, à tous les contenus et à tous les outils de cette publication. La version en vigueur est celle indiquée par la date au début de ce document.',
          ],
        },
        {
          id: 'projeto',
          title: 'Qu’est-ce qu’espoir',
          paragraphs: [
            'espoir est un espace indépendant de lecture, de réflexion et de connaissance de soi, en portugais et en français. C’est une publication éditoriale simple, sans équipe institutionnelle, sans but commercial et sans inscription obligatoire.',
            'Ce projet n’est ni une clinique, ni un cabinet, ni un service d’urgence, ni un service de santé. Il n’offre ni psychothérapie, ni diagnostic, ni traitement, ni conseil médical, juridique ou financier.',
            'En cas de danger ou de crise, contactez les services d’urgence ou un professionnel qualifié de votre pays. Aucun texte de ce site ne remplace cette assistance.',
          ],
        },
        {
          id: 'conteudo',
          title: 'Contenu, sources et opinions',
          paragraphs: [
            'Les textes sont proposés pour la lecture et la réflexion. Les réflexions, essais et notes expriment un point de vue et ne doivent pas être lus comme des données cliniques, des preuves scientifiques ou des consignes de conduite.',
            'Les fiches de la bibliothèque évitent d’attribuer des citations non vérifiées. Lorsqu’une information ne peut pas être confirmée, elle n’est pas présentée comme un fait. Cela dit, aucune publication n’est infaillible : vérifiez les sources avant de réutiliser une information.',
            'Les photographies et les polices de caractères sont des ressources de tiers ; leur utilisation suit les licences et les politiques de leurs propriétaires.',
          ],
        },
        {
          id: 'uso',
          title: 'Usage autorisé',
          paragraphs: [
            'Vous pouvez lire, rechercher, marquer des favoris, partager des liens et utiliser les outils personnels à des fins privées et non commerciales.',
            'N’utilisez pas le site pour des activités illégales, pour tenter d’accéder aux données d’autres personnes, pour surcharger le service avec des requêtes automatiques ou pour présenter le contenu comme le vôtre.',
            'Le partage doit préserver le contexte et la mention de la publication. La reproduction intégrale ou l’usage commercial de textes, d’images et de marques nécessite l’autorisation des titulaires des droits.',
          ],
        },
        {
          id: 'conta',
          title: 'Compte facultatif',
          paragraphs: [
            'La création d’un compte et la synchronisation dans le cloud dépendent de la configuration du projet. Lorsqu’elles sont disponibles, elles restent facultatives : sans compte, le journal et les favoris ne fonctionnent que dans le navigateur.',
            'Vous êtes responsable de la confidentialité de votre mot de passe et de la sécurité de votre appareil. Utilisez l’option Déconnexion en terminant sur un ordinateur partagé.',
            'Si le projet n’est pas configuré avec Supabase, les fonctions de compte n’existent pas et le site continue de fonctionner en mode local.',
          ],
        },
        {
          id: 'diario',
          title: 'Journal et outils personnels',
          paragraphs: [
            'Le journal, les brouillons, les notes et la liste de lecture sont des espaces privés. Le contenu que vous écrivez est sous votre responsabilité : n’y saisissez pas de données concernant d’autres personnes sans leur consentement.',
            'espoir ne relit pas, n’approuve pas et n’assume pas la responsabilité de ce que vous écrivez. Les outils de recherche, d’exportation et de suppression existent pour vous aider à gérer vos données.',
            'Conservez une sauvegarde si vos données sont importantes : sans compte, effacer les données du navigateur les supprime ; avec un compte, la suppression via l’interface est irréversible.',
          ],
        },
        {
          id: 'externos',
          title: 'Services externes et liens',
          paragraphs: [
            'Le site charge des polices et des images depuis des services externes et peut contenir des liens vers d’autres adresses. Ces services ont leurs propres règles, sur lesquelles espoir n’a aucun contrôle.',
            'La disponibilité et le contenu des services tiers ne sont pas garantis par cette publication.',
          ],
        },
        {
          id: 'disponibilidade',
          title: 'Disponibilité et modifications',
          paragraphs: [
            'Le contenu est fourni « tel quel ». Nous pouvons modifier, corriger ou retirer des textes et des fonctionnalités sans préavis ; la disponibilité dépend de la configuration et de l’hébergement.',
            'Nous ne garantissons ni un fonctionnement ininterrompu ni l’absence d’erreurs. Si un outil cesse d’être disponible, vos données locales restent dans le navigateur jusqu’à leur suppression.',
            'La date au début de ce document identifie la version des présentes conditions. Continuer à utiliser le site après une mise à jour signifie accepter la version alors publiée.',
          ],
        },
        {
          id: 'responsabilidade',
          title: 'Responsabilité et limites',
          paragraphs: [
            'espoir n’est pas responsable des dommages indirects résultant de l’utilisation des textes ou des outils, dans la mesure permise par la loi.',
            'Rien dans ces conditions ne retire au lecteur les droits garantis par la législation applicable, y compris les droits des consommateurs et de protection des données.',
          ],
        },
        {
          id: 'contacto',
          title: 'Contact, corrections et confidentialité',
          paragraphs: [
            'Aucun canal de contact public n’est configuré. Suggestions et corrections de contenu peuvent être adressées au dépôt du projet, lorsqu’il sera disponible.',
            'Pour toute question concernant les données personnelles, consultez la politique de confidentialité et les pages Compte et Préférences.',
          ],
        },
      ],
      referencesTitle: 'Lectures officielles',
      references: [
        { label: 'LGPD — texte officiel (Brésil)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
        { label: 'RGPD — texte officiel (Union européenne)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      ],
      relatedTitle: 'Documents et pages associés',
      related: [
        { label: 'Politique de confidentialité', to: '/privacidade' },
        { label: 'Préférences et données', to: '/preferencias' },
        { label: 'Compte', to: '/conta' },
        { label: 'À propos du projet', to: '/sobre' },
      ],
      closing: 'Ces conditions décrivent la réalité du projet, et non des intentions futures.',
    },
  },
};
