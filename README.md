<div align="center">

# PortfolioWPFWApi

### Mijn portfolio. Mijn projecten. Mijn platform.

Een full-stack portfoliowebsite met een eigen Content Management System.

**React · TypeScript · ASP.NET Core · SQL Server**

![.NET](https://img.shields.io/badge/.NET-10-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logoColor=white)

![Tests](https://img.shields.io/badge/Tests-44%2F44-2EA44F?style=flat-square)
![ESLint](https://img.shields.io/badge/ESLint-Passed-2EA44F?style=flat-square)
![Build](https://img.shields.io/badge/Build-Passed-2EA44F?style=flat-square)
![Status](https://img.shields.io/badge/Status-In_development-E58A32?style=flat-square)

[Over het project](#over-het-project) ·
[Functionaliteiten](#functionaliteiten) ·
[Architectuur](#architectuur) ·
[Installatie](#installatie) ·
[API](#api-documentatie) ·
[Testen](#testen) ·
[Roadmap](#roadmap)

</div>

---

## Over het project

PortfolioWPFWApi is mijn persoonlijke full-stack portfoliowebsite, ontwikkeld tijdens de module Webprogrammeren Frameworks (WPFW) van de opleiding HBO-ICT Software Engineering aan De Haagse Hogeschool.

Het project is ontstaan vanuit mijn oorspronkelijke statische portfoliowebsite en is stapsgewijs uitgebreid naar een dynamische webapplicatie met een REST API, relationele database, gebruikersbeheer en een eigen CMS.

Met deze applicatie kan ik mijn projecten en blogposts publiceren en beheren zonder de broncode van mijn website aan te passen.

### Twee omgevingen, één applicatie

| Portfolio                    | Teun. Control                  |
| ---------------------------- | ------------------------------ |
| Publieke portfoliowebsite    | Beveiligde beheeromgeving      |
| Projecten en blogposts       | Projecten- en blogpostsbeheer  |
| Over mij                     | Accountsbeheer                 |
| Registratie en authenticatie | Rollen en toegangsrechten      |
| Dynamische detailpagina's    | Accountstatistieken en filters |

Beide omgevingen maken gebruik van dezelfde ASP.NET Core Web API en SQL Server-database.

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

Het CMS communiceert rechtstreeks met de API. Wijzigingen worden opgeslagen in SQL Server en zijn vervolgens beschikbaar op de publieke website.

### Accountsbeheer

Het accountsbeheer bevat aanvullende informatie over geregistreerde gebruikers:

- Gebruikersnaam, e-mailadres en account-ID.
- Toegewezen gebruikersrollen.
- E-mailbevestigingsstatus.
- Aantal mislukte inlogpogingen.
- Lockout-instellingen en blokkeringstermijn.

Accounts kunnen worden gezocht op naam en e-mailadres en gefilterd op rol en accountstatus.

Het eigen Admin-account en de laatste Admin worden beschermd tegen beheeracties waardoor de toegang tot het CMS verloren kan gaan.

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

### Ontwerpkeuzes

| Keuze                   | Onderbouwing                                                                     |
| ----------------------- | -------------------------------------------------------------------------------- |
| React en TypeScript     | Herbruikbare componenten en typeveilige gegevensuitwisseling                     |
| CSS Modules             | Componentspecifieke styling zonder afhankelijkheid van een CSS-framework         |
| Controllers en services | Scheiding tussen HTTP-afhandeling en CRUD-logica                                 |
| DTO's                   | Scheiding tussen database-entiteiten en API-contracten                           |
| SQL Server              | Relationele en persistente gegevensopslag                                        |
| ASP.NET Core Identity   | Gebruikersbeheer, wachtwoordbeveiliging en rollen                                |
| Cookie-authenticatie    | Integratie met Identity en browsergebaseerde authenticatie                       |
| Gedeelde API-client     | Centrale HTTP-communicatie en foutafhandeling                                    |
| Eén repository          | Frontend en backend gezamenlijk beheren met behoud van afzonderlijke applicaties |

Ik heb bewust geen Bootstrap of Tailwind CSS gebruikt. De vormgeving is gebaseerd op mijn oorspronkelijke portfolio, met een donkere achtergrond, oranje accenten en eigen CSS.

---

## Architectuur

De applicatie bestaat uit drie hoofdonderdelen: de frontend, de backend en de database.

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
        SERVICE["Services"]
        IDENTITY["ASP.NET Core Identity"]
        EF["Entity Framework Core"]

        API --> SERVICE
        API --> IDENTITY
        SERVICE --> EF
        IDENTITY --> EF
    end

    DB[("SQL Server")]

    U --> P
    U --> CMS
    CLIENT <-->|"HTTP / JSON / Cookie"| API
    EF <--> DB
```

### Verantwoordelijkheden

| Laag        | Verantwoordelijkheid                                |
| ----------- | --------------------------------------------------- |
| Presentatie | Gebruikersinterface, navigatie en formulieren       |
| API-client  | HTTP-verzoeken en verwerking van responses          |
| Controllers | Routing, validatie, autorisatie en HTTP-statuscodes |
| Services    | CRUD-logica en omzetting naar DTO's                 |
| Identity    | Authenticatie, rollen en gebruikersbeheer           |
| Data        | Databasecontext en databasebewerkingen              |
| Database    | Persistente opslag                                  |

<details>
<summary><strong>Datastroom — GET /api/projects</strong></summary>

<br>

```mermaid
sequenceDiagram
    actor User as Gebruiker
    participant React
    participant Client as API-client
    participant API as ProjectsController
    participant Service as ProjectService
    participant EF as DbContext
    participant DB as SQL Server

    User->>React: Open projectenpagina
    React->>Client: Projecten ophalen
    Client->>API: GET /api/projects
    API->>Service: Projecten ophalen
    Service->>EF: Asynchrone query
    EF->>DB: SELECT
    DB-->>EF: Projectgegevens
    EF-->>Service: Entiteiten
    Service-->>API: DTO's
    API-->>Client: 200 OK + JSON
    Client-->>React: Projectgegevens
    React-->>User: Projecten weergeven
```

De React-pagina haalt de gegevens op via de gedeelde API-client. De controller roept de service aan, waarna Entity Framework Core de gegevens uit SQL Server ophaalt.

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
    participant API as ASP.NET Core API
    participant Service as ProjectService
    participant DB as SQL Server

    Admin->>CMS: Projectformulier invullen
    CMS->>Client: Project aanmaken
    Client->>API: POST /api/projects + cookie

    Note over API: Authenticatie en autorisatie

    alt Onvoldoende rechten
        API-->>Client: 401 of 403
        Client-->>CMS: Foutmelding
    else Toegang toegestaan
        Note over API: DTO-validatie
        API->>Service: Project aanmaken
        Service->>DB: Project opslaan
        DB-->>Service: Opgeslagen project
        Service-->>API: Project DTO
        API-->>Client: 201 Created
        Client-->>CMS: Nieuw project
        CMS-->>Admin: Succesmelding
    end
```

Bij schrijfacties controleert de backend eerst de authenticatie en autorisatie van de gebruiker.

De gegevens worden gevalideerd voordat deze via de service in de database worden opgeslagen.

De frontend verwerkt de response en toont een succesmelding of foutmelding.

</details>

<details>
<summary><strong>Projectstructuur</strong></summary>

<br>

```text
PortfolioWPFWApi/
│
├── backend/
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
│       ├── ApiWebApplicationFactory.cs
│       ├── ProjectsControllerTests.cs
│       ├── BlogpostControllerTests.cs
│       ├── AuthControllerTests.cs
│       └── Tests.csproj
│
├── frontend/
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
├── .gitignore
└── README.md
```

</details>

---

## Installatie

### Benodigdheden

- Git
- .NET 10 SDK
- Node.js met ondersteuning voor Vite 8
- npm
- Microsoft SQL Server
- Entity Framework Core CLI

### 1. Repository clonen

```powershell
git clone https://github.com/TeunHSytrius/PortfolioWPFWApi.git
cd PortfolioWPFWApi
git switch opdr5
```

### 2. Backend configureren

```powershell
dotnet restore backend/PortfolioWPFWApi.sln
cd backend/PortfolioWPFWApi
```

Configureer de databaseverbinding met .NET User Secrets:

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<JOUW_CONNECTIONSTRING>"
```

> [!IMPORTANT]
> Connectionstrings, wachtwoorden en andere gevoelige gegevens worden niet opgeslagen in de repository. User Secrets bewaart deze gegevens buiten de repository, maar versleutelt ze lokaal niet.

### 3. Database initialiseren

Installeer indien nodig de Entity Framework Core CLI:

```powershell
dotnet tool install --global dotnet-ef --version 10.0.14
```

Voer de bestaande migrations uit:

```powershell
dotnet ef database update
```

Hiermee worden de tabellen voor projecten, blogposts en ASP.NET Core Identity aangemaakt.

Vertrouw vervolgens het lokale HTTPS-certificaat:

```powershell
dotnet dev-certs https --trust
```

### 4. Backend starten

Voer vanuit de hoofdmap van de repository uit:

```powershell
dotnet run --project backend/PortfolioWPFWApi/PortfolioWPFWApi.csproj --launch-profile https
```

### 5. Frontend starten

Open een tweede terminal vanuit de hoofdmap van de repository:

```powershell
cd frontend
npm ci
npm run build
npm run preview
```

### Lokale adressen

| Omgeving      | Adres                                                               |
| ------------- | ------------------------------------------------------------------- |
| Portfolio     | [localhost:4173](http://localhost:4173)                             |
| Teun. Control | [localhost:4173/admin](http://localhost:4173/admin)                 |
| HTTPS API     | [localhost:7235](https://localhost:7235)                            |
| HTTP API      | [localhost:5167](http://localhost:5167)                             |
| Swagger UI    | [localhost:7235/swagger](https://localhost:7235/swagger/index.html) |

> [!NOTE]
> De frontend en backend moeten tegelijkertijd draaien. Ik gebruik `npm run preview` om de gebouwde productieversie lokaal te controleren. Na wijzigingen in de frontend moet opnieuw `npm run build` worden uitgevoerd.

<details>
<summary><strong>Eerste Admin-account configureren</strong></summary>

<br>

Nieuwe accounts krijgen standaard de rol Bezoeker.

Bij een nieuwe lokale installatie moet daarom eerst één Admin-account worden ingericht.

1. Start de backend en frontend.
2. Registreer een eigen account.
3. Open SQL Server Management Studio.
4. Selecteer de lokale portfoliodatabase.
5. Voer het onderstaande script uit.
6. Log uit en opnieuw in.
7. Open Teun. Control.

```sql
DECLARE @Email NVARCHAR(256) = N'test@example.com';
DECLARE @UserId NVARCHAR(450);
DECLARE @RoleId NVARCHAR(450);

IF DB_NAME() = N'PortfolioWPFW_Test'
    THROW 50000, 'Gebruik niet de testdatabase.', 1;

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

Controleer vooraf of de juiste lokale database is geselecteerd.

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

</details>

<details>
<summary><strong>Database en migrations</strong></summary>

<br>

De applicatie gebruikt Entity Framework Core voor database-interactie.

| Migration     | Verantwoordelijkheid                         |
| ------------- | -------------------------------------------- |
| InitialCreate | Tabellen voor projecten en blogposts         |
| AddIdentity   | Tabellen voor gebruikers, rollen en Identity |

Beschikbare migrations bekijken:

```powershell
dotnet ef migrations list
```

Een nieuwe migration aanmaken:

```powershell
dotnet ef migrations add NaamVanMigration
```

De database bijwerken:

```powershell
dotnet ef database update
```

Een wijziging aan de frontend of autorisatie vereist geen nieuwe migration zolang de databasestructuur niet verandert.

</details>

---

## API-documentatie

De REST API gebruikt JSON voor gegevensuitwisseling en standaard HTTP-methodes voor CRUD-bewerkingen.

De interactieve API-documentatie is beschikbaar via Swagger UI.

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

### Accountsbeheer

| Methode | Endpoint                         | Toegang |
| ------- | -------------------------------- | ------- |
| `GET`   | `/api/admin/users`               | Admin   |
| `PUT`   | `/api/admin/users/{userId}/role` | Admin   |

De AdminUsersController bevat daarnaast endpoints voor het blokkeren, deblokkeren en verwijderen van accounts. De actuele routes zijn beschikbaar via Swagger.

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

<details>
<summary><strong>HTTP-statuscodes en validatie</strong></summary>

<br>

| Statuscode         | Betekenis                          |
| ------------------ | ---------------------------------- |
| `200 OK`           | Gegevens succesvol opgehaald       |
| `201 Created`      | Nieuw record of account aangemaakt |
| `204 No Content`   | Actie succesvol uitgevoerd         |
| `400 Bad Request`  | Ongeldige invoer                   |
| `401 Unauthorized` | Geen geldige authenticatie         |
| `403 Forbidden`    | Onvoldoende rechten                |
| `404 Not Found`    | Record bestaat niet                |

De API gebruikt afzonderlijke DTO's voor invoer en uitvoer.

Bij projecten is de titel verplicht. Bij blogposts zijn de titel en inhoud verplicht.

De controllers gebruiken `[ApiController]`, waardoor ongeldige modelgegevens automatisch kunnen worden afgewezen.

Frontendvalidatie geeft de gebruiker eerder feedback, maar vervangt de backendvalidatie niet.

</details>

---

## Authenticatie & beveiliging

De applicatie gebruikt ASP.NET Core Identity met cookie-authenticatie.

Gebruikersgegevens, wachtwoordhashes, rollen en accountstatussen worden beheerd via Identity en opgeslagen in SQL Server.

### Gebruikersrollen

| Functionaliteit      | Anoniem | Bezoeker | Moderator | Admin |
| -------------------- | :-----: | :------: | :-------: | :---: |
| Publieke website     |    ✓    |    ✓     |     ✓     |   ✓   |
| Projecten bekijken   |    ✓    |    ✓     |     ✓     |   ✓   |
| Blogposts bekijken   |    ✓    |    ✓     |     ✓     |   ✓   |
| Eigen account        |    —    |    ✓     |     ✓     |   ✓   |
| CMS-dashboard        |    —    |    —     |     ✓     |   ✓   |
| Projecten beheren    |    —    |    —     |     ✓     |   ✓   |
| Blogposts beheren    |    —    |    —     |     ✓     |   ✓   |
| Accounts beheren     |    —    |    —     |     —     |   ✓   |
| Rollen wijzigen      |    —    |    —     |     —     |   ✓   |
| Accounts blokkeren   |    —    |    —     |     —     |   ✓   |
| Accounts verwijderen |    —    |    —     |     —     |   ✓   |

De rollen Bezoeker en Moderator zijn mijn eigen benamingen voor Gast en Editor uit de opdracht.

### Beveiligingsmaatregelen

| Maatregel                 | Implementatie                   |
| ------------------------- | ------------------------------- |
| Wachtwoordbeveiliging     | ASP.NET Core Identity           |
| Minimale wachtwoordlengte | 12 tekens                       |
| Unieke e-mailadressen     | Ingeschakeld                    |
| Account-lockout           | 5 mislukte pogingen, 15 minuten |
| HttpOnly-cookie           | Ingeschakeld                    |
| Secure-cookie             | Ingeschakeld                    |
| SameSite                  | Lax                             |
| Sessieduur                | 8 uur                           |
| Sliding expiration        | Ingeschakeld                    |
| Autorisatie               | Rollen en policies              |
| Gevoelige configuratie    | .NET User Secrets               |
| Admin-accountbescherming  | Backend- en frontendcontroles   |
| CSRF-bescherming          | Gepland voor opdracht 6         |

### Autorisatiepolicies

De rechten voor contentbeheer worden centraal vastgelegd met de policy `CanManageContent`.

```csharp
options.AddPolicy(AuthorizationPolicies.CanManageContent, policy =>
    policy.RequireRole(AppRoles.Moderator, AppRoles.Admin));
```

De beveiligde content-endpoints gebruiken:

```csharp
[Authorize(Policy = AuthorizationPolicies.CanManageContent)]
```

Hierdoor hoeft de autorisatielogica niet afzonderlijk in iedere controller te worden geïmplementeerd.

Accountsbeheer is uitsluitend beschikbaar voor gebruikers met de rol Admin.

> [!IMPORTANT]
> De frontend bepaalt welke navigatieonderdelen en beheerpagina's zichtbaar zijn. De backend is verantwoordelijk voor het daadwerkelijk afdwingen van de toegangsrechten.

<details>
<summary><strong>Authenticatiestroom</strong></summary>

<br>

```mermaid
sequenceDiagram
    actor User as Gebruiker
    participant React
    participant API as AuthController
    participant Identity
    participant DB as SQL Server

    User->>React: E-mail en wachtwoord
    React->>API: POST /api/auth/login
    API->>Identity: Inloggegevens controleren
    Identity->>DB: Gebruiker ophalen
    DB-->>Identity: Gebruikersgegevens

    alt Geldige gegevens
        Identity-->>API: Aanmelding geslaagd
        API-->>React: 200 OK + cookie
        React->>API: GET /api/auth/me
        API-->>React: Gebruiker en rollen
        React-->>User: Ingelogd
    else Ongeldige gegevens
        API-->>React: 401 Unauthorized
        React-->>User: Foutmelding
    end
```

React gebruikt AuthContext om de authenticatiestatus centraal bij te houden.

Bij het openen van de applicatie wordt via `/api/auth/me` gecontroleerd of een geldige sessie beschikbaar is.

Bij het uitloggen wordt de authenticatiecookie via de backend afgemeld.

</details>

---

## Frontend

De frontend is ontwikkeld als een Single Page Application met React en TypeScript.

### Routing

| Route              | Pagina               | Toegang          |
| ------------------ | -------------------- | ---------------- |
| `/`                | Homepage             | Openbaar         |
| `/projects`        | Projectenoverzicht   | Openbaar         |
| `/projects/:id`    | Projectdetails       | Openbaar         |
| `/blogposts`       | Blogoverzicht        | Openbaar         |
| `/blogposts/:id`   | Blogdetails          | Openbaar         |
| `/about`           | Over mij             | Openbaar         |
| `/login`           | Inloggen             | Openbaar         |
| `/register`        | Registreren          | Openbaar         |
| `/account`         | Mijn account         | Ingelogd         |
| `/admin`           | Dashboard            | Moderator, Admin |
| `/admin/projects`  | Projectenbeheer      | Moderator, Admin |
| `/admin/blogposts` | Blogpostsbeheer      | Moderator, Admin |
| `/admin/users`     | Accountsbeheer       | Admin            |
| `*`                | Pagina niet gevonden | Openbaar         |

### API-integratie

De communicatie met de backend is ondergebracht in `frontend/src/api`.

```text
api/
├── client.ts
├── projectsApi.ts
├── blogpostsApi.ts
├── authApi.ts
└── adminUsersApi.ts
```

De gedeelde API-client verwerkt HTTP-verzoeken en fouten.

De afzonderlijke API-modules bevatten de functies voor hun eigen functionaliteit.

Hierdoor blijft de requestlogica gescheiden van de React-componenten.

### State management

Ik gebruik de ingebouwde React Hooks voor het beheren van de applicatiestatus.

| Hook         | Toepassing                                  |
| ------------ | ------------------------------------------- |
| `useState`   | Formulieren, gegevens, filters en meldingen |
| `useEffect`  | Gegevens ophalen en effecten uitvoeren      |
| `useContext` | Gedeelde authenticatiestatus                |

Props worden gebruikt om gegevens tussen componenten door te geven.

Voor de authenticatiestatus gebruik ik React Context, zodat deze beschikbaar is binnen verschillende onderdelen van de applicatie.

### Gebruikerservaring

Bij het ophalen en wijzigen van gegevens wordt rekening gehouden met:

- Laadstatussen.
- Lege resultaten.
- API-fouten.
- Ongeldige invoer.
- Onbekende records.
- Succesmeldingen.
- Bevestigingen bij verwijderacties.

Bij relevante gegevensverzoeken wordt AbortController gebruikt om requests te annuleren wanneer deze niet meer nodig zijn.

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

## Testen

<div align="center">

| Backendtests | Frontend-autorisatie |   ESLint   | Productiebuild |
| :----------: | :------------------: | :--------: | :------------: |
| **44 / 44**  |     **16 / 16**      | **Passed** |   **Passed**   |

</div>

### Geautomatiseerde backendtests

De backend wordt getest met xUnit en WebApplicationFactory.

Hiermee worden HTTP-verzoeken uitgevoerd tegen een afzonderlijke testomgeving van de API.

| Testklasse              | Testgevallen |  Resultaat   |
| ----------------------- | -----------: | :----------: |
| ProjectsControllerTests |           17 |   Geslaagd   |
| BlogpostControllerTests |           17 |   Geslaagd   |
| AuthControllerTests     |           10 |   Geslaagd   |
| **Totaal**              |       **44** | **Geslaagd** |

De bestaande tests zijn na de ontwikkeling van opdracht 5 opnieuw uitgevoerd.

```text
Totaal:       44
Geslaagd:     44
Mislukt:       0
Overgeslagen:  0

Testduur:     8,6 seconden
Totale duur: 15,1 seconden
```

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

</details>

<details>
<summary><strong>Testdatabase configureren en tests uitvoeren</strong></summary>

<br>

De integratietests gebruiken een afzonderlijke SQL Server-database:

`PortfolioWPFW_Test`

Hierdoor worden de normale portfoliogegevens niet gebruikt tijdens de tests.

Configureer vanuit `backend/PortfolioWPFWApi` de testconnectionstring:

```powershell
dotnet user-secrets set "ConnectionStrings:TestConnection" "<JOUW_TEST_CONNECTIONSTRING>"
```

Pas de migrations toe op de testdatabase:

```powershell
dotnet ef database update --connection "<JOUW_TEST_CONNECTIONSTRING>"
```

De ApiWebApplicationFactory controleert of daadwerkelijk de database PortfolioWPFW_Test wordt gebruikt.

Voer vanuit de hoofdmap van de repository de tests uit:

```powershell
dotnet test backend/Tests
```

Het is niet nodig om de API vooraf handmatig te starten. WebApplicationFactory start zelf de benodigde testomgeving.

</details>

### Handmatige functionele tests

| Functionaliteit                                      |        Resultaat        |
| ---------------------------------------------------- | :---------------------: |
| Projecten ophalen, aanmaken, wijzigen en verwijderen |        Geslaagd         |
| Blogposts ophalen, aanmaken, wijzigen en verwijderen |        Geslaagd         |
| Gebruikers zoeken en filteren                        |        Geslaagd         |
| Accounts blokkeren en deblokkeren                    |        Geslaagd         |
| Login met geblokkeerd account weigeren               |        Geslaagd         |
| Gebruikersrollen wijzigen                            |        Geslaagd         |
| Accounts verwijderen                                 |        Geslaagd         |
| Wijzigingen behouden na vernieuwen                   |        Geslaagd         |
| Frontend-autorisatie                                 |     16/16 geslaagd      |
| Aanvullende API-autorisatie                          | Handmatig gecontroleerd |

De nieuwe accountsbeheerfunctionaliteit is handmatig getest. Deze functionaliteit heeft nog geen afzonderlijke volledige automatische integratietestdekking.

<details>
<summary><strong>Autorisatiecontroles</strong></summary>

<br>

| Situatie                     | Verwachte HTTP-status |
| ---------------------------- | --------------------- |
| Publieke projecten ophalen   | 200 OK                |
| Publieke blogposts ophalen   | 200 OK                |
| Accountgegevens zonder login | 401 Unauthorized      |
| Accountsbeheer zonder login  | 401 Unauthorized      |
| Accountsbeheer als Bezoeker  | 403 Forbidden         |
| Accountsbeheer als Moderator | 403 Forbidden         |
| Accountsbeheer als Admin     | 200 OK                |
| Uitloggen                    | 204 No Content        |
| Accountgegevens na logout    | 401 Unauthorized      |

De frontend-autorisatie is daarnaast gecontroleerd door met verschillende gebruikersrollen de beveiligde routes rechtstreeks te openen.

</details>

### Frontend-build

De frontend is gecontroleerd met ESLint en TypeScript en vervolgens gebundeld met Vite.

```powershell
npm run lint
npm run build
```

| Onderdeel         | Resultaat |
| ----------------- | --------: |
| ESLint            |  Geslaagd |
| TypeScript        |  Geslaagd |
| Vite-build        |  Geslaagd |
| Verwerkte modules |        69 |
| Buildtijd         |    267 ms |
| JavaScript        | 317,81 kB |
| JavaScript gzip   |  94,70 kB |
| CSS               |  34,82 kB |
| CSS gzip          |   6,10 kB |

<details>
<summary><strong>Volledige build-output</strong></summary>

<br>

```text
> frontend@0.0.0 build
> tsc -b && vite build

vite v8.3.8 building client environment for production...
✓ 69 modules transformed.
computing gzip size...
dist/index.html                   1.61 kB │ gzip:  0.58 kB
dist/assets/index-B2k41CK5.css   34.82 kB │ gzip:  6.10 kB
dist/assets/index-DZ-XA5Ce.js   317.81 kB │ gzip: 94.70 kB

✓ built in 267ms
```

</details>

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
> Dit betreft een historische meting van opdracht 4. De backend is tijdens opdracht 5 uitgebreid met accountsbeheer. De bovenstaande percentages zijn daarom niet representatief voor de volledige actuele backend.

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

`backend/Tests/TestResults`

</details>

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

- [ ] Backend Dockerfile
- [ ] Frontend Dockerfile
- [ ] Docker Compose
- [ ] Persistente databaseopslag
- [ ] CSRF-bescherming
- [ ] GitHub Actions
- [ ] Automatische verificatie en image-builds
- [ ] Azure Container Registry
- [ ] Azure-deployment
- [ ] Beheerde SQL-database
- [ ] HTTPS en productieconfiguratie
- [ ] Verificatie van de live applicatie
- [ ] Tweede deployment met behoud van gegevens

### Toekomstige uitbreidingen

- [ ] Blogreacties en moderatie
- [ ] Automatische accountsbeheertests
- [ ] Uitgebreidere sessiecontroles
- [ ] Pagination
- [ ] Aanvullende toegankelijkheidscontroles
- [ ] Monitoring en logging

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
- [.NET User Secrets](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets?view=aspnetcore-10.0)
- [xUnit](https://xunit.net/)
- [Coverlet](https://github.com/coverlet-coverage/coverlet)

</details>

<details>
<summary><strong>Onderwijsmateriaal WPFW</strong></summary>

<br>

| Les    | Onderwerp                      |
| ------ | ------------------------------ |
| 1      | Webfundamentals en standaarden |
| 2      | HTML en CSS                    |
| 3      | JavaScript en de DOM           |
| 4      | JavaScript, Fetch en REST      |
| 5      | ASP.NET Core Web API           |
| 6      | Vervolg ASP.NET Core Web API   |
| 7 & 8  | Identity en backendtesten      |
| 9 & 10 | React                          |

</details>

---

<div align="center">

### Teun Hanssen

**Software Engineering Student & Full-stack Developer**

HBO-ICT · De Haagse Hogeschool

Webprogrammeren Frameworks · 2026–2027

[![GitHub](https://img.shields.io/badge/GitHub-TeunHSytrius-181717?style=for-the-badge&logo=github)](https://github.com/TeunHSytrius)
[![Portfolio](https://img.shields.io/badge/Portfolio-Oorspronkelijke_website-E58A32?style=for-the-badge)](https://teunhsytrius.github.io/)

<sub>Designed and developed by Teun Hanssen.</sub>

</div>
