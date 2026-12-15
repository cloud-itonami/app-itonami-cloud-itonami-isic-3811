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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3811 under ADR-2608130100 and ADR-0093.",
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

export const objCollectionRequest = defineObject({
  apiName: "CollectionRequest",
  displayName: "Collection Request",
  pluralDisplayName: "Collection Requests",
  description: "An intake request for non-hazardous waste pickup submitted by a commercial or municipal entity.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    submittedAt: ts(),
    wasteVolumeEstimate: dbl(),
    wasteCategoryCode: str(),
    isHazardous: bool(),
    pickupAddress: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionManifest = defineObject({
  apiName: "CollectionManifest",
  displayName: "Collection Manifest",
  pluralDisplayName: "Collection Manifests",
  description: "An auditable record of a completed waste collection event including weight, route, and verification data.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    collectedAt: ts(),
    actualWeightKg: dbl(),
    routeId: str(),
    verifiedByOperator: bool(),
    notes: str(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityPermit = defineObject({
  apiName: "FacilityPermit",
  displayName: "Facility Permit",
  pluralDisplayName: "Facility Permits",
  description: "A regulatory permit governing a processing or disposal facility's permitted intake capacity and waste categories.",
  primaryKeyPropertyApiName: "permitId",
  titlePropertyApiName: "permitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    permitId: str(),
    facilityName: str(),
    dailyCapacityTons: dbl(),
    permittedCategories: str(),
    validFrom: ts(),
    validUntil: ts(),
    isActive: bool(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRoute = defineObject({
  apiName: "CollectionRoute",
  displayName: "Collection Route",
  pluralDisplayName: "Collection Routes",
  description: "A planned or executed route for collecting non-hazardous waste from multiple pickup points.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    plannedAt: ts(),
    estimatedDurationMinutes: int(),
    assignedVehicleId: str(),
    stopCount: int(),
    status: str(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorReport = defineObject({
  apiName: "OperatorReport",
  displayName: "Operator Report",
  pluralDisplayName: "Operator Reports",
  description: "A generated report summarizing collection operations, volumes, and compliance metrics for a reporting period.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    generatedAt: ts(),
    periodStart: ts(),
    periodEnd: ts(),
    totalCollections: int(),
    totalVolumeCubicMeters: dbl(),
    complianceScore: dbl(),
    permitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardClassificationRecord = defineObject({
  apiName: "HazardClassificationRecord",
  displayName: "Hazard Classification Record",
  pluralDisplayName: "Hazard Classification Records",
  description: "An immutable audit record of hazard classification decisions made during the intake and governance pipeline.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    evaluatedAt: ts(),
    inputCategoryCode: str(),
    classificationResult: str(),
    governorCheckPassed: bool(),
    evaluatorId: str(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestHasManifest = defineLink({
  apiName: "requestHasManifest",
  one: {
    object: objCollectionRequest,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionManifest,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkManifestAssignedToRoute = defineLink({
  apiName: "manifestAssignedToRoute",
  one: {
    object: objCollectionManifest,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "manifestEntries",
      displayName: "manifestEntries",
      pluralDisplayName: "manifestEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkRouteServesFacility = defineLink({
  apiName: "routeServesFacility",
  one: {
    object: objCollectionRoute,
    metadata: {
      apiName: "facilities",
      displayName: "facilities",
      pluralDisplayName: "facilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityPermit,
    metadata: {
      apiName: "servedRoutes",
      displayName: "servedRoutes",
      pluralDisplayName: "servedRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkRequestEvaluatedForHazard = defineLink({
  apiName: "requestEvaluatedForHazard",
  one: {
    object: objCollectionRequest,
    metadata: {
      apiName: "classificationRecords",
      displayName: "classificationRecords",
      pluralDisplayName: "classificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardClassificationRecord,
    metadata: {
      apiName: "evaluatedRequest",
      displayName: "evaluatedRequest",
      pluralDisplayName: "evaluatedRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkFacilityCoveredByReport = defineLink({
  apiName: "facilityCoveredByReport",
  one: {
    object: objFacilityPermit,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorReport,
    metadata: {
      apiName: "coveredFacilities",
      displayName: "coveredFacilities",
      pluralDisplayName: "coveredFacilities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "permitId",
});

export const actionSubmitCollectionRequest = defineCreateObjectAction({
  objectType: objCollectionRequest,
  apiName: "submit-collection-request",
  displayName: "Submit Collection Request",
  description: "Creates a new non-hazardous waste collection request and triggers the intake-to-govern pipeline.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    submittedAt: reqTs(),
    wasteVolumeEstimate: reqDbl(),
    wasteCategoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCollectionRoute = defineCreateObjectAction({
  objectType: objCollectionRoute,
  apiName: "schedule-collection-route",
  displayName: "Schedule Collection Route",
  description: "Plans a collection route by assigning vehicles and stops based on pending collection requests.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    plannedAt: reqTs(),
    estimatedDurationMinutes: reqInt(),
    assignedVehicleId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCollectionManifest = defineCreateObjectAction({
  objectType: objCollectionManifest,
  apiName: "record-collection-manifest",
  displayName: "Record Collection Manifest",
  description: "Logs a completed collection event with weight, route, and operator verification data.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    collectedAt: reqTs(),
    actualWeightKg: reqDbl(),
    routeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateHazardClassification = defineCreateObjectAction({
  objectType: objHazardClassificationRecord,
  apiName: "evaluate-hazard-classification",
  displayName: "Evaluate Hazard Classification",
  description: "Runs the hazard-misclassification-gate governor check against a collection request's waste category.",
  status: "active",
  parameterConfiguration: {
    classificationId: reqStr(),
    evaluatedAt: reqTs(),
    inputCategoryCode: reqStr(),
    classificationResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateOperatorReport = defineCreateObjectAction({
  objectType: objOperatorReport,
  apiName: "generate-operator-report",
  displayName: "Generate Operator Report",
  description: "Compiles operational metrics and compliance scores into a period report for a facility or fleet.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    generatedAt: reqTs(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFacilityPermitCapacity = defineCreateObjectAction({
  objectType: objFacilityPermit,
  apiName: "verify-facility-permit-capacity",
  displayName: "Verify Facility Permit Capacity",
  description: "Checks whether a facility's remaining daily intake capacity can accept a proposed collection volume.",
  status: "active",
  parameterConfiguration: {
    permitId: reqStr(),
    facilityName: reqStr(),
    dailyCapacityTons: reqDbl(),
    permittedCategories: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
