```mermaid
classDiagram
    %% ==========================================
    %% ENTIDADE CENTRAL
    %% ==========================================
    class Clericus {
        +name: String
        +liveDailyRule(): void
        +ordainNext(): void
        +performOffice(): void
        +getIdentitySummary(): String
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
    %% Way of Life (Status Vitae)
    %% ==========================================
    class StatusVitae {
        <<interface>>
        +observeRule(holder: Clericus): void
        +getAffiliation(): String
    }
    class VitaSaecularis {
        +residence: String
        +observeRule(holder: Clericus): void
        +getAffiliation(): String
    }
    class VitaRegularis {
        +observeRule(holder: Clericus): void
        +getAffiliation(): String
    }

    %% ==========================================
    %% Religious Orders
    %% ==========================================
    class OrdoReligiosus {
        +name: String
        +professMember(candidate: Clericus): void
        +foundHouse(houseName: String, headTitle: OfficiumTitle): MonasticOffice
    }
    class OrderFactory {
        <<interface>>
        +createVitaRegularis(order: OrdoReligiosus): VitaRegularis
        +createMonasticOffice(title: OfficiumTitle, houseName: String): MonasticOffice
        +createAuthority(): MonasticAuthority
    }
    class BenedictineFactory {
        +createVitaRegularis(order: OrdoReligiosus): VitaRegularis
        +createMonasticOffice(title: OfficiumTitle, houseName: String): MonasticOffice
        +createAuthority(): MonasticAuthority
    }
    class CistercianFactory {
        +createVitaRegularis(order: OrdoReligiosus): VitaRegularis
        +createMonasticOffice(title: OfficiumTitle, houseName: String): MonasticOffice
        +createAuthority(): MonasticAuthority
    }
    class AugustinianFactory {
        +createVitaRegularis(order: OrdoReligiosus): VitaRegularis
        +createMonasticOffice(title: OfficiumTitle, houseName: String): MonasticOffice
        +createAuthority(): MonasticAuthority
    }

    %% ==========================================
    %% Sacramental Grade
    %% ==========================================
    class SacramentalGrade {
        <<interface>>
        +celibacyRequired: boolean
        +canCelebrateMass(): boolean
        +getGradeName(): String
        +ordain(holder: Clericus): void
    }
    class Tonsura {
        +celibacyRequired: boolean
        +canCelebrateMass(): boolean
        +getGradeName(): String
        +ordain(holder: Clericus): void
    }
    class OrdoMinor {
        +celibacyRequired: boolean
        +canCelebrateMass(): boolean
        +getGradeName(): String
        +ordain(holder: Clericus): void
    }
    class OrdoSacer {
        +celibacyRequired: boolean
        +canCelebrateMass(): boolean
        +getGradeName(): String
        +ordain(holder: Clericus): void
    }

    %% ==========================================
    %% Officium
    %% ==========================================
    class Officium {
        <<abstract>>
        +administer(holder: Clericus)*: void
        +formatActionLog(holder: Clericus, action: String): String
    }
    class MonasticOffice {
        +monasteryName: String
        +estatesCount: int
        +manageObedientiaries(): String
        +administer(holder: Clericus): void
    }
    class CapitularOffice {
        +cathedralName: String
        +prebendMarks: int
        +governChoirAndSchool(): String
        +administer(holder: Clericus): void
    }
    class ParochialOffice {
        +parishName: String
        +glebeAcres: int
        +titheSheaves: int
        +performCuraAnimarum(holder: Clericus): boolean
        +administer(holder: Clericus): void
    }
    class DiocesanOffice {
        +territoryName: String
        +addSubordinate(office: Officium): void
        +conductVisitation(holder: Clericus): String
        +administer(holder: Clericus): void
    }

    %% ==========================================
    %% Authority
    %% ==========================================
    class Authority {
        <<abstract>>
        +jurisdictionName: String
        +handleCase(actor: Clericus, caseType: String)*: void
        +escalate(actor: Clericus, caseType: String): void
    }
    class ArchidiaconalAuthority {
        +synodalFeePence: int
        +handleCase(actor: Clericus, caseType: String): void
    }
    class MonasticAuthority {
        +exemptFromBishop: boolean
        +handleCase(actor: Clericus, caseType: String): void
    }
    class EpiscopalAuthority {
        +dioceseName: String
        +handleCase(actor: Clericus, caseType: String): void
    }
    class RoyalAuthority {
        +crownRealm: String
        +handleCase(actor: Clericus, caseType: String): void
    }
    class PapalAuthority {
        +curiaLocation: String
        +handleCase(actor: Clericus, caseType: String): void
    }

    %% ==========================================
    %% RELACIONAMENTOS UML
    %% ==========================================
    Clericus o--> "1" StatusVitae : statusVitae
    Clericus o--> "1" SacramentalGrade : sacramentalGrade
    Clericus o--> "1" Officium : officium

    StatusVitae <|.. VitaSaecularis
    StatusVitae <|.. VitaRegularis
    VitaRegularis --> "1" RegulaType : rule
    OrdoReligiosus "1 order" o-- "0..* members" VitaRegularis
    OrdoReligiosus --> "1" OrderFactory : factory

    OrderFactory <|.. BenedictineFactory
    OrderFactory <|.. CistercianFactory
    OrderFactory <|.. AugustinianFactory
    OrderFactory ..> VitaRegularis
    OrderFactory ..> MonasticOffice
    OrderFactory ..> MonasticAuthority

    SacramentalGrade <|.. Tonsura
    SacramentalGrade <|.. OrdoMinor
    SacramentalGrade <|.. OrdoSacer
    OrdoMinor --> "1" MinorOrderType : liturgicalFunction
    OrdoSacer --> "1" SacredOrderType : sacredGrade

    Officium --> "1" OfficiumTitle : title
    Officium <|-- MonasticOffice
    Officium <|-- CapitularOffice
    Officium <|-- ParochialOffice
    Officium <|-- DiocesanOffice
    DiocesanOffice o--> "*" Officium : subordinates

    Officium --> "1" Authority : authority
    Authority <|-- ArchidiaconalAuthority
    Authority <|-- MonasticAuthority
    Authority <|-- EpiscopalAuthority
    Authority <|-- RoyalAuthority
    Authority <|-- PapalAuthority
    Authority --> "0..1" Authority : superior
```[cite: 35, 45, 56, 63, 81, 86, 101, 528, 592, 598, 613]