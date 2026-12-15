export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0146" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-014-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.poultryfarmoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0146" as const;
export const ONTOLOGY_DISPLAY_NAME = "Poultry Farm Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISIC Rev. 4 0146 poultry-raising operations covering flock records, facility management, veterinary scheduling, and supply procurement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/poultry-farm-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlockRecord": "entityId",
  "PoultryFacility": "entityId",
  "VeterinaryAppointment": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "OperationPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-flock": {
    "objectType": "FlockRecord",
    "primaryKey": "entityId"
  },
  "update-mortality-rate": {
    "objectType": "FlockRecord",
    "primaryKey": "entityId"
  },
  "schedule-vet-appointment": {
    "objectType": "VeterinaryAppointment",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "advance-operation-phase": {
    "objectType": "OperationPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
