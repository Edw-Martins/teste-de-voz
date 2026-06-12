// Elementos + posições reais (grupo/linha)
const elementos = [
  // ---- 1º PERÍODO ----
  {simb:"H", nome:"Hidrogênio", num:1, linha:1, grupo:1},
  {simb:"He", nome:"Hélio", num:2, linha:1, grupo:18},

  // ---- 2º PERÍODO ----
  {simb:"Li", nome:"Lítio", num:3, linha:2, grupo:1},
  {simb:"Be", nome:"Berílio", num:4, linha:2, grupo:2},
  {simb:"B", nome:"Boro", num:5, linha:2, grupo:13},
  {simb:"C", nome:"Carbono", num:6, linha:2, grupo:14},
  {simb:"N", nome:"Nitrogênio", num:7, linha:2, grupo:15},
  {simb:"O", nome:"Oxigênio", num:8, linha:2, grupo:16},
  {simb:"F", nome:"Flúor", num:9, linha:2, grupo:17},
  {simb:"Ne", nome:"Neônio", num:10, linha:2, grupo:18},

  // ---- 3º PERÍODO ----
  {simb:"Na", nome:"Sódio", num:11, linha:3, grupo:1},
  {simb:"Mg", nome:"Magnésio", num:12, linha:3, grupo:2},
  {simb:"Al", nome:"Alumínio", num:13, linha:3, grupo:13},
  {simb:"Si", nome:"Silício", num:14, linha:3, grupo:14},
  {simb:"P", nome:"Fósforo", num:15, linha:3, grupo:15},
  {simb:"S", nome:"Enxofre", num:16, linha:3, grupo:16},
  {simb:"Cl", nome:"Cloro", num:17, linha:3, grupo:17},
  {simb:"Ar", nome:"Argônio", num:18, linha:3, grupo:18},

  // ---- 4º PERÍODO (agora entra o BLOCO D) ----
  {simb:"K", nome:"Potássio", num:19, linha:4, grupo:1},
  {simb:"Ca", nome:"Cálcio", num:20, linha:4, grupo:2},

  // Transição (bloco d)
  {simb:"Sc", nome:"Escândio", num:21, linha:4, grupo:3},
  {simb:"Ti", nome:"Titânio", num:22, linha:4, grupo:4},
  {simb:"V", nome:"Vanádio", num:23, linha:4, grupo:5},
  {simb:"Cr", nome:"Cromo", num:24, linha:4, grupo:6},
  {simb:"Mn", nome:"Manganês", num:25, linha:4, grupo:7},
  {simb:"Fe", nome:"Ferro", num:26, linha:4, grupo:8},
  {simb:"Co", nome:"Cobalto", num:27, linha:4, grupo:9},
  {simb:"Ni", nome:"Níquel", num:28, linha:4, grupo:10},
  {simb:"Cu", nome:"Cobre", num:29, linha:4, grupo:11},
  {simb:"Zn", nome:"Zinco", num:30, linha:4, grupo:12},

  // Seguindo o bloco p da linha 4
  {simb:"Ga", nome:"Gálio", num:31, linha:4, grupo:13},
  {simb:"Ge", nome:"Germânio", num:32, linha:4, grupo:14},
  {simb:"As", nome:"Arsênio", num:33, linha:4, grupo:15},
  {simb:"Se", nome:"Selênio", num:34, linha:4, grupo:16},
  {simb:"Br", nome:"Bromo", num:35, linha:4, grupo:17},
  {simb:"Kr", nome:"Criptônio", num:36, linha:4, grupo:18},
    {simb:"Rb", nome:"Rubídio", num:37, linha:5, grupo:1},
  {simb:"Sr", nome:"Estrôncio", num:38, linha:5, grupo:2},

  {simb:"Y", nome:"Ítrio", num:39, linha:5, grupo:3},
  {simb:"Zr", nome:"Zircônio", num:40, linha:5, grupo:4},
  {simb:"Nb", nome:"Nióbio", num:41, linha:5, grupo:5},
  {simb:"Mo", nome:"Molibdênio", num:42, linha:5, grupo:6},
  {simb:"Tc", nome:"Tecnécio", num:43, linha:5, grupo:7},
  {simb:"Ru", nome:"Rutênio", num:44, linha:5, grupo:8},
  {simb:"Rh", nome:"Ródio", num:45, linha:5, grupo:9},
  {simb:"Pd", nome:"Paládio", num:46, linha:5, grupo:10},
  {simb:"Ag", nome:"Prata", num:47, linha:5, grupo:11},
  {simb:"Cd", nome:"Cádmio", num:48, linha:5, grupo:12},

  {simb:"In", nome:"Índio", num:49, linha:5, grupo:13},
  {simb:"Sn", nome:"Estanho", num:50, linha:5, grupo:14},
  {simb:"Sb", nome:"Antimônio", num:51, linha:5, grupo:15},
  {simb:"Te", nome:"Telúrio", num:52, linha:5, grupo:16},
  {simb:"I", nome:"Iodo", num:53, linha:5, grupo:17},
  {simb:"Xe", nome:"Xenônio", num:54, linha:5, grupo:18},
  {simb:"Cs", nome:"Césio", num:55, linha:6, grupo:1},
  {simb:"Ba", nome:"Bário", num:56, linha:6, grupo:2},

    {simb:"La", nome:"Lantânio", num:57, linha:8, grupo:3},
  {simb:"Ce", nome:"Cério", num:58, linha:8, grupo:4},
  {simb:"Pr", nome:"Praseodímio", num:59, linha:8, grupo:5},
  {simb:"Nd", nome:"Neodímio", num:60, linha:8, grupo:6},
  {simb:"Pm", nome:"Promécio", num:61, linha:8, grupo:7},
  {simb:"Sm", nome:"Samário", num:62, linha:8, grupo:8},
  {simb:"Eu", nome:"Európio", num:63, linha:8, grupo:9},
  {simb:"Gd", nome:"Gadolínio", num:64, linha:8, grupo:10},
  {simb:"Tb", nome:"Térbio", num:65, linha:8, grupo:11},
  {simb:"Dy", nome:"Disprósio", num:66, linha:8, grupo:12},
  {simb:"Ho", nome:"Hólmio", num:67, linha:8, grupo:13},
  {simb:"Er", nome:"Érbio", num:68, linha:8, grupo:14},
  {simb:"Tm", nome:"Túlio", num:69, linha:8, grupo:15},
  {simb:"Yb", nome:"Itérbio", num:70, linha:8, grupo:16},
  {simb:"Lu", nome:"Lutécio", num:71, linha:8, grupo:17},

  {simb:"Hf", nome:"Háfnio", num:72, linha:6, grupo:4},
  {simb:"Ta", nome:"Tântalo", num:73, linha:6, grupo:5},
  {simb:"W", nome:"Tungstênio", num:74, linha:6, grupo:6},
  {simb:"Re", nome:"Rênio", num:75, linha:6, grupo:7},
  {simb:"Os", nome:"Ósmio", num:76, linha:6, grupo:8},
  {simb:"Ir", nome:"Irídio", num:77, linha:6, grupo:9},
  {simb:"Pt", nome:"Platina", num:78, linha:6, grupo:10},
  {simb:"Au", nome:"Ouro", num:79, linha:6, grupo:11},
  {simb:"Hg", nome:"Mercúrio", num:80, linha:6, grupo:12},

  {simb:"Tl", nome:"Tálio", num:81, linha:6, grupo:13},
  {simb:"Pb", nome:"Chumbo", num:82, linha:6, grupo:14},
  {simb:"Bi", nome:"Bismuto", num:83, linha:6, grupo:15},
  {simb:"Po", nome:"Polônio", num:84, linha:6, grupo:16},
  {simb:"At", nome:"Astato", num:85, linha:6, grupo:17},
  {simb:"Rn", nome:"Radônio", num:86, linha:6, grupo:18},
    {simb:"Fr", nome:"Frâncio", num:87, linha:7, grupo:1},
  {simb:"Ra", nome:"Rádio", num:88, linha:7, grupo:2},

  {simb:"Ac", nome:"Actínio", num:89, linha:9, grupo:3},
  {simb:"Th", nome:"Tório", num:90, linha:9, grupo:4},
  {simb:"Pa", nome:"Protactínio", num:91, linha:9, grupo:5},
  {simb:"U", nome:"Urânio", num:92, linha:9, grupo:6},
  {simb:"Np", nome:"Neptúnio", num:93, linha:9, grupo:7},
  {simb:"Pu", nome:"Plutônio", num:94, linha:9, grupo:8},
  {simb:"Am", nome:"Amerício", num:95, linha:9, grupo:9},
  {simb:"Cm", nome:"Cúrio", num:96, linha:9, grupo:10},
  {simb:"Bk", nome:"Berquélio", num:97, linha:9, grupo:11},
  {simb:"Cf", nome:"Califórnio", num:98, linha:9, grupo:12},
  {simb:"Es", nome:"Einstênio", num:99, linha:9, grupo:13},
  {simb:"Fm", nome:"Férmio", num:100, linha:9, grupo:14},
  {simb:"Md", nome:"Mendelévio", num:101, linha:9, grupo:15},
  {simb:"No", nome:"Nobélio", num:102, linha:9, grupo:16},
  {simb:"Lr", nome:"Laurêncio", num:103, linha:9, grupo:17},


    {simb:"Rf", nome:"Rutherfórdio", num:104, linha:7, grupo:4},
  {simb:"Db", nome:"Dúbnio", num:105, linha:7, grupo:5},
  {simb:"Sg", nome:"Seabórgio", num:106, linha:7, grupo:6},
  {simb:"Bh", nome:"Bóhrio", num:107, linha:7, grupo:7},
  {simb:"Hs", nome:"Hássio", num:108, linha:7, grupo:8},
  {simb:"Mt", nome:"Meitnério", num:109, linha:7, grupo:9},
  {simb:"Ds", nome:"Darmstádio", num:110, linha:7, grupo:10},
  {simb:"Rg", nome:"Roentgênio", num:111, linha:7, grupo:11},
  {simb:"Cn", nome:"Copernício", num:112, linha:7, grupo:12},

  {simb:"Nh", nome:"Nihônio", num:113, linha:7, grupo:13},
  {simb:"Fl", nome:"Fleróvio", num:114, linha:7, grupo:14},
  {simb:"Mc", nome:"Moscóvio", num:115, linha:7, grupo:15},
  {simb:"Lv", nome:"Livermório", num:116, linha:7, grupo:16},
  {simb:"Ts", nome:"Tenessino", num:117, linha:7, grupo:17},
  {simb:"Og", nome:"Oganessônio", num:118, linha:7, grupo:18},


];
  const dadosExtras = {
1:{fam:"hidrogênio",est:"gasoso",cfg:"1s1",tipo:"ametal"},
2:{fam:"gás nobre",est:"gasoso",cfg:"1s2",tipo:"ametal"},
3:{fam:"alcalino",est:"sólido",cfg:"2s1",tipo:"metal"},
4:{fam:"alcalino-terroso",est:"sólido",cfg:"2s2",tipo:"metal"},
5:{fam:"Boro",est:"sólido",cfg:"2p1",tipo:"semimetal"},
6:{fam:"Carbono",est:"sólido",cfg:"2p2",tipo:"ametal"},
7:{fam:"Nitrogênio",est:"gasoso",cfg:"2p3",tipo:"ametal"},
8:{fam:"calcogênio",est:"gasoso",cfg:"2p4",tipo:"ametal"},
9:{fam:"halogênio",est:"gasoso",cfg:"2p5",tipo:"ametal"},
10:{fam:"gás nobre",est:"gasoso",cfg:"2p6",tipo:"ametal"},

11:{fam:"alcalino",est:"sólido",cfg:"3s1",tipo:"metal"},
12:{fam:"alcalino-terroso",est:"sólido",cfg:"3s2",tipo:"metal"},
13:{fam:"Boro",est:"sólido",cfg:"3p1",tipo:"metal"},
14:{fam:"Carbono",est:"sólido",cfg:"3p2",tipo:"semimetal"},
15:{fam:"Nitrogênio",est:"sólido",cfg:"3p3",tipo:"ametal"},
16:{fam:"calcogênio",est:"sólido",cfg:"3p4",tipo:"ametal"},
17:{fam:"halogênio",est:"gasoso",cfg:"3p5",tipo:"ametal"},
18:{fam:"gás nobre",est:"gasoso",cfg:"3p6",tipo:"ametal"},

19:{fam:"alcalino",est:"sólido",cfg:"4s1",tipo:"metal"},
20:{fam:"alcalino-terroso",est:"sólido",cfg:"4s2",tipo:"metal"},
21:{fam:"transição",est:"sólido",cfg:"3d1 4s2",tipo:"metal"},
22:{fam:"transição",est:"sólido",cfg:"3d2 4s2",tipo:"metal"},
23:{fam:"transição",est:"sólido",cfg:"3d3 4s2",tipo:"metal"},
24:{fam:"transição",est:"sólido",cfg:"3d5 4s1",tipo:"metal"},
25:{fam:"transição",est:"sólido",cfg:"3d5 4s2",tipo:"metal"},
26:{fam:"transição",est:"sólido",cfg:"3d6 4s2",tipo:"metal"},
27:{fam:"transição",est:"sólido",cfg:"3d7 4s2",tipo:"metal"},
28:{fam:"transição",est:"sólido",cfg:"3d8 4s2",tipo:"metal"},
29:{fam:"transição",est:"sólido",cfg:"3d10 4s1",tipo:"metal"},
30:{fam:"transição",est:"sólido",cfg:"3d10 4s2",tipo:"metal"},
31:{fam:"Boro",est:"sólido",cfg:"4p1",tipo:"metal"},
32:{fam:"Carbono",est:"sólido",cfg:"4p2",tipo:"semimetal"},
33:{fam:"Nitrogênio",est:"sólido",cfg:"4p3",tipo:"semimetal"},
34:{fam:"calcogênio",est:"sólido",cfg:"4p4",tipo:"ametal"},
35:{fam:"halogênio",est:"líquido",cfg:"4p5",tipo:"ametal"},
36:{fam:"gás nobre",est:"gasoso",cfg:"4p6",tipo:"ametal"},

37:{fam:"alcalino",est:"sólido",cfg:"5s1",tipo:"metal"},
38:{fam:"alcalino-terroso",est:"sólido",cfg:"5s2",tipo:"metal"},
39:{fam:"transição",est:"sólido",cfg:"4d1 5s2",tipo:"metal"},
40:{fam:"transição",est:"sólido",cfg:"4d2 5s2",tipo:"metal"},
41:{fam:"transição",est:"sólido",cfg:"4d4 5s1",tipo:"metal"},
42:{fam:"transição",est:"sólido",cfg:"4d5 5s1",tipo:"metal"},
43:{fam:"transição",est:"sólido",cfg:"4d5 5s2",tipo:"metal"},
44:{fam:"transição",est:"sólido",cfg:"4d7 5s1",tipo:"metal"},
45:{fam:"transição",est:"sólido",cfg:"4d8 5s1",tipo:"metal"},
46:{fam:"transição",est:"sólido",cfg:"4d10",tipo:"metal"},
47:{fam:"transição",est:"sólido",cfg:"4d10 5s1",tipo:"metal"},
48:{fam:"transição",est:"sólido",cfg:"4d10 5s2",tipo:"metal"},
49:{fam:"Boro",est:"sólido",cfg:"5p1",tipo:"metal"},
50:{fam:"Carbono",est:"sólido",cfg:"5p2",tipo:"metal"},
51:{fam:"Nitrogênio",est:"sólido",cfg:"5p3",tipo:"semimetal"},
52:{fam:"Calcogênio",est:"sólido",cfg:"5p4",tipo:"semimetal"},
53:{fam:"halogênio",est:"sólido",cfg:"5p5",tipo:"ametal"},
54:{fam:"gás nobre",est:"gasoso",cfg:"5p6",tipo:"ametal"},

55:{fam:"alcalino",est:"sólido",cfg:"6s1",tipo:"metal"},
56:{fam:"alcalino-terroso",est:"sólido",cfg:"6s2",tipo:"metal"},

// LANTANÍDEOS
57:{fam:"lantanídeo",est:"sólido",cfg:"4f1 5d1 6s2",tipo:"metal"},
58:{fam:"lantanídeo",est:"sólido",cfg:"4f2 6s2",tipo:"metal"},
59:{fam:"lantanídeo",est:"sólido",cfg:"4f3 6s2",tipo:"metal"},
60:{fam:"lantanídeo",est:"sólido",cfg:"4f4 6s2",tipo:"metal"},
61:{fam:"lantanídeo",est:"sólido",cfg:"4f5 6s2",tipo:"metal"},
62:{fam:"lantanídeo",est:"sólido",cfg:"4f6 6s2",tipo:"metal"},
63:{fam:"lantanídeo",est:"sólido",cfg:"4f7 6s2",tipo:"metal"},
64:{fam:"lantanídeo",est:"sólido",cfg:"4f7 5d1 6s2",tipo:"metal"},
65:{fam:"lantanídeo",est:"sólido",cfg:"4f9 6s2",tipo:"metal"},
66:{fam:"lantanídeo",est:"sólido",cfg:"4f10 6s2",tipo:"metal"},
67:{fam:"lantanídeo",est:"sólido",cfg:"4f11 6s2",tipo:"metal"},
68:{fam:"lantanídeo",est:"sólido",cfg:"4f12 6s2",tipo:"metal"},
69:{fam:"lantanídeo",est:"sólido",cfg:"4f13 6s2",tipo:"metal"},
70:{fam:"lantanídeo",est:"sólido",cfg:"4f14 6s2",tipo:"metal"},
71:{fam:"lantanídeo",est:"sólido",cfg:"4f14 5d1 6s2",tipo:"metal"},

// SEGUE BLOCO 6
72:{fam:"transição",est:"sólido",cfg:"5d2 6s2",tipo:"metal"},
73:{fam:"transição",est:"sólido",cfg:"5d3 6s2",tipo:"metal"},
74:{fam:"transição",est:"sólido",cfg:"5d4 6s2",tipo:"metal"},
75:{fam:"transição",est:"sólido",cfg:"5d5 6s2",tipo:"metal"},
76:{fam:"transição",est:"sólido",cfg:"5d6 6s2",tipo:"metal"},
77:{fam:"transição",est:"sólido",cfg:"5d7 6s2",tipo:"metal"},
78:{fam:"transição",est:"sólido",cfg:"5d9 6s1",tipo:"metal"},
79:{fam:"transição",est:"sólido",cfg:"5d10 6s1",tipo:"metal"},
80:{fam:"transição",est:"líquido",cfg:"5d10 6s2",tipo:"metal"},
81:{fam:"Boro",est:"sólido",cfg:"6p1",tipo:"metal"},
82:{fam:"Carbono",est:"sólido",cfg:"6p2",tipo:"metal"},
83:{fam:"Nitrogênio",est:"sólido",cfg:"6p3",tipo:"metal"},
84:{fam:"Calcogênio",est:"sólido",cfg:"6p4",tipo:"semimetal"},
85:{fam:"halogênio",est:"sólido",cfg:"6p5",tipo:"ametal"},
86:{fam:"gás nobre",est:"gasoso",cfg:"6p6",tipo:"ametal"},

87:{fam:"alcalino",est:"sólido",cfg:"7s1",tipo:"metal"},
88:{fam:"alcalino-terroso",est:"sólido",cfg:"7s2",tipo:"metal"},

// ACTINÍDEOS
89:{fam:"actinídeo",est:"sólido",cfg:"6d1 7s2",tipo:"metal"},
90:{fam:"actinídeo",est:"sólido",cfg:"5f2 6d0 7s2",tipo:"metal"},
91:{fam:"actinídeo",est:"sólido",cfg:"5f2 6d1 7s2",tipo:"metal"},
92:{fam:"actinídeo",est:"sólido",cfg:"5f3 6d1 7s2",tipo:"metal"},
93:{fam:"actinídeo",est:"sólido",cfg:"5f4 6d1 7s2",tipo:"metal"},
94:{fam:"actinídeo",est:"sólido",cfg:"5f6 7s2",tipo:"metal"},
95:{fam:"actinídeo",est:"sólido",cfg:"5f7 7s2",tipo:"metal"},
96:{fam:"actinídeo",est:"sólido",cfg:"5f7 6d1 7s2",tipo:"metal"},
97:{fam:"actinídeo",est:"sólido",cfg:"5f9 7s2",tipo:"metal"},
98:{fam:"actinídeo",est:"sólido",cfg:"5f10 7s2",tipo:"metal"},
99:{fam:"actinídeo",est:"sólido",cfg:"5f11 7s2",tipo:"metal"},
100:{fam:"actinídeo",est:"sólido",cfg:"5f12 7s2",tipo:"metal"},
101:{fam:"actinídeo",est:"sólido",cfg:"5f13 7s2",tipo:"metal"},
102:{fam:"actinídeo",est:"sólido",cfg:"5f14 7s2",tipo:"metal"},
103:{fam:"actinídeo",est:"sólido",cfg:"5f14 6d1 7s2",tipo:"metal"},

// RESTO LINHA 7
104:{fam:"transição",est:"sólido",cfg:"6d2 7s2",tipo:"metal"},
105:{fam:"transição",est:"sólido",cfg:"6d3 7s2",tipo:"metal"},
106:{fam:"transição",est:"sólido",cfg:"6d4 7s2",tipo:"metal"},
107:{fam:"transição",est:"sólido",cfg:"6d5 7s2",tipo:"metal"},
108:{fam:"transição",est:"sólido",cfg:"6d6 7s2",tipo:"metal"},
109:{fam:"transição",est:"sólido",cfg:"6d7 7s2",tipo:"metal"},
110:{fam:"transição",est:"sólido",cfg:"6d8 7s2",tipo:"metal"},
111:{fam:"transição",est:"sólido",cfg:"6d9 7s2",tipo:"metal"},
112:{fam:"transição",est:"sólido",cfg:"6d10 7s2",tipo:"metal"},
113:{fam:"Boro",est:"sólido",cfg:"7p1",tipo:"metal"},
114:{fam:"Carbono",est:"sólido",cfg:"7p2",tipo:"metal"},
115:{fam:"Nitrogênio",est:"sólido",cfg:"7p3",tipo:"metal"},
116:{fam:"Calcogênio",est:"sólido",cfg:"7p4",tipo:"metal"},
117:{fam:"halogênio",est:"sólido",cfg:"7p5",tipo:"ametal"},
118:{fam:"gás nobre",est:"gasoso",cfg:"7p6",tipo:"ametal"}
};


