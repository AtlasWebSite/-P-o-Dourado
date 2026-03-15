/* ═══════════════════════════════════════════════
   PADARIA PÃO DOURADO — script.js
   Regras: early return, sem else, funções puras
═══════════════════════════════════════════════ */

'use strict';

/* ── Número WhatsApp (55 + DDD + número) ─────── */
const WHATSAPP_NUMERO = '5531999990000';

/* ═══════════════════════════════════════════════
   SISTEMA DE PRODUTOS
═══════════════════════════════════════════════ */

/**
 * @typedef {Object} Produto
 * @property {string} nome
 * @property {string} descricao
 * @property {number} preco
 * @property {string} imagem  — URL Unsplash/Pexels
 * @property {'paes'|'bolos'|'salgados'} categoria
 */

/** @type {Produto[]} */
const produtos = [
  /* ── PÃES ─────────────────────────────────── */
  {
    nome: 'Pão Francês Crocante',
    descricao: 'Casquinha dourada e miolo macio, assado de hora em hora.',
    preco: 0.85,
    imagem: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc7b?w=600&q=80&auto=format&fit=crop',
    categoria: 'paes',
  },
  {
    nome: 'Pão de Queijo Mineiro',
    descricao: 'Feito com polvilho e queijo canastra fresco. Derrete na boca.',
    preco: 2.50,
    imagem: 'https://images.unsplash.com/photo-1598864073090-a4a2a38c5e85?w=600&q=80&auto=format&fit=crop',
    categoria: 'paes',
  },
  {
    nome: 'Pão de Forma Integral',
    descricao: 'Massa leve com grãos e sementes selecionados. Fatiado.',
    preco: 12.90,
    imagem: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80&auto=format&fit=crop',
    categoria: 'paes',
  },
  {
    nome: 'Ciabatta Artesanal',
    descricao: 'Fermentação natural de 12 horas, casca crocante e alvéolos irregulares.',
    preco: 8.90,
    imagem: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=600&q=80&auto=format&fit=crop',
    categoria: 'paes',
  },

  /* ── BOLOS ────────────────────────────────── */
  {
    nome: 'Bolo de Chocolate Caseiro',
    descricao: 'Recheio cremoso de ganache, cobertura de brigadeiro artesanal.',
    preco: 55.00,
    imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80&auto=format&fit=crop',
    categoria: 'bolos',
  },
  {
    nome: 'Bolo de Cenoura com Cobertura',
    descricao: 'Fofinho por dentro com cobertura de chocolate meio amargo.',
    preco: 38.00,
    imagem: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80&auto=format&fit=crop',
    categoria: 'bolos',
  },
  {
    nome: 'Bolo de Fubá com Goiabada',
    descricao: 'Receita tradicional mineira, textura úmida e sabor inconfundível.',
    preco: 32.00,
    imagem: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80&auto=format&fit=crop',
    categoria: 'bolos',
  },
  {
    nome: 'Fatia de Bolo do Dia',
    descricao: 'Sabor surpresa escolhido pela confeiteira toda manhã.',
    preco: 7.50,
    imagem: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80&auto=format&fit=crop',
    categoria: 'bolos',
  },

  /* ── SALGADOS ─────────────────────────────── */
  {
    nome: 'Coxinha de Frango',
    descricao: 'Recheio generoso de frango desfiado com catupiry cremoso.',
    preco: 5.50,
    imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80&auto=format&fit=crop',
    categoria: 'salgados',
  },
  {
    nome: 'Esfiha de Carne',
    descricao: 'Massa aberta, recheio temperado com cebola e cheiro verde.',
    preco: 4.50,
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80&auto=format&fit=crop',
    categoria: 'salgados',
  },
  {
    nome: 'Croissant de Presunto e Queijo',
    descricao: 'Massa folhada amanteigada, recheio derretido na hora.',
    preco: 9.90,
    imagem: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80&auto=format&fit=crop&crop=top',
    categoria: 'salgados',
  },
  {
    nome: 'Pastel de Forno de Frango',
    descricao: 'Massa crocante assada, recheio cremoso e muito saboroso.',
    preco: 6.00,
    imagem: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&q=80&auto=format&fit=crop',
    categoria: 'salgados',
  },
];

/* ═══════════════════════════════════════════════
   FUNÇÕES AUXILIARES
═══════════════════════════════════════════════ */

/**
 * Formata preço em BRL.
 * @param {number} preco
 * @returns {string}
 */
