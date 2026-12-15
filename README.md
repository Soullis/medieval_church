# Medieval Church — Ecclesiastical Hierarchy & Canon Law Simulation

[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![UML](https://img.shields.io/badge/UML_Model-28_Classes_%7C_32_Relations-black)](#uml-class-diagram)
[![Design Patterns](https://img.shields.io/badge/GoF_Patterns-7_Patterns-4B5563)](#design-patterns)
[![Era](https://img.shields.io/badge/Historical_Setting-12th_Century_Christendom-8B4513)](#historical--literary-inspirations)

An object-oriented domain model and simulation of the **12th-century Western ecclesiastical hierarchy** (c. 1100–1200), modeling the interplay between clerical status, sacramental ordination, monastic orders, church offices, and overlapping judicial authorities in High Medieval Christendom.

---

## Table of Contents

- [Historical & Literary Inspirations](#historical--literary-inspirations)
- [Domain Architecture](#domain-architecture)
- [Design Patterns](#design-patterns)
- [UML Class Diagram](#uml-class-diagram)
- [Project Structure & Setup](#project-structure--setup)

---

## Historical & Literary Inspirations

During the High Middle Ages—particularly in **12th-century Anglo-Norman England**—the Church operated as a multi-layered spiritual, economic, and judicial institution. Rather than a single linear chain of command, a medieval cleric's identity and power were shaped by four orthogonal dimensions: **way of life**, **sacramental rank**, **institutional office**, and **legal jurisdiction**.

1. **Ken Follett’s *Kingsbridge* Series (*The Pillars of the Earth* & *The Evening and the Morning*)**
   - Captures the institutional tensions between **monastic priories** (such as a Benedictine priory managing estates and obedientiaries), **secular cathedral chapters**, **rural parishes**, and **episcopal palaces**.
   - Models real historical frictions depicted in the novels: monastic exemption from local bishoprics (`exemptFromBishop`), competition over tithes and glebe revenues (`glebeAcres`, `titheSheaves`), and jurisdictional clashes between **Episcopal**, **Royal**, and **Papal** courts.

2. **12th-Century Canon Law & the Gregorian Reform**
   - **Secular vs. Regular Clergy (*Clerus Saecularis* vs. *Clerus Regularis*)**: Distinguishes secular clerics living in the world (*in saeculo*) under diocesan administration from regular clerics bound by communal vows and a written *Regula*.
   - **Canonical Ordination & Clerical Celibacy**: Reflects post-Gregorian reforms codified in Gratian’s *Decretum* (c. 1140), where entry via **Tonsure** leads through the four **Minor Orders** (*Ostiarius*, *Lector*, *Exorcista*, *Acolythus*) into the three **Sacred/Major Orders** (*Subdiaconus*, *Diaconus*, *Presbyter*), enforcing mandatory celibacy and granting the faculty to celebrate Mass.

3. **High Medieval Monastic Renewal**
   - **Benedictines** (*Regula Sancti Benedicti*): Traditional cenobitic monasticism centered on liturgical prayer, stability, and abbatial governance (*Abbas*, *Prior*, *Cellerarius*).
   - **Cistercians** (*Carta Caritatis*): The 12th-century reform movement emphasizing strict austerity, manual labor, and uniform observance across daughter houses.
   - **Augustinian Canons** (*Regula Sancti Augustini*): Canons regular combining communal monastic discipline with active pastoral ministry (*cura animarum*).
   - **Carthusians** (*Consuetudines Cartusiae*): Semi-eremitic contemplative monasticism represented within the rule domain (`RegulaType`).

---

## Domain Architecture

The model comprises **28 classifiers** (2 classes, 2 abstract classes, 3 interfaces, 17 concrete subclasses, and 4 enumerations) connected by **32 UML relationships**:

| Module | Classifiers | Responsibility |
| :--- | :--- | :--- |
| **Central Entity** | `Clericus` | Represents an individual cleric, delegating daily life, ordination, and office execution to composed strategies. |
| **Way of Life** | `StatusVitae`, `VitaSaecularis`, `VitaRegularis` | Models secular residence versus monastic profession under a canonical `RegulaType`. |
| **Religious Orders** | `OrdoReligiosus`, `OrderFactory`, `BenedictineFactory`, `CistercianFactory`, `AugustinianFactory` | Encapsulates monastic orders, member profession, house foundation, and order-specific object creation. |
| **Sacramental Grade** | `SacramentalGrade`, `Tonsura`, `OrdoMinor`, `OrdoSacer` | Tracks canonical progression, celibacy obligations, Mass celebration faculties, and liturgical ranks. |
| **Ecclesiastical Office** | `Officium`, `MonasticOffice`, `CapitularOffice`, `ParochialOffice`, `DiocesanOffice` | Models benefices, endowments (estates, prebends, glebe, tithes), pastoral care, and diocesan visitations. |
| **Jurisdictional Authority** | `Authority`, `ArchidiaconalAuthority`, `MonasticAuthority`, `EpiscopalAuthority`, `RoyalAuthority`, `PapalAuthority` | Models ecclesiastical and temporal courts, case adjudication, monastic exemptions, and appeals. |
| **Domain Enumerations** | `RegulaType`, `MinorOrderType`, `SacredOrderType`, `OfficiumTitle` | Defines canonical rules, minor/major liturgical grades, and medieval ecclesiastical titles. |

---

## Design Patterns

To avoid a combinatorial explosion of subclasses (such as `BenedictineAbbotPresbyter` or `SecularArchdeaconDeacon`), the architecture applies **seven Gang of Four (GoF) design patterns**:

### 1. Strategy Pattern (`Clericus` $\rightarrow$ `StatusVitae`, `SacramentalGrade`, `Officium`)
- **Context:** `Clericus` aggregates three interchangeable behavioral interfaces (`statusVitae`, `sacramentalGrade`, and `officium`).
- **Benefit:** Any cleric can transition between a secular and regular way of life, advance in sacramental rank, or be appointed to a new office at runtime without altering their core identity.

### 2. State Pattern (`SacramentalGrade` Ordination Lifecycle)
- **Context:** `Clericus.ordainNext()` delegates state transitions to `SacramentalGrade.ordain(holder: Clericus)`.
- **Benefit:** Encapsulates canonical progression rules across `Tonsura` $\rightarrow$ `OrdoMinor` (*Ostiarius* $\rightarrow$ *Lector* $\rightarrow$ *Exorcista* $\rightarrow$ *Acolythus*) $\rightarrow$ `OrdoSacer` (*Subdiaconus* $\rightarrow$ *Diaconus* $\rightarrow$ *Presbyter*), dynamically updating `celibacyRequired` and `canCelebrateMass()`.

### 3. Abstract Factory Pattern (`OrderFactory` & `OrdoReligiosus`)
- **Creator:** `OrderFactory` declares factory methods (`createVitaRegularis`, `createMonasticOffice`, `createAuthority`).
- **Concrete Factories:** `BenedictineFactory`, `CistercianFactory`, and `AugustinianFactory`.
- **Benefit:** Guarantees that when `OrdoReligiosus` professes a candidate (`professMember`) or founds a religious house (`foundHouse`), the resulting `VitaRegularis`, `MonasticOffice`, and `MonasticAuthority` share coherent rule observances and exemption privileges.

### 4. Composite Pattern (`DiocesanOffice` $\leftrightarrow$ `Officium`)
- **Component & Composite:** `DiocesanOffice` inherits from `Officium` while aggregating child offices (`subordinates: Officium[*]`) via `addSubordinate(office: Officium)`.
- **Benefit:** Allows a bishop or rural dean to govern and conduct canonical visitations (`conductVisitation`) uniformly across individual parishes (`ParochialOffice`), cathedral chapters (`CapitularOffice`), and nested sub-territories.

### 5. Chain of Responsibility Pattern (`Authority` Appeal Hierarchy)
- **Handler:** `Authority` defines `handleCase(actor, caseType)` and `escalate(actor, caseType)` alongside a recursive reference `superior: Authority [0..1]`.
- **Benefit:** Legal, moral, or property disputes are adjudicated locally (e.g., `ArchidiaconalAuthority` or `MonasticAuthority`) or escalated upward through `EpiscopalAuthority`, `RoyalAuthority`, and `PapalAuthority` (Rome/Curia).

### 6. Bridge Pattern (`Officium` $\rightarrow$ `Authority`)
- **Abstraction & Implementation:** Decouples institutional offices (`Officium` hierarchy) from the judicial court holding jurisdiction over them (`Authority` hierarchy).
- **Benefit:** A `MonasticOffice` can be linked either to an exempt `MonasticAuthority` or to an `EpiscopalAuthority`, and a `ParochialOffice` can answer to an `ArchidiaconalAuthority` or `EpiscopalAuthority` independently.

### 7. Template Method Pattern (`Officium` & `Authority`)
- **Base Templates:** `Officium.formatActionLog()` standardizes institutional logging around the abstract primitive `administer()`, while `Authority.escalate()` standardizes upward appeal routing around the abstract `handleCase()` hook.

---

## UML Class Diagram

The complete UML class diagram preserves all **28 classes/interfaces/enumerations** and **32 relationships**:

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
        +conductVisitation(): String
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
    Clericus o--> "0..1" Officium : officium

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

    Officium --> "0..1" Authority : authority
    Authority <|-- ArchidiaconalAuthority
    Authority <|-- MonasticAuthority
    Authority <|-- EpiscopalAuthority
    Authority <|-- RoyalAuthority
    Authority <|-- PapalAuthority
    Authority --> "0..1" Authority : superior
```

---

## Project Structure & Setup

### Directory Overview

```text
medieval_church/
├── src/
│   ├── Clericus.ts                    # Central entity orchestrating strategies and lifecycle
│   ├── main.ts                        # Simulation entry point & historical scenarios
│   ├── StatusVitae.ts                 # Way-of-life interface
│   ├── VitaSaecularis.ts
│   ├── VitaRegularis.ts
│   ├── SacramentalGrade.ts            # Sacramental-grade interface
│   ├── Tonsura.ts
│   ├── OrdoMinor.ts
│   ├── OrdoSacer.ts
│   ├── Officium.ts                    # Ecclesiastical-office hierarchy
│   ├── MonasticOffice.ts
│   ├── CapitularOffice.ts
│   ├── ParochialOffice.ts
│   ├── DiocesanOffice.ts
│   ├── Authority.ts                   # Jurisdiction hierarchy
│   └── *.ts                           # Enums, orders, factories, and concrete authorities
├── dist/               # Generated JavaScript and declaration output
├── package.json
└── tsconfig.json
```

### Running the Simulation

```bash
# Clone the repository
git clone https://github.com/Soullis/medieval_church.git
cd medieval_church

# Install dependencies
npm install

# Compile and run the TypeScript simulation
npx tsc -p tsconfig.json
node dist/main.js
```