# 🎨 Reality Show Me Ame Se Puder - Sistema de CSS

## ✨ O que foi implementado?

### 🎯 Sistema de Design Completo
- **CSS Global** (`css/global.css`) - Variáveis, utilitários e componentes base
- **CSS por Página** - Estilos específicos para cada seção
- **Design System** - Cores, tipografia e componentes consistentes
- **Responsividade Total** - Funciona em desktop, tablet e mobile
- **Animações Suaves** - Transições e efeitos visuais elegantes

### 🎨 Paleta de Cores
```css
--rosa-principal: #ff6fa1    /* Rosa principal */
--rosa-claro: #ffb3c6       /* Rosa claro */
--rosa-pastel: #ffd6e8      /* Rosa pastel */
--amarelo-pastel: #fff1a8   /* Amarelo pastel */
--amarelo-claro: #fff4b8    /* Amarelo claro */
--cinza-escuro: #6d6875     /* Texto principal */
--branco: #ffffff           /* Fundo de cards */
```

### 📱 Componentes Disponíveis

#### Botões
```html
<button class="btn btn-primary">Botão Principal</button>
<button class="btn btn-secondary">Botão Secundário</button>
```

#### Cards
```html
<div class="card">
    <h3>Título do Card</h3>
    <p>Conteúdo do card</p>
</div>
```

#### Utilitários
```html
<div class="text-center mb-3">Texto centralizado com margem</div>
<div class="animate-fade-in-up">Elemento com animação</div>
```

## 📂 Estrutura dos Arquivos CSS

```
css/
├── global.css      # CSS global com variáveis e utilitários
├── index.css       # Página inicial
├── cadastro.css    # Página de cadastro
├── comentarios.css # Página de comentários
└── enviar.css      # Página de envio
```

## 🚀 Como Usar

### 1. Importar CSS Global
```html
<head>
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/sua-pagina.css">
</head>
```

### 2. Usar Classes de Utilitários
```html
<!-- Espaçamentos -->
<div class="mb-3">Margem inferior</div>
<div class="mt-2">Margem superior</div>

<!-- Texto -->
<div class="text-center">Centralizado</div>
<div class="text-left">À esquerda</div>

<!-- Animações -->
<div class="animate-fade-in">Fade in</div>
<div class="animate-slide-in">Slide in</div>
```

### 3. Usar Componentes
```html
<!-- Botões -->
<button class="btn btn-primary">Enviar</button>

<!-- Cards -->
<div class="card">
    <h3>Comentário</h3>
    <p>Conteúdo...</p>
</div>
```

## 🎭 Animações Disponíveis

- `animate-fade-in` - Aparece suavemente
- `animate-fade-in-up` - Aparece de baixo para cima
- `animate-slide-in` - Desliza da esquerda
- `animate-heartbeat` - Pulsação (coração)
- `animate-pulse` - Pulsação contínua

## 📱 Responsividade

O CSS é totalmente responsivo com breakpoints:

- **Desktop**: > 768px
- **Tablet**: 480px - 768px
- **Mobile**: < 480px

## 🎨 Customização

### Alterar Cores
Edite as variáveis CSS em `global.css`:

```css
:root {
    --rosa-principal: #sua-cor;
    --amarelo-pastel: #sua-cor;
}
```

### Adicionar Novos Componentes
1. Defina estilos em `global.css`
2. Use classes consistentes
3. Teste em diferentes dispositivos

## 🌟 Recursos Especiais

### Gradientes
Todos os botões e headers usam gradientes suaves para profundidade visual.

### Sombras
Sombras suaves criam efeito de elevação nos cards e botões.

### Hover Effects
Elementos interativos têm efeitos de hover elegantes.

### Acessibilidade
- Contraste adequado entre texto e fundo
- Navegação por teclado suportada
- Redução de movimento respeitada

## 🔧 Desenvolvimento

### Adicionando Nova Página
1. Crie `css/nova-pagina.css`
2. Importe `global.css` primeiro
3. Use variáveis CSS para consistência
4. Teste responsividade

### Debug
Use as classes utilitárias para testar layouts rapidamente.

## 📈 Performance

- CSS minificado automaticamente
- Variáveis CSS para reduzir repetição
- Animações otimizadas com `will-change`
- Carregamento assíncrono de fontes

---

**Dica**: Sempre importe `global.css` primeiro para garantir que as variáveis estejam disponíveis em todos os outros arquivos CSS.</content>
<parameter name="filePath">c:\Users\SEEMG\Desktop\reality.me.ame.se.puder\CSS_README.md