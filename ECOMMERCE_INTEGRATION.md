# E-commerce Integration Guide

A Annyla Store está preparada para integração com plataformas de e-commerce como Shopify, WooCommerce, ou outras soluções personalizadas.

## Estrutura Preparada

### 1. Types e Interfaces (`shared/ecommerce.ts`)

- Definições completas de tipos para produtos, categorias, carrinho, pedidos
- Interface `EcommerceAdapter` que padroniza métodos para diferentes plataformas
- Implementação mock para desenvolvimento

### 2. Context e Hooks (`client/hooks/useEcommerce.tsx`)

- Context React para gerenciamento de estado global do e-commerce
- Hooks especializados: `useCart()`, `useProducts()`, `useEcommerce()`
- Sistema de loading states e error handling

### 3. Páginas Preparadas para SEO

- Estrutura de categorias com H1, H2, meta descriptions
- ALT tags otimizadas para produtos
- Breadcrumbs para navegação
- URLs amigáveis para SEO

## Como Integrar

### Shopify Integration

```typescript
import { ShopifyAdapter } from './adapters/shopify';

// No App.tsx
const shopifyAdapter = new ShopifyAdapter({
  storeDomain: 'sua-loja.myshopify.com',
  storefrontAccessToken: 'seu-token'
});

<EcommerceProvider initialAdapter={shopifyAdapter}>
  <App />
</EcommerceProvider>
```

### WooCommerce Integration

```typescript
import { WooCommerceAdapter } from "./adapters/woocommerce";

const wooAdapter = new WooCommerceAdapter({
  url: "https://sua-loja.com",
  consumerKey: "ck_...",
  consumerSecret: "cs_...",
});
```

### Custom API Integration

```typescript
import { CustomAdapter } from "./adapters/custom";

const customAdapter = new CustomAdapter({
  baseUrl: "https://api.sua-loja.com",
  apiKey: "sua-api-key",
});
```

## Funcionalidades Implementadas

### ✅ Navegação e UX

- Menu principal com dropdowns (Masculino, Feminino, Acessórios)
- Breadcrumbs automáticos
- Páginas de categoria com filtros e ordenação
- Design responsivo

### ✅ SEO Otimizado

- Meta tags dinâmicas
- Structured data ready
- URLs amigáveis
- ALT tags otimizadas
- Schema markup ready

### ✅ Preparado para E-commerce

- Sistema de carrinho
- Gestão de produtos
- Categorização avançada
- Estados de loading
- Error handling

## Próximos Passos

1. **Escolher Plataforma**: Definir se vai usar Shopify, WooCommerce, ou API customizada
2. **Implementar Adapter**: Criar o adapter específico para a plataforma escolhida
3. **Configurar Dados Reais**: Substituir dados mock por dados reais da API
4. **Testes**: Implementar testes para as integrações
5. **Deploy**: Configurar variáveis de ambiente para produção

## Adaptadores Sugeridos

### Para Shopify

- Usar Storefront API
- Implementar webhook para sync
- GraphQL queries otimizadas

### Para WooCommerce

- REST API v3
- Autenticação JWT
- Cache de produtos

### Para Soluções Customizadas

- API RESTful ou GraphQL
- Autenticação por token
- Rate limiting

## Benefícios da Estrutura Atual

1. **Flexibilidade**: Fácil troca entre plataformas
2. **Performance**: Loading states e cache prontos
3. **SEO**: Estrutura otimizada desde o início
4. **UX**: Design profissional e responsivo
5. **Manutenibilidade**: Código organizado e tipado

## Configuração Recomendada

```env
# Shopify
SHOPIFY_DOMAIN=sua-loja.myshopify.com
SHOPIFY_STOREFRONT_TOKEN=token-aqui

# WooCommerce
WC_URL=https://sua-loja.com
WC_CONSUMER_KEY=ck_...
WC_CONSUMER_SECRET=cs_...

# Custom API
API_BASE_URL=https://api.sua-loja.com
API_KEY=sua-api-key
```

A estrutura está completa e pronta para receber a integração com qualquer plataforma de e-commerce!
