import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCollectionManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualWeightKg: {
      displayName: 'ActualWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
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
    verifiedByOperator: {
      displayName: 'VerifiedByOperator';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Logs a completed collection event with weight, route, and operator verification data.
   */
  export interface Params {
    readonly actualWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly collectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedByOperator?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed collection event with weight, route, and operator verification data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCollectionManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCollectionManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed collection event with weight, route, and operator verification data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} actualWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} collectedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verifiedByOperator]
 */
export interface recordCollectionManifest extends ActionDefinition<recordCollectionManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCollectionManifest';
    description: 'Logs a completed collection event with weight, route, and operator verification data.';
    displayName: 'Record Collection Manifest';
    modifiedEntities: {
      CollectionManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCollectionManifest.ParamsDefinition;
    rid: 'ri.action.record-collection-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-collection-manifest';

    signatures: recordCollectionManifest.Signatures;
  };
  apiName: 'recordCollectionManifest';
  type: 'action';
  unsanitizedApiName: 'record-collection-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCollectionManifest: recordCollectionManifest = {
  apiName: 'recordCollectionManifest',
  type: 'action',
  unsanitizedApiName: 'record-collection-manifest',
  osdkMetadata: $osdkMetadata,
};
