export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7516" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-751-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tobaccopreparationschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7516" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tobacco Preparation Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for factory-floor scheduling, crew management, and supply-chain coordination in a tobacco preparation and manufacturing practice governed by an ISCO-08 7516 actor-governor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tobacco-preparation-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewTaskRecord": "entityId",
  "TobaccoCrew": "entityId",
  "SupplyBatch": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-task": {
    "objectType": "CrewTaskRecord",
    "primaryKey": "entityId"
  },
  "complete-crew-task": {
    "objectType": "CrewTaskRecord",
    "primaryKey": "entityId"
  },
  "register-supply-batch": {
    "objectType": "SupplyBatch",
    "primaryKey": "entityId"
  },
  "dispatch-supply-batch": {
    "objectType": "SupplyBatch",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