// Junta os dados extras aos elementos principais
function aplicarDadosExtras() {
    elementos.forEach(el => {
        if (dadosExtras[el.num]) {
            el.extra = dadosExtras[el.num]; // GUARDA OS DADOS
        } else {
            el.extra = {};
        }
    });
}

aplicarDadosExtras();


// ------------------------------------------------------------------
// Seleciona container e painel
const tabela = document.getElementById("tabela");
const painel = document.getElementById("infoElemento");

// ------------------------------------------------------------------
// Cria a matriz da tabela: 10 linhas x 18 colunas
const mapa = Array(10).fill().map(() => Array(18).fill(null));

// ------------------------------------------------------------------
// Posiciona os elementos na matriz
elementos.forEach(el => {
    mapa[el.linha - 1][el.grupo - 1] = el;
});

// ------------------------------------------------------------------
// Renderiza a tabela
mapa.forEach(linha => {
    linha.forEach(cel => {
        const div = document.createElement("div");

        if (!cel) {
            div.className = "vazio";
        } else {
            div.className = "elemento";

            // Eventos de acessibilidade - hover pop-up
  div.onmouseenter = () => mostrarHoverPopup(cel);
  div.onmouseleave = () => esconderHoverPopup();


            // atribui família para cores
            if (cel.linha === 8) div.classList.add("lantanideos");
            else if (cel.linha === 9) div.classList.add("actinideos");
            else if (cel.grupo === 1) div.classList.add("metais-alcalinos");
            else if (cel.grupo === 2) div.classList.add("metais-alcalino-terrosos");
            else if (cel.grupo >= 3 && cel.grupo <= 12) div.classList.add("metais-transicao");
            else if ([13].includes(cel.grupo)) div.classList.add("familia-do-boro");
             else if ([14].includes(cel.grupo)) div.classList.add("familia-do-nitrogenio");
            else if ([15].includes(cel.grupo)) div.classList.add("familia-do-carbono");
             else if ([16].includes(cel.grupo)) div.classList.add("familia-do-oxigenio");
            else if (cel.grupo === 17) div.classList.add("halogênios");
            else if (cel.grupo === 18) div.classList.add("gases-nobres");

            div.innerHTML = `
               <span class="num">${cel.num}</span>
              <span class="simb">${cel.simb}</span>
              <span class="nome">${cel.nome}</span>
            `;

            // clique e fala
            div.addEventListener("click", () => falar(cel));

            // foco por teclado
            div.setAttribute("tabindex", "0");
            div.addEventListener("keypress", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    falar(cel);
                }
            });
        }

        tabela.appendChild(div);
    });
});

