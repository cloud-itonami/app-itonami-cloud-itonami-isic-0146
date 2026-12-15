import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleVetAppointment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentDate: {
      displayName: 'AppointmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    costEstimate: {
      displayName: 'CostEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    purpose: {
      displayName: 'Purpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new veterinary appointment linked to a flock with date, purpose, and cost estimate.
   */
  export interface Params {
    readonly appointmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly costEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly purpose: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new veterinary appointment linked to a flock with date, purpose, and cost estimate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleVetAppointment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleVetAppointment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new veterinary appointment linked to a flock with date, purpose, and cost estimate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appointmentDate
 * @param {ActionParam.PrimitiveType<"double">} [costEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"string">} purpose
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleVetAppointment extends ActionDefinition<scheduleVetAppointment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleVetAppointment';
    description: 'Create a new veterinary appointment linked to a flock with date, purpose, and cost estimate.';
    displayName: 'Schedule Veterinary Appointment';
    modifiedEntities: {
      VeterinaryAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleVetAppointment.ParamsDefinition;
    rid: 'ri.action.schedule-vet-appointment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-vet-appointment';

    signatures: scheduleVetAppointment.Signatures;
  };
  apiName: 'scheduleVetAppointment';
  type: 'action';
  unsanitizedApiName: 'schedule-vet-appointment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleVetAppointment: scheduleVetAppointment = {
  apiName: 'scheduleVetAppointment',
  type: 'action',
  unsanitizedApiName: 'schedule-vet-appointment',
  osdkMetadata: $osdkMetadata,
};
