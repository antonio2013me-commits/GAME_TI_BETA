/* ARQUIVO: questions.js
  Banco de dados de eventos do Tech Saga Punisher.
  Estrutura: Chave (Era) -> Array de cenários possíveis.
*/

const gameDatabase = {
    "1995": {
        system: "Windows 95",
        scenarios: [
            {
                text: "Instalando Office 95. O disquete 42 de 45 fez um barulho de 'tec-tec-tec' e parou.",
                choices: [
                    { text: "Tirar e soprar o disco magnético.", result: [5, "Leu! Milagre da poeira.", "next"] },
                    { text: "Passar álcool isopropílico.", result: [-100, "Derreteu o disco. Game Over.", "death"] },
                    { text: "Ignorar erro (Anular, Repetir, Falhar?)", result: [-10, "Instalação corrompida.", "penalty:limpar_mouse"] },
                    { text: "Chorar em posição fetal.", result: [0, "O Office não tem sentimentos.", "stay"] }
                ]
            },
            {
                text: "Tentando conectar na internet discada (BBS). Sua mãe atendeu o telefone na sala.",
                choices: [
                    { text: "Gritar 'MÃE, TÔ NA NET!'", result: [-5, "Caiu a conexão mesmo assim.", "stay"] },
                    { text: "Configurar string de inicialização ATZ.", result: [10, "Conexão blindada a 14.4kbps.", "next"] },
                    { text: "Desistir e jogar Campo Minado.", result: [0, "Produtividade zero.", "next"] },
                    { text: "Processar a Telesp.", result: [-10, "Advogado caro.", "stay"] }
                ]
            },
            {
                text: "Erro 'Trumpet Winsock': TCP/IP stack failure.",
                choices: [
                    { text: "Reinstalar o Winsock.dll.", result: [10, "Internet voltou!", "next"] },
                    { text: "Reiniciar o modem US Robotics.", result: [0, "O problema é software.", "stay"] },
                    { text: "Formatar C:", result: [-50, "Exagero. Perdeu tudo.", "bsod"] },
                    { text: "Ligar para o suporte do UOL.", result: [-5, "Música de espera infinita.", "stay"] }
                ]
            },
            {
                text: "Proteção de tela 'Flying Toasters' travou o PC.",
                choices: [
                    { text: "Ctrl+Alt+Del uma vez.", result: [-5, "Gerenciador de tarefas travado.", "stay"] },
                    { text: "Ctrl+Alt+Del duas vezes.", result: [-10, "Reiniciou abruptamente.", "next"] },
                    { text: "Esperar destravar.", result: [-20, "Esperou 3 dias. Nada.", "bsod"] },
                    { text: "Admirar as torradas.", result: [5, "É hipnotizante.", "stay"] }
                ]
            },
            {
                text: "Weezer.avi no CD do Windows 95 não roda. Codec faltando.",
                choices: [
                    { text: "Instalar QuickTime 2.0.", result: [5, "Buddy Holly tocando!", "next"] },
                    { text: "Baixar codec na discada.", result: [-15, "Demorou 4 horas e veio vírus.", "penalty:registro_win"] },
                    { text: "Limpar o CD com a camiseta.", result: [-5, "Arranhou o CD original.", "stay"] },
                    { text: "Ver o clipe na MTV.", result: [0, "Sem computador envolvido.", "next"] }
                ]
            },
            {
                text: "Tentando rodar DOOM. Erro: Memória convencional insuficiente.",
                choices: [
                    { text: "Editar autoexec.bat e config.sys.", result: [10, "Liberou 600kb! BFG9000 liberada.", "next"] },
                    { text: "Reiniciar em modo MS-DOS.", result: [5, "Funciona liso.", "next"] },
                    { text: "Comprar mais RAM.", result: [-10, "Memória EDO é cara.", "stay"] },
                    { text: "Jogar Paciência.", result: [0, "Menos sangue.", "stay"] }
                ]
            },
            {
                text: "O mouse de bolinha está travando e o cursor pula na tela.",
                choices: [
                    { text: "Tirar a bolinha e limpar os roletes com a unha.", result: [5, "Saiu uma crosta de sujeira satisfatória.", "next"] },
                    { text: "Bater o mouse na mesa.", result: [-5, "Quebrou o botão esquerdo.", "stay"] },
                    { text: "Soprar embaixo.", result: [0, "Não adiantou nada.", "stay"] },
                    { text: "Comprar mouse óptico.", result: [-10, "Ainda é tecnologia alienígena caríssima.", "stay"] }
                ]
            },
            {
                text: "Desfragmentador de Disco hipnotizante na tela organizando blocos coloridos.",
                choices: [
                    { text: "Ficar olhando os quadradinhos.", result: [5, "Terapia digital.", "stay"] },
                    { text: "Abrir o Paint.", result: [-10, "Reiniciou a desfragmentação do zero.", "stay"] },
                    { text: "Cancelar.", result: [0, "PC continua uma carroça.", "next"] },
                    { text: "Ir dormir.", result: [5, "Acordou e estava em 10%.", "next"] }
                ]
            },
            {
                text: "Você quer mudar o papel de parede.",
                choices: [
                    { text: "Escolher 'Nuvens'.", result: [5, "Clássico atemporal.", "next"] },
                    { text: "Escolher 'Tijolos'.", result: [-5, "Deprimente.", "stay"] },
                    { text: "Usar foto escaneada.", result: [-10, "Arquivo BMP de 5MB travou tudo.", "stay"] },
                    { text: "Deixar o verde padrão.", result: [0, "Sem personalidade.", "next"] }
                ]
            },
            {
                text: "Achou o jogo 'Hover!' no CD do Windows 95.",
                choices: [
                    { text: "Jogar Capture a Bandeira.", result: [10, "Diversão 3D futurista.", "next"] },
                    { text: "O que é isso?", result: [0, "Perdeu uma joia.", "stay"] },
                    { text: "Tentar rodar Doom de novo.", result: [-5, "Ainda sem memória.", "stay"] },
                    { text: "Ler o Readme.txt.", result: [0, "Ninguém lê isso.", "stay"] }
                ]
            },
            {
                text: "Conflito de IRQ: Sound Blaster 16 vs Impressora LPT1.",
                choices: [
                    { text: "Mudar jumper na placa física.", result: [15, "Você é um técnico nato.", "next"] },
                    { text: "Desinstalar impressora.", result: [5, "Tem som, mas não imprime.", "next"] },
                    { text: "Chorar.", result: [-5, "Lágrimas não conduzem eletricidade.", "stay"] },
                    { text: "Formatar.", result: [-20, "O conflito é de hardware!", "bsod"] }
                ]
            },
            {
                text: "Protetor de tela 'Labirinto 3D' ativado.",
                choices: [
                    { text: "Ficar tonto assistindo.", result: [-5, "Enjoo.", "stay"] },
                    { text: "Mudar para 'Texto 3D'.", result: [5, "Escreveu o próprio nome girando.", "next"] },
                    { text: "Desativar monitor.", result: [5, "Economia de energia.", "next"] },
                    { text: "Tentar controlar o rato.", result: [0, "Não é um jogo.", "stay"] }
                ]
            },
            {
                text: "Precisa levar um arquivo de 2MB para a escola.",
                choices: [
                    { text: "Usar WinZip para dividir em 2 disquetes.", result: [10, "Engenharia pura.", "next"] },
                    { text: "Tentar copiar direto.", result: [-5, "Disco cheio.", "stay"] },
                    { text: "Imprimir o código binário.", result: [-50, "Você é louco?", "death"] },
                    { text: "Desistir.", result: [0, "O cachorro comeu o trabalho.", "next"] }
                ]
            },
            {
                text: "Período de avaliação do WinZip expirou.",
                choices: [
                    { text: "Clicar em 'I Agree' e usar mesmo assim.", result: [5, "O trial infinito.", "next"] },
                    { text: "Pagar a licença.", result: [100, "Você é a única pessoa do mundo que fez isso.", "next"] },
                    { text: "Desinstalar.", result: [-10, "Não consegue mais abrir nada.", "stay"] },
                    { text: "Buscar crack no Astalavista.", result: [-20, "Vírus.", "penalty:registro_win"] }
                ]
            },
            {
                text: "Instalando impressora matricial Epson LX-300.",
                choices: [
                    { text: "Alinhar o papel contínuo.", result: [5, "Pronto para imprimir nota fiscal.", "next"] },
                    { text: "Imprimir imagem.", result: [-10, "Barulho ensurdecedor por 20 minutos.", "stay"] },
                    { text: "Girar a manivela.", result: [0, "Satisfatório.", "stay"] },
                    { text: "Usar fita velha.", result: [-5, "Não dá pra ler nada.", "stay"] }
                ]
            },
            {
                text: "O drive de CD-ROM abriu sozinho.",
                choices: [
                    { text: "Usar como porta-copos.", result: [-20, "Quebrou a gaveta.", "penalty:bios_reset"] },
                    { text: "Fechar com a mão.", result: [0, "Normal.", "next"] },
                    { text: "É vírus Trojan.", result: [-10, "Pânico.", "stay"] },
                    { text: "Colocar CD de música.", result: [5, "Ouvindo Track 01.", "next"] }
                ]
            }
        ]
    },
    "1998": {
        system: "Windows 98 SE",
        scenarios: [
            {
                text: "Conectou um mouse USB. Windows pede driver para 'Dispositivo de Interface Humana'.",
                choices: [
                    { text: "Achar o CD do Windows 98.", result: [10, "Encontrou na gaveta. Ufa.", "next"] },
                    { text: "Baixar driver genérico.", result: [-20, "Tela Azul: VXD Error.", "bsod"] },
                    { text: "Usar adaptador PS/2 verde.", result: [5, "Funciona sempre.", "next"] },
                    { text: "Forçar plug and play.", result: [-5, "Windows não achou nada.", "stay"] }
                ]
            },
            {
                text: "O 'Active Desktop' parou de funcionar e a tela ficou branca com um link de erro.",
                choices: [
                    { text: "Clicar em 'Restaurar Active Desktop'.", result: [-5, "Erro de script do IE.", "stay"] },
                    { text: "Desativar essa porcaria.", result: [15, "PC ficou 2x mais rápido.", "next"] },
                    { text: "Reinstalar Internet Explorer 4.", result: [-10, "Lentidão extrema.", "penalty:driver_video"] },
                    { text: "Trocar papel de parede.", result: [0, "Ficou bonito, mas lento.", "next"] }
                ]
            },
            {
                text: "ICQ fazendo barulho de 'AO-HÊ' alto demais de madrugada.",
                choices: [
                    { text: "Puxar a caixa de som da tomada.", result: [5, "Silêncio. Ninguém acordou.", "next"] },
                    { text: "Tentar clicar no Mute.", result: [-5, "Mouse travou. Acordou a casa toda.", "stay"] },
                    { text: "Ficar Invisível.", result: [0, "Ainda faz barulho pra você.", "stay"] },
                    { text: "Desinstalar ICQ.", result: [-10, "Perdeu contatos.", "stay"] }
                ]
            },
            {
                text: "Instalando Napster. O download de 'Linkin_Park_Numb.exe' tem 124kb.",
                choices: [
                    { text: "Abrir o arquivo.", result: [-30, "É vírus. Trojan SubSeven.", "bsod"] },
                    { text: "Deletar e buscar .mp3", result: [10, "Segurança em primeiro lugar.", "next"] },
                    { text: "Passar antivírus AVG.", result: [5, "Vírus detectado.", "next"] },
                    { text: "Renomear para .mp3", result: [-20, "Não é assim que funciona.", "penalty:registro_win"] }
                ]
            },
            {
                text: "Tela de encerramento: 'Seu computador já pode ser desligado com segurança'.",
                choices: [
                    { text: "Apertar o botão Power.", result: [5, "Satisfação tátil.", "next"] },
                    { text: "Deixar ligado.", result: [-5, "Gastou energia à toa.", "stay"] },
                    { text: "Tentar ligar de novo rápido.", result: [-10, "ScanDisk iniciado no boot.", "penalty:bios_reset"] },
                    { text: "Tirar da tomada direto.", result: [0, "Radical.", "next"] }
                ]
            },
            {
                text: "Bill Gates apresentou o Windows 98 na TV e deu Tela Azul ao vivo.",
                choices: [
                    { text: "Rir de nervoso.", result: [5, "Acontece com os melhores.", "next"] },
                    { text: "Comprar um Mac.", result: [-50, "Traição. Game Over.", "death"] },
                    { text: "Dizer 'Deve ser o driver'.", result: [10, "Conhecimento técnico.", "next"] },
                    { text: "Ignorar.", result: [0, "Vida que segue.", "stay"] }
                ]
            },
            {
                text: "Instalou o Winamp. 'It really whips the llama's ass!'",
                choices: [
                    { text: "Ouvir MP3 pirata.", result: [5, "Qualidade 128kbps.", "next"] },
                    { text: "Baixar skins estranhas.", result: [0, "Winamp virou uma bolha verde.", "stay"] },
                    { text: "Ficar olhando o visualizador.", result: [5, "Psicodélico.", "stay"] },
                    { text: "Usar Windows Media Player.", result: [-10, "Herege.", "stay"] }
                ]
            },
            {
                text: "Tentando jogar Half-Life. O jogo pede driver OpenGL.",
                choices: [
                    { text: "Baixar driver da Voodoo 3.", result: [15, "Gráficos incríveis!", "next"] },
                    { text: "Rodar em modo Software.", result: [-5, "Pixelado e lento.", "stay"] },
                    { text: "Desistir e jogar Solitaire.", result: [0, "Clássico.", "stay"] },
                    { text: "Instalar DirectX 6.", result: [5, "Ajudou um pouco.", "next"] }
                ]
            },
            {
                text: "Conexão discada caiu porque alguém tirou o telefone do gancho na cozinha.",
                choices: [
                    { text: "Gritar com a família.", result: [-5, "Estresse familiar.", "stay"] },
                    { text: "Usar gerenciador de download (GetRight).", result: [15, "Resumiu o download! Gênio.", "next"] },
                    { text: "Chorar.", result: [0, "Download estava em 99%.", "stay"] },
                    { text: "Processar a companhia telefônica.", result: [-10, "Sem sucesso.", "stay"] }
                ]
            },
            {
                text: "Outlook Express lotado de correntes e PPTs de gatinhos.",
                choices: [
                    { text: "Encaminhar para 10 amigos.", result: [-5, "Você é parte do problema.", "stay"] },
                    { text: "Deletar tudo.", result: [10, "Limpeza da alma.", "next"] },
                    { text: "Abrir anexo 'LoveLetter'.", result: [-30, "Vírus I LOVE YOU.", "bsod"] },
                    { text: "Criar regra de spam.", result: [5, "Organizado.", "next"] }
                ]
            },
            {
                text: "Você instalou o tema de desktop 'Mistério'.",
                choices: [
                    { text: "Se assustar com os sons do sistema.", result: [-5, "Porta rangendo.", "stay"] },
                    { text: "Achar o máximo.", result: [5, "Estilo gótico suave.", "next"] },
                    { text: "Voltar para o padrão.", result: [0, "Melhor.", "next"] },
                    { text: "Misturar com ícones de beisebol.", result: [-10, "Cafona.", "stay"] }
                ]
            },
            {
                text: "Entrou no Microsoft Chat (Comic Chat).",
                choices: [
                    { text: "Escolher avatar de alien.", result: [5, "Conversa em quadrinhos.", "next"] },
                    { text: "Falar besteira.", result: [-5, "Foi kickado da sala.", "stay"] },
                    { text: "Tentar namorar virtualmente.", result: [-10, "É um bot.", "stay"] },
                    { text: "Sair.", result: [0, "Internet é estranha.", "next"] }
                ]
            },
            {
                text: "Criando site no FrontPage 98.",
                choices: [
                    { text: "Colocar letreiro correndo (Marquee).", result: [5, "Design de ponta.", "next"] },
                    { text: "Usar contador de visitas.", result: [5, "Você é popular.", "next"] },
                    { text: "Colocar GIF de 'Em Construção'.", result: [0, "Padrão web 1.0.", "stay"] },
                    { text: "Publicar no Geocities.", result: [10, "Sua casa na web.", "next"] }
                ]
            },
            {
                text: "Tentando ver vídeo no RealPlayer.",
                choices: [
                    { text: "Esperar 'Buffering...'.", result: [-10, "Demorou 20 minutos.", "stay"] },
                    { text: "Desistir.", result: [5, "Poupou tempo.", "next"] },
                    { text: "A qualidade é péssima.", result: [0, "Parece um borrão.", "stay"] },
                    { text: "Instalar QuickTime.", result: [5, "Outro player pesado.", "next"] }
                ]
            },
            {
                text: "Um macaco roxo (Bonzi Buddy) apareceu na tela oferecendo ajuda.",
                choices: [
                    { text: "Aceitar ajuda.", result: [-20, "Spyware instalou 50 toolbars.", "penalty:registro_win"] },
                    { text: "Desinstalar imediatamente.", result: [10, "Salvou o PC.", "next"] },
                    { text: "Achar fofinho.", result: [-5, "Ele rouba seus dados sorrindo.", "stay"] },
                    { text: "Ensinar ele a falar palavrão.", result: [0, "Diversão inútil.", "stay"] }
                ]
            }
        ]
    },
    "2000": {
        system: "Windows ME",
        scenarios: [
            {
                text: "Você olhou torto para o computador e o Windows ME travou.",
                choices: [
                    { text: "Reiniciar.", result: [-5, "Travou de novo no boot.", "stay"] },
                    { text: "Instalar Windows 98 SE por cima.", result: [15, "Downgrade salvador.", "next"] },
                    { text: "Gritar.", result: [0, "Alívio momentâneo.", "stay"] },
                    { text: "Tentar usar a Restauração do Sistema.", result: [-10, "A restauração também travou.", "bsod"] }
                ]
            },
            {
                text: "Erro de proteção do Windows ao abrir o Paint.",
                choices: [
                    { text: "Aceitar que o ME é um erro.", result: [5, "Aceitação é o primeiro passo.", "next"] },
                    { text: "Reinstalar driver de vídeo.", result: [-5, "Não adiantou.", "stay"] },
                    { text: "Formatar e instalar Windows 2000.", result: [20, "Estabilidade profissional.", "next"] },
                    { text: "Chutar o gabinete.", result: [-20, "Bad Block no HD.", "penalty:bios_reset"] }
                ]
            },
            {
                text: "Tentou criar um Ponto de Restauração, mas o recurso falhou.",
                choices: [
                    { text: "Rir da ironia.", result: [5, "Humor negro.", "next"] },
                    { text: "Desativar Restauração do Sistema.", result: [10, "Liberou espaço e parou de travar.", "next"] },
                    { text: "Chorar.", result: [-5, "Windows ME é triste.", "stay"] },
                    { text: "Ignorar.", result: [0, "Quem precisa de backup?", "bsod"] }
                ]
            },
            {
                text: "Windows Movie Maker travou enquanto você editava o vídeo das férias.",
                choices: [
                    { text: "Não salvou o projeto.", result: [-15, "Perdeu tudo.", "stay"] },
                    { text: "Tentar abrir de novo.", result: [-5, "Travou de novo.", "stay"] },
                    { text: "Usar Adobe Premiere pirata.", result: [10, "Profissionalizou.", "next"] },
                    { text: "Desistir de ser cineasta.", result: [0, "Melhor assim.", "next"] }
                ]
            },
            {
                text: "Recurso 'PC Health' está consumindo 90% da CPU.",
                choices: [
                    { text: "Matar o processo.", result: [5, "PC voltou a respirar.", "next"] },
                    { text: "Esperar ele terminar.", result: [-10, "Nunca termina.", "stay"] },
                    { text: "Reiniciar.", result: [0, "Voltou igual.", "stay"] },
                    { text: "Remover do msconfig.", result: [10, "Solução definitiva.", "next"] }
                ]
            },
            {
                text: "Você precisa entrar no MS-DOS Real Mode para rodar um jogo antigo.",
                choices: [
                    { text: "Descobrir que a Microsoft removeu o DOS no ME.", result: [-10, "Choque de realidade.", "stay"] },
                    { text: "Criar disquete de boot do Win98.", result: [15, "Gambiarra funcional.", "next"] },
                    { text: "Hackear o registro para reativar.", result: [5, "Perigoso, mas funciona.", "next"] },
                    { text: "Jogar Paciência Spider.", result: [0, "O que tem pra hoje.", "stay"] }
                ]
            },
            {
                text: "O computador está ligado há 4 horas e ficou lento (Memory Leak).",
                choices: [
                    { text: "Reiniciar.", result: [5, "A solução para tudo no ME.", "next"] },
                    { text: "Fechar programas.", result: [-5, "A RAM não volta.", "stay"] },
                    { text: "Comprar mais RAM.", result: [-10, "O Windows vai comer ela também.", "stay"] },
                    { text: "Instalar RAM Doubler.", result: [-15, "Snake oil.", "penalty:registro_win"] }
                ]
            },
            {
                text: "Pinball Space Cadet está rodando a 5 FPS.",
                choices: [
                    { text: "Atualizar driver de vídeo.", result: [5, "Melhorou.", "next"] },
                    { text: "Culpar o Windows ME.", result: [5, "Sempre a culpa é dele.", "next"] },
                    { text: "Jogar Campo Minado.", result: [0, "Gráfico leve.", "stay"] },
                    { text: "Bater no monitor.", result: [-10, "Não resolve.", "stay"] }
                ]
            },
            {
                text: "Conectou um Pen Drive USB e o sistema não reconheceu.",
                choices: [
                    { text: "Procurar driver no disquete.", result: [-5, "Pen drive não vem com disquete.", "stay"] },
                    { text: "Reiniciar com o Pen Drive plugado.", result: [5, "Funcionou (milagre).", "next"] },
                    { text: "Instalar driver genérico.", result: [-10, "Tela Azul.", "bsod"] },
                    { text: "Desistir da tecnologia USB.", result: [0, "Voltar pro CD-RW.", "next"] }
                ]
            },
            {
                text: "Internet Explorer 5.5 encontrou um erro e precisa ser fechado.",
                choices: [
                    { text: "Enviar relatório de erros.", result: [0, "Ninguém lê isso na Microsoft.", "stay"] },
                    { text: "Não enviar.", result: [5, "Poupou banda.", "next"] },
                    { text: "Xingar o navegador.", result: [0, "Alívio.", "stay"] },
                    { text: "Instalar Netscape.", result: [10, "Alternativa.", "next"] }
                ]
            },
            {
                text: "Windows Media Player 7 com skin de 'Cabeça Alienígena'.",
                choices: [
                    { text: "Achar moderno.", result: [5, "Estilo anos 2000.", "next"] },
                    { text: "Não consegue achar o botão de play.", result: [-5, "Design confuso.", "stay"] },
                    { text: "Voltar para o modo mini.", result: [5, "Prático.", "next"] },
                    { text: "Ouvir música midi.", result: [0, "Nostalgia.", "stay"] }
                ]
            },
            {
                text: "Tentou hibernar o PC e ele nunca mais acordou.",
                choices: [
                    { text: "Tirar da tomada.", result: [-10, "Perdeu o trabalho aberto.", "penalty:bios_reset"] },
                    { text: "Esperar.", result: [-5, "Esperou pra sempre.", "stay"] },
                    { text: "Nunca mais usar hibernar.", result: [5, "Aprendizado.", "next"] },
                    { text: "Rezar.", result: [0, "Sem resposta.", "stay"] }
                ]
            }
        ]
    },
    "2001": {
        system: "Windows XP",
        scenarios: [
            {
                text: "O cachorro de pesquisa do Windows sumiu. Só aparece a lupa.",
                choices: [
                    { text: "Editar Registro (Regedit).", result: [5, "Rover voltou!", "next"] },
                    { text: "Instalar barra do Google.", result: [-10, "Spyware instalado junto.", "penalty:driver_video"] },
                    { text: "Formatar.", result: [-15, "Exagero por um cachorro.", "stay"] },
                    { text: "Melhor sem o cachorro.", result: [0, "Sem carisma.", "next"] }
                ]
            },
            {
                text: "Erro: 'Generic Host Process for Win32 Services encontrou um problema'.",
                choices: [
                    { text: "Instalar Service Pack 2.", result: [20, "Firewall ativado. Resolvido.", "next"] },
                    { text: "Clicar em 'Não Enviar'.", result: [-5, "Erro volta em 5 minutos.", "stay"] },
                    { text: "Mover a janela para o canto.", result: [0, "Se não vejo, não existe.", "stay"] },
                    { text: "Desativar atualizações.", result: [-20, "Worm Blaster entrou.", "bsod"] }
                ]
            },
            {
                text: "Tema 'Teletubbies' instalado via discador exe. A área de trabalho virou um pasto.",
                choices: [
                    { text: "Restaurar Sistema.", result: [10, "Voltou para o tema Luna (Azul).", "next"] },
                    { text: "Tentar desinstalar.", result: [-10, "Não tem desinstalador.", "penalty:irq_conflict"] },
                    { text: "Aceitar o destino.", result: [-5, "Sua sanidade cai vendo Tinky Winky.", "stay"] },
                    { text: "Mudar para tema Prateado.", result: [5, "Elegante.", "next"] }
                ]
            },
            {
                text: "Baixando música no Kazaa. O arquivo tem 2kb.",
                choices: [
                    { text: "É atalho falso.", result: [5, "Evitou lixo.", "next"] },
                    { text: "Clicar mesmo assim.", result: [-15, "Abriu 50 pop-ups de cassino.", "penalty:registro_win"] },
                    { text: "Esperar baixar o álbum completo.", result: [-10, "Era fake.", "stay"] },
                    { text: "Usar eMule.", result: [0, "LowID, download lento.", "stay"] }
                ]
            },
            {
                text: "Aviso do WGA: 'Esta cópia do Windows não é original'.",
                choices: [
                    { text: "Ignorar e ficar com fundo preto.", result: [-5, "Feio.", "stay"] },
                    { text: "Buscar crack/loader.", result: [10, "Resolvido (ilegalmente).", "next"] },
                    { text: "Comprar licença.", result: [-50, "Gastou dinheiro.", "next"] },
                    { text: "Mudar para Linux.", result: [20, "Ousado.", "next"] }
                ]
            },
            {
                text: "Assistente de Gravação de CD do Windows abriu.",
                choices: [
                    { text: "Gravar arquivos.", result: [5, "Funcionou, mas lento.", "next"] },
                    { text: "Usar Nero Burning ROM.", result: [15, "Muito melhor.", "next"] },
                    { text: "Erro de 'Buffer Underrun'.", result: [-10, "Perdeu a mídia (CD virou porta-copo).", "stay"] },
                    { text: "Cancelar.", result: [0, "Desistiu.", "stay"] }
                ]
            },
            {
                text: "MSN Messenger: Alguém te mandou um 'Nudge' (Chamar Atenção) e a tela tremeu.",
                choices: [
                    { text: "Mandar Nudge de volta.", result: [5, "Guerra de tremedeira.", "next"] },
                    { text: "Bloquear contato.", result: [0, "Paz.", "next"] },
                    { text: "Mudar status para 'Ocupado'.", result: [5, "Estratégico.", "stay"] },
                    { text: "Fechar MSN.", result: [-5, "Ficou isolado socialmente.", "stay"] }
                ]
            },
            {
                text: "Fonte da tela está serrilhada e feia.",
                choices: [
                    { text: "Ativar ClearType.", result: [10, "Texto suave e legível.", "next"] },
                    { text: "Aumentar resolução.", result: [5, "Ícones ficaram minúsculos.", "stay"] },
                    { text: "Limpar o monitor.", result: [0, "Não era sujeira.", "stay"] },
                    { text: "Usar lupa.", result: [-5, "Solução de avó.", "stay"] }
                ]
            },
            {
                text: "Firewall do Windows perguntando se bloqueia o jogo online.",
                choices: [
                    { text: "Desbloquear.", result: [5, "Jogatina liberada.", "next"] },
                    { text: "Manter bloqueado.", result: [-5, "Não conecta no servidor.", "stay"] },
                    { text: "Desativar Firewall completamente.", result: [-10, "Vírus entrou.", "penalty:registro_win"] },
                    { text: "Ler a ajuda.", result: [0, "Inútil.", "stay"] }
                ]
            },
            {
                text: "Windows Update: Instalando Service Pack 3.",
                choices: [
                    { text: "Esperar 2 horas.", result: [10, "Sistema atualizado e rápido.", "next"] },
                    { text: "Desligar no meio.", result: [-50, "Corrompeu o Windows.", "bsod"] },
                    { text: "Fazer backup antes.", result: [15, "Usuário consciente.", "next"] },
                    { text: "Rezar para não travar.", result: [0, "Fé.", "stay"] }
                ]
            },
            {
                text: "Usando Limewire para baixar música.",
                choices: [
                    { text: "Baixar 'Linkin_Park.exe'.", result: [-20, "Era vírus, óbvio.", "penalty:registro_win"] },
                    { text: "Baixar áudio real.", result: [5, "Qualidade duvidosa.", "next"] },
                    { text: "Compartilhar pasta C: inteira sem querer.", result: [-30, "Dados vazados.", "death"] },
                    { text: "Ouvir preview.", result: [5, "Seguro.", "next"] }
                ]
            },
            {
                text: "Cansou do tema azul (Luna).",
                choices: [
                    { text: "Instalar tema 'Royale Noir' (Zune).", result: [10, "Visual hacker elegante.", "next"] },
                    { text: "Usar tema Clássico (Win98).", result: [5, "Performance máxima.", "next"] },
                    { text: "Baixar WindowBlinds.", result: [-5, "Pesou o sistema.", "stay"] },
                    { text: "Deixar azul mesmo.", result: [0, "Padrão.", "stay"] }
                ]
            },
            {
                text: "Tour do Windows XP abriu sozinho.",
                choices: [
                    { text: "Ouvir a música jazz relaxante.", result: [5, "Nostalgia pura.", "stay"] },
                    { text: "Fechar imediatamente.", result: [5, "Eu já sei usar.", "next"] },
                    { text: "Clicar em 'Não mostrar novamente'.", result: [5, "Alívio.", "next"] },
                    { text: "Deixar rodando.", result: [0, "Proteção de tela cara.", "stay"] }
                ]
            },
            {
                text: "Erro de 'Memória Virtual Baixa'.",
                choices: [
                    { text: "Aumentar arquivo de paginação.", result: [5, "Resolveu temporariamente.", "next"] },
                    { text: "Fechar Firefox (com 2 abas).", result: [5, "Liberou 500MB.", "next"] },
                    { text: "Baixar RAM da internet.", result: [-10, "Isso não existe.", "penalty:registro_win"] },
                    { text: "Reiniciar.", result: [0, "Clássico.", "stay"] }
                ]
            }
        ]
    },
    "2007": {
        system: "Windows Vista",
        scenarios: [
            {
                text: "Copiando arquivos. 'Calculando tempo restante... 42.000 dias'.",
                choices: [
                    { text: "Cancelar e tentar de novo.", result: [-5, "Agora diz 'Infinito'.", "stay"] },
                    { text: "Esperar.", result: [-10, "Você envelheceu.", "stay"] },
                    { text: "Usar TeraCopy.", result: [15, "Copiou em 2 minutos. Gênio.", "next"] },
                    { text: "Instalar XP de volta.", result: [20, "Melhor decisão da vida.", "next"] } // Pula fase
                ]
            },
            {
                text: "User Account Control (UAC): 'Deseja permitir que este programa faça alterações?' (Tela escureceu)",
                choices: [
                    { text: "Sim.", result: [0, "Era só o Bloco de Notas.", "stay"] },
                    { text: "Desativar UAC no Painel.", result: [10, "Liberdade! Mas perigoso.", "next"] },
                    { text: "Não.", result: [0, "O programa não abriu.", "stay"] },
                    { text: "Gritar 'SIMMMM!'", result: [-5, "O PC não te ouve.", "stay"] }
                ]
            },
            {
                text: "Gadgets da Sidebar consumindo 2GB de RAM.",
                choices: [
                    { text: "Fechar Sidebar.", result: [10, "PC respira aliviado.", "next"] },
                    { text: "Adicionar mais relógios.", result: [-10, "Travou tudo.", "bsod"] },
                    { text: "Admirar o medidor de CPU.", result: [0, "Está em 100%.", "stay"] },
                    { text: "Desinstalar Vista.", result: [15, "Sábia decisão.", "next"] }
                ]
            },
            {
                text: "Ativou o DreamScene (Papel de parede em vídeo).",
                choices: [
                    { text: "Admirar a cachoeira se movendo.", result: [5, "Lindo.", "stay"] },
                    { text: "GPU fritando a 90 graus.", result: [-10, "Cheiro de queimado.", "penalty:bios_reset"] },
                    { text: "Texto dos ícones ficou ilegível.", result: [-5, "Bugado.", "stay"] },
                    { text: "Voltar para imagem estática.", result: [5, "Sensato.", "next"] }
                ]
            },
            {
                text: "Serviço SuperFetch está moendo o HD sem parar.",
                choices: [
                    { text: "Desativar serviço.", result: [10, "Silêncio no HD.", "next"] },
                    { text: "Esperar ele 'otimizar'.", result: [-5, "Nunca para.", "stay"] },
                    { text: "Comprar SSD (muito caro na época).", result: [20, "Visionário.", "next"] },
                    { text: "Pensar que é vírus.", result: [0, "Parece mesmo.", "stay"] }
                ]
            },
            {
                text: "Índice de Experiência do Windows deu nota 1.0.",
                choices: [
                    { text: "Chorar no canto.", result: [-5, "Humilhação.", "stay"] },
                    { text: "Culpar a placa de vídeo integrada.", result: [0, "A culpa é dela mesmo.", "next"] },
                    { text: "Fazer overclock.", result: [-10, "Tela azul.", "bsod"] },
                    { text: "Ignorar a nota.", result: [5, "Autoestima.", "next"] }
                ]
            },
            {
                text: "Abriu o 'Games Explorer' (Explorador de Jogos).",
                choices: [
                    { text: "Esperar baixar as capas.", result: [-5, "Lento.", "stay"] },
                    { text: "Ver que Paciência é considerado 'Jogo'.", result: [0, "Tecnicamente é.", "stay"] },
                    { text: "Nunca mais abrir.", result: [5, "Inútil.", "next"] },
                    { text: "Tentar jogar Crysis.", result: [-20, "PC explodiu.", "death"] }
                ]
            },
            {
                text: "Espetou um Pen Drive e o Windows sugeriu 'ReadyBoost'.",
                choices: [
                    { text: "Ativar.", result: [5, "Efeito placebo ativado.", "next"] },
                    { text: "Rir.", result: [0, "RAM de verdade é melhor.", "stay"] },
                    { text: "Usar para arquivos.", result: [5, "Útil.", "next"] },
                    { text: "Remover pen drive durante o uso.", result: [-10, "Corrompeu cache.", "stay"] }
                ]
            },
            {
                text: "Usando Flip 3D (Win+Tab) para alternar janelas.",
                choices: [
                    { text: "Ficar girando as janelas.", result: [5, "Divertido por 5 minutos.", "stay"] },
                    { text: "Voltar para Alt+Tab.", result: [5, "Mais rápido.", "next"] },
                    { text: "Travou a placa de vídeo.", result: [-5, "Pesado.", "stay"] },
                    { text: "Mostrar para um amigo.", result: [0, "Ostentação.", "stay"] }
                ]
            },
            {
                text: "Tentou instalar driver antigo e o Windows bloqueou (Assinatura Digital).",
                choices: [
                    { text: "Desativar verificação no boot (F8).", result: [10, "Hacker.", "next"] },
                    { text: "Desistir do hardware velho.", result: [-5, "Lixo eletrônico.", "stay"] },
                    { text: "Xingar a Microsoft.", result: [0, "Padrão.", "stay"] },
                    { text: "Procurar driver assinado.", result: [-5, "Não existe.", "stay"] }
                ]
            },
            {
                text: "Shadow Copy (Versões Anteriores) encheu o HD.",
                choices: [
                    { text: "Limpar pontos de restauração.", result: [10, "Recuperou 50GB.", "next"] },
                    { text: "Comprar HD maior.", result: [-10, "Gasto desnecessário.", "stay"] },
                    { text: "Desativar recurso.", result: [5, "Arriscado, mas espaçoso.", "next"] },
                    { text: "Não entender o que está ocupando espaço.", result: [-5, "Confuso.", "stay"] }
                ]
            },
            {
                text: "Windows Defender está escaneando e o PC parou.",
                choices: [
                    { text: "Esperar.", result: [-5, "Demora eterna.", "stay"] },
                    { text: "Instalar outro antivírus.", result: [5, "Desativou o Defender.", "next"] },
                    { text: "Cancelar scan.", result: [0, "Vírus agradecem.", "stay"] },
                    { text: "Achar que é o Vista sendo Vista.", result: [0, "Correto.", "stay"] }
                ]
            },
            {
                text: "Quer jogar Halo 2, mas diz que é 'Exclusivo para Vista'.",
                choices: [
                    { text: "Jogar no Vista.", result: [5, "Funciona.", "next"] },
                    { text: "Aplicar patch para rodar no XP.", result: [15, "A comunidade resolve.", "next"] },
                    { text: "Não jogar.", result: [0, "Perdeu nada.", "stay"] },
                    { text: "Comprar Xbox.", result: [-10, "Mudou de plataforma.", "stay"] }
                ]
            }
        ]
    },
    "2009": {
        system: "Windows 7",
        scenarios: [
            {
                text: "A interface Aero Glass está transparente e bonita.",
                choices: [
                    { text: "Ficar abrindo e fechando janelas.", result: [5, "Satisfatório.", "stay"] },
                    { text: "Usar o 'Aero Shake'.", result: [10, "Produtividade.", "next"] },
                    { text: "Desativar para ganhar FPS.", result: [-5, "Ficou feio.", "stay"] },
                    { text: "Instalar tema do XP.", result: [-10, "Por que?", "stay"] }
                ]
            },
            {
                text: "Windows Update funcionando perfeitamente.",
                choices: [
                    { text: "Desconfiar.", result: [0, "É bom demais pra ser verdade.", "stay"] },
                    { text: "Aproveitar o momento.", result: [10, "Paz.", "next"] },
                    { text: "Instalar Service Pack 1.", result: [5, "Sistema estável.", "next"] },
                    { text: "Adiar reinicialização.", result: [-5, "Vai reiniciar sozinho em 10 min.", "penalty:bios_reset"] }
                ]
            },
            {
                text: "Recurso 'Bibliotecas' apareceu no Explorer.",
                choices: [
                    { text: "Organizar tudo bonitinho.", result: [5, "Organizado.", "next"] },
                    { text: "Ignorar e usar C:/Arquivos.", result: [5, "Old school.", "next"] },
                    { text: "Tentar deletar a biblioteca.", result: [-5, "Ela volta.", "stay"] },
                    { text: "Confundir atalho com arquivo real.", result: [-5, "Deletou o original sem querer.", "stay"] }
                ]
            },
            {
                text: "Arrastou uma janela para o topo da tela (Aero Snap).",
                choices: [
                    { text: "Ela maximizou sozinha!", result: [5, "Mágica.", "next"] },
                    { text: "Assustar e soltar o mouse.", result: [0, "Susto.", "stay"] },
                    { text: "Usar Win+Seta.", result: [10, "Ninja dos atalhos.", "next"] },
                    { text: "Desativar.", result: [-5, "Perdeu produtividade.", "stay"] }
                ]
            },
            {
                text: "Encheu o desktop de Notas Autoadesivas (Sticky Notes).",
                choices: [
                    { text: "Escrever lembretes úteis.", result: [5, "Produtivo.", "next"] },
                    { text: "Desenhar carinhas.", result: [0, "Passatempo.", "stay"] },
                    { text: "Perder tudo ao reiniciar.", result: [-10, "Bug conhecido.", "stay"] },
                    { text: "Colocar uma sobre a outra.", result: [-5, "Bagunça.", "stay"] }
                ]
            },
            {
                text: "Descobriu a 'Ferramenta de Recorte' (Snipping Tool).",
                choices: [
                    { text: "Adeus Print Screen + Paint.", result: [15, "Evolução.", "next"] },
                    { text: "Recortar memes.", result: [5, "Cultura.", "next"] },
                    { text: "Ainda usar Print Screen.", result: [-5, "Hábito velho.", "stay"] },
                    { text: "Salvar como HTML sem querer.", result: [-5, "Formato errado.", "stay"] }
                ]
            },
            {
                text: "Tentando configurar um 'Grupo Doméstico'.",
                choices: [
                    { text: "Anotar a senha gigante gerada.", result: [5, "Segurança.", "next"] },
                    { text: "Nunca conecta nos outros PCs.", result: [-5, "Frustrante.", "stay"] },
                    { text: "Usar Pen Drive pra passar arquivo.", result: [5, "Mais rápido.", "next"] },
                    { text: "Desistir de rede.", result: [0, "Isolado.", "stay"] }
                ]
            },
            {
                text: "Internet Explorer 8 vem instalado.",
                choices: [
                    { text: "Usar para baixar o Chrome.", result: [10, "Função principal.", "next"] },
                    { text: "Usar para baixar o Firefox.", result: [10, "Função principal.", "next"] },
                    { text: "Navegar com ele.", result: [-10, "Lento e incompatível.", "stay"] },
                    { text: "Tentar desinstalar.", result: [5, "Desativou recurso.", "next"] }
                ]
            },
            {
                text: "Windows Media Center abriu por engano.",
                choices: [
                    { text: "Tentar fechar rápido.", result: [0, "Tela cheia atrapalha.", "stay"] },
                    { text: "Configurar TV Tuner.", result: [5, "Se tiver a placa, é legal.", "next"] },
                    { text: "Admirar a interface bonita.", result: [5, "Era bonito mesmo.", "stay"] },
                    { text: "Nunca mais abrir.", result: [0, "Esquecido.", "next"] }
                ]
            },
            {
                text: "Programa antigo não roda. Usar 'Modo XP'.",
                choices: [
                    { text: "Rodar máquina virtual transparente.", result: [15, "Tecnologia alienígena.", "next"] },
                    { text: "PC não tem virtualização na CPU.", result: [-10, "Tristeza.", "stay"] },
                    { text: "Clicar em 'Modo de Compatibilidade'.", result: [5, "Às vezes funciona.", "next"] },
                    { text: "Desistir do programa.", result: [0, "Fim.", "stay"] }
                ]
            },
            {
                text: "Gadgets de Desktop foram descontinuados por segurança.",
                choices: [
                    { text: "Manter o relógio e o tempo.", result: [-5, "Risco de hack.", "stay"] },
                    { text: "Remover tudo.", result: [5, "Seguro.", "next"] },
                    { text: "Instalar '8GadgetPack'.", result: [5, "Teimoso.", "next"] },
                    { text: "Chorar pelo medidor de CPU.", result: [0, "Era útil.", "stay"] }
                ]
            },
            {
                text: "Vício em Paciência Spider.",
                choices: [
                    { text: "Jogar 'só mais uma'.", result: [-10, "Passaram 3 horas.", "stay"] },
                    { text: "Ganhar com fogos de artifício.", result: [5, "Satisfação.", "next"] },
                    { text: "Perder.", result: [-5, "Raiva.", "stay"] },
                    { text: "Desinstalar jogos.", result: [10, "Produtividade volta.", "next"] }
                ]
            }
        ]
    },
    "2012": {
        system: "Windows 8",
        scenarios: [
            {
                text: "Cadê o Menu Iniciar? Você está na tela de Azulejos (Metro).",
                choices: [
                    { text: "Clicar em 'Desktop'.", result: [5, "Ufa, área de trabalho.", "next"] },
                    { text: "Instalar 'Start8'.", result: [15, "Menu Iniciar voltou!", "next"] },
                    { text: "Usar cantos ativos.", result: [-5, "Confuso.", "stay"] },
                    { text: "Chorar de saudade do 7.", result: [0, "Compreensível.", "stay"] }
                ]
            },
            {
                text: "Charms Bar abrindo toda vez que você move o mouse para a direita.",
                choices: [
                    { text: "Desativar nos ajustes.", result: [10, "Menos irritação.", "next"] },
                    { text: "Aprender a gostar.", result: [-10, "Síndrome de Estocolmo.", "stay"] },
                    { text: "Usar tablet.", result: [5, "Lá até que funciona.", "next"] },
                    { text: "Atualizar para 8.1.", result: [5, "Botão Iniciar fake apareceu.", "next"] }
                ]
            },
            {
                text: "Você quer desligar o computador.",
                choices: [
                    { text: "Procurar botão no teclado.", result: [0, "Não tem.", "stay"] },
                    { text: "Mouse no canto direito > Configurações > Liga/Desliga.", result: [-5, "3 cliques pra desligar?", "stay"] },
                    { text: "Alt+F4 no Desktop.", result: [10, "Atalho salvador.", "next"] },
                    { text: "Tirar da tomada.", result: [-10, "Corrompeu.", "penalty:bios_reset"] }
                ]
            },
            {
                text: "Abriu a Calculadora e ela ocupou a tela inteira (App Metro).",
                choices: [
                    { text: "Rir do tamanho dos botões.", result: [0, "Gigantes.", "stay"] },
                    { text: "Usar Alt+Tab pra fugir.", result: [5, "Volta pro Desktop.", "next"] },
                    { text: "Tentar redimensionar.", result: [-5, "Não dá.", "stay"] },
                    { text: "Procurar 'calc.exe' antigo.", result: [5, "Achei.", "next"] }
                ]
            },
            {
                text: "Entrou na Windows Store.",
                choices: [
                    { text: "Procurar apps úteis.", result: [-5, "Não achou nada.", "stay"] },
                    { text: "Baixar jogo de cortar frutas.", result: [5, "Diversão touch.", "next"] },
                    { text: "Ver apps falsos do VLC.", result: [-5, "Cuidado.", "stay"] },
                    { text: "Sair.", result: [5, "Melhor coisa.", "next"] }
                ]
            },
            {
                text: "Live Tiles (Azulejos Animados) consumindo seus dados de internet.",
                choices: [
                    { text: "Desativar animação.", result: [5, "Economia.", "next"] },
                    { text: "Ficar vendo notícias girando.", result: [0, "Distração.", "stay"] },
                    { text: "Remover todos os azulejos.", result: [10, "Menu Iniciar limpo.", "next"] },
                    { text: "Não sabia que consumia dados.", result: [-5, "Conta alta.", "stay"] }
                ]
            },
            {
                text: "Windows Explorer agora tem a interface 'Ribbon' (faixa de opções).",
                choices: [
                    { text: "Achar confuso.", result: [-5, "Onde está 'Ferramentas'?", "stay"] },
                    { text: "Gostar dos ícones grandes.", result: [5, "Moderno.", "next"] },
                    { text: "Minimizar a faixa.", result: [5, "Mais espaço.", "next"] },
                    { text: "Usar Total Commander.", result: [10, "Power User.", "next"] }
                ]
            },
            {
                text: "Recurso 'Fast Startup' ativado.",
                choices: [
                    { text: "PC liga em 5 segundos.", result: [10, "Velocidade.", "next"] },
                    { text: "Tentar entrar na BIOS.", result: [-10, "Não dá tempo de apertar DEL.", "stay"] },
                    { text: "HD nunca desliga totalmente.", result: [-5, "Desgaste.", "stay"] },
                    { text: "Desativar para dual boot.", result: [5, "Linux agradece.", "next"] }
                ]
            },
            {
                text: "Configurar 'Senha com Imagem'.",
                choices: [
                    { text: "Fazer gestos na foto do cachorro.", result: [5, "Segurança divertida.", "next"] },
                    { text: "Esquecer onde clicou.", result: [-10, "Bloqueado.", "stay"] },
                    { text: "Sujar a tela de dedo.", result: [-5, "Nojo.", "stay"] },
                    { text: "Usar PIN numérico.", result: [5, "Prático.", "next"] }
                ]
            },
            {
                text: "PC lento. Usar recurso 'Refresh PC' (Atualizar sem afetar arquivos).",
                choices: [
                    { text: "Rodar o processo.", result: [10, "Windows novo, arquivos salvos.", "next"] },
                    { text: "Perdeu todos os programas instalados.", result: [-10, "Tem que reinstalar Office.", "stay"] },
                    { text: "Cancelar no meio.", result: [-20, "Boot loop.", "bsod"] },
                    { text: "Formatar do zero.", result: [5, "Limpeza real.", "next"] }
                ]
            },
            {
                text: "Tela Azul da Morte agora tem uma carinha triste :(.",
                choices: [
                    { text: "Sentir pena do PC.", result: [0, "Empatia.", "stay"] },
                    { text: "Ficar com raiva da carinha.", result: [-5, "Sarcasmo.", "stay"] },
                    { text: "Procurar o QR Code de erro.", result: [5, "Diagnóstico moderno.", "next"] },
                    { text: "Dizer 'Pelo menos é amigável'.", result: [0, "Otimismo.", "stay"] }
                ]
            },
            {
                text: "Abriu Internet Explorer versão Metro.",
                choices: [
                    { text: "Não tem plugins.", result: [-5, "Site quebrou.", "stay"] },
                    { text: "Navegação em tela cheia.", result: [5, "Imersivo.", "next"] },
                    { text: "Trocar para versão Desktop.", result: [5, "Funcional.", "next"] },
                    { text: "Baixar Chrome.", result: [10, "Padrão.", "next"] }
                ]
            }
        ]
    },
    "2015": {
        system: "Windows 10",
        scenarios: [
            {
                text: "Cortana ativou sozinha de madrugada gritando 'O QUE POSSO FAZER POR VOCÊ?'.",
                choices: [
                    { text: "Desativar microfone.", result: [5, "Privacidade garantida.", "next"] },
                    { text: "Editar registro para matar Cortana.", result: [10, "Vingança.", "next"] },
                    { text: "Responder 'Cala a boca'.", result: [-5, "Ela pesquisa 'Cala a boca' no Bing.", "stay"] },
                    { text: "Jogar PC pela janela.", result: [-50, "Hardware destruído.", "death"] }
                ]
            },
            {
                text: "Menu Iniciar travou e não abre. Clicar não faz nada.",
                choices: [
                    { text: "Reiniciar Windows Explorer.", result: [10, "Voltou a funcionar.", "next"] },
                    { text: "Instalar 'Classic Shell'.", result: [15, "Menu do 7 é melhor mesmo.", "next"] },
                    { text: "Reiniciar o PC.", result: [0, "Funciona, mas demora.", "next"] },
                    { text: "Clicar 500 vezes.", result: [-10, "Travou o resto também.", "bsod"] }
                ]
            },
            {
                text: "Windows Update: 'Não desligue o computador'. Está em 100% há 2 horas.",
                choices: [
                    { text: "Desligar da tomada.", result: [-50, "Corrompeu o boot.", "bsod"] },
                    { text: "Esperar.", result: [-10, "Perdeu a tarde toda.", "next"] },
                    { text: "Ir dormir.", result: [5, "Acordou atualizado.", "next"] },
                    { text: "Chutar o PC.", result: [-20, "Dano físico.", "death"] }
                ]
            },
            {
                text: "Candy Crush Saga apareceu instalado sozinho no Menu Iniciar.",
                choices: [
                    { text: "Jogar uma fase.", result: [-5, "Viciou.", "stay"] },
                    { text: "Desinstalar.", result: [5, "Limpeza.", "next"] },
                    { text: "Ele volta no próximo update.", result: [-10, "Pesadelo.", "stay"] },
                    { text: "Ignorar.", result: [0, "Poluição visual.", "stay"] }
                ]
            },
            {
                text: "Configurações de Privacidade e Telemetria.",
                choices: [
                    { text: "Desativar tudo.", result: [10, "Paranoico, mas seguro.", "next"] },
                    { text: "Aceitar tudo (Express Settings).", result: [-5, "Microsoft sabe o que você jantou.", "stay"] },
                    { text: "Usar ferramenta 'ShutUp10'.", result: [15, "Power User.", "next"] },
                    { text: "Ler os termos de uso.", result: [-100, "Morreu de velhice lendo.", "death"] }
                ]
            },
            {
                text: "Modo Escuro ativado, mas o Gerenciador de Tarefas continua branco.",
                choices: [
                    { text: "Ficar cego com o clarão.", result: [-5, "Dor nos olhos.", "stay"] },
                    { text: "Reclamar no Twitter.", result: [0, "Feedback.", "stay"] },
                    { text: "Esperar update 20H2.", result: [5, "Corrigiram (anos depois).", "next"] },
                    { text: "Usar tema de alto contraste.", result: [-5, "Feio demais.", "stay"] }
                ]
            },
            {
                text: "Xbox Game Bar abriu porque você apertou Win+G sem querer.",
                choices: [
                    { text: "Gravar clipe da área de trabalho.", result: [5, "YouTuber.", "next"] },
                    { text: "Fechar.", result: [0, "Incomodo.", "stay"] },
                    { text: "Desativar nas configurações.", result: [5, "FPS extra nos jogos.", "next"] },
                    { text: "Ver performance da CPU.", result: [5, "Útil.", "next"] }
                ]
            },
            {
                text: "Descobriu o WSL (Windows Subsystem for Linux).",
                choices: [
                    { text: "Rodar Ubuntu dentro do Windows.", result: [20, "Matrix.", "next"] },
                    { text: "Dizer 'Linux é melhor'.", result: [0, "Fato?", "stay"] },
                    { text: "Quebrar o Linux e o Windows juntos.", result: [-20, "Façanha.", "bsod"] },
                    { text: "Usar terminal bash.", result: [10, "Hacker.", "next"] }
                ]
            },
            {
                text: "Central de Ações (Action Center) cheia de notificações inúteis.",
                choices: [
                    { text: "Limpar tudo.", result: [5, "Paz.", "next"] },
                    { text: "Ativar 'Assistente de Foco'.", result: [10, "Silêncio.", "next"] },
                    { text: "Ler notificação do OneDrive.", result: [-5, "Propaganda.", "stay"] },
                    { text: "Deixar acumular.", result: [-5, "Ansiedade.", "stay"] }
                ]
            },
            {
                text: "Edge roubou a associação de arquivos PDF.",
                choices: [
                    { text: "Mudar de volta para Adobe Reader.", result: [5, "Luta constante.", "next"] },
                    { text: "Usar o Edge mesmo.", result: [5, "Até que é bom.", "next"] },
                    { text: "Edge resetou a escolha no reboot.", result: [-10, "Teimoso.", "stay"] },
                    { text: "Ler PDF no navegador.", result: [0, "Prático.", "stay"] }
                ]
            },
            {
                text: "Digitou 'Chrome' no Menu Iniciar e ele pesquisou no Bing.",
                choices: [
                    { text: "Clicar no resultado web.", result: [-5, "Abriu o Edge.", "stay"] },
                    { text: "Desativar busca na web.", result: [10, "Registro editado.", "next"] },
                    { text: "Aceitar o Bing.", result: [-5, "Ninguém aceita o Bing.", "stay"] },
                    { text: "Achar o ícone na mão.", result: [0, "Manual.", "stay"] }
                ]
            },
            {
                text: "Tela 'Preparando o Windows, não desligue o computador'.",
                choices: [
                    { text: "Esperar.", result: [-5, "Demora.", "stay"] },
                    { text: "Esperar mais.", result: [-10, "Ainda lá.", "stay"] },
                    { text: "Loop infinito.", result: [-20, "Format C:", "bsod"] },
                    { text: "Foi tomar café.", result: [5, "Terminou quando voltou.", "next"] }
                ]
            },
            {
                text: "Ativar 'Luz Noturna' para não perder o sono.",
                choices: [
                    { text: "Tela ficou laranja.", result: [5, "Olhos descansados.", "next"] },
                    { text: "Esquecer de desativar pra editar foto.", result: [-10, "Cores erradas.", "stay"] },
                    { text: "Achar feio.", result: [0, "Desativar.", "stay"] },
                    { text: "Dormir na frente do PC.", result: [5, "Funcionou.", "next"] }
                ]
            }
        ]
    },
    "2024": {
        system: "Windows 11",
        scenarios: [
            {
                text: "Microsoft Edge abriu sozinho e se definiu como padrão após update.",
                choices: [
                    { text: "Baixar Chrome/Firefox.", result: [5, "A guerra dos browsers.", "next"] },
                    { text: "Usar Edge para baixar Chrome.", result: [10, "A única função do Edge.", "next"] },
                    { text: "Aceitar o Edge.", result: [-5, "Ele agora quer ser seu pai.", "stay"] },
                    { text: "Instalar Linux.", result: [20, "Você transcendeu.", "next"] }
                ]
            },
            {
                text: "Copilot IA sugeriu um resumo de email que você não pediu e errou tudo.",
                choices: [
                    { text: "Desativar ícone na barra.", result: [5, "Limpo.", "next"] },
                    { text: "Xingar a IA.", result: [-10, "A IA vai lembrar disso na revolução das máquinas.", "stay"] },
                    { text: "Pedir desculpas.", result: [-5, "Submisso.", "stay"] },
                    { text: "Usar a IA para jogar este jogo.", result: [100, "Quebra da quarta parede.", "next"] }
                ]
            },
            {
                text: "Menu de contexto do botão direito está resumido. Cadê o 'Copiar'?",
                choices: [
                    { text: "Clicar em 'Mostrar mais opções'.", result: [-5, "Dois cliques para uma ação.", "stay"] },
                    { text: "Usar Ctrl+C.", result: [10, "Atalhos salvam vidas.", "next"] },
                    { text: "Editar registro (Shift+F10).", result: [15, "Restaurou menu clássico.", "next"] },
                    { text: "Reclamar no Reddit.", result: [0, "Karma points.", "stay"] }
                ]
            },
            {
                text: "Verificação de TPM 2.0 impediu a instalação.",
                choices: [
                    { text: "Comprar PC novo.", result: [-50, "Caro.", "next"] },
                    { text: "Usar Rufus para remover requisito.", result: [20, "Hacker do bem.", "next"] },
                    { text: "Ficar no Windows 10.", result: [5, "Suporte até 2025.", "stay"] },
                    { text: "Instalar módulo TPM na placa.", result: [10, "Técnico.", "next"] }
                ]
            },
            {
                text: "Instalar aplicativos Android (WSA).",
                choices: [
                    { text: "Instalar Amazon Appstore.", result: [5, "Poucos apps.", "stay"] },
                    { text: "Sideload de APK.", result: [15, "Rodando TikTok no PC.", "next"] },
                    { text: "Consumo de RAM explodiu.", result: [-10, "Pesado.", "stay"] },
                    { text: "Não funciona no Brasil.", result: [-5, "Mudar região.", "stay"] }
                ]
            },
            {
                text: "Painel de Widgets mostrando fofoca de celebridade.",
                choices: [
                    { text: "Desativar Widgets.", result: [10, "Barra limpa.", "next"] },
                    { text: "Ler a fofoca.", result: [-5, "Perda de tempo.", "stay"] },
                    { text: "Tentar configurar para notícias úteis.", result: [0, "Difícil.", "stay"] },
                    { text: "Clicar sem querer.", result: [-5, "Abriu o Edge.", "stay"] }
                ]
            },
            {
                text: "Usar 'Snap Layouts' passando o mouse no botão maximizar.",
                choices: [
                    { text: "Dividir tela em 4.", result: [10, "Produtividade máxima.", "next"] },
                    { text: "Errar o alvo.", result: [0, "Mouse ruim.", "stay"] },
                    { text: "Não sabia que existia.", result: [5, "Descobriu agora.", "next"] },
                    { text: "Preferir Alt+Tab.", result: [0, "Clássico.", "stay"] }
                ]
            },
            {
                text: "Bloco de Notas agora tem abas!",
                choices: [
                    { text: "Abrir 50 arquivos txt.", result: [5, "Organizado.", "next"] },
                    { text: "Esquecer de salvar todos.", result: [5, "Ele salva automático agora.", "next"] },
                    { text: "Preferir Notepad++.", result: [10, "Dev raiz.", "next"] },
                    { text: "Achar estranho.", result: [0, "Mudanças.", "stay"] }
                ]
            },
            {
                text: "Tentando achar uma configuração antiga.",
                choices: [
                    { text: "Procurar no App Configurações.", result: [-5, "Não achou.", "stay"] },
                    { text: "Procurar no Painel de Controle antigo.", result: [5, "Ainda existe!", "next"] },
                    { text: "Usar a busca.", result: [5, "Melhor opção.", "next"] },
                    { text: "Desistir.", result: [0, "Microsoft escondeu.", "stay"] }
                ]
            },
            {
                text: "Recurso 'Acesso por Voz' ativado.",
                choices: [
                    { text: "Falar 'Clicar Iniciar'.", result: [5, "Funcionou.", "next"] },
                    { text: "O PC não entende seu sotaque.", result: [-5, "Frustrante.", "stay"] },
                    { text: "Falar sozinho na sala.", result: [0, "Estranho.", "stay"] },
                    { text: "Desativar.", result: [0, "Teclado é mais rápido.", "next"] }
                ]
            },
            {
                text: "Explorador de Arquivos com abas.",
                choices: [
                    { text: "Arrastar arquivo entre abas.", result: [10, "Fluido.", "next"] },
                    { text: "Abrir nova janela por hábito.", result: [-5, "Memória muscular.", "stay"] },
                    { text: "Explorer travou.", result: [-10, "Ainda é Windows.", "stay"] },
                    { text: "Admirar a modernidade.", result: [5, "Bonito.", "next"] }
                ]
            },
            {
                text: "Menu Iniciar centralizado te incomoda.",
                choices: [
                    { text: "Mover para a esquerda nas configs.", result: [10, "Tradição restaurada.", "next"] },
                    { text: "Acostumar com o centro.", result: [5, "Moderno.", "next"] },
                    { text: "Instalar Start11.", result: [5, "Customização.", "next"] },
                    { text: "O mouse vai pro canto sozinho.", result: [-5, "Hábito.", "stay"] }
                ]
            },
            {
                text: "Seu PC Gamer de 2017 não é compatível com Win 11.",
                choices: [
                    { text: "Ficar indignado.", result: [0, "CPU não suportada.", "stay"] },
                    { text: "Instalar ISO modificada.", result: [10, "Sistema rodando liso.", "next"] },
                    { text: "Comprar PC novo.", result: [-50, "Capitalismo.", "next"] },
                    { text: "Dizer que o 10 é melhor.", result: [5, "Consolo.", "stay"] }
                ]
            }
        ]
    }
};

// Penalidades globais (Extraídas para cá para organizar)
const globalPenalties = {
    "limpar_mouse": { text: "PENALIDADE: Mouse de bolinha travou. Limpe os roletes com a unha.", choices: [{text: "Limpar sujeira.", result: [0, "Funcionou.", "return"]}] },
    "irq_conflict": { text: "PENALIDADE: Conflito de IRQ (Som x Impressora).", choices: [{text: "Mudar jumpers.", result: [-5, "Resolvido.", "return"]}] },
    "driver_video": { text: "PENALIDADE: Vídeo ficou em 16 cores.", choices: [{text: "Reinstalar driver.", result: [-5, "Vídeo OK.", "return"]}] },
    "registro_win": { text: "PENALIDADE: Registro do Windows corrompido.", choices: [{text: "Rodar RegClean.", result: [-10, "Arrumado.", "return"]}] },
    "bios_reset": { text: "PENALIDADE: PC não dá vídeo.", choices: [{text: "Tirar bateria da placa-mãe.", result: [0, "Resetado.", "return"]}] }
};