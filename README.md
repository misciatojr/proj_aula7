Aqui está uma **versão ainda mais curta e objetiva**, ideal para entrega acadêmica:

---

# **API – Pontos de Descarte (Aula 7 – NestJS + MongoDB)**

Projeto da disciplina **Desenvolvimento de Sistemas I**, implementando uma API REST para cadastro de pontos de descarte, registros de descartes e geração de relatório estatístico.

---

## **Como executar**

1. Instalar dependências:

```bash
npm install
```

2. Inserir sua connection string do MongoDB em **app.module.ts**:

```ts
MongooseModule.forRoot('INSIRA_AQUI_O_SEU_LINK_DO_MONGODB');
```

3. Iniciar a API:

```bash
npm run start:dev
```

---

## **Endpoints**

### **Ponto (`/ponto`)**

* `POST /ponto`
* `GET /ponto`
* `GET /ponto/:id`
* `PATCH /ponto/:id`
* `DELETE /ponto/:id`

### **Descarte (`/descarte`)**

* `POST /descarte`
* `GET /descarte`
* `GET /descarte/:id`
* `PATCH /descarte/:id`
* `DELETE /descarte/:id`

### **Filtro**

```
GET /descarte/filtrar
```

### **Relatório**

```
GET /descarte/relatorio
```

Retorna:

1. ponto mais usado
2. resíduo mais descartado
3. média últimos 30 dias
4. total de usuários
5. total de pontos
6. variação percentual vs. mês anterior

---

## **Aviso quando à connection string do MongoDB**

> Insira **somente aqui** sua connection string:

```ts
MongooseModule.forRoot('INSIRA_AQUI_O_SEU_LINK_DO_MONGODB');
```

