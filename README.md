# Sistema de Avaliação Atitudinal

Aplicação Next.js para consulta de estudantes e acompanhamento atitudinal. O Marco 2 adiciona persistência local em PostgreSQL via Supabase, leitura no servidor, rotas de detalhe e uma interface responsiva preparada para futura publicação na Vercel.

## Integrantes

- Andre Felipe
- Joaokss
- Pedro Henrique Braga
- Rafael José

## Stack

- Node.js 20.9 ou superior (a Vercel será configurada com a versão compatível do projeto)
- Next.js 16, React 19 e TypeScript 5.9
- Tailwind CSS 4, CVA, clsx e tailwind-merge
- Supabase local, PostgreSQL e Docker

## Pré-requisitos

Node.js, npm, Docker em execução e a Supabase CLI instalada pelo projeto. Uma conta Supabase e uma conta Vercel serão necessárias somente na etapa de publicação remota.

## Execução local

```bash
npm install
cp .env.example .env.local
npm run db:start
npm run db:reset
npm run types
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). A raiz redireciona para `/students`.

Comandos de verificação:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Variáveis de ambiente

O arquivo `.env.example` contém as variáveis necessárias para o cliente Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

Os valores reais devem ficar somente em `.env.local` ou na configuração de ambiente da Vercel. Nenhuma chave real deve ser versionada.

## Banco de dados

O schema está em `supabase/migrations/` e o seed em `supabase/seed.sql`. `npm run db:reset` recria o banco local, aplica a migração e insere os 15 estudantes fictícios.

A tabela `students` usa UUID, matrícula única, nome obrigatório, status cadastral, status de acompanhamento e timestamps. Os `CHECK` evitam estados inválidos. `class_id` é mantido para compatibilidade com o domínio atual, mas a tabela de classes ficará para um marco futuro. RLS ainda não está habilitado porque este marco valida somente a cadeia pública de leitura.

## Estrutura principal

```text
public/                              # Diagramas UML e DER exportados
supabase/config.toml                 # Configuração do Supabase local
supabase/migrations/                 # Schema versionado
supabase/seed.sql                    # Dados fictícios de demonstração
src/app/layout.tsx                   # Layout raiz, tema e anti-FOUC
src/app/students/                    # Listagem, estados e layout de estudantes
src/app/students/[studentId]/        # Detalhe dinâmico do estudante
src/components/ui/                  # Button, TextField e utilitários visuais
src/components/theme/               # Provider e alternância de tema
src/components/students/            # Cards e filtro de estudantes
src/lib/data/                        # Consultas tipadas ao Supabase
src/lib/supabase/                    # Clientes browser e server
src/types/domain.ts                  # Tipos do domínio
src/types/database.types.ts          # Tipos derivados do schema
```

## Visualização e acessibilidade

A interface usa tokens no `globals.css`, variantes tipadas com CVA, foco visível, responsividade para mobile/tablet/desktop e tema claro/escuro usando `data-theme`. O script anti-FOUC aplica a preferência salva antes da renderização visual.

## Deploy futuro

O deploy ainda não foi executado neste marco. Quando o projeto remoto estiver disponível:

1. Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` no Supabase remoto e na Vercel.
2. Execute `npx supabase link --project-ref <ref>`.
3. Execute `npx supabase db push` para aplicar as migrações remotas.
4. Execute o seed de demonstração no SQL Editor remoto, se necessário.
5. Faça o deploy da branch principal na Vercel.

URL pública: pendente de publicação.

## Limitações conhecidas

Os dados são fictícios e o sistema é exclusivamente de leitura. Este marco ainda não possui autenticação, autorização, RLS, mutações ou avaliações persistidas. A ausência de RLS é intencional e deverá ser corrigida no marco de autenticação.

## Diagramas

![Diagrama de classes](public/uml.png)

![Diagrama entidade-relacionamento](public/der.png)
