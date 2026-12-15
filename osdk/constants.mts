export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3811" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-381-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nonhazardouswastecollection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3811" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 3811 Non-Hazardous Waste Collection" as const;
export const ONTOLOGY_SUMMARY = "Ontology for municipal and commercial non-hazardous waste collection dispatch, routing, manifesting, and reporting operations governed by hazard-classification and facility-permit-capacity policies." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/non-hazardous-waste-collection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionRequest": "requestId",
  "CollectionManifest": "manifestId",
  "FacilityPermit": "permitId",
  "CollectionRoute": "routeId",
  "OperatorReport": "reportId",
  "HazardClassificationRecord": "classificationId"
} as const;
export const ACTION_BINDINGS = {
  "submit-collection-request": {
    "objectType": "CollectionRequest",
    "primaryKey": "requestId"
  },
  "schedule-collection-route": {
    "objectType": "CollectionRoute",
    "primaryKey": "routeId"
  },
  "record-collection-manifest": {
    "objectType": "CollectionManifest",
    "primaryKey": "manifestId"
  },
  "evaluate-hazard-classification": {
    "objectType": "HazardClassificationRecord",
    "primaryKey": "classificationId"
  },
  "generate-operator-report": {
    "objectType": "OperatorReport",
    "primaryKey": "reportId"
  },
  "verify-facility-permit-capacity": {
    "objectType": "FacilityPermit",
    "primaryKey": "permitId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
