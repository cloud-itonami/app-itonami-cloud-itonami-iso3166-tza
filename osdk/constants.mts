export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tza" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tzamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tza" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tanzania Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Tanzania's public-sector market-entry, procurement compliance, and national cultural heritage catalog governance under ISO 3166 TZA." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tza-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CountryComplianceRecord": "entityId",
  "MarketEntryPhase": "entityId",
  "ProcurementStatuteEntry": "entityId",
  "NationalCultureItem": "entityId",
  "MarketEntryRegistryEntry": "entityId",
  "ComplianceAuditLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statute-provenance": {
    "objectType": "ProcurementStatuteEntry",
    "primaryKey": "entityId"
  },
  "advance-registry-phase": {
    "objectType": "MarketEntryRegistryEntry",
    "primaryKey": "entityId"
  },
  "flag-culture-item-no-spec-basis": {
    "objectType": "NationalCultureItem",
    "primaryKey": "entityId"
  },
  "record-governor-ruling": {
    "objectType": "ComplianceAuditLedger",
    "primaryKey": "entityId"
  },
  "activate-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