function formatarPreco(preco) {
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * Retorna o label legível da categoria.
 * @param {string} categoria
 * @returns {string}
 */
function labelCategoria(categoria) {
  const labels = { paes: 'Pães', bolos: 'Bolos', salgados: 'Salgados' };
  return labels[categoria] ?? categoria;
}

/**
 * Abre WhatsApp com mensagem pré-definida.
 * @param {string} [nomeProduto]
 */
function abrirWhatsApp(nomeProduto) {
  const mensagemBase = 'Olá! Vim pelo site e gostaria de fazer um pedido na Padaria Pão Dourado. 😊🍞';
  const mensagemProduto = `Olá! Gostaria de pedir: *${nomeProduto}*. Vi no site da Padaria Pão Dourado! 😊`;
  const mensagem = nomeProduto ? mensagemProduto : mensagemBase;
  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
}

/* ═══════════════════════════════════════════════
   RENDERIZAÇÃO DE PRODUTOS
═══════════════════════════════════════════════ */

/**
 * Cria o elemento HTML de um cartão de produto.
 * @param {Produto} produto
 * @param {number} index — para stagger de animação
 * @returns {HTMLElement}
 */
function criarCardProduto(produto, index) {
  const card = document.createElement('article');
  card.className = 'produto-card';
  card.style.animationDelay = `${index * 0.07}s`;

  card.innerHTML = `
    <div class="produto-img-wrap">
      <img
        src="${produto.imagem}"
        alt="${produto.nome}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80&auto=format&fit=crop'"
      />
      <span class="produto-categoria-tag">${labelCategoria(produto.categoria)}</span>
    </div>
    <div class="produto-info">
      <h3 class="produto-nome">${produto.nome}</h3>
      <p class="produto-desc">${produto.descricao}</p>
      <div class="produto-footer">
        <span class="produto-preco">${formatarPreco(produto.preco)}</span>
        <button class="produto-pedir-btn" data-nome="${produto.nome}">Pedir 🛒</button>
      </div>
    </div>
  `;

  const btn = card.querySelector('.produto-pedir-btn');
  btn.addEventListener('click', () => abrirWhatsApp(produto.nome));

  return card;
}

/**
 * Renderiza a grade de produtos filtrada por categoria.
 * @param {string} categoria — 'todos' | 'paes' | 'bolos' | 'salgados'
 */
function renderizarProdutos(categoria) {
  const grid = document.getElementById('produtos-grid');
  if (!grid) return;

  const lista = categoria === 'todos'
    ? produtos
    : produtos.filter(p => p.categoria === categoria);

  if (!lista.length) {
    grid.innerHTML = '<p style="text-align:center;color:var(--marrom-medio);grid-column:1/-1">Nenhum produto encontrado.</p>';
    return;
  }

  grid.innerHTML = '';
  lista.forEach((produto, i) => {
    grid.appendChild(criarCardProduto(produto, i));
  });
}

/* ═══════════════════════════════════════════════
   FILTROS
═══════════════════════════════════════════════ */

function inicializarFiltros() {
  const filtros = document.querySelectorAll('.filtro-btn');
  if (!filtros.length) return;

  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      filtros.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderizarProdutos(btn.dataset.categoria);
    });
  });
}

/* ═══════════════════════════════════════════════
   NAVBAR — scroll + menu mobile
═══════════════════════════════════════════════ */

function inicializarNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const atualizarNavbar = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      return;
    }
    navbar.classList.remove('scrolled');
  };

  window.addEventListener('scroll', atualizarNavbar, { passive: true });
  atualizarNavbar();

  /* hamburger */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = navbar.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/* ═══════════════════════════════════════════════
   BOTÃO FLUTUANTE WHATSAPP
═══════════════════════════════════════════════ */

function inicializarBotaoFlutuante() {
  const btn = document.getElementById('wpp-float');
  if (!btn) return;

  const atualizar = () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
      return;
    }
    btn.classList.remove('visible');
  };

  window.addEventListener('scroll', atualizar, { passive: true });

  btn.addEventListener('click', e => {
    e.preventDefault();
    abrirWhatsApp();
  });
}

/* ═══════════════════════════════════════════════
   BOTÕES WHATSAPP FIXOS
═══════════════════════════════════════════════ */

function inicializarBotoesWhatsApp() {
  const btnPrincipal = document.getElementById('btn-whatsapp');
  if (!btnPrincipal) return;
  btnPrincipal.addEventListener('click', () => abrirWhatsApp());
}

/* ═══════════════════════════════════════════════
   SMOOTH SCROLL COM OFFSET (navbar fixa)
═══════════════════════════════════════════════ */

function inicializarSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const hash = link.getAttribute('href');
      if (hash === '#') return;

      const alvo = document.querySelector(hash);
      if (!alvo) return;

      e.preventDefault();
      const offsetTop = alvo.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════
   INTERSECTION OBSERVER — animações ao entrar na tela
═══════════════════════════════════════════════ */

function inicializarAnimacoes() {
  const alvos = document.querySelectorAll(
    '.horario-card, .historia-img-wrap, .historia-texto, .wpp-box'
  );
  if (!alvos.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  alvos.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    observer.observe(el);
  });
}

/* ═══════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════ */

function init() {
  renderizarProdutos('todos');
  inicializarFiltros();
  inicializarNavbar();
  inicializarBotaoFlutuante();
  inicializarBotoesWhatsApp();
  inicializarSmoothScroll();
  inicializarAnimacoes();
}

document.addEventListener('DOMContentLoaded', init);
