# UniverEx

## Descrição
UniverEx é um projeto que permite explorar as melhores capturas de Marte diretamente da NASA, utilizando a API pública de fotos de Marte. Com ele, você pode navegar pela superfície marciana, visualizar imagens detalhadas e sentir-se como um astronauta! As imagens são renderizadas com informações como a data da foto (em data terrestre), o rover utilizado e a câmera correspondente. O projeto também oferece filtros para buscar capturas por rover, câmera ou data específica.

**Observação**: As imagens dos rovers Opportunity e Spirit não estão disponíveis devido à falta de dados.

## Tecnologias Utilizadas
- **Next.js**: Framework React para renderização do lado do servidor e geração de sites estáticos.
- **Tailwind CSS**: Framework CSS para estilização rápida e responsiva.
- **NASA Mars Photos API**: Fonte de dados para as capturas de Marte.

## Funcionalidades
- **Exploração de Imagens**: Visualize fotos de Marte com detalhes como data da captura, rover utilizado e câmera.
- **Filtros de Busca**: Filtre as capturas por:
  - Nome do rover.
  - Câmera utilizada.
  - Data terrestre da captura.
- **Links Externos**: Acesse diretamente o [Instagram da NASA](https://www.instagram.com/nasa/) para mais conteúdo.
- **Página Not Found**: Tratamento de erros para rotas inválidas.

## Instalação
1. Clone o repositório:
   ```bash
   git clone https://github.com/gabriel-meiki/UniverseEx.git
   ```
2. Navegue até o diretório do projeto:
   ```bash
   cd universe-ex
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Configure a variável de ambiente para a API da NASA (se desejar):
   - Crie um arquivo `.env.local` na raiz do projeto.
   - Adicione a chave da API: `NEXT_PUBLIC_NASA_API_KEY=sua-chave-da-api`

## Como Usar
1. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
2. Acesse a aplicação em `http://localhost:3000` no seu navegador.
3. Explore as capturas de Marte, utilize os filtros para refinar sua busca e clique nos links para mais informações.

## Estrutura do Projeto
```
universe-ex/
├── src/                # Código-fonte da aplicação
├── public/             # Arquivos estáticos (imagens, logo, etc.)
├── pages/              # Páginas da aplicação Next.js
├── components/         # Componentes React reutilizáveis
├── styles/             # Estilos Tailwind e outros CSS
├── .env.local          # Variáveis de ambiente (não versionado)
├── README.md           # Este arquivo
└── package.json        # Dependências e scripts do projeto
```

## Acesse a Aplicação
A aplicação está hospedada em: [https://universe-ex-sable.vercel.app/](https://universe-ex-sable.vercel.app/)

## Licença
Este projeto não possui uma licença definida e é destinado apenas para uso pessoal e educacional.