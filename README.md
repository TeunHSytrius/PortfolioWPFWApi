<div align="center">

# PortfolioWPFWApi

### Mijn portfolio. Mijn projecten. Mijn platform.

Een full-stack portfoliowebsite met een eigen Content Management System.

**React · TypeScript · ASP.NET Core · SQL Server · Docker · Azure**

![.NET](https://img.shields.io/badge/.NET-10-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Azure](https://img.shields.io/badge/Microsoft_Azure-0078D4?style=for-the-badge)

![Tests](https://img.shields.io/badge/Tests-44%2F44-2EA44F?style=flat-square)
![CI/CD](https://github.com/TeunHSytrius/PortfolioWPFWApi/actions/workflows/ci-cd.yml/badge.svg?branch=master)
![Status](https://img.shields.io/badge/Status-Deployed-2EA44F?style=flat-square)

[Live website](https://ca-portfolio-web-v2.purplemeadow-b9f082c5.francecentral.azurecontainerapps.io/) ·
[Functionaliteiten](#functionaliteiten) ·
[Architectuur](#architectuur) ·
[Installatie](#installatie) ·
[API](#api-documentatie) ·
[Testen](#testen) ·
[Azure](#azure-deployment) ·
[CI/CD](#cicd) ·
[Roadmap](#roadmap)

</div>

---

## Over het project

PortfolioWPFWApi is mijn persoonlijke full-stack portfoliowebsite, ontwikkeld tijdens de module Webprogrammeren Frameworks (WPFW) van de opleiding HBO-ICT Software Engineering aan De Haagse Hogeschool.

Het project is ontstaan vanuit mijn oorspronkelijke statische portfoliowebsite en is stapsgewijs uitgebreid naar een dynamische webapplicatie met een REST API, relationele database, gebruikersbeheer en een eigen CMS.

Met deze applicatie kan ik mijn projecten en blogposts publiceren en beheren zonder de broncode van mijn website aan te passen.

De applicatie is gecontaineriseerd met Docker en wordt via GitHub Actions automatisch gecontroleerd, gebouwd en gepubliceerd naar Microsoft Azure.

### Twee omgevingen, één applicatie

| Portfolio                    | Teun. Control                  |
| ---------------------------- | ------------------------------ |
| Publieke portfoliowebsite    | Beveiligde beheeromgeving      |
| Projecten en blogposts       | Projecten- en blogpostsbeheer  |
| Over mij                     | Accountsbeheer                 |
| Registratie en authenticatie | Rollen en toegangsrechten      |
| Dynamische detailpagina's    | Accountstatistieken en filters |

Beide omgevingen maken gebruik van dezelfde ASP.NET Core Web API en SQL Server-database.

### Live applicatie

| Onderdeel     | Adres                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------- |
| Portfolio     | [Live website](https://ca-portfolio-web-v2.purplemeadow-b9f082c5.francecentral.azurecontainerapps.io/)        |
| Teun. Control | [Beheeromgeving](https://ca-portfolio-web-v2.purplemeadow-b9f082c5.francecentral.azurecontainerapps.io/admin) |
| Repository    | [GitHub](https://github.com/TeunHSytrius/PortfolioWPFWApi)                                                    |
| CI/CD         | [GitHub Actions](https://github.com/TeunHSytrius/PortfolioWPFWApi/actions)                                    |

De beheeromgeving is uitsluitend toegankelijk voor gebruikers met de benodigde rechten.

---

## Functionaliteiten

### Publieke website

- Dynamisch projecten- en blogoverzicht.
- Individuele project- en blogdetailpagina's.
- Persoonlijke introductie en over mij-pagina.
- Registratie, login en logout.
- Persoonlijke accountpagina.
- Responsieve gebruikersinterface.
- Dynamische paginatitels en SEO-metadata.
- Afhandeling van laadstatussen, lege resultaten en fouten.

### Teun. Control

Teun. Control is het Content Management System van mijn portfolio.

| Module        | Functionaliteit                                         |
| ------------- | ------------------------------------------------------- |
| Dashboard     | Centraal overzicht van de beheeromgeving                |
| Projecten     | Projecten aanmaken, bekijken, wijzigen en verwijderen   |
| Blogposts     | Artikelen aanmaken, wijzigen, publiceren en verwijderen |
| Accounts      | Gebruikers bekijken, zoeken, filteren en beheren        |
| Rollen        | Bezoeker-, Moderator- en Admin-rechten toekennen        |
| Accountstatus | Accounts blokkeren en deblokkeren                       |
| Statistieken  | Aantallen accounts, Admins, Moderators en blokkeringen  |

Het CMS communiceert via de gedeelde API-client met de backend. Wijzigingen worden opgeslagen in SQL Server en zijn vervolgens beschikbaar op de publieke website.

### Accountsbeheer

Het accountsbeheer bevat aanvullende informatie over geregistreerde gebruikers:

- Gebruikersnaam, e-mailadres en account-ID.
- Toegewezen gebruikersrollen.
- E-mailbevestigingsstatus.
- Aantal mislukte inlogpogingen.
- Lockout-instellingen en blokkeringstermijn.

Accounts kunnen worden gezocht op naam en e-mailadres en gefilterd op rol en accountstatus.

Het eigen Admin-account en de laatste Admin worden beschermd tegen beheeracties waardoor de toegang tot het CMS verloren kan gaan.

### Containerisatie en deployment

- Afzonderlijke Docker-images voor frontend en backend.
- Lokale uitvoering met Docker Compose.
- Persistente lokale databaseopslag met een named volume.
- Automatische backendtests en frontend-productiebuild.
- Publicatie van Docker-images naar Azure Container Registry.
- Automatische deployment naar Azure Container Apps.
- Persistente gegevensopslag in Azure SQL Database.
- HTTPS, cookie-authenticatie en CSRF-bescherming.
- Versiebeheer van Docker-images met Git-commit-SHA's.

---

## Technology stack

| Frontend     | Backend               | Database & tooling           |
| ------------ | --------------------- | ---------------------------- |
| React 19     | C#                    | Microsoft SQL Server         |
| TypeScript 6 | .NET 10               | Entity Framework Core        |
| Vite 8       | ASP.NET Core Web API  | SQL Server Management Studio |
| React Router | ASP.NET Core Identity | Git & GitHub                 |
| CSS Modules  | Dependency Injection  | Swagger                      |
| Fetch API    | xUnit                 | Coverlet                     |
| ESLint       | WebApplicationFactory | JetBrains Rider & VS Code    |

### Containerisatie en cloud

| Technologie              | Verantwoordelijkheid                                      |
| ------------------------ | --------------------------------------------------------- |
| Docker                   | Applicaties verpakken in images                           |
| Docker Compose           | Lokale containers gezamenlijk beheren                     |
| Nginx                    | React-productiebuild serveren en API-verzoeken doorsturen |
| GitHub Actions           | Automatische verificatie, publicatie en deployment        |
| Azure Container Registry | Docker-images opslaan                                     |
| Azure Container Apps     | Frontend- en backendcontainers uitvoeren                  |
| Azure SQL Database       | Persistente productiegegevens opslaan                     |
| OpenID Connect           | GitHub Actions authenticeren bij Azure                    |

### Ontwerpkeuzes

| Keuze                    | Onderbouwing                                                                     |
| ------------------------ | -------------------------------------------------------------------------------- |
| React en TypeScript      | Herbruikbare componenten en typeveilige gegevensuitwisseling                     |
| CSS Modules              | Componentspecifieke styling zonder afhankelijkheid van een CSS-framework         |
| Controllers en services  | Scheiding tussen HTTP-afhandeling en CRUD-logica                                 |
| DTO's                    | Scheiding tussen database-entiteiten en API-contracten                           |
| SQL Server               | Relationele en persistente gegevensopslag                                        |
| ASP.NET Core Identity    | Gebruikersbeheer, wachtwoordbeveiliging en rollen                                |
| Cookie-authenticatie     | Integratie met Identity en browsergebaseerde authenticatie                       |
| Gedeelde API-client      | Centrale HTTP-communicatie en foutafhandeling                                    |
| Eén repository           | Frontend en backend gezamenlijk beheren met behoud van afzonderlijke applicaties |
| Multi-stage Dockerfiles  | Buildomgeving scheiden van runtimeomgeving                                       |
| Nginx reverse proxy      | Frontend en API via dezelfde origin beschikbaar maken                            |
| Named volume             | Lokale databasegegevens behouden bij containervervanging                         |
| Azure SQL Database       | Productiegegevens onafhankelijk van applicatiecontainers bewaren                 |
| Commit-SHA als image-tag | Deployments koppelen aan specifieke broncodeversies                              |
| GitHub Actions           | Alleen gecontroleerde wijzigingen publiceren                                     |

Ik heb bewust geen Bootstrap of Tailwind CSS gebruikt. De vormgeving is gebaseerd op mijn oorspronkelijke portfolio, met een donkere achtergrond, oranje accenten en eigen CSS.

---

## Architectuur

De applicatie bestaat uit drie hoofdonderdelen: de frontend, de backend en de database.

### Logische architectuur

```mermaid
flowchart TD
    U["Gebruiker"]

    subgraph Frontend["Frontend — React & TypeScript"]
        P["Publiek portfolio"]
        CMS["Teun. Control"]
        AUTH["AuthContext"]
        CLIENT["Gedeelde API-client"]

        P --> CLIENT
        CMS --> CLIENT
        AUTH --> CLIENT
    end

    subgraph Backend["Backend — ASP.NET Core"]
        API["REST API / Controllers"]
        SECURITY["Authenticatie, autorisatie en CSRF"]
        SERVICE["Services"]
        IDENTITY["ASP.NET Core Identity"]
        EF["Entity Framework Core"]

        API --> SECURITY
        SECURITY --> SERVICE
        SECURITY --> IDENTITY
        SERVICE --> EF
        IDENTITY --> EF
    end

    DB[("SQL Server")]

    U --> P
    U --> CMS
    CLIENT <-->|"HTTP / JSON / Cookie"| API
    EF <--> DB
```

### Lokale deploymentarchitectuur

```mermaid
flowchart TD
    U["Browser"]

    subgraph Docker["Docker Compose"]
        WEB["web — Nginx + React"]
        API["api — ASP.NET Core"]
        DB[("db — SQL Server")]
        VOL[("Named volume: sql-data")]

        WEB -->|"HTTP :8080 /api"| API
        API -->|"SQL :1433"| DB
        DB --- VOL
    end

    U -->|"HTTPS localhost:8443"| WEB
```

Docker Compose beheert de drie services binnen een gezamenlijk Docker-netwerk.

De browser communiceert met Nginx. Nginx levert de gebouwde React-applicatie en stuurt API-verzoeken door naar de backendcontainer.

De backend communiceert via het interne Docker-netwerk met SQL Server.

De databasegegevens worden opgeslagen in het named volume `sql-data`, zodat deze behouden blijven wanneer containers worden vervangen.

### Azure-deploymentarchitectuur

```mermaid
flowchart TD
    DEV["Ontwikkelaar"]
    GH["GitHub — master"]
    CI["GitHub Actions"]
    ACR["Azure Container Registry"]
    U["Gebruiker / Browser"]

    subgraph Azure["Azure — rg-portfoliowpfw"]
        subgraph ACA["Azure Container Apps"]
            WEB["ca-portfolio-web-v2 — Nginx + React"]
            API["ca-portfolio-api-v2 — ASP.NET Core"]

            WEB -->|"Interne HTTPS API-verzoeken"| API
        end

        SQL[("Azure SQL Database")]
        API -->|"SQL-verbinding"| SQL
    end

    DEV -->|"Git push"| GH
    GH --> CI
    CI -->|"Verify en publish"| ACR
    CI -->|"Deploy"| WEB
    CI -->|"Deploy"| API
    ACR -->|"Frontend-image"| WEB
    ACR -->|"Backend-image"| API
    U -->|"Publieke HTTPS-ingress"| WEB
```

De frontend is publiek bereikbaar via HTTPS. De backend wordt intern benaderd vanuit de frontendcontainer.

De browser gebruikt relatieve API-routes, bijvoorbeeld `/api/projects`. Nginx stuurt deze verzoeken door naar de backend.

Hierdoor gebruiken de frontend en API vanuit het perspectief van de browser dezelfde origin.

De productiedatabase staat los van de applicatiecontainers. Een nieuwe deployment vervangt de applicatieversie, maar niet de opgeslagen gegevens.

### Verantwoordelijkheden

| Laag        | Verantwoordelijkheid                                     |
| ----------- | -------------------------------------------------------- |
| Presentatie | Gebruikersinterface, navigatie en formulieren            |
| API-client  | HTTP-verzoeken en verwerking van responses               |
| Nginx       | Statische bestanden serveren en API-verzoeken doorsturen |
| Controllers | Routing, validatie, autorisatie en HTTP-statuscodes      |
| Services    | CRUD-logica en omzetting naar DTO's                      |
| Identity    | Authenticatie, rollen en gebruikersbeheer                |
| Data        | Databasecontext en databasebewerkingen                   |
| Database    | Persistente opslag                                       |
| CI/CD       | Automatische verificatie en deployment                   |

<details>
<summary><strong>Datastroom — GET /api/projects</strong></summary>

<br>

```mermaid
sequenceDiagram
    actor User as Gebruiker
    participant React
    participant Client as API-client
    participant Nginx
    participant API as ProjectsController
    participant Service as ProjectService
    participant EF as DbContext
    participant DB as SQL Server

    User->>React: Open projectenpagina
    React->>Client: Projecten ophalen
    Client->>Nginx: GET /api/projects
    Nginx->>API: API-verzoek doorsturen
    API->>Service: Projecten ophalen
    Service->>EF: Asynchrone query
    EF->>DB: SELECT
    DB-->>EF: Projectgegevens
    EF-->>Service: Entiteiten
    Service-->>API: DTO's
    API-->>Nginx: 200 OK + JSON
    Nginx-->>Client: 200 OK + JSON
    Client-->>React: Projectgegevens
    React-->>User: Projecten weergeven
```

De React-pagina haalt de gegevens op via de gedeelde API-client.

Nginx stuurt het verzoek door naar de backend. De controller roept de service aan, waarna Entity Framework Core de gegevens uit SQL Server ophaalt.

De service zet de gegevens om naar DTO's. De API retourneert deze als JSON en React gebruikt de response om de gebruikersinterface op te bouwen.

</details>

<details>
<summary><strong>Datastroom — POST /api/projects</strong></summary>

<br>

```mermaid
sequenceDiagram
    actor Admin
    participant CMS as Teun. Control
    participant Client as API-client
    participant Nginx
    participant API as ASP.NET Core API
    participant Service as ProjectService
    participant DB as SQL Server

    Admin->>CMS: Projectformulier invullen
    CMS->>Client: Project aanmaken
    Client->>Nginx: GET /api/security/csrf
    Nginx->>API: CSRF-token aanvragen
    API-->>Nginx: CSRF-cookie + requesttoken
    Nginx-->>Client: CSRF-cookie + requesttoken

    Client->>Nginx: POST /api/projects + cookies + CSRF-header
    Nginx->>API: Verzoek doorsturen

    Note over API: Authenticatie, autorisatie en CSRF-validatie

    alt Ongeldig of niet toegestaan verzoek
        API-->>Nginx: 400, 401 of 403
        Nginx-->>Client: Foutresponse
        Client-->>CMS: Foutmelding
    else Geldig verzoek
        Note over API: DTO-validatie
        API->>Service: Project aanmaken
        Service->>DB: Project opslaan
        DB-->>Service: Opgeslagen project
        Service-->>API: Project DTO
        API-->>Nginx: 201 Created
        Nginx-->>Client: 201 Created
        Client-->>CMS: Nieuw project
        CMS-->>Admin: Succesmelding
    end
```

Bij schrijfacties controleert de backend de authenticatie, autorisatie en het CSRF-token.

De gegevens worden gevalideerd voordat deze via de service in de database worden opgeslagen.

De frontend verwerkt de response en toont een succesmelding of foutmelding.

</details>

<details>
<summary><strong>Projectstructuur</strong></summary>

<br>

```text
PortfolioWPFWApi/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── backend/
│   ├── Dockerfile
│   ├── PortfolioWPFWApi.sln
│   │
│   ├── PortfolioWPFWApi/
│   │   ├── Controllers/
│   │   ├── Services/
│   │   ├── DTOs/
│   │   ├── Models/
│   │   ├── Data/
│   │   ├── Security/
│   │   ├── Migrations/
│   │   ├── Properties/
│   │   ├── Program.cs
│   │   ├── appsettings.json
│   │   └── PortfolioWPFWApi.csproj
│   │
│   └── Tests/
│       ├── AssemblyInfo.cs
│       ├── ApiWebApplicationFactory.cs
│       ├── ProjectsControllerTests.cs
│       ├── BlogpostControllerTests.cs
│       ├── AuthControllerTests.cs
│       └── Tests.csproj
│
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── nginx.azure.conf.template
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── index.html
│
├── .dockerignore
├── .env.example
├── .gitignore
├── compose.yaml
└── README.md
```

De lokale `.env` en de map `certs/` worden niet opgenomen in Git.

</details>

---

## Installatie

De applicatie kan lokaal worden uitgevoerd met Docker Compose of zonder containers tijdens de ontwikkeling.

Docker Compose is de aanbevolen manier om de volledige applicatie lokaal uit te voeren.

### Benodigdheden

Voor Docker Compose:

- Git.
- Docker Desktop of Docker Engine met Docker Compose.
- .NET 10 SDK voor het genereren van het ontwikkelcertificaat en uitvoeren van migrations.
- Entity Framework Core CLI.

Voor ontwikkeling zonder containers zijn daarnaast Node.js, npm en een SQL Server-installatie nodig.

### 1. Repository clonen

```powershell
git clone https://github.com/TeunHSytrius/PortfolioWPFWApi.git
cd PortfolioWPFWApi
git switch master
```

Alle onderstaande Docker-commando's worden vanuit de hoofdmap van de repository uitgevoerd.

### 2. Omgevingsvariabelen configureren

Maak een lokale `.env` op basis van het voorbeeldbestand:

```powershell
Copy-Item .env.example .env
```

Open het bestand `.env` en vervang de voorbeeldwaarde door een eigen sterk SQL Server-wachtwoord.

```dotenv
MSSQL_SA_PASSWORD=YOUR_LOCAL_PASSWORD
```

Docker Compose gebruikt dit wachtwoord voor de SQL Server-container en de databaseverbinding van de backend.

> [!IMPORTANT]
> De daadwerkelijke `.env` wordt niet opgenomen in Git. Gebruik geen productiewachtwoorden voor de lokale ontwikkelomgeving.

### 3. Lokaal HTTPS-certificaat genereren

Vertrouw het lokale ASP.NET Core-ontwikkelcertificaat:

```powershell
dotnet dev-certs https --trust
```

Maak de certificatenmap aan:

```powershell
New-Item -ItemType Directory -Path certs
```

Exporteer het certificaat en de private key in PEM-formaat:

```powershell
dotnet dev-certs https --export-path certs/localhost.pem --format PEM --no-password
```

De bestanden worden door Nginx gebruikt om de lokale website via HTTPS beschikbaar te maken.

De private key is uitsluitend bedoeld voor lokale ontwikkeling en wordt niet opgenomen in Git of Docker-images.

### 4. Databasecontainer starten

```powershell
docker compose up -d db
```

Controleer de status:

```powershell
docker compose ps
```

Wacht totdat de databasecontainer de status `healthy` heeft.

### 5. Database initialiseren

Installeer indien nodig de Entity Framework Core CLI:

```powershell
dotnet tool install --global dotnet-ef --version 10.0.14
```

De lokale SQL Server-container is bereikbaar via `127.0.0.1:14333`.

Gebruik de volgende connectionstring, waarbij het wachtwoord overeenkomt met de waarde uit `.env`:

```text
Server=127.0.0.1,14333;Database=PortfolioWPFW;User Id=sa;Password=<LOKAAL_WACHTWOORD>;TrustServerCertificate=True;
```

Configureer de lokale connectionstring via User Secrets:

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<LOKALE_CONNECTIONSTRING>" --project backend/PortfolioWPFWApi
```

Voer de bestaande migrations uit:

```powershell
dotnet ef database update --project backend/PortfolioWPFWApi/PortfolioWPFWApi.csproj -- --environment Development
```

Hiermee worden de tabellen voor projecten, blogposts en ASP.NET Core Identity aangemaakt.

De connectionstring binnen de backendcontainer wordt afzonderlijk door Docker Compose ingesteld.

### 6. Volledige applicatie starten

```powershell
docker compose up -d --build
```

Controleer de containers:

```powershell
docker compose ps
```

| Service | Verantwoordelijkheid                  |
| ------- | ------------------------------------- |
| `web`   | Nginx en de gebouwde React-applicatie |
| `api`   | ASP.NET Core Web API                  |
| `db`    | SQL Server                            |

### Lokale adressen

| Onderdeel     | Adres                                                        |
| ------------- | ------------------------------------------------------------ |
| Portfolio     | [https://localhost:8443](https://localhost:8443)             |
| Teun. Control | [https://localhost:8443/admin](https://localhost:8443/admin) |
| HTTP-ingang   | http://localhost:8086                                        |
| SQL Server    | 127.0.0.1:14333                                              |

De HTTP-ingang verwijst door naar HTTPS.

De backendcontainer heeft geen afzonderlijke publieke hostpoort. API-verzoeken worden via Nginx doorgestuurd.

### Containers beheren

Logs bekijken:

```powershell
docker compose logs -f
```

Backendlogs bekijken:

```powershell
docker compose logs -f api
```

Containers stoppen:

```powershell
docker compose stop
```

Containers verwijderen:

```powershell
docker compose down
```

Containers opnieuw bouwen en starten:

```powershell
docker compose up -d --build
```

> [!WARNING]
> Gebruik niet `docker compose down -v` wanneer de databasegegevens behouden moeten blijven. De optie `-v` verwijdert ook de bijbehorende volumes.

---

## Ontwikkeling zonder Docker

<details>
<summary><strong>Handmatige installatie en uitvoering</strong></summary>

<br>

### Backend configureren

```powershell
dotnet restore backend/PortfolioWPFWApi.sln
cd backend/PortfolioWPFWApi
```

Configureer de databaseverbinding:

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<JOUW_CONNECTIONSTRING>"
```

Voer de migrations uit:

```powershell
dotnet ef database update
```

Vertrouw het lokale HTTPS-certificaat:

```powershell
dotnet dev-certs https --trust
```

### Backend starten

Voer vanuit de hoofdmap van de repository uit:

```powershell
dotnet run --project backend/PortfolioWPFWApi/PortfolioWPFWApi.csproj --launch-profile https
```

### Frontend starten

Open een tweede terminal vanuit de hoofdmap:

```powershell
cd frontend
npm ci
npm run build
npm run preview
```

### Lokale ontwikkeladressen

| Omgeving      | Adres                                     |
| ------------- | ----------------------------------------- |
| Portfolio     | http://localhost:4173                     |
| Teun. Control | http://localhost:4173/admin               |
| HTTPS API     | https://localhost:7235                    |
| HTTP API      | http://localhost:5167                     |
| Swagger UI    | https://localhost:7235/swagger/index.html |

De frontend en backend moeten tegelijkertijd draaien.

Na wijzigingen in de frontend moet opnieuw `npm run build` worden uitgevoerd wanneer de previewserver wordt gebruikt.

Voor het controleren van de volledige productieconfiguratie, inclusief HTTPS en cookie-authenticatie, gebruik ik de Docker Compose-omgeving.

</details>

---

## Database

De applicatie gebruikt Entity Framework Core voor database-interactie.

### Migrations

| Migration     | Verantwoordelijkheid                         |
| ------------- | -------------------------------------------- |
| InitialCreate | Tabellen voor projecten en blogposts         |
| AddIdentity   | Tabellen voor gebruikers, rollen en Identity |

Beschikbare migrations bekijken:

```powershell
dotnet ef migrations list --project backend/PortfolioWPFWApi
```

Een nieuwe migration aanmaken:

```powershell
dotnet ef migrations add NaamVanMigration --project backend/PortfolioWPFWApi
```

De database bijwerken:

```powershell
dotnet ef database update --project backend/PortfolioWPFWApi
```

Een wijziging aan de frontend vereist geen nieuwe migration zolang de databasestructuur niet verandert.

### Databaseomgevingen

| Omgeving          | Database           |
| ----------------- | ------------------ |
| Lokale applicatie | PortfolioWPFW      |
| Integratietests   | PortfolioWPFW_Test |
| GitHub Actions    | PortfolioWPFW_Test |
| Azure-productie   | PortfolioWPFW      |

De testdatabase staat los van de normale portfoliodatabase.

De Azure-productiedatabase staat los van zowel de lokale ontwikkelomgeving als de CI-testomgeving.

### Lokale persistentie

Docker Compose gebruikt het named volume `sql-data` voor de SQL Server-container.

Het volume is gekoppeld aan:

```text
/var/opt/mssql
```

Hierdoor worden de databasebestanden buiten de levenscyclus van de container opgeslagen.

De lokale persistentie is gecontroleerd door:

1. Een project aan te maken.
2. De containers te verwijderen met `docker compose down`.
3. De containers opnieuw te starten.
4. Het eerder aangemaakte project opnieuw op te halen.

Het project bleef beschikbaar na het vervangen van de containers.

### Persistentie in Azure

In Azure wordt gebruikgemaakt van Azure SQL Database.

De frontend- en backendcontainers bevatten geen productiedatabase. Zij kunnen worden vervangen zonder de opgeslagen projecten, blogposts en accounts te verwijderen.

---

## Authenticatie en autorisatie

De applicatie gebruikt ASP.NET Core Identity voor gebruikersbeheer, authenticatie en autorisatie.

### Gebruikersrollen

| Functionaliteit        | Anoniem | Bezoeker | Moderator | Admin |
| ---------------------- | :-----: | :------: | :-------: | :---: |
| Portfolio bekijken     |   Ja    |    Ja    |    Ja     |  Ja   |
| Projecten bekijken     |   Ja    |    Ja    |    Ja     |  Ja   |
| Blogposts bekijken     |   Ja    |    Ja    |    Ja     |  Ja   |
| Eigen account bekijken |   Nee   |    Ja    |    Ja     |  Ja   |
| Projecten beheren      |   Nee   |   Nee    |    Ja     |  Ja   |
| Blogposts beheren      |   Nee   |   Nee    |    Ja     |  Ja   |
| Accounts beheren       |   Nee   |   Nee    |    Nee    |  Ja   |
| Rollen wijzigen        |   Nee   |   Nee    |    Nee    |  Ja   |

Nieuwe gebruikers krijgen standaard de rol Bezoeker.

De frontend gebruikt de authenticatiestatus en gebruikersrollen om de navigatie en toegang tot beheerpagina's te bepalen.

De backend controleert de rechten onafhankelijk van de frontend. Hierdoor kan een gebruiker de autorisatie niet omzeilen door rechtstreeks een API-verzoek uit te voeren.

### Eerste Admin-account configureren

<details>
<summary><strong>Admin-account initialiseren</strong></summary>

<br>

Bij een nieuwe installatie moet eerst één Admin-account worden ingericht.

1. Start de applicatie.
2. Registreer een eigen account.
3. Maak verbinding met de juiste portfoliodatabase.
4. Voer het onderstaande SQL-script uit.
5. Log uit en opnieuw in.
6. Open Teun. Control.

Voor de lokale Docker-database kan SQL Server Management Studio worden gebruikt met serveradres `127.0.0.1,14333`.

Voor Azure wordt verbinding gemaakt met de Azure SQL Database via een geautoriseerde databaseverbinding.

```sql
DECLARE @Email NVARCHAR(256) = N'test@example.com';
DECLARE @UserId NVARCHAR(450);
DECLARE @RoleId NVARCHAR(450);

IF DB_NAME() <> N'PortfolioWPFW'
    THROW 50000, 'Selecteer de juiste portfoliodatabase.', 1;

SELECT @UserId = Id
FROM dbo.AspNetUsers
WHERE NormalizedEmail = UPPER(@Email);

SELECT @RoleId = Id
FROM dbo.AspNetRoles
WHERE NormalizedName = N'ADMIN';

IF @UserId IS NULL OR @RoleId IS NULL
    THROW 50000, 'Gebruiker of rol niet gevonden.', 1;

IF NOT EXISTS
(
    SELECT 1
    FROM dbo.AspNetUserRoles
    WHERE UserId = @UserId
      AND RoleId = @RoleId
)
BEGIN
    INSERT INTO dbo.AspNetUserRoles (UserId, RoleId)
    VALUES (@UserId, @RoleId);
END;
```

Vervang het voorbeeldadres door het e-mailadres van het eigen geregistreerde account.

Controleer vooraf of de juiste database is geselecteerd.

De toegekende rollen kunnen worden gecontroleerd met:

```sql
SELECT
    u.Email,
    r.Name AS RoleName
FROM dbo.AspNetUsers AS u
JOIN dbo.AspNetUserRoles AS ur ON u.Id = ur.UserId
JOIN dbo.AspNetRoles AS r ON ur.RoleId = r.Id
ORDER BY u.Email;
```

Na het inrichten van het eerste Admin-account kunnen andere gebruikers via het CMS worden beheerd.

Er worden geen standaard Admin-wachtwoorden opgeslagen in de repository.

</details>

### Cookie-authenticatie

Na een succesvolle login ontvangt de browser een authenticatiecookie.

Bij volgende verzoeken stuurt de browser deze cookie mee. ASP.NET Core Identity gebruikt de cookie om de identiteit van de gebruiker vast te stellen.

De authenticatiecookie wordt beveiligd met:

| Instelling         | Verantwoordelijkheid                                                        |
| ------------------ | --------------------------------------------------------------------------- |
| HttpOnly           | Voorkomt dat JavaScript de authenticatiecookie rechtstreeks uitleest        |
| Secure             | Zorgt ervoor dat de cookie uitsluitend via HTTPS wordt verzonden            |
| SameSite=Lax       | Beperkt het meesturen van cookies bij cross-site verzoeken                  |
| Sliding expiration | Verlengt de geldigheid van een actieve sessie volgens de cookieconfiguratie |

De authenticatiecookie heeft een ingestelde geldigheidsduur van acht uur.

Na een deployment kan opnieuw inloggen nodig zijn, omdat de Data Protection-sleutels niet afzonderlijk persistent worden opgeslagen.

### Wachtwoordbeveiliging

ASP.NET Core Identity verzorgt het hashen en controleren van wachtwoorden.

De applicatie gebruikt onder andere:

- Een minimale wachtwoordlengte van twaalf tekens.
- Unieke e-mailadressen.
- Accountlockout na vijf mislukte inlogpogingen.
- Een lockoutduur van vijftien minuten.

Wachtwoorden worden niet als leesbare tekst in de database opgeslagen.

### CSRF-bescherming

Cookie-authenticatie vereist aanvullende bescherming tegen Cross-Site Request Forgery.

Bij CSRF probeert een externe website de browser van een ingelogde gebruiker ongewenste verzoeken te laten uitvoeren.

De applicatie gebruikt de antiforgery-functionaliteit van ASP.NET Core.

De frontend vraagt voorafgaand aan schrijfacties een token op via:

```http
GET /api/security/csrf
```

De backend retourneert een requesttoken en stelt een antiforgery-cookie in.

De gedeelde API-client stuurt het requesttoken mee in de volgende header:

```http
X-CSRF-TOKEN: <REQUEST_TOKEN>
```

De backend valideert het requesttoken in combinatie met de antiforgery-cookie.

De CSRF-cookie gebruikt onder andere:

- `HttpOnly`.
- `Secure`.
- `SameSite=Strict`.

De `CsrfProtectionFilter` controleert onveilige HTTP-methodes, waaronder POST, PUT, PATCH en DELETE.

Veilige HTTP-methodes zoals GET en HEAD worden niet aan deze tokencontrole onderworpen.

Een ongeldig of ontbrekend CSRF-token resulteert in `400 Bad Request`.

### Same-origin en reverse proxy

De React-applicatie gebruikt relatieve API-routes.

```text
/api/projects
/api/blogposts
/api/auth/login
```

Nginx stuurt deze verzoeken door naar de backend.

Hierdoor communiceren frontend en API vanuit de browser via dezelfde origin en is geen afzonderlijke publieke API-origin nodig.

HTTPS wordt lokaal door Nginx afgehandeld en in Azure via de Container Apps-ingress.

---

## API-documentatie

De REST API gebruikt JSON voor gegevensuitwisseling en standaard HTTP-methodes voor CRUD-bewerkingen.

De interactieve API-documentatie is in de ontwikkelomgeving beschikbaar via Swagger UI.

### Projects

| Methode  | Endpoint                    | Toegang          |
| -------- | --------------------------- | ---------------- |
| `GET`    | `/api/projects`             | Openbaar         |
| `GET`    | `/api/projects/{projectId}` | Openbaar         |
| `POST`   | `/api/projects`             | Moderator, Admin |
| `PUT`    | `/api/projects/{projectId}` | Moderator, Admin |
| `DELETE` | `/api/projects/{projectId}` | Moderator, Admin |

### Blogposts

| Methode  | Endpoint                      | Toegang          |
| -------- | ----------------------------- | ---------------- |
| `GET`    | `/api/blogposts`              | Openbaar         |
| `GET`    | `/api/blogposts/{blogpostId}` | Openbaar         |
| `POST`   | `/api/blogposts`              | Moderator, Admin |
| `PUT`    | `/api/blogposts/{blogpostId}` | Moderator, Admin |
| `DELETE` | `/api/blogposts/{blogpostId}` | Moderator, Admin |

### Authenticatie

| Methode | Endpoint             | Toegang  |
| ------- | -------------------- | -------- |
| `POST`  | `/api/auth/register` | Openbaar |
| `POST`  | `/api/auth/login`    | Openbaar |
| `GET`   | `/api/auth/me`       | Ingelogd |
| `POST`  | `/api/auth/logout`   | Ingelogd |

### Beveiliging

| Methode | Endpoint             | Toegang  |
| ------- | -------------------- | -------- |
| `GET`   | `/api/security/csrf` | Openbaar |

### Accountsbeheer

| Methode | Endpoint                         | Toegang |
| ------- | -------------------------------- | ------- |
| `GET`   | `/api/admin/users`               | Admin   |
| `PUT`   | `/api/admin/users/{userId}/role` | Admin   |

De AdminUsersController bevat daarnaast endpoints voor het blokkeren, deblokkeren en verwijderen van accounts.

De actuele routes zijn beschikbaar via Swagger in de ontwikkelomgeving.

> [!NOTE]
> Voor schrijfacties moet naast eventuele authenticatie en autorisatie ook een geldig CSRF-token worden meegestuurd.

<details>
<summary><strong>Datamodellen en JSON-voorbeelden</strong></summary>

<br>

### Project

```json
{
  "id": 1,
  "title": "PortfolioWPFWApi",
  "description": "Een full-stack portfoliowebsite.",
  "tags": ["C#", "ASP.NET Core", "React"],
  "goal": "Een dynamische portfolio-applicatie ontwikkelen.",
  "learned": "Frontend, backend en database integreren."
}
```

### Blogpost

```json
{
  "id": 1,
  "title": "Mijn eerste full-stack applicatie",
  "content": "Een artikel over de ontwikkeling van mijn portfolio.",
  "publicationDate": "2026-12-15T00:00:00"
}
```

De bovenstaande gegevens zijn voorbeelden van de API-contracten.

Voor POST- en PUT-verzoeken worden afzonderlijke invoer-DTO's gebruikt zonder ID in de requestbody.

### Registratie en login

```json
{
  "email": "test@example.com",
  "password": "<EIGEN_STERK_WACHTWOORD>"
}
```

</details>

### HTTP-statuscodes

| Statuscode                  | Betekenis                                          |
| --------------------------- | -------------------------------------------------- |
| `200 OK`                    | Gegevens succesvol opgehaald of verzoek verwerkt   |
| `201 Created`               | Nieuwe resource aangemaakt                         |
| `204 No Content`            | Verzoek succesvol verwerkt zonder responsebody     |
| `400 Bad Request`           | Ongeldige invoer of ontbrekend/ongeldig CSRF-token |
| `401 Unauthorized`          | Authenticatie ontbreekt of is ongeldig             |
| `403 Forbidden`             | Gebruiker heeft onvoldoende rechten                |
| `404 Not Found`             | Resource bestaat niet                              |
| `500 Internal Server Error` | Onverwachte serverfout                             |

De frontend verwerkt HTTP-fouten via de gedeelde API-client.

---

## Frontend

De frontend is ontwikkeld met React, TypeScript en Vite.

### Routing

| Route              | Functionaliteit  | Toegang          |
| ------------------ | ---------------- | ---------------- |
| `/`                | Homepage         | Openbaar         |
| `/projects`        | Projectoverzicht | Openbaar         |
| `/projects/:id`    | Projectdetail    | Openbaar         |
| `/blogposts`       | Blogoverzicht    | Openbaar         |
| `/blogposts/:id`   | Blogdetail       | Openbaar         |
| `/about`           | Over mij         | Openbaar         |
| `/login`           | Inloggen         | Openbaar         |
| `/register`        | Registreren      | Openbaar         |
| `/account`         | Accountgegevens  | Ingelogd         |
| `/admin`           | Beheerdashboard  | Moderator, Admin |
| `/admin/projects`  | Projectenbeheer  | Moderator, Admin |
| `/admin/blogposts` | Blogpostsbeheer  | Moderator, Admin |
| `/admin/users`     | Accountsbeheer   | Admin            |

React Router verzorgt de client-side navigatie.

Nginx gebruikt een fallback naar `index.html`, zodat React Router ook bij het rechtstreeks openen of vernieuwen van een detailpagina de juiste route kan verwerken.

### Authenticatiecontext

De AuthContext beheert de authenticatiestatus binnen de frontend.

De context gebruikt de API om de huidige gebruiker en gebruikersrollen op te halen.

Beveiligde routes gebruiken deze informatie om te bepalen of een gebruiker toegang heeft.

Een frontend-routebeveiliging vervangt nooit de autorisatiecontrole van de backend.

### API-integratie

De gedeelde API-client verzorgt:

- HTTP-verzoeken via de Fetch API.
- Relatieve API-routes.
- Het meesturen van cookies.
- Het ophalen en meesturen van CSRF-tokens.
- JSON-verwerking.
- Afhandeling van HTTP-fouten.
- Verwerking van responses zonder responsebody.

Bij gegevensverzoeken wordt AbortController gebruikt om requests te annuleren wanneer deze niet meer nodig zijn.

### Styling

De vormgeving bestaat uit globale CSS en CSS Modules.

```text
src/
├── index.css
├── App.css
├── components/
│   └── *.module.css
└── pages/
    └── *.module.css
```

Hierdoor blijven globale vormgeving en componentspecifieke styling gescheiden.

### SEO

Een afzonderlijke SEO-component beheert de paginatitels en metadata.

De component ondersteunt descriptions, robots-instructies, Open Graph, Twitter-metadata en canonical URLs.

Beveiligde beheerpagina's krijgen `noindex, nofollow`.

Omdat de applicatie client-side rendering gebruikt, is volledige indexering van dynamische inhoud niet gegarandeerd.

---

## Docker

### Backend Dockerfile

Bestand:

```text
backend/Dockerfile
```

De backend gebruikt een multi-stage Dockerfile.

| Stage   | Verantwoordelijkheid                                                        |
| ------- | --------------------------------------------------------------------------- |
| Build   | .NET SDK gebruiken om de applicatie te herstellen, compileren en publiceren |
| Runtime | De gepubliceerde ASP.NET Core-applicatie uitvoeren                          |

De runtime-image bevat alleen de onderdelen die nodig zijn om de gepubliceerde applicatie uit te voeren.

Het testproject wordt niet als onderdeel van de productieapplicatie uitgevoerd of gepubliceerd.

De backend luistert binnen de container op poort `8080`.

### Frontend Dockerfile

Bestand:

```text
frontend/Dockerfile
```

De frontend gebruikt meerdere stages:

| Stage   | Verantwoordelijkheid                                                |
| ------- | ------------------------------------------------------------------- |
| Build   | Node.js gebruiken om dependencies te installeren en React te bouwen |
| Runtime | De gebouwde bestanden met Nginx serveren                            |
| Local   | Lokale Nginx-configuratie met HTTPS                                 |
| Azure   | Nginx-configuratie voor Azure Container Apps                        |

De React-broncode wordt tijdens de build omgezet naar statische HTML-, CSS- en JavaScript-bestanden.

In de runtimeomgeving is geen Node.js-ontwikkelserver nodig.

### Nginx-configuratie

| Bestand                              | Verantwoordelijkheid                       |
| ------------------------------------ | ------------------------------------------ |
| `frontend/nginx.conf`                | Lokale HTTPS-configuratie en reverse proxy |
| `frontend/nginx.azure.conf.template` | Reverse proxy en SPA-routing in Azure      |

De Azure-configuratie gebruikt de omgevingsvariabele `API_URL` om het interne backendadres in te stellen.

Hierdoor hoeft het Azure-backendadres niet tijdens de React-build te worden vastgelegd.

### Docker Compose

Bestand:

```text
compose.yaml
```

Docker Compose beschrijft de frontend, backend, database, netwerken, volumes en omgevingsvariabelen.

De databasecontainer heeft een healthcheck. De backend is afhankelijk van een gezonde databasecontainer.

### Docker build context

Het bestand `.dockerignore` voorkomt dat onnodige en gevoelige bestanden worden meegenomen in de Docker build context.

Hieronder vallen onder andere:

- Git-bestanden.
- `node_modules`.
- Build-output.
- Testresultaten.
- Lokale `.env`-bestanden.
- Certificaten en private keys.

---

## Azure deployment

De productieomgeving draait op Microsoft Azure.

### Azure-resources

| Resource               | Naam                     |
| ---------------------- | ------------------------ |
| Resource group         | `rg-portfoliowpfw`       |
| Container Registry     | `acrportfoliowpfwteun`   |
| Frontend Container App | `ca-portfolio-web-v2`    |
| Backend Container App  | `ca-portfolio-api-v2`    |
| SQL Server             | `sql-portfoliowpfw-teun` |
| SQL Database           | `PortfolioWPFW`          |
| Regio                  | France Central           |

### Azure Container Registry

Azure Container Registry bevat de Docker-images van de applicatie.

| Image repository | Inhoud                        |
| ---------------- | ----------------------------- |
| `portfolio-api`  | ASP.NET Core-backend          |
| `portfolio-web`  | Nginx en React-productiebuild |

Elke publicatie gebruikt de Git-commit-SHA als image-tag.

```text
portfolio-api:<COMMIT_SHA>
portfolio-web:<COMMIT_SHA>
```

Hierdoor kan worden vastgesteld welke broncodeversie bij een deployment hoort.

### Azure Container Apps

De frontend en backend draaien als afzonderlijke Container Apps.

| Instelling        | Frontend      | Backend       |
| ----------------- | ------------- | ------------- |
| Ingress           | Extern        | Intern        |
| Target port       | 8080          | 8080          |
| Minimale replicas | 1             | 1             |
| Maximale replicas | 1             | 1             |
| Image             | portfolio-web | portfolio-api |

De frontend is via HTTPS publiek bereikbaar.

De backend wordt via het interne Azure-netwerk door Nginx benaderd.

### Productieconfiguratie

De productieconfiguratie wordt via Azure Container Apps ingesteld.

#### Backend

| Variabele                              | Verantwoordelijkheid                             |
| -------------------------------------- | ------------------------------------------------ |
| `ASPNETCORE_ENVIRONMENT`               | Production                                       |
| `ASPNETCORE_HTTP_PORTS`                | 8080                                             |
| `ConnectionStrings__DefaultConnection` | Verbinding met Azure SQL Database via een secret |

#### Frontend

| Variabele | Verantwoordelijkheid              |
| --------- | --------------------------------- |
| `API_URL` | Intern HTTPS-adres van de backend |

De databaseconnectionstring wordt niet opgenomen in de broncode, Docker-image of GitHub-workflow.

De Azure Container Apps gebruiken geconfigureerde registrytoegang om de images uit Azure Container Registry op te halen.

### Azure SQL Database

De productieomgeving gebruikt een afzonderlijke beheerde Azure SQL Database.

De database bevat:

- Projecten.
- Blogposts.
- Gebruikers.
- Gebruikersrollen.
- Identity-gerelateerde gegevens.

De database blijft bestaan wanneer frontend- of backendcontainers worden vervangen.

### Productiedatabase initialiseren

De bestaande Entity Framework Core-migrations worden eenmalig uitgevoerd tegen de Azure SQL Database.

Dit gebeurt vanuit een geautoriseerde ontwikkelomgeving met toegang tot de database.

```powershell
dotnet ef database update --project backend/PortfolioWPFWApi/PortfolioWPFWApi.csproj --connection "<AZURE_SQL_CONNECTIONSTRING>"
```

De daadwerkelijke connectionstring wordt uitsluitend tijdens de uitvoering beschikbaar gesteld en niet opgenomen in Git.

Bij toekomstige wijzigingen aan de databasestructuur moeten de bijbehorende migrations gecontroleerd worden toegepast voordat de nieuwe applicatieversie afhankelijk wordt van die wijzigingen.

De huidige CI/CD-workflow voert migrations automatisch uit op de testdatabase, maar niet op de Azure-productiedatabase.

### Deploymentkeuzes

#### Afzonderlijke frontend- en backendcontainers

De frontend en backend hebben verschillende verantwoordelijkheden en runtimeomgevingen.

Door deze afzonderlijk te containeriseren, kan iedere applicatie met de benodigde runtime worden uitgevoerd.

De frontend gebruikt Nginx en de backend gebruikt ASP.NET Core.

#### Beheerde database buiten de applicatiecontainers

De database wordt niet opgenomen in de frontend- of backend-image.

Hierdoor blijven gegevens behouden wanneer een nieuwe applicatieversie wordt gepubliceerd.

Azure SQL Database verzorgt de beheerde databaseomgeving.

#### Interne backend en publieke frontend

Alleen de frontend heeft publieke ingress.

De reverse proxy stuurt API-verzoeken door naar de interne backend.

Hierdoor blijft de backend afgeschermd van rechtstreekse publieke toegang en gebruiken browserrequests dezelfde origin.

---

## CI/CD

De applicatie gebruikt GitHub Actions voor Continuous Integration en Continuous Delivery/Deployment.

De workflow bevindt zich in:

```text
.github/workflows/ci-cd.yml
```

### Workflow

```mermaid
flowchart TD
    PUSH["Push naar master of handmatige start"]
    VERIFY["Verify — backendtests en React-build"]
    CHECK{"Verificatie geslaagd?"}
    STOP["Workflow stopt"]
    PUBLISH["Publish — Docker-images bouwen"]
    ACR["Images publiceren naar ACR"]
    DEPLOY["Deploy — Container Apps bijwerken"]
    LIVE["Nieuwe applicatieversie"]

    PUSH --> VERIFY
    VERIFY --> CHECK
    CHECK -->|Nee| STOP
    CHECK -->|Ja| PUBLISH
    PUBLISH --> ACR
    ACR --> DEPLOY
    DEPLOY --> LIVE
```

### Triggers

De workflow wordt automatisch gestart bij een push naar de branch `master`.

Daarnaast kan de workflow handmatig worden gestart via `workflow_dispatch`.

### Verify

De eerste job controleert de applicatie voordat images worden gepubliceerd.

De job voert de volgende werkzaamheden uit:

1. Repository ophalen.
2. .NET 10 SDK installeren.
3. SQL Server-testcontainer starten.
4. Entity Framework Core CLI installeren.
5. Backenddependencies herstellen.
6. Testdatabase migreren.
7. Backendtests uitvoeren.
8. Node.js installeren.
9. Frontenddependencies installeren.
10. React-productiebuild uitvoeren.

De CI-testdatabase wordt uitsluitend voor de workflow gebruikt.

Wanneer een backendtest of frontend-build mislukt, wordt de verify-job niet succesvol afgerond.

### Publish

De publish-job is afhankelijk van verify:

```yaml
needs: verify
```

Deze job wordt alleen uitgevoerd wanneer verify succesvol is afgerond.

De job:

1. Authenticeert bij Azure.
2. Maakt verbinding met Azure Container Registry.
3. Bouwt de backend-image.
4. Publiceert de backend-image.
5. Bouwt de frontend-image met de Azure-stage.
6. Publiceert de frontend-image.

Beide images krijgen de Git-commit-SHA als tag.

### Deploy

De deploy-job is afhankelijk van publish:

```yaml
needs: publish
```

De job werkt eerst de backendcontainer bij en vervolgens de frontendcontainer.

Hiervoor wordt `az containerapp update` gebruikt.

De nieuwe images worden opgehaald uit Azure Container Registry.

De bestaande database en productieconfiguratie blijven behouden.

### Authenticatie bij Azure

GitHub Actions gebruikt OpenID Connect in combinatie met `azure/login`.

De workflow gebruikt de volgende GitHub repository variables:

| Variabele               | Verantwoordelijkheid                      |
| ----------------------- | ----------------------------------------- |
| `AZURE_CLIENT_ID`       | Identificatie van de deploymentidentiteit |
| `AZURE_TENANT_ID`       | Identificatie van de Azure-tenant         |
| `AZURE_SUBSCRIPTION_ID` | Identificatie van het Azure-abonnement    |

De workflow heeft toestemming om een OIDC-token aan te vragen:

```yaml
permissions:
  contents: read
  id-token: write
```

De federated identity-configuratie koppelt de GitHub-repository en branch aan de Azure-deploymentidentiteit.

Hierdoor is geen permanent Azure-clientsecret nodig in de GitHub-workflow.

### Nieuwe deployment uitvoeren

Voer een wijziging door in de applicatie en commit deze op `master`.

```powershell
git add .
git commit -m "Beschrijf de wijziging"
git push origin master
```

Controleer vervolgens de workflow via GitHub Actions.

De applicatie wordt alleen gepubliceerd wanneer de verificatie en image-publicatie succesvol zijn afgerond.

### Succesvolle deployments

| Deployment                                 | Commit                                                                       | Resultaat                                                                                |
| ------------------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Eerste succesvolle automatische deployment | [`79c37a2`](https://github.com/TeunHSytrius/PortfolioWPFWApi/commit/79c37a2) | [Workflow #4](https://github.com/TeunHSytrius/PortfolioWPFWApi/actions/runs/49776508687) |
| Tweede automatische deployment             | [`63c4647`](https://github.com/TeunHSytrius/PortfolioWPFWApi/commit/63c4647) | [Workflow #5](https://github.com/TeunHSytrius/PortfolioWPFWApi/actions/runs/49778503972) |

Bij beide workflows zijn de jobs verify, publish en deploy succesvol afgerond.

### Tweede deployment en persistentie

Voor de tweede deployment is via de live beheeromgeving een project aangemaakt met de titel `Persistentietest Azure`.

Vervolgens is de footer van de frontend aangepast.

| Versie            | Footer                          |
| ----------------- | ------------------------------- |
| Eerste deployment | Gemaakt door Teun.              |
| Tweede deployment | Gemaakt door Teun \| Versie 2.0 |

De wijziging is via GitHub Actions gepubliceerd.

Na de tweede deployment is gecontroleerd of:

- De nieuwe frontendversie zichtbaar was.
- Het eerder aangemaakte project nog beschikbaar was.
- De detailpagina rechtstreeks geopend kon worden.
- De publieke website zonder authenticatie bereikbaar bleef.

Het project bleef beschikbaar en de nieuwe footertekst was zichtbaar.

[Persistentietest Azure bekijken](https://ca-portfolio-web-v2.purplemeadow-b9f082c5.francecentral.azurecontainerapps.io/projects/2)

Hiermee is aangetoond dat de applicatie opnieuw kan worden gepubliceerd zonder de bestaande databasegegevens te verwijderen.

---

## Testen

<div align="center">

| Backendtests | Frontend-autorisatie | Productiebuild |    CI/CD     |
| :----------: | :------------------: | :------------: | :----------: |
| **44 / 44**  |     **16 / 16**      |  **Geslaagd**  | **Geslaagd** |

</div>

### Geautomatiseerde backendtests

De backend wordt getest met xUnit en WebApplicationFactory.

Hiermee worden HTTP-verzoeken uitgevoerd tegen een afzonderlijke testomgeving van de API.

| Testklasse              | Testgevallen |
| ----------------------- | -----------: |
| ProjectsControllerTests |           17 |
| BlogpostControllerTests |           17 |
| AuthControllerTests     |           10 |
| **Totaal**              |       **44** |

De bestaande tests worden tijdens de verify-job van GitHub Actions uitgevoerd.

De testomgeving ondersteunt ook de CSRF-beveiliging, zodat schrijfacties met de benodigde cookies en tokens kunnen worden getest.

<details>
<summary><strong>Teststrategie en testdekking</strong></summary>

<br>

De tests controleren onder andere:

- CRUD-functionaliteit voor projecten en blogposts.
- Registratie, login en logout.
- Authenticatie en autorisatie.
- Ongeldige invoer.
- Niet-bestaande records.
- Persistentie van CRUD-bewerkingen.

De tests zijn opgebouwd volgens het Arrange, Act en Assert-principe.

Bij het aanmaken van een record wordt met een aanvullend GET-verzoek gecontroleerd of het record daadwerkelijk is opgeslagen.

Bij het wijzigen van een record worden de opgeslagen gegevens opnieuw gecontroleerd.

Bij het verwijderen van een record wordt gecontroleerd of een volgend GET-verzoek `404 Not Found` teruggeeft.

### Geparametriseerde tests

Voor het testen van de schrijfrechten van Moderators en Admins gebruik ik Theory en InlineData.

```csharp
[Theory]
[InlineData(AppRoles.Admin)]
[InlineData(AppRoles.Moderator)]
```

Hierdoor wordt dezelfde test uitgevoerd voor beide rollen.

| Testmethode                            | Admin | Moderator |
| -------------------------------------- | ----- | --------- |
| Post_AuthorizedRole_ReturnsCreated     | 201   | 201       |
| Put_AuthorizedRole_ReturnsNoContent    | 204   | 204       |
| Delete_AuthorizedRole_ReturnsNoContent | 204   | 204       |

Deze tests zijn aanwezig voor zowel projecten als blogposts.

Hierdoor is het aantal automatische tests uitgebreid van 38 naar 44.

### Testisolatie

De integratietests gebruiken een gedeelde testdatabase.

Parallelle uitvoering van testklassen is uitgeschakeld via:

```text
backend/Tests/AssemblyInfo.cs
```

Dit voorkomt dat verschillende testklassen gelijktijdig de Identity-rollen proberen te initialiseren in dezelfde testdatabase.

</details>

<details>
<summary><strong>Testdatabase configureren en tests uitvoeren</strong></summary>

<br>

De integratietests gebruiken een afzonderlijke SQL Server-database:

```text
PortfolioWPFW_Test
```

Hierdoor worden de normale portfoliogegevens niet gebruikt tijdens de tests.

Configureer vanuit `backend/PortfolioWPFWApi` de testconnectionstring:

```powershell
dotnet user-secrets set "ConnectionStrings:TestConnection" "<JOUW_TEST_CONNECTIONSTRING>"
```

Pas de migrations toe op de testdatabase:

```powershell
dotnet ef database update --connection "<JOUW_TEST_CONNECTIONSTRING>"
```

De ApiWebApplicationFactory controleert of daadwerkelijk de database `PortfolioWPFW_Test` wordt gebruikt.

Voer vanuit de hoofdmap van de repository de tests uit:

```powershell
dotnet test backend/Tests
```

Het is niet nodig om de API vooraf handmatig te starten. WebApplicationFactory start zelf de benodigde testomgeving.

De SQL Server-testdatabase moet wel bereikbaar zijn.

</details>

### Handmatige functionele tests

| Functionaliteit                                      | Resultaat               |
| ---------------------------------------------------- | ----------------------- |
| Projecten ophalen, aanmaken, wijzigen en verwijderen | Geslaagd                |
| Blogposts ophalen, aanmaken, wijzigen en verwijderen | Geslaagd                |
| Gebruikers zoeken en filteren                        | Geslaagd                |
| Accounts blokkeren en deblokkeren                    | Geslaagd                |
| Login met geblokkeerd account weigeren               | Geslaagd                |
| Gebruikersrollen wijzigen                            | Geslaagd                |
| Accounts verwijderen                                 | Geslaagd                |
| Wijzigingen behouden na vernieuwen                   | Geslaagd                |
| Frontend-autorisatie                                 | 16/16 geslaagd          |
| Aanvullende API-autorisatie                          | Handmatig gecontroleerd |

De accountsbeheerfunctionaliteit is handmatig getest tijdens opdracht 5.

Deze functionaliteit heeft nog geen afzonderlijke volledige automatische integratietestdekking.

### Lokale Docker-controles

| Scenario                                         | Resultaat |
| ------------------------------------------------ | --------- |
| Frontend-, backend- en databasecontainer starten | Geslaagd  |
| Website via HTTPS openen                         | Geslaagd  |
| HTTP doorverwijzen naar HTTPS                    | Geslaagd  |
| Projecten ophalen via reverse proxy              | Geslaagd  |
| Registreren en inloggen                          | Geslaagd  |
| Project aanmaken                                 | Geslaagd  |
| Schrijfverzoek zonder CSRF-token weigeren        | Geslaagd  |
| Databasegegevens behouden na containervervanging | Geslaagd  |

### Azure-controles

| Scenario                                     | Resultaat |
| -------------------------------------------- | --------- |
| Publieke website openen via HTTPS            | Geslaagd  |
| Projectoverzicht en projectdetail openen     | Geslaagd  |
| Project aanmaken, wijzigen en verwijderen    | Geslaagd  |
| Blogoverzicht en blogdetail openen           | Geslaagd  |
| Blogpost aanmaken, wijzigen en verwijderen   | Geslaagd  |
| Registreren, inloggen en uitloggen           | Geslaagd  |
| Bezoeker toegang tot beheeromgeving weigeren | Geslaagd  |
| Moderator toegang tot contentbeheer geven    | Geslaagd  |
| Accountsbeheer beperken tot Admin            | Geslaagd  |
| Detailpagina rechtstreeks openen             | Geslaagd  |
| Tweede automatische deployment               | Geslaagd  |
| Zichtbare frontendwijziging na deployment    | Geslaagd  |
| Eerder aangemaakte gegevens behouden         | Geslaagd  |

### Autorisatiecontroles

| Situatie                                | Verwachte HTTP-status |
| --------------------------------------- | --------------------- |
| Publieke projecten ophalen              | 200 OK                |
| Publieke blogposts ophalen              | 200 OK                |
| Accountgegevens zonder login            | 401 Unauthorized      |
| Accountsbeheer zonder login             | 401 Unauthorized      |
| Accountsbeheer als Bezoeker             | 403 Forbidden         |
| Accountsbeheer als Moderator            | 403 Forbidden         |
| Accountsbeheer als Admin                | 200 OK                |
| Uitloggen                               | 204 No Content        |
| Accountgegevens na logout               | 401 Unauthorized      |
| Schrijfverzoek zonder geldig CSRF-token | 400 Bad Request       |

Bij het rechtstreeks openen van beveiligde frontendroutes zonder de benodigde rechten wordt de toegang geweigerd.

De frontend kan hierbij een 404-pagina tonen. De backend controleert de daadwerkelijke autorisatie afzonderlijk.

### Frontend-build

De frontend wordt gecontroleerd met ESLint en TypeScript en vervolgens gebundeld met Vite.

Voer vanuit de frontendmap uit:

```powershell
npm ci
npm run lint
npm run build
```

De productiebuild wordt ook automatisch uitgevoerd tijdens de verify-job van GitHub Actions.

De huidige workflow bevat geen afzonderlijke ESLint-stap.

---

## Code coverage

Voor het meten van backend-codecoverage gebruik ik Coverlet en Cobertura.

De onderstaande resultaten zijn afkomstig van de coverage-meting van opdracht 4 op 28 november 2026.

| Onderdeel                       | Line coverage |
| ------------------------------- | ------------: |
| ProjectsController              |          100% |
| BlogpostsController             |          100% |
| ProjectService                  |          100% |
| BlogpostService                 |          100% |
| AuthController                  |        89,66% |
| Program.cs                      |        89,55% |
| Totale API inclusief migrations |        29,43% |
| Totale API exclusief migrations |        95,91% |
| Branch coverage                 |        80,43% |

> [!NOTE]
> Dit betreft een historische meting van opdracht 4. De backend is tijdens opdracht 5 en 6 uitgebreid met accountsbeheer en CSRF-bescherming. De bovenstaande percentages zijn daarom niet representatief voor de volledige actuele backend.

<details>
<summary><strong>Onderbouwing van de coverage-resultaten</strong></summary>

<br>

De gegenereerde Entity Framework Core-migrations en modelsnapshot hebben invloed op de totale line coverage.

| Onderdeel                                | Regels |
| ---------------------------------------- | -----: |
| Totaal aantal uitvoerbare regels         |  1.274 |
| Uitgevoerde regels                       |    375 |
| Gegenereerde migrations en modelsnapshot |    883 |
| Overige uitvoerbare regels               |    391 |

De migrations worden tijdens de bestaande integratietests niet uitgevoerd, omdat de testdatabase vooraf wordt ingericht.

Wanneer de gegenereerde bestanden buiten de berekening worden gelaten:

```text
375 / 391 × 100 = 95,91%
```

Dit percentage is herberekend op basis van het Cobertura-rapport en is geen afzonderlijke gefilterde Coverlet-meting.

### Uitbreiding van 38 naar 44 tests

| Onderdeel                          | 38 tests | 44 tests |
| ---------------------------------- | -------: | -------: |
| Totale line coverage               |   29,43% |   29,43% |
| Line coverage exclusief migrations |   95,91% |   95,91% |
| Branch coverage                    |   80,43% |   80,43% |

De percentages zijn gelijk gebleven doordat de nieuwe Moderator-tests dezelfde controller- en servicelogica uitvoeren als de bestaande Admin-tests.

De tests controleren wel aanvullende autorisatiesituaties.

Een hoger aantal tests hoeft daarom niet automatisch tot een hoger coveragepercentage te leiden.

### JetBrains Rider

Bij een eerdere meting met JetBrains Rider zijn de volgende resultaten gemeten:

| Onderdeel                    | Coverage |
| ---------------------------- | -------: |
| Totaal inclusief testproject |      66% |
| API-project                  |      49% |
| Controllers                  |      93% |
| Services                     |     100% |
| DTO's                        |     100% |
| Data                         |     100% |
| Models                       |      93% |
| Program.cs                   |      90% |
| Testproject                  |      97% |
| Migrations                   |       0% |

De resultaten van Rider en Cobertura zijn niet rechtstreeks vergelijkbaar, omdat de gebruikte coverage-methodes en meegenomen onderdelen verschillen.

### Coverage opnieuw uitvoeren

```powershell
dotnet test backend/Tests --collect:"XPlat Code Coverage"
```

Het Cobertura-rapport wordt opgeslagen onder:

```text
backend/Tests/TestResults
```

</details>

---

## Configuratie en secrets

Gevoelige gegevens worden buiten de broncode gehouden.

| Omgeving             | Configuratiemethode                    |
| -------------------- | -------------------------------------- |
| Lokale ontwikkeling  | .NET User Secrets                      |
| Docker Compose       | Lokaal `.env`-bestand                  |
| GitHub Actions       | Repository variables en OpenID Connect |
| Azure Container Apps | Omgevingsvariabelen en secrets         |
| Azure SQL Database   | Geautoriseerde databaseverbinding      |

De repository bevat geen daadwerkelijke productieconnectionstrings, productiewachtwoorden of private certificaatsleutels.

De SQL Server-testcontainer in GitHub Actions gebruikt een afzonderlijk tijdelijk testwachtwoord. Dit wachtwoord is niet gekoppeld aan de productieomgeving.

### Azure-kosten

De productieomgeving wordt uitgevoerd binnen een Azure for Students-abonnement.

Het gebruik van Azure Container Apps, Azure Container Registry en Azure SQL Database moet worden gecontroleerd via Azure Cost Management.

De productieomgeving blijft beschikbaar voor de beoordeling, waarbij het verbruik en de beschikbare abonnementstegoeden worden bewaakt.

---

## Bekende beperkingen

- Accountsbeheer heeft nog geen volledige automatische integratietestdekking.
- De bestaande coverage-resultaten zijn afkomstig van een eerdere applicatieversie.
- De productiedatabase wordt handmatig gemigreerd wanneer de databasestructuur verandert.
- Na een nieuwe deployment kan opnieuw inloggen noodzakelijk zijn.
- De applicatie gebruikt één replica per Container App.
- De huidige workflow voert geen afzonderlijke ESLint-controle uit.
- GitHub Actions geeft waarschuwingen over oudere Node.js-runtimes van enkele gebruikte actions. Deze waarschuwingen hebben de succesvolle deployments niet geblokkeerd.
- Uitgebreide productiemonitoring en automatische rollback zijn nog niet ingericht.

---

## Roadmap

### Backend & database

- [x] REST API voor projecten en blogposts
- [x] Entity Framework Core
- [x] SQL Server
- [x] DTO's en services
- [x] Invoervalidatie
- [x] Swagger-documentatie

### Authenticatie & testen

- [x] ASP.NET Core Identity
- [x] Registratie, login en logout
- [x] Cookie-authenticatie
- [x] Rollen en autorisatiepolicies
- [x] Afzonderlijke testdatabase
- [x] 44 automatische backendtests

### React & CMS

- [x] React en TypeScript
- [x] Client-side routing
- [x] Publieke portfoliowebsite
- [x] API-integratie
- [x] Authenticatiecontext
- [x] Teun. Control
- [x] Projectenbeheer
- [x] Blogpostsbeheer
- [x] Accountsbeheer
- [x] SEO en paginametadata
- [x] Handmatige functionele tests
- [x] Productiebuild

### Containerisatie & deployment

- [x] Backend Dockerfile
- [x] Frontend Dockerfile
- [x] Docker Compose
- [x] Persistente databaseopslag
- [x] CSRF-bescherming
- [x] GitHub Actions
- [x] Automatische verificatie en image-builds
- [x] Azure Container Registry
- [x] Azure-deployment
- [x] Beheerde SQL-database
- [x] HTTPS en productieconfiguratie
- [x] Verificatie van de live applicatie
- [x] Tweede deployment met behoud van gegevens

### Toekomstige uitbreidingen

- [ ] Blogreacties en moderatie
- [ ] Automatische accountsbeheertests
- [ ] Uitgebreidere sessiecontroles
- [ ] Persistente Data Protection-sleutels
- [ ] Pagination
- [ ] Aanvullende toegankelijkheidscontroles
- [ ] Monitoring en logging
- [ ] Automatische productie-migrations
- [ ] Automatische rollback
- [ ] Actualiseren van GitHub Actions-versies

---

## Documentatie & bronnen

<details>
<summary><strong>Frontend</strong></summary>

<br>

- [React](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [ESLint](https://eslint.org/)

</details>

<details>
<summary><strong>Backend en database</strong></summary>

<br>

- [ASP.NET Core Web API](https://learn.microsoft.com/en-us/aspnet/core/web-api/?view=aspnetcore-10.0)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [EF Core Migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)
- [ASP.NET Core Identity](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity?view=aspnetcore-10.0)
- [Role-based authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0)
- [ASP.NET Core Antiforgery](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0)
- [.NET User Secrets](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets?view=aspnetcore-10.0)
- [xUnit](https://xunit.net/)
- [Coverlet](https://github.com/coverlet-coverage/coverlet)

</details>

<details>
<summary><strong>Docker en Nginx</strong></summary>

<br>

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Docker Multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [Docker Volumes](https://docs.docker.com/engine/storage/volumes/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Nginx Unprivileged](https://github.com/nginx/docker-nginx-unprivileged)

</details>

<details>
<summary><strong>Azure en CI/CD</strong></summary>

<br>

- [GitHub Actions](https://docs.github.com/en/actions)
- [Azure Login Action](https://github.com/Azure/login)
- [Azure Container Apps](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Azure Container Registry](https://learn.microsoft.com/en-us/azure/container-registry/)
- [Azure SQL Database](https://learn.microsoft.com/en-us/azure/azure-sql/database/)
- [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/)
- [Azure Cost Management](https://learn.microsoft.com/en-us/azure/cost-management-billing/)

</details>

<details>
<summary><strong>Onderwijsmateriaal WPFW</strong></summary>

<br>

| Les     | Onderwerp                       |
| ------- | ------------------------------- |
| 1       | Webfundamentals en standaarden  |
| 2       | HTML en CSS                     |
| 3       | JavaScript en de DOM            |
| 4       | JavaScript, Fetch en REST       |
| 5       | ASP.NET Core Web API            |
| 6       | Vervolg ASP.NET Core Web API    |
| 7 & 8   | Identity en backendtesten       |
| 9 & 10  | React                           |
| 11 & 12 | Docker, GitHub Actions en Azure |

</details>

---

<div align="center">

### Teun Hanssen

**Software Engineering Student & Full-stack Developer**

HBO-ICT · De Haagse Hogeschool

Webprogrammeren Frameworks · 2026–2027

[![GitHub](https://img.shields.io/badge/GitHub-TeunHSytrius-181717?style=for-the-badge&logo=github)](https://github.com/TeunHSytrius)

[![Portfolio](https://img.shields.io/badge/Portfolio-Live_op_Azure-E58A32?style=for-the-badge)](https://ca-portfolio-web-v2.purplemeadow-b9f082c5.francecentral.azurecontainerapps.io/)

<sub>Designed and developed by Teun Hanssen.</sub>

</div>
