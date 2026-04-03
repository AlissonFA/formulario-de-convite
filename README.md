<h1 align="center">🎉 Festivite</h1>

<p align="center">
  <a href="#o-projeto">O Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#layout">Layout</a>
</p>

<p align="center"><img src="./assets/images/Preview.png" width="100%"></p>

## 💻 O Projeto <a id="o-projeto"></a>

O Festivite é uma aplicação web para criação de convites digitais de eventos. O usuário preenche um formulário com informações do evento, personaliza cores, tema e estilo, e gera seu convite de forma rápida e visual.

Os principais destaques do desenvolvimento incluem:

1. **HTML Forms semântico:** Uso extensivo de inputs nativos (`text`, `email`, `tel`, `datetime-local`, `file`, `radio`, `checkbox`) com marcação acessível via `<label>` e atributos `required`, evitando dependência de JavaScript para comportamentos que o browser já oferece.
2. **Componentes de seleção customizados:** Radio buttons e checkboxes com aparência completamente redesenhada via CSS — usando `input:checked + .elemento` e `:has(:checked)` para controlar estados visuais sem JS.
3. **Toggle de modo escuro/claro:** Implementado com `input[type="checkbox"]` e pseudo-elemento `::after` com `content`, trocando o texto dinamicamente via CSS puro.

## 🚀 Tecnologias <a id="tecnologias"></a>

* **HTML5:** Estrutura semântica do formulário com campos nativos acessíveis e bem marcados.
* **CSS3:** Estilização com variáveis customizadas, seletores `:has()`, `input:checked`, pseudo-elementos e CSS Nesting.
* **JavaScript:** Lógica de upload de arquivo — exibição do nome selecionado e tratamento de erro.
* **Git & GitHub:** Versionamento e deploy da aplicação.
* **Figma**

## 🔖 Layout <a id="layout"></a>

Você pode visualizar e interagir com o projeto através dos links abaixo:

* 📲 **[Acesse o layout original do projeto aqui](https://www.figma.com/community/file/1389649528880849780)**
* 👉 **[Acesse o site funcionando aqui](https://alissonfa.github.io/formulario-de-convite/)**

**Para rodar no seu computador (Local):**
1. Faça o download ou clone o repositório.
2. Certifique-se de que a estrutura de pastas está correta.
3. Dê um duplo clique no arquivo `index.html` ou abra através da extensão *Live Server* no seu editor de código.

---

Feito com 💜 por **[AlissonFA](https://www.linkedin.com/in/alissonfa/)**