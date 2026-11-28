# PortfolioWPFWApi

**Een ASP.NET Core REST API voor projecten en blogposts op mijn portfoliowebsite.**

Ontwikkeld voor Webprogrammeren Frameworks (WPFW) · HBO-ICT Software Engineering · De Haagse Hogeschool.

![.NET](https://img.shields.io/badge/.NET-10-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-Web%20API-512BD4?style=flat-square)
![EF Core](https://img.shields.io/badge/EF%20Core-10.0.14-176BA0?style=flat-square)
![SQL Server](https://img.shields.io/badge/SQL%20Server-Database-CC2927?style=flat-square)
![Identity](https://img.shields.io/badge/ASP.NET%20Identity-Authenticatie%20en%20autorisatie-59636E?style=flat-square)
![Swagger](https://img.shields.io/badge/Swagger-API%20documentatie-85EA2D?style=flat-square&logo=swagger&logoColor=black)
![Tests](https://img.shields.io/badge/xUnit-44%20tests%20geslaagd-228B22?style=flat-square)

---

## Over het project

Dit project is de backend van mijn portfoliowebsite. De API is gebouwd met ASP.NET Core Web API en beheert projecten en blogposts via REST-endpoints.

Voor de database gebruik ik Microsoft SQL Server in combinatie met Entity Framework Core. De API is opgebouwd uit controllers, services, DTO's en modellen.

Voor opdracht 4 van WPFW heb ik ASP.NET Core Identity toegevoegd. Hiermee kunnen gebruikers een account aanmaken, inloggen en uitloggen. Ook heb ik autorisatie toegevoegd, zodat niet iedere gebruiker gegevens kan aanpassen.

Ik gebruik drie gebruikersrollen: Bezoeker, Moderator en Admin. Iedereen kan projecten en blogposts bekijken. Alleen gebruikers met de rol Moderator of Admin mogen projecten en blogposts aanmaken, wijzigen en verwijderen.

Daarnaast bevat de backend een afzonderlijk xUnit-testproject waarmee ik de API via HTTP test.

### Huidige status

| Onderdeel                              | Status                    |
| -------------------------------------- | ------------------------- |
| CRUD voor projecten en blogposts       | Geïmplementeerd           |
| Entity Framework Core en SQL Server    | Geïmplementeerd           |
| ASP.NET Core Identity                  | Geïmplementeerd           |
| Registratie, login en logout           | Geïmplementeerd           |
| Cookie-authenticatie                   | Geïmplementeerd           |
| Rollen en autorisatie                  | Geïmplementeerd           |
| Schrijfrechten voor Moderator en Admin | Geïmplementeerd en getest |
| Invoervalidatie                        | Geïmplementeerd           |
| xUnit-tests                            | 44 van 44 geslaagd        |
| Code coverage                          | Gemeten en onderbouwd     |
| Blogreacties en moderatie              | Gepland                   |
| React-frontend                         | Nog niet gebouwd          |

---

## API-endpoints

De API heeft endpoints voor projecten, blogposts en gebruikersaccounts.

### Projects

| Methode  | Endpoint                    | Functie                | Toegang          |
| -------- | --------------------------- | ---------------------- | ---------------- |
| `GET`    | `/api/projects`             | Alle projecten ophalen | Openbaar         |
| `GET`    | `/api/projects/{projectId}` | Project ophalen        | Openbaar         |
| `POST`   | `/api/projects`             | Project aanmaken       | Moderator, Admin |
| `PUT`    | `/api/projects/{projectId}` | Project wijzigen       | Moderator, Admin |
| `DELETE` | `/api/projects/{projectId}` | Project verwijderen    | Moderator, Admin |

### Blogposts

| Methode  | Endpoint                      | Functie                | Toegang          |
| -------- | ----------------------------- | ---------------------- | ---------------- |
| `GET`    | `/api/blogposts`              | Alle blogposts ophalen | Openbaar         |
| `GET`    | `/api/blogposts/{blogpostId}` | Blogpost ophalen       | Openbaar         |
| `POST`   | `/api/blogposts`              | Blogpost aanmaken      | Moderator, Admin |
| `PUT`    | `/api/blogposts/{blogpostId}` | Blogpost wijzigen      | Moderator, Admin |
| `DELETE` | `/api/blogposts/{blogpostId}` | Blogpost verwijderen   | Moderator, Admin |

### Authenticatie

| Methode | Endpoint             | Functie                     | Toegang  |
| ------- | -------------------- | --------------------------- | -------- |
| `POST`  | `/api/auth/register` | Account aanmaken            | Openbaar |
| `POST`  | `/api/auth/login`    | Inloggen                    | Openbaar |
| `GET`   | `/api/auth/me`       | Ingelogde gebruiker ophalen | Ingelogd |
| `POST`  | `/api/auth/logout`   | Uitloggen                   | Ingelogd |

### HTTP-statuscodes

De API gebruikt onder andere de volgende statuscodes:

| Statuscode         | Betekenis                                                    |
| ------------------ | ------------------------------------------------------------ |
| `200 OK`           | Verzoek succesvol uitgevoerd                                 |
| `201 Created`      | Nieuw account of record aangemaakt                           |
| `204 No Content`   | Record gewijzigd of verwijderd, of gebruiker uitgelogd       |
| `400 Bad Request`  | Ongeldige invoer                                             |
| `401 Unauthorized` | Gebruiker is niet aangemeld of heeft ongeldige inloggegevens |
| `403 Forbidden`    | Gebruiker heeft onvoldoende rechten                          |
| `404 Not Found`    | Het opgevraagde record bestaat niet                          |

---

## Architectuur

Ik heb gekozen voor een gelaagde architectuur met controllers en services. Op deze manier zijn de verantwoordelijkheden binnen de API gescheiden.

De controllers verwerken HTTP-verzoeken en geven de juiste responses terug. De services bevatten de CRUD-logica en gebruiken Entity Framework Core om gegevens op te halen of aan te passen.

Voor de communicatie tussen de API en de client gebruik ik DTO's. Hierdoor worden de database-entiteiten niet rechtstreeks teruggegeven.

```text
Client / Swagger
       |
       v
   Controllers          HTTP-verzoeken en responses
       |
       v
     Services           CRUD-logica en DTO-mapping
       |
       v
ApplicationDbContext    Entity Framework Core
       |
       v
    SQL Server          Database
```

### Projectstructuur

```text
PortfolioWPFWApi/
├── backend/
│   ├── PortfolioWPFWApi.sln
│   ├── PortfolioWPFWApi/
│   │   ├── Controllers/
│   │   │   ├── AuthController.cs
│   │   │   ├── ProjectsController.cs
│   │   │   └── BlogpostsController.cs
│   │   ├── Services/
│   │   │   ├── ProjectService.cs
│   │   │   └── BlogpostService.cs
│   │   ├── DTOs/
│   │   ├── Models/
│   │   ├── Data/
│   │   │   └── ApplicationDbContext.cs
│   │   ├── Security/
│   │   │   ├── AppRole.cs
│   │   │   └── AuthorizationPolicies.cs
│   │   ├── Migrations/
│   │   ├── Properties/
│   │   │   └── launchSettings.json
│   │   ├── Program.cs
│   │   ├── appsettings.json
│   │   └── PortfolioWPFWApi.csproj
│   └── Tests/
│       ├── ApiWebApplicationFactory.cs
│       ├── AuthControllerTests.cs
│       ├── ProjectsControllerTests.cs
│       ├── BlogpostControllerTests.cs
│       └── Tests.csproj
├── frontend/
├── .gitignore
└── README.md
```

### Verantwoordelijkheden

| Onderdeel   | Verantwoordelijkheid                 |
| ----------- | ------------------------------------ |
| Controllers | HTTP-verzoeken verwerken             |
| Services    | CRUD-functionaliteit uitvoeren       |
| Models      | Database-entiteiten                  |
| DTOs        | Gegevens versturen en ontvangen      |
| Data        | Databasecontext en EF Core           |
| Security    | Rollen en autorisatiepolicies        |
| Program.cs  | Configuratie en dependency injection |
| Tests       | Automatisch testen van de API        |

### Performance

Voor de databasebewerkingen gebruik ik asynchrone EF Core-methodes.

Bij GET-verzoeken gebruiken de services `AsNoTracking()`, omdat de opgehaalde gegevens niet worden aangepast.

Ook gebruik ik dependency injection voor de services en de databasecontext.

Op dit moment halen de lijst-endpoints alle records op. Pagination kan later worden toegevoegd wanneer dat nodig is.

---

## Installatie en configuratie

### Benodigdheden

Om het project lokaal te draaien heb je het volgende nodig:

- [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0)
- Microsoft SQL Server
- Git
- JetBrains Rider, Visual Studio of Visual Studio Code
- Entity Framework Core CLI

SQL Server Management Studio (SSMS) kan worden gebruikt om de database te bekijken en gebruikersrollen aan te passen.

### 1. Repository clonen

Clone de repository:

```powershell
git clone https://github.com/TeunHSytrius/PortfolioWPFWApi.git
```

Ga daarna naar het API-project:

```powershell
cd PortfolioWPFWApi/backend/PortfolioWPFWApi
```

### 2. Dependencies installeren

Herstel de NuGet-packages:

```powershell
dotnet restore
```

Controleer eventueel of het project compileert:

```powershell
dotnet build
```

### 3. Databaseverbinding instellen

De API gebruikt SQL Server via Entity Framework Core.

De connectionstring wordt opgehaald met:

`ConnectionStrings:DefaultConnection`

Ik gebruik .NET User Secrets om de lokale connectionstring buiten de repository te bewaren.

Stel de connectionstring in vanuit de map `backend/PortfolioWPFWApi`:

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<JOUW_CONNECTIONSTRING>"
```

Vervang de placeholder door de connectionstring van je eigen SQL Server-database.

In de connectionstring staan onder andere de servernaam, databasenaam en authenticatie-instellingen.

**Let op:** sla geen wachtwoorden, gevoelige connectionstrings of API-sleutels op in GitHub. User Secrets voorkomt dat deze gegevens in de repository staan, maar versleutelt ze lokaal niet.

### 4. Entity Framework Core CLI installeren

Als `dotnet ef` nog niet is geïnstalleerd:

```powershell
dotnet tool install --global dotnet-ef --version 10.0.14
```

Wanneer de tool al aanwezig is, kun je deze stap overslaan.

### 5. Database aanmaken

De repository bevat twee migrations:

| Migration                      | Functie                                       |
| ------------------------------ | --------------------------------------------- |
| `20261104234333_InitialCreate` | Maakt de tabellen voor projecten en blogposts |
| `20261105170748_AddIdentity`   | Voegt de Identity-tabellen toe                |

Voer de migrations uit met:

```powershell
dotnet ef database update
```

Hiermee wordt de database aangemaakt of bijgewerkt.

Je kunt de beschikbare migrations controleren met:

```powershell
dotnet ef migrations list
```

### Databasestructuur

De database bevat onder andere de volgende tabellen:

```text
PortfolioWPFW
├── dbo.Projects
├── dbo.Blogposts
├── dbo.AspNetUsers
├── dbo.AspNetRoles
├── dbo.AspNetUserRoles
├── dbo.AspNetUserClaims
├── dbo.AspNetRoleClaims
├── dbo.AspNetUserLogins
├── dbo.AspNetUserTokens
└── dbo.__EFMigrationsHistory
```

De Identity-tabellen worden gebruikt voor gebruikersaccounts, rollen en andere gegevens die Identity nodig heeft.

### Nieuwe migrations

Wanneer het datamodel verandert, kan een nieuwe migration worden aangemaakt:

```powershell
dotnet ef migrations add NaamVanMigration
```

Daarna kan de database worden bijgewerkt:

```powershell
dotnet ef database update
```

Controleer de migration voordat je deze toepast.

Een wijziging aan een autorisatiepolicy vereist geen nieuwe migration, omdat hierbij de databasestructuur niet verandert.

---

## API starten

### HTTPS-certificaat

Voor lokaal gebruik van HTTPS kun je het ontwikkelcertificaat vertrouwen:

```powershell
dotnet dev-certs https --trust
```

### Applicatie starten

Start de API vanuit de map `backend/PortfolioWPFWApi`:

```powershell
dotnet run --launch-profile https
```

De adressen staan ingesteld in `Properties/launchSettings.json`.

| Protocol | Adres                    |
| -------- | ------------------------ |
| HTTPS    | `https://localhost:7235` |
| HTTP     | `http://localhost:5167`  |

### Swagger

Tijdens development is Swagger beschikbaar op:

**https://localhost:7235/swagger/index.html**

Via Swagger kun je de endpoints bekijken en HTTP-verzoeken uitvoeren.

Swagger is alleen ingeschakeld in de Development-omgeving.

Voor het testen van de Identity-cookie gebruik ik het HTTPS-adres.

---

## Authenticatie en autorisatie

Voor gebruikersbeheer gebruik ik ASP.NET Core Identity in combinatie met Entity Framework Core.

De registratie- en loginroutes staan in `AuthController`.

### Gebruikersrollen

Ik gebruik de volgende rollen voor mijn portfoliowebsite:

| Rol         | Rechten                                                            |
| ----------- | ------------------------------------------------------------------ |
| `Bezoeker`  | Projecten en blogposts bekijken                                    |
| `Moderator` | Projecten en blogposts bekijken, aanmaken, wijzigen en verwijderen |
| `Admin`     | Projecten en blogposts bekijken, aanmaken, wijzigen en verwijderen |

De rollen staan centraal in `Security/AppRole.cs`.

Bij het opstarten controleert de API met `RoleManager` of deze rollen al in de database staan. Rollen die nog ontbreken, worden automatisch aangemaakt.

De rollen Bezoeker en Moderator worden gebruikt als eigen benaming voor de rollen Gast en Editor uit opdracht 4.

Moderator en Admin hebben op dit moment dezelfde rechten voor het beheren van projecten en blogposts.

Voor het toekomstige modereren van blogreacties is een afzonderlijke autorisatiepolicy voorbereid. Er is nog geen moderatie-endpoint geïmplementeerd.

### Autorisatiepolicies

De autorisatiepolicies staan in `Security/AuthorizationPolicies.cs`.

| Policy                | Rollen           | Gebruik                        |
| --------------------- | ---------------- | ------------------------------ |
| `CanManageContent`    | Moderator, Admin | Projecten en blogposts beheren |
| `CanModerateComments` | Moderator, Admin | Later blogreacties modereren   |

De policies worden geconfigureerd in `Program.cs`:

```csharp
options.AddPolicy(AuthorizationPolicies.CanManageContent, policy =>
    policy.RequireRole(AppRoles.Moderator, AppRoles.Admin));

options.AddPolicy(AuthorizationPolicies.CanModerateComments, policy =>
    policy.RequireRole(AppRoles.Moderator, AppRoles.Admin));
```

Bij `CanManageContent` moet een gebruiker minimaal één van de twee toegestane rollen hebben.

De GET-routes zijn openbaar met `[AllowAnonymous]`.

Voor POST, PUT en DELETE gebruiken de controllers:

```csharp
[Authorize(Policy = AuthorizationPolicies.CanManageContent)]
```

Hierdoor worden de rechten door de API gecontroleerd. De frontend bepaalt dus niet zelf of een gebruiker toegang heeft.

Doordat ik de rechten centraal in policies vastleg, hoef ik de controllers niet afzonderlijk aan te passen wanneer de toegestane rollen veranderen.

### Registreren

Een nieuw account kan worden aangemaakt via:

`POST /api/auth/register`

Voorbeeld van een request:

```json
{
  "email": "test@example.com",
  "password": "<EIGEN_STERK_WACHTWOORD>"
}
```

Bij registratie gebruikt de API `UserManager` om de gebruiker aan te maken.

Iedere nieuwe gebruiker krijgt automatisch de rol `Bezoeker`. Via de registratieroute kunnen geen hogere rollen worden gekozen.

Het e-mailadres wordt gevalideerd via de registratie-DTO en Identity controleert onder andere of het e-mailadres uniek is en of het wachtwoord voldoet aan de ingestelde eisen.

De minimale wachtwoordlengte is 12 tekens. Daarnaast gelden de overige wachtwoordregels van Identity.

Bij een geslaagde registratie geeft de API `201 Created` terug.

Na registratie moet de gebruiker nog apart inloggen.

### Inloggen

Inloggen gebeurt via:

`POST /api/auth/login`

Hierbij worden het e-mailadres en wachtwoord meegestuurd.

De API gebruikt `SignInManager` om de inloggegevens te controleren.

Na een geslaagde login wordt een authenticatiecookie teruggegeven. De browser kan deze cookie bij volgende verzoeken meesturen.

De API gebruikt geen JWT-token voor deze login.

Bij verkeerde inloggegevens geeft de API `401 Unauthorized` terug.

Om herhaaldelijk proberen van verkeerde wachtwoorden te beperken, wordt gebruikgemaakt van de lockout-functionaliteit van Identity.

Na vijf mislukte inlogpogingen kan het account tijdelijk voor 15 minuten worden geblokkeerd.

### Cookie-authenticatie

De authenticatiecookie is als volgt ingesteld:

- `HttpOnly = true`
- `SecurePolicy = Always`
- `SameSite = Lax`
- Een geldigheidsduur van 8 uur.
- Sliding expiration.

Door `HttpOnly` is de cookie niet rechtstreeks uit te lezen via JavaScript. Met `SecurePolicy = Always` wordt de cookie ingesteld als Secure-cookie. Voor lokaal testen gebruik ik daarom HTTPS.

De cookie wordt gebruikt om te herkennen welke gebruiker een verzoek uitvoert. Bij beveiligde endpoints controleert de API daarna of de gebruiker voldoende rechten heeft.

### Ingelogde gebruiker ophalen

Met:

`GET /api/auth/me`

kan de ingelogde gebruiker zijn accountgegevens ophalen.

De response bevat het gebruikers-ID, e-mailadres en de gebruikersnaam.

Zonder geldige aanmelding geeft deze route `401 Unauthorized` terug.

### Uitloggen

Uitloggen gebeurt via:

`POST /api/auth/logout`

De API gebruikt `SignInManager.SignOutAsync()` om de gebruiker af te melden.

Bij een geslaagde logout wordt `204 No Content` teruggegeven.

Na het uitloggen kan de gebruiker de beveiligde routes niet meer gebruiken zonder opnieuw in te loggen.

---

## Rollen lokaal toekennen

Nieuwe gebruikers krijgen standaard de rol `Bezoeker`.

Om de schrijfrechten van de API te testen, kan ik een geregistreerd account handmatig de rol `Moderator` of `Admin` geven via SQL Server Management Studio.

Hiervoor is geen aparte beheerroute gemaakt.

### Werkwijze

1. Start de API zodat de rollen beschikbaar zijn.
2. Registreer een testaccount via `/api/auth/register`.
3. Open SQL Server Management Studio.
4. Selecteer de lokale ontwikkel-database die door `DefaultConnection` wordt gebruikt.
5. Controleer of je niet de testdatabase `PortfolioWPFW_Test` gebruikt.
6. Voer het SQL-script hieronder uit.
7. Log uit en daarna opnieuw in met het testaccount.
8. Controleer de rechten via Swagger.

Voor het handmatig testen van de autorisatie gebruik ik afzonderlijke accounts voor Bezoeker, Moderator en Admin.

Hierdoor kan ik de verschillende toegangsrechten controleren zonder telkens de rollen van hetzelfde account aan te passen.

### SQL-script

Vervang het e-mailadres door dat van het geregistreerde account.

Stel `@RoleName` in op `Admin` of `Moderator`, afhankelijk van de rol die je wilt toekennen.

```sql
DECLARE @Email NVARCHAR(256) = N'test@example.com';
DECLARE @RoleName NVARCHAR(256) = N'Admin';

DECLARE @UserId NVARCHAR(450);
DECLARE @RoleId NVARCHAR(450);

IF DB_NAME() = N'PortfolioWPFW_Test'
    THROW 50000, 'Gebruik niet de testdatabase.', 1;

IF @RoleName NOT IN (N'Admin', N'Moderator')
    THROW 50000, 'Ongeldige rol voor lokale toekenning.', 1;

SELECT @UserId = Id
FROM dbo.AspNetUsers
WHERE NormalizedEmail = UPPER(@Email);

SELECT @RoleId = Id
FROM dbo.AspNetRoles
WHERE NormalizedName = UPPER(@RoleName);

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

Het script zoekt de gebruiker en de gekozen rol op en koppelt deze aan elkaar.

Als het account de rol al heeft, wordt deze niet opnieuw toegevoegd.

De bestaande Bezoeker-rol hoeft niet te worden verwijderd. Identity ondersteunt meerdere rollen per gebruiker.

**Belangrijk:** na het aanpassen van een rol moet de gebruiker opnieuw inloggen. De bestaande authenticatiecookie kan namelijk nog de oude rolgegevens bevatten.

### Toegekende rollen controleren

Met onderstaande query kunnen de gebruikers en hun rollen worden opgehaald:

```sql
SELECT
    u.Email,
    r.Name AS RoleName
FROM dbo.AspNetUsers AS u
JOIN dbo.AspNetUserRoles AS ur ON u.Id = ur.UserId
JOIN dbo.AspNetRoles AS r ON ur.RoleId = r.Id
ORDER BY u.Email;
```

De koppeltabel `AspNetUserRoles` bevat de relatie tussen een gebruiker en een rol.

### Toegangsrechten controleren

| Gebruiker     | GET        | POST, PUT en DELETE |
| ------------- | ---------- | ------------------- |
| Niet ingelogd | Toegestaan | 401 Unauthorized    |
| Bezoeker      | Toegestaan | 403 Forbidden       |
| Moderator     | Toegestaan | Toegestaan          |
| Admin         | Toegestaan | Toegestaan          |

De backend controleert deze rechten met de ingestelde autorisatiepolicy.

---

## Testen met Swagger

Swagger kan worden gebruikt om de authenticatie en autorisatie handmatig te controleren.

### Testvolgorde

1. Open Swagger via HTTPS.
2. Voer zonder aanmelding `GET /api/projects` uit.
3. Controleer of de API `200 OK` teruggeeft.
4. Registreer een account met `POST /api/auth/register`.
5. Controleer of de registratie `201 Created` teruggeeft.
6. Probeer zonder aanmelding een project aan te maken.
7. Controleer of de API `401 Unauthorized` teruggeeft.
8. Log in met het Bezoeker-account via `POST /api/auth/login`.
9. Controleer de aanmelding met `GET /api/auth/me`.
10. Probeer als Bezoeker een project of blogpost aan te maken.
11. Controleer of de API `403 Forbidden` teruggeeft.
12. Log uit.
13. Log in met een account waaraan lokaal de Moderator-rol is toegekend.
14. Probeer een project aan te maken en controleer of de API `201 Created` teruggeeft.
15. Log uit.
16. Log in met een account waaraan lokaal de Admin-rol is toegekend.
17. Probeer een blogpost aan te maken en controleer of de API `201 Created` teruggeeft.

### Handmatige testresultaten

Op 28 november 2026 heb ik de authenticatie en autorisatie handmatig getest via Swagger.

| Onderdeel                  | Endpoint                  | Statuscode       |
| -------------------------- | ------------------------- | ---------------- |
| Openbare GET               | `GET /api/projects`       | 200 OK           |
| Registratie                | `POST /api/auth/register` | 201 Created      |
| Login                      | `POST /api/auth/login`    | 200 OK           |
| Anonieme schrijfactie      | `POST /api/projects`      | 401 Unauthorized |
| Anonieme schrijfactie      | `POST /api/blogposts`     | 401 Unauthorized |
| Schrijfactie als Bezoeker  | `POST /api/blogposts`     | 403 Forbidden    |
| Schrijfactie als Moderator | `POST /api/projects`      | 201 Created      |
| Schrijfactie als Admin     | `POST /api/blogposts`     | 201 Created      |

De resultaten laten zien dat de backend onderscheid maakt tussen een gebruiker zonder aanmelding, een gebruiker met onvoldoende rechten en een gebruiker met schrijfrechten.

Swagger kent zelf geen rollen toe. Identity bepaalt wie is ingelogd en de API controleert welke rechten deze gebruiker heeft.

Bij gebruik van Swagger UI op dezelfde HTTPS-origin als de API kan de browser de authenticatiecookie automatisch meesturen.

Met `GET /api/auth/me` kan worden gecontroleerd of de aanmelding daadwerkelijk is behouden.

Wanneer de cookie niet wordt meegestuurd, kan de authenticatie ook met een HTTP-client zoals Postman worden getest.

---

## Invoervalidatie

Voor de invoer gebruikt de API aparte DTO's.

Bij projecten is `Title` verplicht. Bij blogposts zijn `Title` en `Content` verplicht.

Hiervoor gebruik ik de `[Required]`-annotatie op de Create- en Update-DTO's.

De controllers gebruiken `[ApiController]`, waardoor ASP.NET Core ongeldige modelgegevens automatisch kan afwijzen met `400 Bad Request`.

De tests controleren ook ongeldige JSON-invoer, zoals een verkeerd datatype voor een titel of een ongeldige datum bij een blogpost.

---

## Geautomatiseerde tests

Voor opdracht 4 heb ik een afzonderlijk xUnit-testproject toegevoegd aan dezelfde solution.

De tests staan in:

[`backend/Tests`](backend/Tests)

Ik gebruik `WebApplicationFactory` om de API via HTTP te testen. Hiermee worden niet alleen controller-methodes getest, maar ook routing, modelbinding, authenticatie en autorisatie.

### Testbestanden

| Bestand                                                                | Testgevallen | Onderdeel                     |
| ---------------------------------------------------------------------- | -----------: | ----------------------------- |
| [ProjectsControllerTests.cs](backend/Tests/ProjectsControllerTests.cs) |           17 | Projects CRUD en autorisatie  |
| [BlogpostControllerTests.cs](backend/Tests/BlogpostControllerTests.cs) |           17 | Blogposts CRUD en autorisatie |
| [AuthControllerTests.cs](backend/Tests/AuthControllerTests.cs)         |           10 | Registratie, login en logout  |
| **Totaal**                                                             |       **44** |                               |

### Testresultaten

De tests zijn uitgevoerd met `dotnet test` op de solution.

Het laatste testresultaat van 28 november 2026:

| Onderdeel                 |     Resultaat |
| ------------------------- | ------------: |
| Totaal aantal tests       |            44 |
| Geslaagd                  |            44 |
| Mislukt                   |             0 |
| Overgeslagen              |             0 |
| Testduur                  |  8,6 seconden |
| Totale build- en testduur | 10,6 seconden |
| Build                     |      Geslaagd |

Alle 44 tests zijn succesvol uitgevoerd.

### Wat wordt getest?

De CRUD-tests controleren onder andere:

- Beide GET-routes.
- POST, PUT en DELETE.
- Verzoeken met een onbekend ID.
- POST-, PUT- en DELETE-verzoeken zonder aanmelding.
- POST-verzoeken als Bezoeker met onvoldoende rechten.
- Toegestane schrijfacties als Moderator en Admin.
- Ongeldige invoer bij POST en PUT.
- Het opslaan van gegevens na POST.
- Het aanpassen van gegevens na PUT.
- Het verwijderen van gegevens na DELETE.

Bij POST wordt het aangemaakte record opnieuw opgehaald met GET om te controleren of het is opgeslagen.

Bij PUT wordt het gewijzigde record opnieuw opgehaald om te controleren of de gegevens daadwerkelijk zijn aangepast.

Bij DELETE wordt het verwijderde record opnieuw opgevraagd. De API moet daarna `404 Not Found` teruggeven.

### Testen van Moderator en Admin

Voor het testen van de schrijfrechten gebruik ik geparametriseerde xUnit-tests.

Dezelfde test wordt uitgevoerd voor de rol Moderator en de rol Admin.

Hiervoor gebruik ik `[Theory]` in combinatie met `[InlineData]`:

```csharp
[Theory]
[InlineData(AppRoles.Admin)]
[InlineData(AppRoles.Moderator)]
```

De rol wordt als parameter meegegeven aan de testmethode en vervolgens gebruikt door de helper `LoginAsAsync`.

Deze helper maakt een tijdelijke gebruiker aan met `UserManager`, kent de gekozen rol toe en logt vervolgens in via de echte loginroute van de API.

De volgende testmethodes worden voor beide rollen uitgevoerd:

| Testmethode                              | Admin          | Moderator      |
| ---------------------------------------- | -------------- | -------------- |
| `Post_AuthorizedRole_ReturnsCreated`     | 201 Created    | 201 Created    |
| `Put_AuthorizedRole_ReturnsNoContent`    | 204 No Content | 204 No Content |
| `Delete_AuthorizedRole_ReturnsNoContent` | 204 No Content | 204 No Content |

Deze drie testmethodes staan zowel in de testklasse voor Projects als in de testklasse voor Blogposts.

Door gebruik te maken van `[Theory]` hoef ik dezelfde testcode niet voor iedere rol opnieuw te schrijven.

Hierdoor is het aantal testgevallen uitgebreid van 38 naar 44.

### Authenticatietests

De authenticatietests controleren:

- Registratie met geldige gegevens.
- Registratie met ongeldige gegevens.
- Registratie met een bestaand e-mailadres.
- Inloggen met juiste en verkeerde gegevens.
- Inloggen met een onbekende gebruiker.
- `/me` met en zonder aanmelding.
- Uitloggen en de toegang daarna.

Bij een geslaagde registratie wordt ook gecontroleerd of de gebruiker daadwerkelijk bestaat en de standaardrol Bezoeker heeft gekregen.

### Arrange, Act en Assert

Ik gebruik het AAA-principe om de tests overzichtelijk te houden.

- **Arrange:** testgegevens en benodigde onderdelen voorbereiden.
- **Act:** de actie uitvoeren, bijvoorbeeld een HTTP-request.
- **Assert:** controleren of de response en het resultaat kloppen.

Deze onderdelen zijn in de tests herkenbaar met `// Arrange`, `// Act` en `// Assert`.

### Aparte testdatabase

De tests gebruiken een afzonderlijke SQL Server-database:

`PortfolioWPFW_Test`

Hierdoor worden de gewone gegevens van de API niet gebruikt voor de tests.

De testconnectionstring wordt opgeslagen in .NET User Secrets onder:

`ConnectionStrings:TestConnection`

Stel deze in vanuit de map `backend/PortfolioWPFWApi`:

```powershell
dotnet user-secrets set "ConnectionStrings:TestConnection" "<JOUW_TEST_CONNECTIONSTRING>"
```

De testconnectionstring moet verwijzen naar de database `PortfolioWPFW_Test`.

De testdatabase moet vooraf bestaan en de benodigde EF Core-migrations bevatten.

De migrations kunnen worden toegepast op de testdatabase met:

```powershell
dotnet ef database update --connection "<JOUW_TEST_CONNECTIONSTRING>"
```

Gebruik hierbij de connectionstring van de testdatabase, niet die van de gewone ontwikkel-database.

De `ApiWebApplicationFactory` gebruikt de testconnectionstring in plaats van de normale databaseverbinding.

Er wordt gecontroleerd of de databasenaam daadwerkelijk `PortfolioWPFW_Test` is. Wanneer dit niet klopt, wordt de testconfiguratie gestopt.

De tests maken eigen testgegevens aan en verwijderen deze na afloop.

Voor testprojecten en testblogposts wordt een unieke prefix gebruikt. Ook worden tijdelijke gebruikersaccounts aangemaakt voor de authenticatie- en autorisatietests.

Hierdoor kunnen de testgegevens na afloop worden herkend en verwijderd.

### Tests uitvoeren

Stop eerst de handmatig gestarte API wanneer deze nog draait.

De integratietests starten zelf een testomgeving via `WebApplicationFactory`. Het is daarom niet nodig om de API vooraf handmatig te starten.

Voer vanuit de hoofdmap van de repository uit:

```powershell
dotnet test backend/PortfolioWPFWApi.sln
```

Wanneer je al in de map `backend` staat, gebruik je:

```powershell
dotnet test PortfolioWPFWApi.sln
```

Wanneer je in de map `backend/PortfolioWPFWApi` staat, gebruik je:

```powershell
dotnet test ..\PortfolioWPFWApi.sln
```

De tests kunnen ook vanuit JetBrains Rider worden uitgevoerd.

---

## Code coverage

Voor het meten van de code coverage gebruik ik `coverlet.collector`.

Tijdens het uitvoeren van de 44 xUnit-tests heb ik een coverage-rapport gegenereerd.

Vanuit de map `backend` kan dit met:

```powershell
dotnet test PortfolioWPFWApi.sln --collect:"XPlat Code Coverage"
```

Vanuit de map `backend/PortfolioWPFWApi` kan dit met:

```powershell
dotnet test ..\PortfolioWPFWApi.sln --collect:"XPlat Code Coverage"
```

Het rapport wordt opgeslagen onder `Tests/TestResults` als `coverage.cobertura.xml`.

### Coverlet / Cobertura

De coverage-meting van 28 november 2026, uitgevoerd met 44 tests, geeft de volgende resultaten:

| Onderdeel                               | Line coverage |
| --------------------------------------- | ------------: |
| Totale API-code, inclusief migrations   |        29,43% |
| API-code zonder gegenereerde migrations |        95,91% |
| ProjectsController                      |          100% |
| BlogpostsController                     |          100% |
| ProjectService                          |          100% |
| BlogpostService                         |          100% |
| AuthController                          |        89,66% |
| Program.cs                              |        89,55% |

De totale branch coverage is **80,43%**.

Hierbij zijn 37 van de 46 gemeten vertakkingen uitgevoerd.

### Onderbouwing van de coverage

De totale line coverage is relatief laag doordat de gegenereerde EF Core-migrations en de modelsnapshot worden meegenomen in de meting.

Het rapport bevat:

| Onderdeel                                | Regels |
| ---------------------------------------- | -----: |
| Totaal aantal uitvoerbare regels         |  1.274 |
| Uitgevoerde regels                       |    375 |
| Gegenereerde migrations en modelsnapshot |    883 |
| Overige uitvoerbare regels               |    391 |

De gegenereerde migrations worden tijdens de HTTP-tests niet uitgevoerd, omdat ik gebruikmaak van een bestaande testdatabase waarop de migrations al moeten zijn toegepast.

Wanneer ik de gegenereerde bestanden buiten de berekening laat, komt de line coverage uit op:

```text
375 / 391 × 100 = 95,91%
```

Dit percentage is herberekend op basis van het Cobertura-rapport. Het is dus geen resultaat van een afzonderlijke Coverlet-run met filtering.

De controllers en services voor Projects en Blogposts hebben allemaal 100% line coverage.

Dat betekent dat alle uitvoerbare regels in deze onderdelen tijdens de tests zijn geraakt. Het betekent niet automatisch dat iedere mogelijke invoer of situatie is getest.

Daarom controleren de tests ook statuscodes, responsegegevens en het effect van CRUD-bewerkingen.

### Vergelijking van de coverage

Na het toevoegen van de Moderator-tests is het aantal testgevallen uitgebreid van 38 naar 44.

| Onderdeel                          | Eerdere meting | Laatste meting |
| ---------------------------------- | -------------: | -------------: |
| Aantal tests                       |             38 |             44 |
| Totale line coverage               |         29,43% |         29,43% |
| Line coverage exclusief migrations |         95,91% |         95,91% |
| Branch coverage                    |         80,43% |         80,43% |

De percentages zijn gelijk gebleven doordat de nieuwe Moderator-tests dezelfde controller- en servicelogica uitvoeren als de bestaande Admin-tests.

De nieuwe tests controleren wel een extra autorisatiesituatie. Hierdoor wordt nu voor beide rollen automatisch gecontroleerd of POST, PUT en DELETE zijn toegestaan.

Dit laat zien dat het toevoegen van extra tests niet altijd betekent dat het coveragepercentage stijgt. Tests kunnen ook nuttig zijn doordat ze verschillende gebruikersrollen en situaties controleren.

### JetBrains Rider Test Coverage

Naast Coverlet heb ik eerder de ingebouwde .NET Test Coverage van JetBrains Rider gebruikt.

Deze eerdere meting, uitgevoerd voordat de zes Moderator-testgevallen werden toegevoegd, gaf de volgende resultaten:

| Onderdeel                     | Coverage |
| ----------------------------- | -------: |
| Totaal, inclusief testproject |      66% |
| API-project                   |      49% |
| Controllers                   |      93% |
| Services                      |     100% |
| DTO's                         |     100% |
| Data                          |     100% |
| Models                        |      93% |
| Program.cs                    |      90% |
| Testproject                   |      97% |
| Migrations                    |       0% |

De percentages van Rider zijn niet direct vergelijkbaar met die van Cobertura. Rider toont statement coverage en neemt in deze weergave ook het testproject mee. Cobertura rapporteert onder andere line coverage en branch coverage.

De meest recente coverage-meting is uitgevoerd met Coverlet en bevat alle 44 tests.

### Conclusie van de tests

Alle 44 xUnit-tests zijn geslaagd.

De tests controleren de CRUD-routes, authenticatie, autorisatie, ongeldige invoer en het effect van databasebewerkingen.

Zowel Moderator als Admin worden getest op het aanmaken, wijzigen en verwijderen van projecten en blogposts.

Daarnaast wordt gecontroleerd of anonieme gebruikers worden geweigerd bij schrijfacties en of een Bezoeker onvoldoende rechten heeft om een record aan te maken.

Met de coverage-rapporten kan ik onderbouwen welke onderdelen van de API worden uitgevoerd tijdens de tests en waarom de totale coverage lager is dan de dekking van de controllers en services.

De coverage geeft inzicht in welke code wordt uitgevoerd, maar is geen garantie dat alle mogelijke situaties zijn getest.

---

## Verdere ontwikkeling

De backend is bedoeld om later gekoppeld te worden aan mijn portfoliowebsite.

De volgende onderdelen kunnen nog worden toegevoegd:

- Blogreacties met moderatiemogelijkheden.
- Een beveiligde beheerroute voor het toekennen van rollen.
- Aanvullende tests voor geweigerde PUT- en DELETE-verzoeken als Bezoeker.
- Bescherming tegen CSRF-aanvallen bij cookie-gebaseerde schrijfacties.
- De koppeling met de React-frontend.
- Aanvullende CORS- en cookieconfiguratie wanneer de frontend vanaf een andere origin draait.
- Pagination voor grotere hoeveelheden gegevens.

De huidige opdracht richt zich op de backend. De React-frontend en deployment zijn nog niet uitgewerkt.

---

## Documentatie en bronnen

### Projectdocumentatie

- [GitHub-repository](https://github.com/TeunHSytrius/PortfolioWPFWApi)
- [Portfoliowebsite](https://github.com/TeunHSytrius/TeunHSytrius.github.io)
- [xUnit-testproject](backend/Tests)

### Technische documentatie

- [ASP.NET Core Web API](https://learn.microsoft.com/en-us/aspnet/core/web-api/?view=aspnetcore-10.0)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [EF Core Migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)
- [ASP.NET Core Identity](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity?view=aspnetcore-10.0)
- [Identity API authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-api-authorization?view=aspnetcore-10.0)
- [Role-based authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0)
- [.NET User Secrets](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets?view=aspnetcore-10.0)
- [xUnit en dotnet test](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)

---

**PortfolioWPFWApi**

HBO-ICT Software Engineering · De Haagse Hogeschool

Webprogrammeren Frameworks (WPFW)