// ------------------------------------------------------------------
// Função falar
const frasesFamilia = {
  "alcalinos": "Pertence à família dos metais alcalinos. Altamente reativo e bom condutor de eletricidade.",
  "alcalino-terrosos": "Pertence à família dos metais alcalino-terrosos. Reativo e brilhante, usado em ligas metálicas.",
  "metais-transicao": "É um metal de transição. Bom condutor, frequentemente usado em indústria e tecnologia.",
  "boro": "Pertence à família do boro.",
  "carbono": "Pertence à família do carbono. Elementos essenciais na vida e compostos orgânicos.",
  "nitrogenio": "Pertence à família do nitrogênio, importante para reações vitais.",
  "oxigenio": "Pertence à família do oxigênio, participa da maioria dos compostos naturais.",
  "halogênios": "É um halogênio, altamente reativo e tóxico na forma pura.",
  "gases-nobres": "É um gás nobre, quimicamente estável e pouco reativo.",
  "lantanideos": "É um lantanídeo, usado em imãs, telas e materiais tecnológicos.",
  "actinideos": "É um actinídeo, radioativo e usado em reatores nucleares."
};

function falar(el) {

    const familia = el.fam || el.extra?.fam || "desconhecida";
    const tipo = el.tipo || el.extra?.tipo || "";

    const familiaFrase =
        frasesFamilia[familia] ||
        `Pertence à família ${familia}.`;

    const texto =
        `${el.nome}. Símbolo ${el.simb}. Número atômico ${el.num}. ${tipo}. ${familiaFrase}`;

    painel.innerHTML = `
        <strong>${el.nome}</strong><br>
        Símbolo: ${el.simb}<br>
        Número atômico: ${el.num}<br>
        Tipo: ${tipo}<br>
        Família: ${familia}<br>
    `;

    speechSynthesis.cancel();

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 1;
    fala.pitch = 1;
    fala.volume = 1;

    speechSynthesis.speak(fala);
}


