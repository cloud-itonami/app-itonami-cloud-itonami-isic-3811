import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCollectionRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isHazardous: {
      displayName: 'IsHazardous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pickupAddress: {
      displayName: 'PickupAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    wasteCategoryCode: {
      displayName: 'WasteCategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wasteVolumeEstimate: {
      displayName: 'WasteVolumeEstimate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates a new non-hazardous waste collection request and triggers the intake-to-govern pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHazardous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pickupAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasteCategoryCode: ActionParam.PrimitiveType<'string'>;

    readonly wasteVolumeEstimate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new non-hazardous waste collection request and triggers the intake-to-govern pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCollectionRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCollectionRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new non-hazardous waste collection request and triggers the intake-to-govern pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazardous]
 * @param {ActionParam.PrimitiveType<"string">} [pickupAddress]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasteCategoryCode
 * @param {ActionParam.PrimitiveType<"double">} wasteVolumeEstimate
 */
export interface submitCollectionRequest extends ActionDefinition<submitCollectionRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCollectionRequest';
    description: 'Creates a new non-hazardous waste collection request and triggers the intake-to-govern pipeline.';
    displayName: 'Submit Collection Request';
    modifiedEntities: {
      CollectionRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCollectionRequest.ParamsDefinition;
    rid: 'ri.action.submit-collection-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-collection-request';

    signatures: submitCollectionRequest.Signatures;
  };
  apiName: 'submitCollectionRequest';
  type: 'action';
  unsanitizedApiName: 'submit-collection-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCollectionRequest: submitCollectionRequest = {
  apiName: 'submitCollectionRequest',
  type: 'action',
  unsanitizedApiName: 'submit-collection-request',
  osdkMetadata: $osdkMetadata,
};
