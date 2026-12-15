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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0146 under ADR-2608130100 and ADR-0093.",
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

export const objFlockRecord = defineObject({
  apiName: "FlockRecord",
  displayName: "Flock Record",
  pluralDisplayName: "Flock Records",
  description: "A managed flock of poultry within a facility, tracking population, mortality, and egg-production metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flockName: str(),
    populationCount: int(),
    mortalityRate: dbl(),
    eggProductionRate: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoultryFacility = defineObject({
  apiName: "PoultryFacility",
  displayName: "Poultry Facility",
  pluralDisplayName: "Poultry Facilitys",
  description: "A physical farm or housing unit where poultry operations are conducted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    capacity: int(),
    isActive: bool(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVeterinaryAppointment = defineObject({
  apiName: "VeterinaryAppointment",
  displayName: "Veterinary Appointment",
  pluralDisplayName: "Veterinary Appointments",
  description: "A scheduled veterinary visit or intervention for a flock or facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appointmentDate: ts(),
    purpose: str(),
    isCompleted: bool(),
    costEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement order for feed, bedding, veterinary supplies, or other farm inputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderDate: ts(),
    totalCost: dbl(),
    isFulfilled: bool(),
    supplyCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-logged decision made by the PoultryFarmOperationsGovernor during the advise-govern-phase-gate cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decisionTimestamp: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationPhase = defineObject({
  apiName: "OperationPhase",
  displayName: "Operation Phase",
  pluralDisplayName: "Operation Phases",
  description: "A discrete phase in the poultry-operations lifecycle (advise, govern, phase-gate, commit/escalate/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlockHousedInFacility = defineLink({
  apiName: "flockHousedInFacility",
  one: {
    object: objFlockRecord,
    metadata: {
      apiName: "flocks",
      displayName: "flocks",
      pluralDisplayName: "flocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoultryFacility,
    metadata: {
      apiName: "housingFacility",
      displayName: "housingFacility",
      pluralDisplayName: "housingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppointmentForFlock = defineLink({
  apiName: "appointmentForFlock",
  one: {
    object: objVeterinaryAppointment,
    metadata: {
      apiName: "appointments",
      displayName: "appointments",
      pluralDisplayName: "appointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlockRecord,
    metadata: {
      apiName: "flock",
      displayName: "flock",
      pluralDisplayName: "flock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderedForFacility = defineLink({
  apiName: "supplyOrderedForFacility",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoultryFacility,
    metadata: {
      apiName: "receivingFacility",
      displayName: "receivingFacility",
      pluralDisplayName: "receivingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionOnPhase = defineLink({
  apiName: "governorDecisionOnPhase",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationPhase,
    metadata: {
      apiName: "governedPhase",
      displayName: "governedPhase",
      pluralDisplayName: "governedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseBelongsToOperation = defineLink({
  apiName: "phaseBelongsToOperation",
  one: {
    object: objOperationPhase,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoultryFacility,
    metadata: {
      apiName: "operatingFacility",
      displayName: "operatingFacility",
      pluralDisplayName: "operatingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFlock = defineCreateObjectAction({
  objectType: objFlockRecord,
  apiName: "register-flock",
  displayName: "Register Flock",
  description: "Create a new flock record with initial population and mortality baseline data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flockName: reqStr(),
    populationCount: reqInt(),
    mortalityRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMortalityRate = defineCreateObjectAction({
  objectType: objFlockRecord,
  apiName: "update-mortality-rate",
  displayName: "Update Mortality Rate",
  description: "Record a mortality event and recalculate the cumulative mortality rate for the flock.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flockName: reqStr(),
    populationCount: reqInt(),
    mortalityRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVetAppointment = defineCreateObjectAction({
  objectType: objVeterinaryAppointment,
  apiName: "schedule-vet-appointment",
  displayName: "Schedule Veterinary Appointment",
  description: "Create a new veterinary appointment linked to a flock with date, purpose, and cost estimate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appointmentDate: reqTs(),
    purpose: reqStr(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Initiate a procurement order for farm supplies against a facility's needs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderDate: reqTs(),
    totalCost: reqDbl(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor decision (commit, escalate, or hold) with rationale for the current operation phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOperationPhase = defineCreateObjectAction({
  objectType: objOperationPhase,
  apiName: "advance-operation-phase",
  displayName: "Advance Operation Phase",
  description: "Transition the current operation phase to the next phase in the advise-govern-phase-gate cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