let escutaAtvia = false;
// ============================================================
// RECONHECIMENTO DE VOZ E COMANDOS DE FAMÍLIA
// ============================================================

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const reconhecimento = new SpeechRecognition();
    reconhecimento.lang = 'pt-BR';
    reconhecimento.continuous = true;
    reconhecimento.interimResults = false;

    reconhecimento.start();

    reconhecimento.onresult = function(event) {

    const resultado =
        event.results[event.results.length - 1][0].transcript
        .toLowerCase()
        .trim();

    console.log("Ouvi:", resultado);

    // PALAVRA DE ATIVAÇÃO
    if (
        resultado.includes("oi tabela") ||
        resultado.includes("e aí tabela") ||
        resultado.includes("ei tabela") ||
        resultado.includes("hey tabela") ||
        resultado.includes("olá tabela")
    ) {

        escutaAtiva = true;

        speechSynthesis.cancel();

        const fala = new SpeechSynthesisUtterance(
            "Olá. Estou ouvindo."
        );

        fala.lang = "pt-BR";

        speechSynthesis.speak(fala);

        return;
    }

    // Ignora tudo até ser ativada
    if (!escutaAtiva) {
        return;
    }

    processarComando(resultado);
};

    reconhecimento.onerror = function(event) {
        console.error("Erro no reconhecimento de voz:", event.error);
    };
} else {
    console.log("Navegador não suporta reconhecimento de voz.");
}

