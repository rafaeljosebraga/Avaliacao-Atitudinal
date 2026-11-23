# Sistema de Avaliação Atitudinal

Modelo de domínio e interface mock para acompanhamento atitudinal de estudantes. O recorte desta etapa combina avaliações por dimensões atitudinais, observações docentes, alertas e intervenções pedagógicas, mantendo o estudante como entidade central.

## Integrantes

- Andre Felipe
- Joaokss
- Pedro Henrique Braga
- Rafael José

## Tecnologias e requisitos

- Node.js 20.9 ou superior
- npm 10 ou superior
- Next.js 16
- React 19
- TypeScript 5.9

Os dados desta etapa são fictícios e ficam em memória. Não há conexão com banco de dados nem uso de dados reais de estudantes.

## Execução

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). A rota `/` redireciona para `/lab/students`, que também pode ser acessada diretamente.

Comandos de verificação:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Estrutura produzida

```text
public/
├── uml.png                         # Diagrama de classes exportado
├── der.png                         # Diagrama entidade-relacionamento exportado
├── diagrama-de-classes.drawio      # Fonte editável do UML
└── diagrama-der.drawio             # Fonte editável do DER
src/
├── app/
│   ├── layout.tsx                  # Layout e metadados globais
│   ├── page.tsx                    # Entrada que encaminha para a listagem
│   └── lab/students/page.tsx       # Página mock de estudantes
├── components/students/
│   └── student-card.tsx            # Componente de apresentação do estudante
├── lib/data/
│   ├── students.ts                 # Dados fictícios somente para leitura
│   └── index.ts                    # Consultas mock com latência simulada
└── types/domain.ts                 # Tipos e contratos do domínio
```

## Artefatos

### 1. Diagrama de classes

O UML modela o estudante, sua turma, professores, dimensões atitudinais e o registro de avaliação, além dos conceitos de acompanhamento que serão usados nas etapas seguintes. As associações possuem cardinalidades nos dois lados e o diagrama permanece independente de PostgreSQL, Next.js ou TypeScript.

![Diagrama de classes](public/uml.png)

### 2. Diagrama entidade-relacionamento

O DER traduz as entidades do domínio para tabelas PostgreSQL. As tabelas usam UUID como chave primária, `TIMESTAMPTZ` para instantes, `created_at` em todas as entidades e `updated_at` nas entidades mutáveis. As chaves estrangeiras, restrições `CHECK`, unicidades e índices documentam as decisões de persistência, incluindo tabelas associativas para relações muitos-para-muitos.

![Diagrama entidade-relacionamento](public/der.png)

### 3. Tipos do domínio

`src/types/domain.ts` é a fonte de verdade da aplicação. As entidades do UML têm tipos correspondentes, os estados são uniões de literais, os timestamps são strings ISO 8601 e `ActionResult<T>` define o contrato esperado para futuras Server Actions. O tipo `Student` relaciona o estudante à turma por `classId` e contempla status cadastral e status de acompanhamento.

### 4. Dados mock

`MOCK_STUDENTS` contém 15 estudantes fictícios, com UUIDs, matrículas plausíveis, datas ISO 8601 e os status `active`, `inactive` e `transferred`. O array é `readonly`, impedindo mutações acidentais durante a construção da interface.

### 5. Consultas mock

`listStudents` retorna uma cópia da lista após atraso simulado de 600 ms. `getStudent` aguarda 500 ms, retorna uma cópia do estudante encontrado ou `null` quando o ID não existe. A cópia defensiva mantém a fonte mock imutável e prepara a mesma assinatura para uma futura implementação com Supabase.

### 6. `StudentCard`

O componente recebe um `Student` por props, sem buscar dados nem gerenciar estado. Usa `article`, `header` e `dl`, apresenta nome, matrícula e status legível e inclui rótulos acessíveis. A ação opcional de detalhes só é renderizada quando fornecida pelo componente pai.

### 7. `StudentsPage`

A página dispara `listStudents` na montagem, usando `useEffect` e uma flag de cancelamento no cleanup. Os estados de carregamento, erro, lista vazia, nenhum resultado de busca e sucesso possuem mensagens próprias; mensagens informativas usam `role="status"`, erros usam `role="alert"` e cada card usa `student.id` como chave estável.

## Limitações e próximas etapas

Esta entrega cobre o modelo, a camada mock e a primeira tela de listagem. Ainda ficam para etapas posteriores a persistência PostgreSQL/Supabase, autenticação, autorização e RLS, Server Actions, formulários, validação, testes automatizados e deploy. A página usa temporariamente `useEffect`; quando a busca migrar para Server Component, essa parte poderá ser substituída por carregamento no servidor.

## Estado da validação

Antes da entrega, instalar as dependências e executar os três comandos de verificação acima. Também devem ser conferidos manualmente os estados de carregamento, erro, vazio e sucesso na rota `/lab/students`, além da legibilidade dos dois diagramas PNG.
