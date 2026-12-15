export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8142" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-814-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.plasticproductsschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8142" as const;
export const ONTOLOGY_DISPLAY_NAME = "Plastic Products Machine Operator Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 8142 plastic products machine operators covering plant scheduling, crew coordination, and logistics alignment under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/plastic-products-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlasticCrewMember": "entityId",
  "MoldingLine": "entityId",
  "ProductionTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "CoordinationAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-line": {
    "objectType": "PlasticCrewMember",
    "primaryKey": "entityId"
  },
  "schedule-production-task": {
    "objectType": "ProductionTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "trigger-advisor-run": {
    "objectType": "CoordinationAdvisor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
