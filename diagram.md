```mermaid
classDiagram
    %% ==========================================
    %% ENTIDADE CENTRAL (Context & Bridge)
    %% ==========================================
    class Clericus {
        +String name
        +StatusVitae statusVitae
        +SacramentalGrade sacramentalGrade
        +Officium officium
        +liveDailyRule() void
        +ordainNext() void
        +performOffice() void
        +getIdentitySummary() String
    }

    %% ==========================================
    %% ENUMERATIONS (Domínios Predefinidos)
    %% ==========================================
    class RegulaType {
        <<enumeration>>
        REGULA_SANCTI_BENEDICTI
        CARTA_CARITATIS
        REGULA_SANCTI_AUGUSTINI
        CONSUETUDINES_CARTUSIAE
    }

    class MinorOrderType {
        <<enumeration>>
        OSTIARIUS
        LECTOR
        EXORCISTA
        ACOLYTHUS
    }

    class SacredOrderType {
        <<enumeration>>
        SUBDIACONUS
        DIACONUS
        PRESBYTER
    }

    class OfficiumTitle {
        <<enumeration>>
        ABBAS
        PRIOR
        CELLERARIUS
        SACRISTA
        DECANUS
        PRAECENTOR
        CANCELLARIUS
        THESAURARIUS
        EPISCOPUS
        ARCHIDIACONUS
        DECANUS_RURALIS
        RECTOR
        VICARIUS_PERPETUUS
    }

    %% ==========================================
    %% 1. STRATEGY: Way of Life (Status Vitae)
    %% ==========================================
    class StatusVitae {
        <<interface>>
        +observeRule(Clericus holder) void
        +getAffiliation() String
    }
    class VitaSaecularis {
        +String residence
        +observeRule(Clericus holder) void
        +getAffiliation() String
    }
    class VitaRegularis {
        +RegulaType rule
        +OrdoReligiosus order
        +observeRule(Clericus holder) void
        +getAffiliation() String
    }

    %% ==========================================
    %% 2. ABSTRACT FACTORY: Religious Orders
    %% ==========================================
    class OrdoReligiosus {
        +String name
        +OrderFactory factory
        +VitaRegularis[] members
        +professMember(Clericus candidate) void
        +foundHouse(String houseName, OfficiumTitle headTitle) MonasticOffice
    }
    class OrderFactory {
        <<interface>>
        +createVitaRegularis(OrdoReligiosus order) VitaRegularis
        +createMonasticOffice(OfficiumTitle title, String houseName) MonasticOffice
        +createAuthority() MonasticAuthority
    }
    class BenedictineFactory {
        +createVitaRegularis(OrdoReligiosus order) VitaRegularis
        +createMonasticOffice(OfficiumTitle title, String houseName) MonasticOffice
        +createAuthority() MonasticAuthority
    }
    class CistercianFactory {
        +createVitaRegularis(OrdoReligiosus order) VitaRegularis
        +createMonasticOffice(OfficiumTitle title, String houseName) MonasticOffice
        +createAuthority() MonasticAuthority
    }
    class AugustinianFactory {
        +createVitaRegularis(OrdoReligiosus order) VitaRegularis
        +createMonasticOffice(OfficiumTitle title, String houseName) MonasticOffice
        +createAuthority() MonasticAuthority
    }

    %% ==========================================
    %% 3. STATE: Sacramental Grade
    %% ==========================================
    class SacramentalGrade {
        <<interface>>
        +boolean celibacyRequired
        +canCelebrateMass() boolean
        +getGradeName() String
        +ordain(Clericus holder) void
    }
    class Tonsura {
        +boolean celibacyRequired
        +canCelebrateMass() boolean
        +getGradeName() String
        +ordain(Clericus holder) void
    }
    class OrdoMinor {
        +boolean celibacyRequired
        +MinorOrderType liturgicalFunction
        +canCelebrateMass() boolean
        +getGradeName() String
        +ordain(Clericus holder) void
    }
    class OrdoSacer {
        +boolean celibacyRequired
        +SacredOrderType sacredGrade
        +canCelebrateMass() boolean
        +getGradeName() String
        +ordain(Clericus holder) void
    }

    %% ==========================================
    %% 4. BRIDGE + COMPOSITE: Officium
    %% ==========================================
    class Officium {
        <<abstract>>
        +OfficiumTitle title
        +Authority authority
        +administer(Clericus holder)* void
        +formatActionLog(Clericus holder, String action) String
    }
    class MonasticOffice {
        +String monasteryName
        +int estatesCount
        +manageObedientiaries() String
        +administer(Clericus holder) void
    }
    class CapitularOffice {
        +String cathedralName
        +int prebendMarks
        +governChoirAndSchool() String
        +administer(Clericus holder) void
    }
    class ParochialOffice {
        +String parishName
        +int glebeAcres
        +int titheSheaves
        +performCuraAnimarum(Clericus holder) boolean
        +administer(Clericus holder) void
    }
    class DiocesanOffice {
        +String territoryName
        +Officium[] subordinates
        +addSubordinate(Officium office) void
        +conductVisitation(Clericus holder) String
        +administer(Clericus holder) void
    }

    %% ==========================================
    %% 5. CHAIN OF RESPONSIBILITY: Authority
    %% ==========================================
    class Authority {
        <<abstract>>
        +String jurisdictionName
        +Authority superior
        +handleCase(Clericus actor, String caseType)* void
        +escalate(Clericus actor, String caseType) void
    }
    class ArchidiaconalAuthority {
        +int synodalFeePence
        +handleCase(Clericus actor, String caseType) void
    }
    class MonasticAuthority {
        +boolean exemptFromBishop
        +handleCase(Clericus actor, String caseType) void
    }
    class EpiscopalAuthority {
        +String dioceseName
        +handleCase(Clericus actor, String caseType) void
    }
    class RoyalAuthority {
        +String crownRealm
        +handleCase(Clericus actor, String caseType) void
    }
    class PapalAuthority {
        +String curiaLocation
        +handleCase(Clericus actor, String caseType) void
    }

    %% ==========================================
    %% RELACIONAMENTOS UML
    %% ==========================================
    %% Agregações e Pontes a partir de Clericus
    Clericus o-- StatusVitae : Strategy
    Clericus o-- SacramentalGrade : State
    Clericus o-- Officium : Bridge

    %% Implementações de StatusVitae e Setor de Ordens
    StatusVitae <|.. VitaSaecularis
    StatusVitae <|.. VitaRegularis
    VitaRegularis --> RegulaType : uses
    OrdoReligiosus o-- VitaRegularis : members (0..*)
    VitaRegularis --> OrdoReligiosus : belongsTo
    OrdoReligiosus --> OrderFactory : uses

    OrderFactory <|.. BenedictineFactory
    OrderFactory <|.. CistercianFactory
    OrderFactory <|.. AugustinianFactory
    OrderFactory ..> VitaRegularis : creates
    OrderFactory ..> MonasticOffice : creates
    OrderFactory ..> MonasticAuthority : creates

    %% Implementações de SacramentalGrade
    SacramentalGrade <|.. Tonsura
    SacramentalGrade <|.. OrdoMinor
    SacramentalGrade <|.. OrdoSacer
    OrdoMinor --> MinorOrderType : uses
    OrdoSacer --> SacredOrderType : uses

    %% Heranças, Composite e Enums de Officium
    Officium --> OfficiumTitle : uses
    Officium <|-- MonasticOffice
    Officium <|-- CapitularOffice
    Officium <|-- ParochialOffice
    Officium <|-- DiocesanOffice
    DiocesanOffice o-- Officium : Composite (subordinates)

    %% Conexão Officium -> Authority e Cadeia de Autoridade
    Officium --> Authority : answersTo
    Authority <|-- ArchidiaconalAuthority
    Authority <|-- MonasticAuthority
    Authority <|-- EpiscopalAuthority
    Authority <|-- RoyalAuthority
    Authority <|-- PapalAuthority
    Authority --> Authority : superior (Chain)

    %% Dependências de Execução e Log (Inspects
```