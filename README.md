# PrimeVita · Landing page

Landing page da PrimeVita: médico, nutricionista e educador físico no mesmo prontuário, com a Amora, a IA clínica.

HTML, CSS e JavaScript puros, sem etapa de build. As animações usam GSAP 3.12.5 com ScrollTrigger, carregado do cdnjs.

## Rodar

```bash
python3 -m http.server 8080
```

Depois abra http://localhost:8080. Precisa de um servidor: abrir o `index.html` direto do disco pode bloquear os scripts.

## Estrutura

- `index.html`: a página
- `assets/styles.css` e `assets/app.js`: estilo e interações
- `assets/brand/`, `assets/fonts/`, `assets/img/`: marca, fonte Outfit e fotos
- `assets/video/amora/`: os gestos da Amora. Todo vídeo começa e termina na mesma pose, para emendar sem corte

## A Amora

- `ETAPAS`, em `app.js`: o que cada gesto faz no prontuário
- `reagir([...])`: escolhe, entre as reações possíveis, a que está há mais tempo sem aparecer
- Com "reduzir movimento" ligado no sistema, ela fica parada e o conteúdo aparece pronto

## Antes de publicar

- [ ] **Conectar o formulário do beta.** Hoje ele mostra a mensagem de sucesso, mas não envia nem guarda os dados
- [ ] Revisar preços, condições de pagamento e as afirmações sobre LGPD e ICP-Brasil
- [ ] Testar em celulares de verdade, principalmente no iPhone
