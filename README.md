# Meta TOTVS Automation

Projeto de automação de testes para a aplicação [Automation Exercise](https://automationexercise.com), desenvolvido com foco em qualidade de software, manutenção simples e cobertura equilibrada entre fluxo de interface e validação de API.

O objetivo deste repositório é demonstrar uma base de automação bem organizada, com boas práticas de QA aplicadas desde a estrutura do projeto até a modelagem dos testes. A solução prioriza cenários que validam comportamento de negócio, reduzindo dependências frágeis e facilitando a evolução da suíte ao longo do tempo.

## 1. Introdução

Este projeto foi construído para apoiar a automação web e a validação de contratos de API em uma aplicação pública de e-commerce. A proposta é cobrir os fluxos mais relevantes de forma objetiva, com testes legíveis, dados dinâmicos e seletores resilientes.

Os testes foram organizados para refletir um raciocínio de QA prático:

- validar jornadas reais de usuário;
- separar o que é fumaça do que é regressão;
- tratar API como parte da estratégia de qualidade;
- evitar acoplamento excessivo com detalhes de implementação da interface.

## 2. Tecnologias Utilizadas

- **Playwright**: automação de interface e API com foco em estabilidade e boa ergonomia.
- **TypeScript**: tipagem para aumentar clareza, previsibilidade e manutenção.
- **Page Object Model (POM)**: organização da camada de interface por página/feature.
- **API Testing**: validação de contrato e comportamento do endpoint `GET /api/productsList`.

## 3. Estratégia de Testes

A suíte foi pensada com separação clara entre **smoke** e **regression**:

- **Smoke**: valida o caminho principal de cadastro e autenticação, servindo como verificação rápida de saúde do projeto.
- **Regression**: cobre comportamento crítico de carrinho, persistência de estado e consistência de valores de negócio.
- **API**: confirma contrato e estrutura da resposta do catálogo de produtos.

As decisões principais da estratégia são:

- **Validações de negócio**: foco em estado, quantidade, subtotal e persistência, e não apenas em elementos visuais.
- **Seletores resilientes**: preferência por `getByRole`, `getByPlaceholder`, `input[name="..."]` e textos semânticos.
- **Anti-flakiness**: uso de `waitForURL`, `waitFor`, expectativas explícitas e bloqueio de overlays externos quando necessário.
- **Dados dinâmicos**: geração de emails únicos e informações de usuário em tempo de execução.

## 4. Respostas das Questões Teóricas (BDD)

### Questão 1 — Fluxo de Autenticação e Registro

```gherkin
Funcionalidade: Cadastro de usuário

	Cenário: Realizar cadastro com sucesso e confirmar a conta
		Dado que eu acesso a página de login e cadastro
		Quando eu informo nome, e-mail único e aciono a opção de cadastro
		E preencho os dados obrigatórios da conta com informações válidas
		E confirmo a criação da conta
		Então o sistema deve exibir a confirmação de conta criada
		E o usuário deve ficar autenticado na aplicação
		E o menu deve exibir a opção de logout
```

### Questão 2 — Busca de Produtos e Caminho de Exceção

```gherkin
Funcionalidade: Busca de produtos

	Cenário: Buscar produto com termo inválido ou incompleto
		Dado que eu estou na página de produtos
		Quando eu pesquiso por um termo inexistente
		Então o sistema deve informar que nenhum resultado foi encontrado ou manter a busca sem itens correspondentes

	Cenário: Buscar produtos com caracteres especiais
		Dado que eu estou na página de produtos
		Quando eu pesquiso por um termo com caracteres especiais como "@#$%"
		Então o sistema deve processar a busca sem erro
		E não deve exibir falha de interface ou comportamento inesperado
```

### Questão 3 — Estratégia de Testes

| Tipo de teste | Cenário em BDD | Prioridade |
|---|---|---|
| Usabilidade / Responsividade | Acesso ao fluxo de cadastro e navegação entre páginas em diferentes tamanhos de viewport | Média |
| Segurança ou API | Validação de contrato do `GET /api/productsList` e campos obrigatórios do payload | Alta |
| Regressão ou Checkout | Adicionar produto ao carrinho, validar quantidade, subtotal e persistência do estado | Alta |

### Questão 4 — Casos de Borda

Escolha: **Finalização de compra com estoque esgotado**

```gherkin
Funcionalidade: Finalização de compra

	Cenário: Tentar concluir compra com estoque esgotado
		Dado que eu adicionei um produto ao carrinho
		E o estoque do produto foi consumido por outra transação antes do checkout
		Quando eu tento finalizar a compra
		Então o sistema deve impedir a conclusão da operação
		E deve informar que não há estoque disponível
		E o carrinho deve manter o estado coerente para o usuário revisar a compra
```

## 5. Automação Implementada

A automação atual cobre os seguintes pontos:

- **Fluxo E2E de cadastro**: criação de conta com dados dinâmicos, confirmação e autenticação da sessão.
- **Manipulação de carrinho**: validação de quantidade e consistência de valores no carrinho.
- **Persistência do carrinho**: verificação de manutenção do estado após recarregar a página.
- **Testes de API**: contrato do endpoint `GET /api/productsList` com validação da estrutura de resposta.

## 6. Estrutura do Projeto

```text
meta-totvs-automation/
├── fixtures/
│   └── auth.fixture.ts
├── pages/
│   ├── selectors/
│   │   ├── auth.selectors.ts
│   │   ├── cart.selectors.ts
│   │   └── products.selectors.ts
│   ├── AuthPage.ts
│   ├── BasePage.ts
│   ├── CartPage.ts
│   └── ProductListPage.ts
├── tests/
│   ├── api/
│   │   ├── helpers/
│   │   │   └── apiAssertions.ts
│   │   └── productsList.spec.ts
│   └── e2e/
│       ├── regression/
│       │   ├── cart-persistence.spec.ts
│       │   └── cart.spec.ts
│       └── smoke/
│           └── signup.spec.ts
├── utils/
│   ├── apiClient.ts
│   └── testDataFactory.ts
├── playwright.config.ts
└── package.json
```

## 7. Arquitetura

### Page Object Model

A camada de interface segue o padrão **POM**, com uma página base e objetos específicos para cada área principal da aplicação.

### Selectors organizados por feature

Os seletores foram movidos para `pages/selectors/`, separados por domínio funcional:

- autenticação;
- catálogo de produtos;
- carrinho.

Essa organização mantém os seletores próximos da camada de UI e facilita manutenção quando a interface muda.

### Fixtures

A fixture `auth.fixture.ts` concentra a preparação comum do ambiente de execução e bloqueia algumas requisições externas que poderiam interferir na estabilidade dos testes de interface.

### Utils

Os utilitários do projeto foram mantidos simples:

- `apiClient.ts`: abstração mínima para chamadas de API;
- `testDataFactory.ts`: geração de dados dinâmicos e reutilizáveis.

### API Layer

A camada de API foi mantida enxuta e orientada ao contrato real do projeto. A validação do `productsList` prioriza o que é importante para a aplicação: status, corpo da resposta e estrutura do catálogo.

## Abordagem de Desenvolvimento Assistida por IA

O desenvolvimento deste projeto seguiu um fluxo iterativo apoiado por agentes especializados, mas sempre com validação humana e execução real contra a aplicação. A IA foi usada como apoio técnico para acelerar análise, estruturação e refinamento, enquanto as decisões de QA e arquitetura permaneceram sob controle manual.

O **Planner agent** foi utilizado nas etapas iniciais para organizar a base do projeto: definição da arquitetura, priorização de cobertura, separação entre smoke e regression e estruturação dos cenários em BDD. Ele ajudou a transformar os objetivos do desafio em uma ordem de implementação clara e executável.

O **Generator agent** apoiou a construção incremental da base de automação: criação dos primeiros arquivos, estrutura dos Page Objects, organização dos selectors por feature e implementação inicial das abstrações reutilizáveis. Nesse ponto, o foco foi produzir uma base limpa o suficiente para ser testada e ajustada rapidamente.

O **Healer agent** entrou nas etapas de estabilização, depois da execução real dos testes no navegador. Foi usado para corrigir falhas observadas no DOM vivo, ajustar seletores frágeis, reduzir suposições sobre a interface e simplificar abstrações quando elas passaram a adicionar mais risco do que valor. Esse ciclo foi importante principalmente nos fluxos de cadastro e carrinho, onde o comportamento real da aplicação exigiu refinamento iterativo.

Os recursos do **Playwright MCP** complementaram esse processo com apoio prático na inspeção da interface, leitura do estado acessível da página, identificação de elementos reais e validação de comportamentos observados durante a execução. Isso ajudou a evitar decisões baseadas apenas na estrutura esperada e reforçou a estabilização em cima do DOM real.

Na prática, o trabalho seguiu um ciclo contínuo de **geração → execução → depuração → refinamento**. Cada etapa foi validada manualmente, com revisão de seletores, confirmação de fluxos no ambiente vivo e ajustes quando a abstração começava a ficar mais complexa do que o necessário. O resultado é uma automação com suporte moderno de ferramentas assistidas por IA, mas com decisão técnica, raciocínio de QA e responsabilidade final concentrados na implementação humana.

## 8. Como Executar

```bash
npm install
npx playwright install
npx playwright test
npx playwright show-report
```

Scripts úteis disponíveis no `package.json`:

```bash
npm run test:smoke
npm run test:regression
npm run test:api
npm run test:ci
```

## 9. Cobertura Atual

### Smoke tests

- `tests/e2e/smoke/signup.spec.ts`

### Regression tests

- `tests/e2e/regression/cart.spec.ts`
- `tests/e2e/regression/cart-persistence.spec.ts`

### API tests

- `tests/api/productsList.spec.ts`

### Edge cases

- persistência do carrinho após reload;
- consistência de quantidade e total no carrinho;
- validação de contrato da API de produtos.

## 10. Melhorias Futuras

Algumas evoluções naturais para o projeto:

- integração com pipeline de CI/CD;
- execução cross-browser;
- validações visuais para pontos críticos;
- uso de mocks controlados para cenários de API ou serviços externos;
- expansão da cobertura de checkout e busca de produtos.

---

Projeto mantido com foco em clareza, consistência e facilidade de evolução.
