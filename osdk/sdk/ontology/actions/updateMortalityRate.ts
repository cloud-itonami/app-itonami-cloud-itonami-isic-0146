import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMortalityRate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eggProductionRate: {
      displayName: 'EggProductionRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    flockName: {
      displayName: 'FlockName';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mortalityRate: {
      displayName: 'MortalityRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    populationCount: {
      displayName: 'PopulationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Record a mortality event and recalculate the cumulative mortality rate for the flock.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly eggProductionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flockName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mortalityRate: ActionParam.PrimitiveType<'double'>;

    readonly populationCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a mortality event and recalculate the cumulative mortality rate for the flock.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMortalityRate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMortalityRate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a mortality event and recalculate the cumulative mortality rate for the flock.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [eggProductionRate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flockName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"double">} mortalityRate
 * @param {ActionParam.PrimitiveType<"integer">} populationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMortalityRate extends ActionDefinition<updateMortalityRate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMortalityRate';
    description: 'Record a mortality event and recalculate the cumulative mortality rate for the flock.';
    displayName: 'Update Mortality Rate';
    modifiedEntities: {
      FlockRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMortalityRate.ParamsDefinition;
    rid: 'ri.action.update-mortality-rate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-mortality-rate';

    signatures: updateMortalityRate.Signatures;
  };
  apiName: 'updateMortalityRate';
  type: 'action';
  unsanitizedApiName: 'update-mortality-rate';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMortalityRate: updateMortalityRate = {
  apiName: 'updateMortalityRate',
  type: 'action',
  unsanitizedApiName: 'update-mortality-rate',
  osdkMetadata: $osdkMetadata,
};
