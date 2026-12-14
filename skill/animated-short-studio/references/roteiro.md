# Ideias, gancho, roteiro e texto para o TTS

## Ideias (sempre 10, numeradas)
Cada ideia traz:
- **Título** de 5 a 8 palavras, curioso e direto.
- **Gancho falado**: a primeira frase, uma afirmação absurda dita como fato ("Quem desenhou esse quadro ganhou o preço de uma coxinha").
- **Reviravolta / recompensa** em uma linha.
- **2–3 momentos visuais** fortes (queda, revelação, perseguição, comparação).
- **Classificação**: fato documentado, teoria, opinião, relato controverso ou lenda.

O que faz uma boa ideia para o formato:
- Uma história com causa e efeito física que dá para mostrar.
- Um personagem comum, conflito que cresce e virada no final.
- Cenário montável com formas simples + kits 3D + personagens em cartão.
- Variedade entre as 10: personagens, bastidores, mistérios, diferenças entre versões, números, rankings, acontecimentos recentes.
- **Mais "punch"**: ganchos apelativos que prendem no primeiro segundo; comparações próximas do público (valores em
  reais, coisas do dia a dia, "o preço de uma coxinha") em vez de números abstratos ou em dólar.
- Fatos apresentados como verdadeiros são **pesquisados antes**. Boato viral não vira fato: "dizem que…", "a lenda conta…".

## Estrutura do roteiro (padrão do canal)
1. **Gancho (0–2 s)**: pergunta, afirmação forte, paradoxo ou promessa. Sem saudação.
2. **Contexto** em 1–2 frases: quem, onde, quando, o detalhe que importa. Não entrega a resposta.
3. **Escalada**: 2–4 momentos, cada um mais interessante; consequências, obstáculos, comparações, humor pontual.
4. **Virada**: "Mas o que ninguém percebeu…", "É aí que tudo muda" — a informação que muda a percepção; analogia do dia a dia se ajudar.
5. **Recompensa** e pergunta específica para comentários, terminando em "Comenta aí".

Variante testada em canais grandes (opcional, ver `aprendizados-de-referencias.md`): ação estranha → zombaria →
zombaria maior → "You see…" com analogia → reviravolta com piada de retorno.

## Escrita
- ~150–165 palavras por minuto (70 s ≈ 180–190 palavras; 80 s ≈ 210). A duração real vem da voz.
- Frases de 8 a 15 palavras, números por extenso (o TTS lê melhor), nada de descrever o que a imagem já mostra.
- Diferenciar canônico, adaptação, teoria e opinião.

## Texto para o TTS (formato obrigatório)
Parágrafos curtos, **um por momento da história**, separados por linha em branco, terminando em "Comenta aí".
Nunca um bloco único. Exemplo real:

```
Pausa o seu anime agora. Quem desenhou esse quadro ganhou o preço de uma coxinha. Talvez menos.

Cada episódio tem milhares de desenhos. E boa parte deles sai da mão de alguém que você nunca vai conhecer. O animador de intervalo. Quem desenha o movimento entre uma pose e outra.

Ele não ganha por hora. Ganha por desenho. E cada folha vale... uns seis reais.

...

Você sabia disso? Comenta aí.
```

Depois de gravar, `tools/beats.py` também gera `work/voice_text.txt` com uma frase por parágrafo: serve para
regravar trechos alinhando as pausas da voz com os cortes.

## Narração expressiva (padrão desde 13/12/2026)
Depois do roteiro aprovado, entregar também a versão **expressiva**, pronta para colar no gerador de voz:
- No topo, duas linhas de direção: `Cena:` (onde e como a narração é gravada, ex.: *Estúdio de gravação de áudio de alto padrão produzindo um vídeo curto sobre bastidores de anime*) e `Contexto da amostra:` (timbre, tom e ritmo, ex.: *voz jovem e empolgada, tom de conversa entre fãs, ritmo acelerado com suspense antes da revelação*).
- O roteiro **exato**, com indicações curtas entre colchetes só onde ajudam na emoção, no ritmo ou na pausa: `[reflexivo]`, `[respira fundo]`, `[pausa curta]`, `[animado]`, `[suavemente]`, `[dá uma risadinha]`, `[sussurrando]`, `[em tom de suspense]`.
- Regras: não alterar o conteúdo, não reescrever frases, não sobrecarregar (em média uma indicação a cada 2 ou 3 parágrafos, mais no gancho e na revelação), devolver o roteiro completo.
- **No Google AI Studio (aistudio.google.com/generate-speech):** o campo de texto é lido ao pé da letra. Por isso `Cena:` e `Contexto da amostra:` vão no campo de **instruções de estilo** (de preferência em inglês, pedindo sotaque brasileiro), nunca no texto. No texto ficam só o roteiro e as indicações, **em inglês** entre colchetes usando só indicações que o modelo reconhece (lista do Google: emoção `[tension]`, `[curiosity]`, `[excitement]`, `[enthusiasm]`, `[amusement]`, `[awe]`, `[interest]`, `[cautious]`, `[whispers]`, `[laughs]`, `[neutral]`, `[positive]`; ritmo `[slow]`, `[fast]`, `[short pause]`, `[long pause]`). Indicações inventadas (ex.: `[suspenseful]`) não funcionam. Suspense = `[slow]` ou `[tension]` antes da frase + `[long pause]` antes da revelação, porque as indicações do modelo só funcionam em inglês, mesmo com a fala em português. Nunca duas indicações coladas uma na outra: sempre texto ou pontuação entre elas. Usar o modelo de voz (TTS) mais novo da lista, voz Puck. Se alguma indicação for lida em voz alta, trocar por outra ou tirar.
- Para sincronizar, o texto que entra em `script.txt` é o **limpo** (sem as duas linhas de direção e sem os colchetes): `timing.py` e as legendas usam só o que é falado.

Prompt de referência (do usuário) para gerar essa versão:
> Agora preciso que você prepare a narração acima para convertê-la em uma narração expressiva. Pegue o roteiro exato e adicione somente indicações curtas entre colchetes quando ajudarem na interpretação da voz. Exemplos válidos: Cena: Estúdio de gravação de áudio de alto padrão produzindo um documentário histórico para a televisão. Contexto da amostra: voz grave, ressonante e autoritária. O tom é dramático e histórico, com ritmo deliberado para criar intriga e despertar a curiosidade. [reflexivo] [respira fundo] [pausa curta] [animado] [suavemente] [dá uma risadinha]. Regras: não altere o conteúdo do roteiro; não reescreva as frases; apenas adicione colchetes quando realmente ajudarem na emoção, ritmo ou pausa; não sobrecarregue o texto com indicações demais; retorne o roteiro completo, pronto para colar em um gerador de voz.

## Voz (Google AI Studio, padrão do canal)
- Voz **Puck**.
- Instrução de estilo: `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo acelerado mas claro,
  pausas curtas no fim das frases, suspense na parte final` (troque "fãs de anime" pelo público do canal).
- Exportar sem música. Se mudar alguma palavra ao gravar, mandar o texto final junto: é ele que sincroniza tudo.
- Alternativa: ElevenLabs (voz de narrador, velocidade 1,05–1,1, estabilidade 45–55%).
