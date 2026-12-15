import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tza under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCountryComplianceRecord = defineObject({
  apiName: "CountryComplianceRecord",
  displayName: "Country Compliance Record",
  pluralDisplayName: "Country Compliance Records",
  description: "Top-level compliance record for Tanzania (TZA) as an ISO 3166 country entity, tracking market-entry eligibility and procurement statute adherence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    countryName: str(),
    swahiliName: str(),
    complianceStatus: str(),
    lastAuditTimestamp: ts(),
    isFlagshipRepo: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the public-sector market-entry pipeline, governed by the market-entry-compliance governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    governorPolicyRef: str(),
    activatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementStatuteEntry = defineObject({
  apiName: "ProcurementStatuteEntry",
  displayName: "Procurement Statute Entry",
  pluralDisplayName: "Procurement Statute Entrys",
  description: "A single statute or regulation entry in the Tanzania procurement compliance catalog, with provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    statuteTitle: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNationalCultureItem = defineObject({
  apiName: "NationalCultureItem",
  displayName: "National Culture Catalog Item",
  pluralDisplayName: "National Culture Catalog Items",
  description: "An item in the Tanzania national regional-culture catalog (dishes, crafts, festivals, heritage sites) with strict provenance discipline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemCategory: str(),
    itemName: str(),
    swahiliName: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    hasSpecBasis: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistryEntry = defineObject({
  apiName: "MarketEntryRegistryEntry",
  displayName: "Market-Entry Registry Entry",
  pluralDisplayName: "Market-Entry Registry Entrys",
  description: "An entity registered in the Tanzania public-sector market-entry registry, tracked through the registry lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryId: str(),
    entrantName: str(),
    registrationDate: ts(),
    currentPhaseCode: str(),
    taxVerificationStatus: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditLedger = defineObject({
  apiName: "ComplianceAuditLedger",
  displayName: "Compliance Audit Ledger",
  pluralDisplayName: "Compliance Audit Ledgers",
  description: "An immutable audit ledger entry recording compliance decisions, governor rulings, and phase transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditId: str(),
    decisionType: str(),
    governorRuling: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    relatedEntityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCountryHasMarketEntryPhases = defineLink({
  apiName: "countryHasMarketEntryPhases",
  one: {
    object: objCountryComplianceRecord,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "countryRecord",
      displayName: "countryRecord",
      pluralDisplayName: "countryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryHasStatuteEntries = defineLink({
  apiName: "countryHasStatuteEntries",
  one: {
    object: objCountryComplianceRecord,
    metadata: {
      apiName: "statuteEntries",
      displayName: "statuteEntries",
      pluralDisplayName: "statuteEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementStatuteEntry,
    metadata: {
      apiName: "countryRecord",
      displayName: "countryRecord",
      pluralDisplayName: "countryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryHasCultureItems = defineLink({
  apiName: "countryHasCultureItems",
  one: {
    object: objCountryComplianceRecord,
    metadata: {
      apiName: "cultureItems",
      displayName: "cultureItems",
      pluralDisplayName: "cultureItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNationalCultureItem,
    metadata: {
      apiName: "countryRecord",
      displayName: "countryRecord",
      pluralDisplayName: "countryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryInPhase = defineLink({
  apiName: "registryEntryInPhase",
  one: {
    object: objMarketEntryRegistryEntry,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerForRegistryEntry = defineLink({
  apiName: "auditLedgerForRegistryEntry",
  one: {
    object: objComplianceAuditLedger,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistryEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStatuteProvenance = defineCreateObjectAction({
  objectType: objProcurementStatuteEntry,
  apiName: "verify-statute-provenance",
  displayName: "Verify Statute Provenance",
  description: "Re-fetches the source URL for a statute entry and confirms the summary matches the cited source content.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteCode: reqStr(),
    statuteTitle: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRegistryPhase = defineCreateObjectAction({
  objectType: objMarketEntryRegistryEntry,
  apiName: "advance-registry-phase",
  displayName: "Advance Registry Phase",
  description: "Transitions a market entrant to the next phase in the market-entry pipeline, subject to governor policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryId: reqStr(),
    entrantName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCultureItemNoSpecBasis = defineCreateObjectAction({
  objectType: objNationalCultureItem,
  apiName: "flag-culture-item-no-spec-basis",
  displayName: "Flag Culture Item Without Spec-Basis",
  description: "Marks a culture catalog item as lacking spec-basis, preventing it from being used in downstream compliance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemCategory: reqStr(),
    itemName: reqStr(),
    swahiliName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorRuling = defineCreateObjectAction({
  objectType: objComplianceAuditLedger,
  apiName: "record-governor-ruling",
  displayName: "Record Governor Ruling",
  description: "Appends an immutable audit ledger entry capturing a governor decision or ruling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditId: reqStr(),
    decisionType: reqStr(),
    governorRuling: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "activate-market-entry-phase",
  displayName: "Activate Market-Entry Phase",
  description: "Activates a phase in the market-entry pipeline and records the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseLabel: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