// ============================================================
// PROCESSAR COMANDO DE FAMÍLIA
// ============================================================

function processarComando(comando) {
    if (
    comando.includes("parar escuta") ||
    comando.includes("desativar")
) {

    escutaAtiva = false;

    const fala = new SpeechSynthesisUtterance(
        "Escuta desativada."
    );

    fala.lang = "pt-BR";

    speechSynthesis.speak(fala);

    return;
}
}

// ============================================================
// FALAR DETALHES DA FAMÍLIA
// ============================================================

function falarFamilia(familia) {
    let elementosFamilia = elementos.filter(el => {
        if (familia === "halogenios") return el.grupo === 17;
        if (familia === "gases nobres") return el.grupo === 18;
        if (familia === "metais-alcalinos") return el.grupo === 1;
        return false;
    });

    let nomes = elementosFamilia.map(el => el.nome).join(", ");

    let descricao = "";
    if (familia === "halogenios") {
        descricao = `A família dos halogênios possui ${elementosFamilia.length} elementos: ${nomes}. São não-metais, altamente eletronegativos e formam principalmente ligações iônicas e covalentes.`;
    } 
    else if (familia === "gases nobres") {
        descricao = `A família dos gases nobres possui ${elementosFamilia.length} elementos: ${nomes}. São gases monoatômicos, quimicamente inertes e não formam ligações facilmente.`;
    } 
    else if (familia === "metais-alcalinos") {
        descricao = `A família dos metais alcalinos possui ${elementosFamilia.length} elementos: ${nomes}. São metais altamente reativos, com baixa eletronegatividade e formam ligações iônicas.`;
    }

    painel.innerHTML = descricao;
    const fala = new SpeechSynthesisUtterance(descricao);
    speechSynthesis.speak(fala);
}

