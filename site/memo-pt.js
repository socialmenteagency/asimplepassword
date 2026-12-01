// pt grammar pools for "Make it memorable": N noun, V verb with an object, S verb on its own,
// A adjective (ES/PT: masculine|feminine), F feminine nouns. Built by tools/words/picture.py.
(window.ASP_MEMO = window.ASP_MEMO || {}).pt = {
  order: {"2": "NS", "3": "NAS", "4": "NAVN", "5": "NAVNA"},
  plain: {},
  N: `
abelha abismo abrigo adega adulta adulto agenda agente agulha alarme aldeia alface alho aluna aluno alvo amiga amigo amora anel
anexo angra animal anjo antena apito arame aranha arara arco areia arena argila arroz asilo atlas atleta ator atriz atum
aurora autor autora aveia azeite bacia bacon baile bairro balde baleia balsa bambu banana banca banco banda banha banho barata
barba barca barco barra barril barro bata batata batida batom bazar bebida beco beijo beira bexiga bico bife bigode bike
bingo bloco blusa boate boca bode bola bolha bolo bolsa bolso bonde boneca boneco bonito borda bordo bosque bota bote
boto branco brasa brejo brilho brinco brinde brisa bronze bruxa bruxo buraco busto buzina cabana cabelo cabine cabo cabra cacau
cais caixa caju caldo cama camelo camisa campo cana canal caneca canela caneta canoa canto cantor capa capela capim capuz
cara carga carne carro carta cartaz casa casaco casal casca casco castor cauda cavalo cebola cela cena cera cerca cereal
cereja cesta cesto chama chapa charge chave chef chefe cheque chifre chip chumbo chute chuva cidade cinema cinta cinto cinza
circo cisne clara clipe cloro clube cobra cobre coco coelho cofre colar colete colher colina colo coluna cometa comida compra
cone conta cookie copa copo coque coral corda cordel coro coroa corpo coruja corvo costa couro couve coxa craque cravo
creche criada criado cruz cubo cume cunha cupido cupom curva dado dama dedo degrau delfim delta dente diesel disco diva
dobra doce dona dono dose doutor drink drone duende duque eixo erva escada escola escova escudo esfera esgoto espada esposa
esposo espuma esqui estojo etanol euro face fada faixa farda fardo farofa farol fatia febre fecho feira feixe fenda fera
ferro festa fibra ficha figura fila filha filho filme filtro fita flauta flecha flor flora foca foco fogo folha fone
fonte forma forno fossa fosso foto fralda frango franja frasco frase freio freira freixo frente fruta fruto funda fundo fungo
furo fusca fuso futsal gado gaiola gaita gala galho galo gancho ganso garfo garota garoto garra gata gato gaveta gelado
gelo gema genro gesso globo golfe golfo goma gorila gota grade grama grau grelha grilo gripe gruta guarda guia halo
haste homem hora horta horto hotel humano iate idosa idoso ilha inseto isca jade janela jardim jato jaula joelho jogo
jornal juba juiz lago lagoa laje lama lancha lanche laser lata lava leite leito leitor leme lenha lente leoa leque
letra libra licor lima linha lira lista litro livro lixo lobo loja lona lote louro luar luta luva maca magia
mago mala malha mancha manga mano manta manto manual mapa marca marcha marfim maria marido marina marrom massa mastro mato
medula meia membro menina menino mesa mestre metal metro milha milho mimo mina mira modelo moeda moinho molde molho monge
monte morro mosca moto motor mouse muda mula mulher mundo mural muro musa museu nariz nata natal nave navio neon
nervo neta neto neve nicho ninho ninja noite noiva noivo nora nota novela nuca nuvem objeto obra oceano olho oliva
ombro onda orelha orla osso ouro outono ouvido ovelha pacote pagode painel palco palha palito palma panda panela pano papai
papel papo parede parque passo pasta pastel pastor pata pato pedal pedra pegada peixe pele pelo pente pepino pera perfil
perna peru peruca pesca peso pessoa piano picada pico pijama pilar pilha piloto pincel pingo pinho pino pinta pintor pipa
pipoca pirata pires piso pista pizza placa placar planta pneu poeira poema poeta polo polvo pomba pombo ponta ponte ponto
popa porco porta portal porto postal poste poster posto pote poupa pouso povo prado praga praia prata prato prego presa
prima primo prisma proa prova pudim pulso puma punho quadra quadro quarto queijo queixo quilo radar rainha raio raiz ralo
ramal ramo rampa rapaz raposa rato recado recibo recife rede regata remo renda reta riacho ringue riso roca rocha roda
rolo rosa rosto roupa roxo rubi saca sacada sacola saia sala salada saliva salsa salto salva samba sapato sapo sauna
seda seis selo selva semana senha senhor sensor sereia serra seta sete sexta sino siri skate sogra sogro soja solo
sombra sonda sopa soro subida suco suor surf tabela tablet taco tamara tambor tampa tanque tapete tatu teatro tecido tecla
teia tela tenda terno terra testa teto texto tigela tigre tijolo tina tinta tira toalha toca tocha toco tomada tomate
topo torno torre torta tosse touro traje tranca trator trava trave trem trevo trigo trilha trilho tronco trono tubo tucano
turbo umbigo unha urso usina vaca vacina vala vale vapor vara vaso veia vela veludo venda vento ventre verde verme
verso veste viagem vidro vieira vigia vila vinil viola visita vista volta volume webcam xadrez xarope xeque zebra zero zinco
zumbi
`,
  F: `
abelha adega adulta agenda agulha aldeia alface aluna amiga amora angra antena aranha arara areia arena argila atriz aurora autora
aveia bacia baleia balsa banana banca banda banha barata barba barca barra bata batata batida bebida beira bexiga bike blusa
boate boca bola bolha bolsa boneca borda bota brasa brisa bruxa buzina cabana cabine cabra caixa cama camisa cana caneca
canela caneta canoa capa capela cara carga carne carta casa casca cauda cebola cela cena cera cerca cereja cesta chama
chapa charge chave chuva cidade cinta cinza clara cobra colher colina coluna comida compra conta copa corda coroa coruja costa
couve coxa creche criada cruz cunha curva dama diva dobra dona dose erva escada escola escova esfera espada esposa espuma
face fada faixa farda farofa fatia febre feira fenda fera festa fibra ficha figura fila filha fita flauta flecha flor
flora foca folha fonte forma fossa foto fralda franja frase freira frente fruta funda gaiola gaita gala garota garra gata
gaveta gema goma gota grade grama grelha gripe gruta haste hora horta idosa ilha isca jade janela jaula juba lagoa
laje lama lancha lata lava lenha lente leoa letra libra lima linha lira lista loja lona luta luva maca magia
mala malha mancha manga manta marca marcha maria marina massa medula meia menina mesa milha mina mira moeda mosca moto
muda mula mulher musa nata nave neta neve noite noiva nora nota novela nuca nuvem obra oliva onda orelha orla
ovelha palha palma panela parede pasta pata pedra pegada pele pera perna peruca pesca pessoa picada pilha pinta pipa pipoca
pista pizza placa planta poeira pomba ponta ponte popa porta poupa praga praia prata presa prima proa prova quadra rainha
raiz rampa raposa rede regata renda reta roca rocha roda rosa roupa saca sacada sacola saia sala salada saliva salsa
salva sauna seda selva semana senha sereia serra seta sexta sogra soja sombra sonda sopa subida tabela tamara tampa tecla
teia tela tenda terra testa tigela tina tinta tira toalha toca tocha tomada torre torta tosse tranca trava trave trilha
unha usina vaca vacina vala vara veia vela venda veste viagem vieira vila viola visita vista volta webcam zebra
`,
  V: `
abaixa abala abate abre abriga acaba acalma acende acerta acolhe acusa admira adora adota afasta afunda agarra agita agrada agrava
ajuda alegra alinha almeja aluga amarra anota apaga apanha aperta aponta aquece arruma assina assola ataca atesta atinge atira ativa
atrai atrasa atreve atua avisa baba baixa baseia basta bate beija bica bota cabe cansa canta capta carece cata cativa
cava centra chama checa cheira choca chuta clama clica cogita colhe coloca comete comove compra cora corta cospe cruza custa
dana dedica demite denota depara deriva desvia detona digita dirige dobra domina edita elege eleva elogia emana emenda emite empata
encara enche enfia engana engole enrola ensina entra equipa ergue escova escuta esgota espera estica estima estuda evoca exalta excede
exibe exige fala fecha fede fica filma fixa flagra frita fuma fura ganha gasta gira grelha grita imita invade irrita
joga lambe lava libera lidera limita limpa luta mancha mente merece mescla mexe monta mora morde morre motiva move namora
narra obriga oculta olha opina opta ordena ouve passa pede pega perde perdoa pesa pinta piora pisa pontua posa poupa
prega premia prende preza produz pune puxa quebra queima racha rasga rebate recebe recusa rega relata relaxa remete remove rende
renova repara repete resume retira retoma risca rodeia rompe saca sacode salva sara sedia segue segura separa serve simula situa
solta sopra suga tira toca toma tomba torce trai treina troca vende veste vira visita volta vota
`,
  S: `
abaixa abala abate abre abriga acaba acalma acende acerta acolhe acorda acusa admira adora adota afasta afunda agarra agita agrada
agrava ajuda alegra alinha almeja aluga amarra anda anota apaga apanha aperta aponta aquece arruma assina assola ataca atesta atinge
atira ativa atrai atrasa atreve atua avisa baba baixa baseia basta bate beija bica bota briga brilha brinca brota buzina
cabe cansa canta capta carece cata cativa cava centra chama checa chega cheira choca chora chuta cisma clama clica cogita
colhe coloca comete comove compra cora corre corta cospe cruza custa dana dedica deita demite denota depara deriva desce desvia
detona digita dirige dobra domina dorme edita elege eleva elogia emana emenda emite empata encara enche enfia engana engole enrola
ensina entra equipa ergue escapa escova escuta esgota espera estica estima estuda evoca exalta excede exibe exige fala fecha fede
ferve fica filma finge fixa flagra foge frita fuma fura ganha gasta gira grelha grita imita janta joga lambe late
lava libera lidera limita limpa luta mancha marcha mente merece mescla mexe monta mora morde morre motiva move namora narra
nasce obriga oculta olha opina opta ordena ouve passa pede pega perde perdoa pesa pinta piora pisa pisca pontua posa
poupa pousa prega premia prende preza produz pula pune puxa quebra queima racha range rasga reage rebate recebe recua recusa
rega reina relaxa remove repara repete reside resta retira revive reza risca rompe saca sacode salta salva sara sedia segue
segura senta separa serve simula situa sobe solta sonha sopra sorri suga surge tira toca toma tomba torce trai treina
treme troca urge vaza vende veste viaja vibra vira visita volta vota
`,
  A: `
aberto|aberta aceso|acesa adulto|adulta afiado|afiada agente agudo|aguda alegre alerta alto|alta aluno|aluna alvo|alva amargo|amarga amigo|amiga amplo|ampla animal antigo|antiga assado|assada atento|atenta ativo|ativa azul
baixo|baixa batido|batida bege belo|bela bonito|bonita bovino|bovina branco|branca bravo|brava bronze brutal bruto|bruta calado|calada calmo|calma canino|canina careca caribe caro|cara casado|casada cheio|cheia chique
choco|choca cinza claro|clara colado|colada comido|comida coral cozido|cozida criado|criada cruel curto|curta dado|dada danado|danada deluxe divino|divina doce doido|doida duplo|dupla duro|dura enorme escuro|escura
exato|exata facial fake falido|falida falso|falsa famoso|famosa fatal feliz feroz fino|fina firme floral fofo|fofa forte fraco|fraca frio|fria frito|frita fundo|funda furado|furada gasto|gasta
gelado|gelada gentil grande gringo|gringa grosso|grossa hippie hostil humano|humana idoso|idosa imenso|imensa irado|irada jogado|jogada jovem largo|larga lavado|lavada lento|lenta levado|levada leve ligado|ligada limpo|limpa
lindo|linda liso|lisa loiro|loira longo|longa lotado|lotada louro|loura lunar macio|macia maduro|madura manso|mansa marrom meigo|meiga metido|metida mimado|mimada mirim mole moreno|morena morno|morna mudo|muda mural
natal naval neutro|neutra novato|novata novo|nova oculto|oculta ousado|ousada oval parado|parada pegado|pegada pesado|pesada picado|picada plano|plana podre poente postal pronto|pronta puxado|puxada quente quieto|quieta
raso|rasa reto|reta rival rosa rosado|rosada roxo|roxa ruivo|ruiva santo|santa seco|seca seguro|segura sereno|serena severo|severa solto|solta sonoro|sonora suave subido|subida sujo|suja sumido|sumida surdo|surda temido|temida
tenso|tensa tinto|tinta tolo|tola torto|torta tosco|tosca tribal triplo|tripla unido|unida urbano|urbana usado|usada vasto|vasta vazio|vazia veloz verde vivo|viva xadrez
`
};
