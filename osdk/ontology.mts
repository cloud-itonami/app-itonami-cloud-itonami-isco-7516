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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7516 under ADR-2608130100 and ADR-0093.",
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

export const objCrewTaskRecord = defineObject({
  apiName: "CrewTaskRecord",
  displayName: "Crew Task Record",
  pluralDisplayName: "Crew Task Records",
  description: "A discrete work task assigned to a tobacco preparation or manufacturing crew member, tracked through its lifecycle from assignment to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCode: str(),
    assignedCrewId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    priorityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTobaccoCrew = defineObject({
  apiName: "TobaccoCrew",
  displayName: "Tobacco Preparation Crew",
  pluralDisplayName: "Tobacco Preparation Crews",
  description: "A group of workers on the factory floor responsible for tobacco preparation or product manufacturing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoRoleCode: str(),
    headcount: int(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyBatch = defineObject({
  apiName: "SupplyBatch",
  displayName: "Supply Batch",
  pluralDisplayName: "Supply Batchs",
  description: "A batch of raw or processed tobacco material moving through the preparation and manufacturing pipeline, tracked from intake to dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    materialType: str(),
    quantityKg: dbl(),
    intakeTimestamp: ts(),
    dispatchTimestamp: ts(),
    qualityGrade: str(),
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
  description: "An autonomous or human-approved decision made by the TobaccoCoordGovernor to approve, escalate, or reject a scheduling or logistics action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    targetActionId: str(),
    decidedBy: str(),
    decisionTimestamp: ts(),
    rationale: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record of a state transition or event in the tobacco coordination system, ensuring traceability for regulatory compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    relatedEntityId: str(),
    actorId: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objTobaccoCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskProcessesBatch = defineLink({
  apiName: "taskProcessesBatch",
  one: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "processedBatches",
      displayName: "processedBatches",
      pluralDisplayName: "processedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyBatch,
    metadata: {
      apiName: "processingTask",
      displayName: "processingTask",
      pluralDisplayName: "processingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionsForTask = defineLink({
  apiName: "governorDecisionsForTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailForBatch = defineLink({
  apiName: "auditTrailForBatch",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedBatches",
      displayName: "auditedBatches",
      pluralDisplayName: "auditedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyBatch,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailForCrew = defineLink({
  apiName: "auditTrailForCrew",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedCrews",
      displayName: "auditedCrews",
      pluralDisplayName: "auditedCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTobaccoCrew,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewTask = defineCreateObjectAction({
  objectType: objCrewTaskRecord,
  apiName: "assign-crew-task",
  displayName: "Assign Crew Task",
  description: "Assign a new task to a specific tobacco preparation crew, setting schedule, priority, and safety-critical flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    assignedCrewId: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCrewTask = defineCreateObjectAction({
  objectType: objCrewTaskRecord,
  apiName: "complete-crew-task",
  displayName: "Complete Crew Task",
  description: "Mark a task as completed and trigger downstream audit ledger recording and batch progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    assignedCrewId: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSupplyBatch = defineCreateObjectAction({
  objectType: objSupplyBatch,
  apiName: "register-supply-batch",
  displayName: "Register Supply Batch",
  description: "Log a new tobacco material batch at intake with quantity, material type, and regulatory classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    materialType: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSupplyBatch = defineCreateObjectAction({
  objectType: objSupplyBatch,
  apiName: "dispatch-supply-batch",
  displayName: "Dispatch Supply Batch",
  description: "Mark a batch as dispatched from the facility, recording dispatch timestamp and triggering compliance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    materialType: reqStr(),
    quantityKg: reqDbl(),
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
  description: "Log a governor approval, rejection, or escalation decision against a task or batch, with rationale and confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    targetActionId: reqStr(),
    decidedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Seal an audit ledger entry as immutable, computing its payload hash and preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    relatedEntityId: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