const coresFamilia = {
  "hidrogênio": "#06d9b6",
  "alcalino": "#06d9b6",
  "alcalino-terroso": "#a4f479",
  "transição": "#Cac8c5",
  "boro": "#faedca",
  "nitrogênio": "#baafc4",
  "carbono": "#edd5c5",
  "calcogênio":"#2fb8ac",
  "halogênio": "#309292",
  "gás nobre": "#046d8b",
  "lantanídeo": "#d4838f",
  "actinídeo": "#c4ffeb",
};



  function mostrarHoverPopup(el) {
  document.getElementById("hoverNome").textContent =
    `${el.nome} (${el.simb})`;


  const extra = el.extra;
  const nome = el.nome;
const simbolo = el.simb;
const numero = el.num;
const elemento = el.extra ||{};

const cor = coresFamilia[elemento?.fam?.toLowerCase()] || "#FFFFFF";
document.getElementById("hoverPopup").style.backgroundColor = cor;



  document.getElementById("hoverDetalhes").innerHTML = `
<strong>${nome} (${simbolo})</strong><br>
Número atômico: ${numero}<br>
Estado físico: ${elemento.est}<br>
Tipo: ${elemento.tipo}<br>
Família: ${elemento.fam}<br>
Configuração eletrônica final: ${elemento.cfg}
`;


  document.getElementById("hoverPopup").style.display = "block";
}


  document.getElementById("hoverPopup").style.display = "block";


function esconderHoverPopup() {
  document.getElementById("hoverPopup").style.display = "none";
}

